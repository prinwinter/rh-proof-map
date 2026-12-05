import {nodes,layers,toolLocations} from './map-data.js';
import {lessons} from './lessons.js';
const $=s=>document.querySelector(s),byId=new Map(nodes.map(n=>[n.id,n]));
let opener;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
function math(tex,display=true){const e=el('div',display?'detail-math':'node-formula');window.katex.render(tex,e,{displayMode:display,throwOnError:true,strict:'error',trust:false});return e;}
function link(text,url){const a=el('a','',text);a.href=url;if(url.startsWith('https:')){a.target='_blank';a.rel='noopener';}return a;}
const referenceNames=[...nodes.map(n=>({id:n.id,title:n.title})),...Object.entries(toolLocations).map(([id,v])=>({id,title:lessons[v.owner].assumptions[v.index].title}))].sort((a,b)=>b.title.length-a.title.length);
function cardMeta(kind){
  const footer=el('div','card-meta');footer.append(el('span','card-kind',kind));return footer;
}
function plainProse(tag,cls,text,owner){
  const container=el(tag,cls);let rest=text;
  while(rest){
    let found=null;
    for(const ref of referenceNames){
      const index=rest.indexOf(ref.title);
      if(index>=0&&(!found||index<found.index))found={...ref,index};
    }
    if(!found){container.append(rest);break;}
    container.append(rest.slice(0,found.index));
    if(found.id===owner)container.append(found.title);
    else{const a=link(found.title,'#'+found.id);a.className='proof-link';container.append(a);}
    rest=rest.slice(found.index+found.title.length);
  }
  return container;
}
function prose(tag,cls,text,owner){
  const container=el(tag,cls);
  for(const part of text.split(/(\$[^$]+\$)/g)){
    if(part.startsWith('$')&&part.endsWith('$')){
      const span=el('span','inline-math');
      window.katex.render(part.slice(1,-1),span,{displayMode:false,throwOnError:true,strict:'error',trust:false});container.append(span);
    }else container.append(...plainProse('span','',part,owner).childNodes);
  }
  return container;
}
function cardFormula(tex){
  const row=el('span','statement-math');
  // Separate only the source's explicit spacing boundaries, preserving every term.
  // This lets a formula and its conditions wrap without shrinking the mathematics.
  for(const part of tex.split(String.raw`\quad`)){
    const chunk=el('span','math-chunk');window.katex.render(part,chunk,{displayMode:false,throwOnError:true,strict:'error',trust:false});row.append(chunk);
  }
  return row;
}
function lessonFor(n){return lessons[n.id];}
function card(id){
  const n=byId.get(id),b=el('article','node'+(id==='rh'?' root':''));b.id='node-'+id;b.dataset.node=id;
  const heading=el('h2','node-title'),button=el('button','node-open',n.title);button.id='open-'+id;button.type='button';button.setAttribute('aria-haspopup','dialog');heading.append(button);b.setAttribute('aria-labelledby',button.id);b.append(heading);
  b.append(prose('span','statement-text',n.text,id));n.math.forEach(tex=>b.append(cardFormula(tex)));if(n.after)b.append(prose('span','statement-text',n.after,id));if(n.conclusion)b.append(cardFormula(n.conclusion));
  b.append(cardMeta(lessonFor(n).kind));
  b.addEventListener('click',event=>{if(event.target.closest('a')||window.getSelection()?.toString())return;openNode(id,true);});return b;
}
function render(){
  layers.forEach((ids,index)=>{
    const row=el('section','layer');row.setAttribute('aria-label','Proof layer '+(index+1));
    ids.forEach(id=>row.append(card(id)));$('#layers').append(row);
  });
}
function supportingTools(owner,step){
  return Object.entries(toolLocations).filter(([,v])=>v.owner===owner&&v.step===step).map(([id,v])=>{
    const input=lessons[owner].assumptions[v.index],box=el('aside','supporting-tool');box.id='tool-'+id;
    box.append(el('h4','',input.title));appendBlocks(box,input.body,owner);
    box.append(cardMeta('Assumed tool'));return box;
  });
}
function appendBlocks(parent,blocks,owner){for(const block of blocks)parent.append(block.math?math(block.math):prose('p','',block.text,owner));}
function openNode(id,push=false){
  if(push&&$('#detail').open)history.replaceState({...history.state,scrollTop:$('#detail').scrollTop},'');
  const requestedTool=toolLocations[id]?id:null;if(requestedTool)id=toolLocations[id].owner;
  const n=byId.get(id);if(!n)return;opener=$('#open-'+id);
  document.querySelectorAll('.node').forEach(b=>b.setAttribute('aria-current',String(b.dataset.node===id)));
  $('#detail-ref').textContent=lessonFor(n).kind;$('#detail-title').textContent=n.title;
  const body=$('#detail-content'),lesson=lessonFor(n);body.replaceChildren(prose('p','lesson-intro',lesson.intro,id));
  if(lesson.symbols)for(const text of [lesson.symbols].flat())body.append(prose('p','lesson-symbols',text,id));
  if(lesson.steps){
    body.append(el('h2','lesson-heading','Derivation'));
    const list=el('ol','proof-steps');lesson.steps.forEach((step,index)=>{const item=el('li','proof-step');item.append(prose('h3','',step.title,id),...supportingTools(id,index));appendBlocks(item,step.body,id);list.append(item);});body.append(list);
  }else{appendBlocks(body,lesson.explanation,id);}
  const wasOpen=$('#detail').open;if(!wasOpen)$('#detail').showModal();
  if(push)history.pushState({node:id},'','#'+(requestedTool||id));
  $('#detail').scrollTop=push?0:(history.state?.scrollTop||0);
  if(wasOpen){$('#detail-title').tabIndex=-1;$('#detail-title').focus({preventScroll:true});}
  if(requestedTool)$('#tool-'+requestedTool)?.scrollIntoView({block:'start'});

}
function draw(){
  const svg=$('#connections'),box=$('#map').getBoundingClientRect(),mobile=matchMedia('(max-width:800px)').matches;
  const rects=new Map(nodes.map(n=>[n.id,$('#node-'+n.id).getBoundingClientRect()]));
  svg.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);svg.replaceChildren();
  const ns='http://www.w3.org/2000/svg',defs=document.createElementNS(ns,'defs'),marker=document.createElementNS(ns,'marker');
  marker.id='arrow';for(const [key,value] of Object.entries({viewBox:'0 0 6 6',refX:'5',refY:'3',markerWidth:'5',markerHeight:'5',orient:'auto'}))marker.setAttribute(key,value);
  const head=document.createElementNS(ns,'path');head.setAttribute('d','M0,0 L6,3 L0,6');head.setAttribute('fill','#b6c8bc');marker.append(head);defs.append(marker);svg.append(defs);
  for(const n of nodes)for(const child of n.requires){
    const a=rects.get(child),b=rects.get(n.id),path=document.createElementNS(ns,'path');path.classList.add('edge');path.dataset.from=child;path.dataset.to=n.id;path.setAttribute('marker-end','url(#arrow)');
    const lane=5+(['rh','bound','main'].indexOf(n.id)+1)*4;
    if(mobile){
      const ay=a.top-box.top+a.height/2,by=b.top-box.top+b.height/2;
      path.setAttribute('d',`M${a.left-box.left},${ay} H${lane} V${by} H${b.left-box.left-3}`);
    }else{
      const ax=a.left-box.left+a.width/2,ay=a.top-box.top;
      const bx=b.left-box.left+b.width/2,by=b.bottom-box.top+3;
      // Join adjacent layers through their empty gap, outside the statements.
      const mid=(ay+by)/2;
      path.setAttribute('d',`M${ax},${ay} C${ax},${mid} ${bx},${mid} ${bx},${by}`);
    }
    svg.append(path);
  }
}

document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();});});
$('#detail').addEventListener('close',()=>{if($('#detail').open)return;document.querySelectorAll('.node').forEach(b=>b.removeAttribute('aria-current'));if(byId.has(location.hash.slice(1))||toolLocations[location.hash.slice(1)])history.replaceState(null,'',location.pathname+location.search);opener?.focus({preventScroll:true});});
document.addEventListener('click',event=>{
  const a=event.target.closest('a.proof-link');if(!a||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();if($('#sources').open)$('#sources').close();openNode(a.hash.slice(1),true);
});
$('#source-button').addEventListener('click',()=>$('#sources').showModal());
window.addEventListener('popstate',()=>{const id=location.hash.slice(1);if(byId.has(id)||toolLocations[id])openNode(id);else $('#detail').close();});
async function start(){if(document.readyState==='loading')await new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));render();new ResizeObserver(draw).observe($('#layers'));await document.fonts.ready;draw();const id=location.hash.slice(1);if(byId.has(id)||toolLocations[id])openNode(id);}
start().catch(error=>{$('#layers').append(el('p','error','Unable to load the proof map. Please reload.'));console.error(error);});
