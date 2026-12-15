import {calculate,sample,csvText} from './tools.js';
const tabs=[...document.querySelectorAll('[role="tab"]')];
function activate(tab){
  for(const t of tabs){
    t.setAttribute('aria-selected',String(t===tab));
    t.tabIndex=t===tab?0:-1;
    document.getElementById(t.getAttribute('aria-controls')).hidden=t!==tab;
  }
}
tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>activate(tab));
  tab.addEventListener('keydown',e=>{
    const next={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
    if(next!=null){ e.preventDefault(); activate(tabs[next]); tabs[next].focus(); }
  });
});
const filter=document.querySelector('#filter');
filter?.addEventListener('input',()=>{
  let n=0;
  for(const card of document.querySelectorAll('[data-search]')){
    card.hidden=!filter.value.trim().toLowerCase().split(/\s+/).every(w=>card.dataset.search.includes(w));
    if(!card.hidden)n++;
  }
  const unit=filter.dataset.unit||'tools';
  document.querySelector('#matches').textContent=n?String(n)+' '+unit:'No matches. Try a shorter search.';
});
const timers=new WeakMap();
async function copy(button,value){
  const label=button.dataset.label??=button.textContent;
  try {
    await navigator.clipboard.writeText(value);
    button.textContent='Copied';
  } catch {
    const field=document.createElement('textarea');
    field.value=value;
    field.className='manual';
    button.after(field); field.focus(); field.select();
    if(document.execCommand('copy')) {field.remove();button.textContent='Copied';button.focus();}
    else {button.textContent='Select and copy';field.onblur=()=>field.remove();}
  }
  clearTimeout(timers.get(button));
  timers.set(button,setTimeout(()=>button.textContent=label,1800));
}
document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',()=>copy(button,document.getElementById(button.dataset.copy).textContent)));
const form=document.querySelector('[data-calculator]');
if(form){
  form.dataset.ready='true';
  const id=form.dataset.calculator;
  const out=document.querySelector('#results'),status=document.querySelector('#status'),actions=document.querySelector('#exports');
  const element=(tag,content)=>{
    const node=document.createElement(tag); if(content!=null)node.textContent=content; return node;
  };
  let current;
  function update(){
    out.replaceChildren(); actions.hidden=true; current=null;
    try{
      current=calculate(id,Object.fromEntries(new FormData(form)));
      status.textContent=current.summary;
      if(current.md) out.append(element('pre',current.md));
      if(!current.json && current.rows.length){
        const wrap=element('div'),table=element('table');
        wrap.className='scroll'; wrap.tabIndex=0;
        const head=table.createTHead().insertRow(),body=table.createTBody();
        for(const label of current.headers)head.append(element('th',label));
        for(const row of current.rows.slice(0,200)){
          const tr=body.insertRow();
          for(const value of row)tr.append(element('td',value));
        }
        wrap.append(table);out.append(wrap);
        if(current.rows.length>200)out.append(element('div','Showing 200 rows. CSV includes all '+current.rows.length+'.'));
      }
      actions.hidden=!current.rows.length;
    } catch(error){status.textContent=error.message;}
  }
  form.addEventListener('input',update);
  form.addEventListener('submit',e=>{e.preventDefault();update();});
  document.querySelector('#sample').addEventListener('click',()=>{
    const defaults={...sample(id)};
    if(form.dataset.defaultMarket)defaults.market=form.dataset.defaultMarket;
    for(const [k,v] of Object.entries(defaults))form.elements.namedItem(k).value=v;
    update();
  });
  actions.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
    if(!current)return;
    const kind=button.dataset.format;
    const value=kind==='json'?JSON.stringify(current.json,null,2):kind==='md'?current.md:csvText(current);
    if(!button.hasAttribute('data-download'))return copy(button,value);
    const link=element('a');
    link.download='beyibo-'+id+'.'+kind;
    link.href=URL.createObjectURL(new Blob([value],{type:kind==='csv'?'text/csv;charset=utf-8':'application/json'}));
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),5000);
  }));
  update();
}
