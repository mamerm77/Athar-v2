/* ATHAR library worker: fetch, cache, decode and search library chunks off the main thread. */
const MEM={};
async function chunk(p){ if(MEM[p]) return MEM[p];
  let r=null, c=null; try{ if(self.caches){ c=await caches.open('athar-lib-v1'); r=await c.match(p); } }catch(e){}
  if(!r){ r=await fetch(p); if(!r.ok) throw new Error('HTTP '+r.status); try{ c&&await c.put(p,r.clone()); }catch(e){} }
  const j=await r.json(); const bin=Uint8Array.from(atob(j.b),x=>x.charCodeAt(0));
  const txt=await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  return MEM[p]=JSON.parse(txt); }
const strip=s=>String(s).replace(/[ً-ٰٟۖ-ۭـ‏‎]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase();
onmessage=async e=>{ const {id,op,p,col,n,q}=e.data;
  try{ if(op==='chunk') postMessage({id,ok:await chunk(p)});
    else if(op==='search'){ const cs=await Promise.all([...Array(n)].map((_,i)=>chunk(`lib/hd/${col}/${i}.json`))); const qa=strip(q), ql=q.toLowerCase(), out=[];
      cs.forEach(c=>Object.keys(c).forEach(k=>c[k].forEach(r=>{ if(strip(r[1]).includes(qa)||String(r[2]).toLowerCase().includes(ql)||String(r[0])===q) out.push([k,r]); }))); postMessage({id,ok:out}); } }
  catch(err){ postMessage({id,err:String(err)}); } };
