const fs=require('fs');
const d=JSON.parse(fs.readFileSync('raw_fac.json','utf8'));
const r=d.data||d;
const cb=r.contentBlocks||{};

// Flatten an array of inline nodes -> {text, links:[{label,href}]}
function inline(nodes){
  let text=''; const links=[];
  for(const n of nodes||[]){
    if(n.type==='text'){
      text+=n.text;
      const lk=(n.marks||[]).find(m=>m.type==='link');
      if(lk&&lk.attrs&&lk.attrs.href) links.push({label:n.text.trim(),href:lk.attrs.href});
    } else if(n.type==='hardBreak'){ text+=' '; }
  }
  return {text:text.replace(/\s+/g,' ').trim(), links};
}
// Collect block-level items
function items(doc){
  const out=[]; if(!doc||!doc.content) return out;
  function walk(node){
    if(node.type==='paragraph'){ const o=inline(node.content); if(o.text) out.push(o); }
    else if(node.type==='bulletList'||node.type==='orderedList'){ for(const li of node.content||[]) walk(li); }
    else if(node.type==='listItem'){ const parts=[]; const links=[]; for(const c of node.content||[]){ const o=inline(c.content); if(o.text) parts.push(o.text); links.push(...o.links); } if(parts.join(' ').trim()) out.push({text:parts.join(' ').trim(),links}); }
  }
  for(const node of doc.content) walk(node);
  return out;
}
const result={};
for(const k of Object.keys(cb)){ if(!cb[k].enabled) continue; result[k]=items(cb[k].content); }
fs.writeFileSync('parsed_blocks.json', JSON.stringify(result,null,2));
for(const k of Object.keys(result)){ console.log('\n==== '+k+' ('+result[k].length+') ===='); result[k].slice(0,3).forEach((it,i)=>console.log((i+1)+'. '+it.text+(it.links.length?'  [links:'+it.links.map(l=>l.href).join(',')+']':''))); }
