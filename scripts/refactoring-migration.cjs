/* Migrazione una tantum, eseguita esclusivamente sul ramo di verifica. */
const fs = require('fs');
const ts = require('typescript');
const postcss = require('postcss');
const printer = ts.createPrinter({newLine:ts.NewLineKind.LineFeed,removeComments:false});
for(const f of fs.readdirSync('js').filter(x=>x.endsWith('.js')&&!['dati-locali.js','pubblicazioni.js'].includes(x))){
    const p='js/'+f,old=fs.readFileSync(p,'utf8');
    const ast=ts.createSourceFile(f,old,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
    if(ast.parseDiagnostics.length)throw Error(f);
    const out=printer.printFile(ast);
    const ast2=ts.createSourceFile(f,out,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
    if(ast2.parseDiagnostics.length)throw Error('unstable '+f);
    fs.writeFileSync(p,out);
}
for(const f of fs.readdirSync('css').filter(x=>x.endsWith('.css'))){
    const p='css/'+f;const root=postcss.parse(fs.readFileSync(p,'utf8'));
    function visit(node,depth){
        const pad='    '.repeat(depth);
        if(node.type!=='root')node.raws.before='\n'+pad;
        if(node.type==='decl'){node.raws.between=': ';}
        if(node.nodes){
            if(node.type!=='root'){node.raws.between=' ';node.raws.after='\n'+pad;node.raws.semicolon=true;}
            for(const ch of node.nodes)visit(ch,depth+(node.type==='root'?0:1));
        }
    }
    visit(root,0);root.first.raws.before='';root.raws.after='\n';
    fs.writeFileSync(p,root.toString());
}
{
    const file='js/sito.js';
    const prog=ts.createProgram([file],{allowJs:true,noResolve:true,noLib:true,target:ts.ScriptTarget.ESNext});
    const sf=prog.getSourceFile(file),checker=prog.getTypeChecker();
    let node;
    function find(n){if(ts.isVariableDeclaration(n)&&n.name.getText(sf)==='content'&&ts.isObjectLiteralExpression(n.initializer))node=n;else ts.forEachChild(n,find);}
    find(sf);if(!node)throw Error('missing');
    const deps=new Set();
    function visit(n){
        if(ts.isIdentifier(n)){
            let symbol=checker.getSymbolAtLocation(n);
            if(ts.isShorthandPropertyAssignment(n.parent))symbol=checker.getShorthandAssignmentValueSymbol(n.parent)||symbol;
            for(const d of symbol?.declarations||[]){
                if(d.getSourceFile()===sf && d.pos<node.pos && (ts.isVariableDeclaration(d)||ts.isFunctionDeclaration(d)))deps.add(n.text);
            }
        }
        ts.forEachChild(n,visit);
    }
    visit(node.initializer);
    const arr=[...deps].sort();const src=sf.text;const obj=node.initializer.getText(sf);const statement=node.parent.parent;const args=arr.join(', ');
    fs.writeFileSync('js/pagine.js',`/* Contenuti e markup delle pagine: dipendenze esplicite da sito.js. */\nwindow.UDCBuildPages = function (dependencies) {\n    'use strict';\n    const { ${args} } = dependencies;\n    return ${obj};\n};\n`);
    fs.writeFileSync(file,src.slice(0,statement.getStart(sf))+`const content = window.UDCBuildPages({ ${args} });`+src.slice(statement.end));
}
// Dividi solo i template HTML non taggati, senza cambiare spazi o interpolazioni.
for(const f of ['pagine.js','sito.js','ricerca.js','home-news.js','gestione-notizie.js','gestione-foto.js','rete-udc.js','anteprima-notizie.js']){
    const p='js/'+f,src=fs.readFileSync(p,'utf8'),sf=ts.createSourceFile(f,src,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
    function transform(n){
        const start=n.getStart(sf),end=n.end;let text=src.slice(start,end);const changes=[];
        ts.forEachChild(n,c=>{const t=transform(c);if(t!==src.slice(c.getStart(sf),c.end))changes.push([c.getStart(sf)-start,c.end-start,t]);});
        for(const [a,b,t] of changes.reverse())text=text.slice(0,a)+t+text.slice(b);
        if(!(ts.isTemplateExpression(n)||ts.isNoSubstitutionTemplateLiteral(n))||ts.isTaggedTemplateExpression(n.parent)||text.length<220||!/<[a-z][\w-]*(?:\s|>|\/)/i.test(text))return text;
        const tmp=ts.createSourceFile('tmp.js','const x = '+text+';',ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
        const expr=tmp.statements[0]?.declarationList?.declarations[0]?.initializer;if(!expr||tmp.parseDiagnostics.length)return text;
        const parts=[];let current='';function flush(){if(current){parts.push(current);current='';}}
        function raw(s){let pos=0;for(const m of s.matchAll(/>(?=<|\s*<)/g)){const finish=m.index+1;current+=s.slice(pos,finish);pos=finish;if(current.length>=90)flush();}current+=s.slice(pos);}
        if(ts.isNoSubstitutionTemplateLiteral(expr)){raw(expr.getText(tmp).slice(1,-1));}
        else if(ts.isTemplateExpression(expr)){raw(expr.head.getText(tmp).slice(1,-2));for(const span of expr.templateSpans){current+='${'+tmp.text.slice(span.expression.getFullStart(),span.expression.end)+'}';const literal=span.literal.getText(tmp);raw(literal.slice(1,span.literal.kind===ts.SyntaxKind.TemplateTail?-1:-2));}}
        else return text;
        flush();if(parts.length<2)return text;
        const line=src.lastIndexOf('\n',start-1)+1;const indent=src.slice(line,start).match(/^\s*/)[0];
        return '(\n'+parts.map(v=>indent+'    `'+v+'`').join(' +\n')+'\n'+indent+')';
    }
    const out=transform(sf);const parsed=ts.createSourceFile(f,out,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
    if(parsed.parseDiagnostics.length)throw Error(f+': '+parsed.parseDiagnostics.map(x=>x.messageText));
    fs.writeFileSync(p,out+'\n'.repeat(src.endsWith('\n')&&!out.endsWith('\n')?1:0));
}
