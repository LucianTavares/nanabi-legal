import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {marked} from 'marked';

const langs={'pt-BR':{dir:'',label:'Português',doc:{p:'Política de Privacidade',t:'Termos de Uso'},lang:'Idioma',docs:'Documentos',home:'Início'},
  en:{dir:'en/',label:'English',doc:{p:'Privacy Policy',t:'Terms of Use'},lang:'Language',docs:'Documents',home:'Home'},
  es:{dir:'es/',label:'Español',doc:{p:'Política de Privacidad',t:'Términos de Uso'},lang:'Idioma',docs:'Documentos',home:'Inicio'}};
const slug={p:'privacidade',t:'termos'};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const url=(k,l)=>`/${slug[k]}/${langs[l].dir}`; // caminho a partir da raiz do site
const rel=(from,to)=>{const up='../'.repeat(from.split('/').filter(Boolean).length);return up+to.replace(/^\//,'')||'./'};

function page({title,lang,here,body,navHtml}){
  const css=rel(here,'style.css');
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<link rel="stylesheet" href="${css}">
</head>
<body>
${navHtml}
<main>
${body}
</main>
</body>
</html>
`;}
function out(path,html){mkdirSync(path.replace(/[^/]*$/,'')||'.',{recursive:true});writeFileSync(path,html);}

for(const k of ['p','t']) for(const l of Object.keys(langs)){
  const md=readFileSync(`fonte/${slug[k]}.${l}.md`,'utf8').replace(/<!--[\s\S]*?-->/g,'');
  const here=url(k,l);
  const other=k==='p'?'t':'p';
  const li=(x,t,cur)=>`<li><a href="${rel(here,x)}"${cur?' aria-current="page"':''} hreflang="${t}" lang="${t}">${esc(langs[t].label)}</a></li>`;
  const navHtml=`<header class="top">
<nav aria-label="${langs[l].lang}"><ul>${Object.keys(langs).map(t=>li(url(k,t),t,t===l)).join('')}</ul></nav>
<nav aria-label="${langs[l].docs}"><ul><li><a href="${rel(here,url(other,l))}">${esc(langs[l].doc[other])}</a></li></ul></nav>
</header>`;
  const body=marked.parse(md.trim(),{gfm:true,breaks:true});
  const title=(body.match(/<h1[^>]*>(.*?)<\/h1>/)||[])[1].replace(/<[^>]+>/g,'');
  out(`.${here}index.html`,page({title,lang:l,here,body,navHtml}));
}
const items=['p','t'].map(k=>`<h2>${k==='p'?'Privacidade / Privacy / Privacidad':'Termos / Terms / Términos'}</h2>\n<ul>${Object.keys(langs).map(l=>`<li><a href="${rel('/',url(k,l))}" hreflang="${l}" lang="${l}">${esc(langs[l].doc[k])} — ${esc(langs[l].label)}</a></li>`).join('')}</ul>`).join('\n');
out('./index.html',page({title:'nanabi — Termos e Privacidade',lang:'pt-BR',here:'/',navHtml:'',body:`<h1>nanabi</h1>\n${items}`}));
console.log('páginas geradas');
