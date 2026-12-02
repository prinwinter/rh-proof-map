import {nodes,layers} from './map-data.js';
const $=s=>document.querySelector(s),byId=new Map(nodes.map(n=>[n.id,n]));
const paper='https://math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/rh-outline.pdf';
let opener;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
function math(tex,display=true){const e=el('div',display?'detail-math':'node-formula');window.katex.render(tex,e,{displayMode:display,throwOnError:true,strict:'error',trust:false});return e;}
function link(text,url){const a=el('a','',text);a.href=url;if(url.startsWith('https:')){a.target='_blank';a.rel='noopener';}return a;}
function cardFormula(tex){
  const row=el('span','statement-math');
  // Separate only the source's explicit spacing boundaries, preserving every term.
  // This lets a formula and its conditions wrap without shrinking the mathematics.
  for(const part of tex.split(String.raw`\quad`)){
    const chunk=el('span','math-chunk');window.katex.render(part,chunk,{displayMode:false,throwOnError:true,strict:'error',trust:false});row.append(chunk);
  }
  return row;
}
function render(){
  for(const ids of layers){const row=el('section','layer');row.style.setProperty('--columns',ids.length);row.setAttribute('aria-label',ids.map(id=>byId.get(id).title).join('; '));
    for(const id of ids){const n=byId.get(id),b=el('button','node'+(id==='rh'?' root':''));b.id=`node-${id}`;b.dataset.node=id;b.setAttribute('aria-haspopup','dialog');
      b.append(el('span','node-ref',n.ref),el('span','node-title',n.title),el('span','statement-text',n.text));
      n.math.forEach(tex=>b.append(cardFormula(tex)));if(n.after)b.append(el('span','statement-text',n.after));if(n.conclusion)b.append(cardFormula(n.conclusion));
      b.addEventListener('click',()=>openNode(id,true));row.append(b);}
    $('#layers').append(row);
  }
}
function notation(kind){
  const d=el('details');d.append(el('summary','','Notation and hypotheses'));
  if(kind==='analytic'){
    d.append(el('p','','Q = 18480; d is a prime with d ≡ 9239 (mod Q); χd is the Legendre character. Section 2 defines the weighted sum and remainder:'),math(String.raw`S_d(y)=\sum_{\substack{n\le y\\n\equiv1\pmod Q}}\Lambda(n)(1-\chi_d(n))\left(\frac1n-\frac1y\right)`),math(String.raw`R(y)=S_d(y)-\frac{\log y}{\varphi(Q)}-c_d`),math(String.raw`\begin{aligned}c_d=\frac1{\varphi(Q)}\Bigg[&\frac{L'}L(1,\chi_d)-\gamma-1\\&+\sum_{\psi\ne\psi_0}\left(\frac{L'}L(1,\psi\chi_d)-\frac{L'}L(1,\psi)\right)\Bigg].\end{aligned}`),el('p','','Here γ is Euler’s constant and ψ₀ is the principal character modulo Q.'));
  }else{
    d.append(math(String.raw`\mathcal E=fa(\log b)^4,\qquad h=h_{\mathrm{main}}`),el('p','','S is the ramified source space; D is the target dimension. The maps g𝔭 are translated normalized Poincaré maps, and Θ₁ is the untwisted chain of m theta lifts. Index and covolume are the quantities defined in §9.'),el('p','','All statements use the fields, spaces, levels, weights and scale conditions of §§9–11. These hypotheses are retained in the referenced source; the displayed inequalities are not assertions about arbitrary parameters.'));
    d.append(link('Construction and scale conditions · §11',`${paper}#nameddest=section.11`));
  }
  return d;
}
function openNode(id,push=false){
  const n=byId.get(id);if(!n)return;opener=$(`#node-${id}`);
  document.querySelectorAll('.node').forEach(b=>b.setAttribute('aria-current',String(b.dataset.node===id)));
  $('#detail-ref').textContent=n.ref;$('#detail-title').textContent=n.title;
  const body=$('#detail-content');body.replaceChildren(el('p','proof-status',n.note));
  if(n.notation)body.append(notation(n.notation));
  const refs=el('div','references');refs.append(link(`Rubinstein v1.5 · §${n.section}`,`${paper}#nameddest=section.${n.section}`));
  body.append(refs);
  if(!$('#detail').open)$('#detail').showModal();$('#detail').scrollTop=0;
  if(push)history.pushState({node:id},'',`#${id}`);
}
function draw(){
  const svg=$('#connections'),box=$('#map').getBoundingClientRect(),mobile=matchMedia('(max-width:1100px)').matches;
  svg.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);svg.replaceChildren();
  const ns='http://www.w3.org/2000/svg';const defs=document.createElementNS(ns,'defs');const marker=document.createElementNS(ns,'marker');marker.id='arrow';marker.setAttribute('viewBox','0 0 6 6');marker.setAttribute('refX','5');marker.setAttribute('refY','3');marker.setAttribute('markerWidth','5');marker.setAttribute('markerHeight','5');marker.setAttribute('orient','auto');const head=document.createElementNS(ns,'path');head.setAttribute('d','M0,0 L6,3 L0,6');head.setAttribute('fill','#b6c8bc');marker.append(head);defs.append(marker);svg.append(defs);
  for(const n of nodes)for(const child of n.requires){const a=$(`#node-${child}`).getBoundingClientRect(),b=$(`#node-${n.id}`).getBoundingClientRect();const path=document.createElementNS(ns,'path');path.classList.add('edge');path.dataset.from=child;path.dataset.to=n.id;path.setAttribute('marker-end','url(#arrow)');
    if(mobile){const lane=5+(layers.findIndex(row=>row.includes(n.id))%3)*4,ay=a.top-box.top+a.height/2,by=b.top-box.top+b.height/2;path.setAttribute('d',`M${a.left-box.left},${ay} H${lane} V${by} H${b.left-box.left-3}`);}
    else{const ax=a.left-box.left+a.width/2,ay=a.top-box.top,bx=b.left-box.left+b.width/2,by=b.bottom-box.top+3,mid=(ay+by)/2;path.setAttribute('d',`M${ax},${ay} C${ax},${mid} ${bx},${mid} ${bx},${by}`);}svg.append(path);
  }
}
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();});});
$('#detail').addEventListener('close',()=>{document.querySelectorAll('.node').forEach(b=>b.removeAttribute('aria-current'));if(byId.has(location.hash.slice(1)))history.replaceState(null,'',location.pathname+location.search);opener?.focus({preventScroll:true});});
$('#source-button').addEventListener('click',()=>$('#sources').showModal());
window.addEventListener('popstate',()=>{const id=location.hash.slice(1);if(byId.has(id))openNode(id);else $('#detail').close();});
async function start(){if(document.readyState==='loading')await new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));render();new ResizeObserver(draw).observe($('#layers'));await document.fonts.ready;draw();const id=location.hash.slice(1);if(byId.has(id))openNode(id);}
start().catch(error=>{$('#layers').append(el('p','error','Unable to load the proof map. Please reload.'));console.error(error);});
