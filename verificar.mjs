import {readFileSync,existsSync,statSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
const B='https://luciantavares.github.io/nanabi-legal';
const pages=['index.html'];
for(const d of ['privacidade','termos']) for(const s of ['','en/','es/']) pages.push(`${d}/${s}index.html`);
const errs=[];const e=m=>errs.push(m);
const expected={'termos/index.html':`${B}/privacidade/`,'termos/en/index.html':`${B}/privacidade/en/`,'termos/es/index.html':`${B}/privacidade/es/`};
for(const p of pages){
  if(!existsSync(p)){e(`${p}: não existe`);continue;}
  const h=readFileSync(p,'utf8');
  let m;
  if((m=h.match(/\[[A-ZÀ-Ú0-9 _\-:.@]*[A-ZÀ-Ú]{3,}[^\]]*\]/)))e(`${p}: marcador entre colchetes: ${m[0]}`);
  if((m=h.match(/\[(NOME|DATA|E-MAIL|ENDEREÇO)/i)))e(`${p}: marcador ${m[0]}`);
  if((m=h.match(/\b(RASCUNHO|DRAFT|BORRADOR|REVISAR|REVIEW)\b/)))e(`${p}: palavra de rascunho ${m[0]}`);
  if(h.includes('<!--'))e(`${p}: contém <!--`);
  if(/<script/i.test(h))e(`${p}: <script`);
  if(/<iframe/i.test(h))e(`${p}: <iframe`);
  for(const r of h.matchAll(/\ssrc\s*=\s*["']?(https?:)?\/\//gi))e(`${p}: src externo`);
  for(const r of h.matchAll(/<link[^>]*rel=["']?stylesheet[^>]*>/gi)){
    const hr=(r[0].match(/href="([^"]*)"/)||[])[1]||'';
    if(/^(https?:)?\/\//.test(hr))e(`${p}: stylesheet externo ${hr}`);
  }
  for(const r of h.matchAll(/<(?:a|link)\b[^>]*\bhref="([^"]*)"/g)){
    const hr=r[1];
    if(/^(https?:|mailto:|#)/.test(hr))continue;
    const t=resolve(dirname(p),hr.split('#')[0]);
    const f=existsSync(t)&&statSync(t).isDirectory()?join(t,'index.html'):t;
    if(!existsSync(f))e(`${p}: link interno quebrado ${hr}`);
  }
  if(expected[p]){
    const links=[...h.matchAll(/href="(https:\/\/luciantavares[^"]*privacidade[^"]*)"/g)].map(x=>x[1]);
    if(!links.includes(expected[p])||links.some(l=>l!==expected[p]))e(`${p}: link de privacidade deve ser exatamente ${expected[p]} (achei: ${links.join(', ')||'nenhum'})`);
  }
}
if(!existsSync('.nojekyll'))e('.nojekyll ausente');
if(errs.length){console.error('FALHOU:\n'+errs.map(x=>' - '+x).join('\n'));process.exit(1);}
console.log(`OK: ${pages.length} páginas verificadas`);
