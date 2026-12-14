/* Migrazione una tantum, eseguita soltanto nel ramo di verifica. */
const fs = require('node:fs');
const assert = require('node:assert/strict');
const parser = require('@babel/parser');
const types = require('@babel/types');
const prettier = require('prettier');
const postcss = require('postcss');
const valueParser = require('postcss-value-parser');
const read = p => fs.readFileSync(p, 'utf8');
const write = (p, s) => fs.writeFileSync(p, s);
const options = {parser: 'babel', printWidth: 100, tabWidth: 4, singleQuote: true, trailingComma: 'none'};
const jsFiles = fs.readdirSync('js').filter(n => n.endsWith('.js') && !['dati-locali.js', 'pubblicazioni.js'].includes(n)).map(n => 'js/'+n);
function change(p, transform) {const s=read(p), n=transform(s);assert.notEqual(s,n,p);write(p,n);}
function replace(s, pattern, replacement) {assert(pattern instanceof RegExp ? pattern.test(s):s.includes(pattern), 'Base inattesa: '+pattern);return s.replace(pattern,replacement);}
const report = {deadCode: [], shared: [], cssDeclarationsRemoved:0, cssRulesRemoved:0, cssTokens: {}, files: []};

// Impostazioni editoriali e navigazione, indipendenti dalla logica di rendering.
change('js/sito.js', s=>{
    const a=s.indexOf('    // Sette voci principali'), b=s.indexOf('    const nav = groups.map',a);
    assert(a>0 && b>a);
    const declarations=s.slice(a,b).replace('Sette voci principali','Voci principali');
    write('js/configurazione.js', "/* Navigazione pubblica e collegamenti istituzionali. */\nwindow.UDCConfig = (() => {\n    'use strict';\n"+declarations+"    return Object.freeze({ civicSources, civicPage, groups });\n})();\n");
    return s.slice(0,a)+"    const { civicSources, civicPage, groups } = window.UDCConfig;\n"+s.slice(b);
});
jsFiles.push('js/configurazione.js');
for(const f of fs.readdirSync('.').filter(n=>n.endsWith('.html'))){
    let s=read(f);
    if(/<script\b[^>]*src="js\/sito\.js/.test(s)){
        s=s.replace(/(<script\b[^>]*src="js\/sito\.js)/,'<script defer src="js/configurazione.js"></script>\n  $1');
    }
    if(f==='gestione-foto.html' && !s.includes('js/utilita.js')){
        s=s.replace(/(<script\b[^>]*src="js\/gestione-foto\.js)/,'<script defer src="js/utilita.js"></script>\n  $1');
    }
    write(f,s);
}
change('js/utilita.js',s=>replace(s,'    formatDate(value) {',[
'    // Codifica a blocchi: evita di superare il limite degli argomenti di fromCharCode.',
'    encodeBase64(bytes) {',
"        let output = '';",
'        for (let offset = 0; offset < bytes.length; offset += 8192) {',
'            output += String.fromCharCode(...bytes.subarray(offset, offset + 8192));',
'        }',
'        return btoa(output);',
'    },',
'    jsonBase64(value) {',
"        const bytes = new TextEncoder().encode(JSON.stringify(value, null, 2) + '\\n');",
'        return window.UDCUtils.encodeBase64(bytes);',
'    },',
"    formatDate(value, month = 'short') {"
].join('\n')).replace("month: 'short'","month"));
for(const [file, name] of [['js/gestione-foto.js','encode64'],['js/gestione-notizie.js','toBase64']]){
    change(file,s=>{
        const start=s.indexOf('    const '+name+' = bytes => {');
        const end=s.indexOf('\n    async function request',start);
        assert(start>0 && end>start);
        s=s.slice(0,start)+"    const { encodeBase64, jsonBase64 } = window.UDCUtils;\n"+s.slice(end);
        s=s.replace(new RegExp('\\b'+name+'\\b','g'),'encodeBase64').replace(/\bjson64\b/g,'jsonBase64');
        if(file.endsWith('gestione-foto.js')){
            assert.equal((s.match(/\bescapeText\b/g)||[]).length,1);
            s=s.replace(/^    const escapeText = .*;\n/m,'');
            report.deadCode.push('gestione-foto.js: escapeText');
        }
        return s;
    });
}
report.shared.push('Codifica Base64 di byte e JSON: gestione-foto e gestione-notizie','Date con mese breve/lungo: utilita.js');
change('js/sito.js',s=>{
    s=replace(s,/^    const prettyDate = .*;$/m,"    const prettyDate = value => window.UDCUtils.formatDate(value, 'long');");
    for(const n of ['rassegnaCasuale','eventoRecente']){
        assert.equal((s.match(new RegExp('\\b'+n+'\\b','g'))||[]).length,1,n);
        s=s.replace(new RegExp('^    const '+n+' = .*;\\n','m'),'');
        report.deadCode.push('sito.js: '+n);
    }
    return s;
});
// Conservare la semantica dei dati e dei template, inclusi gli spazi HTML.
// I literal lunghi vengono divisi in concatenazioni equivalenti;
// le interpolazioni continuano a usare la conversione originale dei template.
const protectedText=['iniziativa personale di Pietro Fazio','Sintesi del riscontro:','Lettere istituzionali'];
function chunks(value){
    const out=[];
    while(value.length>76){
        let at=76;
        const near=value.slice(0,at);
        const breakAt=Math.max(near.lastIndexOf('>')+1,near.lastIndexOf(' ')+1,near.lastIndexOf('\n')+1);
        if(breakAt>=38)at=breakAt;
        for(const phrase of protectedText){
            const index=value.indexOf(phrase);
            if(index>=0 && index<at && index+phrase.length>at)at=index>=25?index:index+phrase.length;
        }
        if(/[\uD800-\uDBFF]/.test(value[at-1]))at++;
        out.push(value.slice(0,at));value=value.slice(at);
    }
    if(value.length)out.push(value);
    return out;
}
const quote=s=>JSON.stringify(s).replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
function splitLiterals(source){
    const ast=parser.parse(source,{sourceType:'script',allowReturnOutsideFunction:false});
    function render(node,parent,key){
        let original=source.slice(node.start,node.end);
        if(node.type==='TemplateLiteral' && !(parent?.type==='TaggedTemplateExpression' && key==='quasi') && (node.quasis.some(q=>q.value.cooked?.length>76) || original.length>150)){
            const parts=[];
            for(let i=0;i<node.quasis.length;i++){
                const q=node.quasis[i].value.cooked;
                if(q===null)return original;
                for(const c of chunks(q))parts.push(quote(c));
                if(i<node.expressions.length){
                    const e=node.expressions[i];
                    parts.push('\x60'+'$'+'{'+render(e,node,'expressions')+'}\x60');
                }
            }
            if(parts.length>1)return '('+parts.join(' +\n')+')';
        }
        if(node.type==='StringLiteral' && node.value.length>100 && !((key==='key'&&!parent?.computed)||['ImportDeclaration','ExportNamedDeclaration','ExportAllDeclaration','Directive','DirectiveLiteral'].includes(parent?.type))){
            if(!/^https?:\/\/\S+$/.test(node.value)&& !/^data:\S+$/.test(node.value)){
                const parts=chunks(node.value);
                if(parts.length>1)return '('+parts.map(quote).join(' +\n')+')';
            }
        }
        const edits=[];
        for(const k of types.VISITOR_KEYS[node.type]||[]){
            const val=node[k];
            for(const child of Array.isArray(val)?val:val?[val]:[]){
                if(!child || child.start==null)continue;
                const changed=render(child,node,k);
                if(changed!==source.slice(child.start,child.end))edits.push([child.start-node.start,child.end-node.start,changed]);
            }
        }
        for(const [a,b,t] of edits.sort((x,y)=>y[0]-x[0]))original=original.slice(0,a)+t+original.slice(b);
        return original;
    }
    return render(ast,null,'');
}
// Stabilizza la formattazione: alcune concatenazioni cambiano layout alla seconda passata.
async function stableFormat(source, file) {
    for (let pass = 0; pass < 8; pass++) {
        const next = await prettier.format(source, options);
        if (next === source) return next;
        source = next;
    }
    throw new Error('Formatter non stabile: ' + file);
}
async function formatJs(){
    for(const p of jsFiles.sort()){
        const before=read(p);
        const edited=splitLiterals(before);
        const formatted=await stableFormat(edited,p);
        parser.parse(formatted,{sourceType:'script'});
        write(p,formatted);
        const measure=s=>{const rows=s.trimEnd().split('\n');return {lines:rows.length,long:rows.filter(l=>l.length>120).length,max:Math.max(...rows.map(l=>l.length))};};
        report.files.push({path:p,before:measure(before),after:measure(formatted)});
    }
}
function consolidateCss(){
    const files=['stile.css','home-e-componenti.css','pagine.css','navigazione-e-archivi.css','press-flow.css'];
    const tokens={'#102b50':'--udc-blu-istituzionale','#c12d36':'--udc-rosso-istituzionale','#dbe3ed':'--udc-bordo-standard','#f8fafc':'--udc-sfondo-neutro'};
    const radii={'8px':'--udc-raggio-piccolo','12px':'--udc-raggio-medio'};
    const root=postcss.parse(read('css/stile.css'));
    const rule=root.nodes.find(n=>n.type==='rule'&&n.selector===':root');
    assert(rule);
    for(const [v,k] of Object.entries({...tokens,...radii})){
        rule.append(postcss.decl({prop:k,value:v,raws:{before:'\n    ',between:': '}}));
    }
    rule.raws.semicolon=true;
    write('css/stile.css',root.toString());
    for(const f of files){
        const p='css/'+f,r=postcss.parse(read(p));
        r.walkDecls(d=>{
            if(d.prop.startsWith('--'))return;
            if(d.prop==='border-radius'&&radii[d.value]){
                const token=radii[d.value];
                d.value='var('+token+')';report.cssTokens[token]=(report.cssTokens[token]||0)+1;
                return;
            }
            const parsed=valueParser(d.value);
            parsed.walk(n=>{
                if(n.type==='function'&&n.value.toLowerCase()==='url')return false;
                const token=n.type==='word'&&tokens[n.value.toLowerCase()];
                if(token){
                    n.value='var('+token+')';
                    report.cssTokens[token]=(report.cssTokens[token]||0)+1;
                }
            });
            d.value=parsed.toString();
        });
        // Rimuovi soltanto ripetizioni adiacenti e identiche, senza cambiare la cascata.
        r.walkRules(rule=>{
            for(const decl of [...rule.nodes]){
                const prev=decl.prev();
                if(decl.type==='decl'&&prev?.type==='decl'&&decl.prop===prev.prop&&decl.value===prev.value&&decl.important===prev.important){
                    decl.remove();report.cssDeclarationsRemoved++;
                }
            }
        });
        function dedup(container){
            for(const node of [...container.nodes||[]]){
                if(node.type==='rule'){
                    const prev=node.prev();
                    const sig=n=>JSON.stringify(n.nodes.map(x=>[x.type,x.prop,x.value,x.important,x.text]));
                    if(prev?.type==='rule'&&prev.selector===node.selector&&sig(prev)===sig(node)){
                        node.remove();report.cssRulesRemoved++;continue;
                    }
                }
                if(node.nodes)dedup(node);
            }
        }
        dedup(r);
        write(p,r.toString());
    }
}
(async()=>{
    await formatJs();
    for (const name of fs.readdirSync('scripts').filter(n => n.endsWith('.mjs'))) {
        const p = 'scripts/' + name;
        write(p, await stableFormat(read(p),p));
    }
    consolidateCss();
    fs.mkdirSync('docs/qualita',{recursive:true});
    write('docs/qualita/METRICHE-CODICE.json',JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify(report,null,2));
})().catch(err=>{console.error(err);process.exitCode=1;});
