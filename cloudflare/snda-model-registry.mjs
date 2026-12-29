// Registry data only. Preserve the upstream application and origin failover.
const data = {
  "revision": "2026-12-29.2",
  "add": {
    "openai": "GPT-6.2 Cyber (Daybreak Red early access)",
    "nvidia": "NVIDIA-Nemotron-Labs-Dory2.0-4B (BF16, GGUF, NVFP4)"
  },
  "extra": [
    [
      "redhatai",
      "Red Hat AI / RedHatAI",
      "Qwen4-35B-A3B-MoNE20 and Qwen4-35B-A3B-FP8-MoNE20, Qwen3.6-35B-A3B-FP8-MoNE20 and Qwen3.6-35B-A3B-NVFP4-MoNE20 (published derivatives of Alibaba Qwen)"
    ],
    [
      "everworld",
      "EverWorld",
      "EverWorld-Omni-1.0 Base and Turbo, including the v1.0.1 ComfyUI Creator Patch"
    ],
    [
      "dexmal",
      "Dexmal",
      "DM0.5 and DM1-Flash (robotics, including vLLM-Omni support for DM1-Flash)"
    ],
    [
      "leonidastgbu",
      "LeonidasTGBU",
      "Temple-Tiny-Spark-X25-4B-Complete and Temple-Tiny-Spark-X26-4B-Complete"
    ],
    [
      "akumaburn",
      "akumaburn",
      "Swift-Qwen4-35B-A3B-LiberShift-Basalt (independent Qwen derivative)"
    ]
  ],
  "sources": [
    "https://openai.com/index/introducing-gpt-6-2-cyber/",
    "https://developers.cloudflare.com/changelog/post/2026-12-14-deepseek-v4.1-flash-1214-workers-ai/",
    "https://github.com/dexmal/opendm",
    "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16",
    "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF",
    "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-NVFP4",
    "https://huggingface.co/EverWorld/EverWorld-Omni-1.0",
    "https://huggingface.co/LeonidasTGBU/Temple-Tiny-Spark-X25-4B-Complete",
    "https://huggingface.co/LeonidasTGBU/Temple-Tiny-Spark-X26-4B-Complete",
    "https://huggingface.co/akumaburn/Swift-Qwen4-35B-A3B-LiberShift-Basalt",
    "https://huggingface.co/RedHatAI/Qwen4-35B-A3B-MoNE20",
    "https://huggingface.co/RedHatAI/Qwen4-35B-A3B-FP8-MoNE20",
    "https://huggingface.co/RedHatAI/Qwen3.6-35B-A3B-FP8-MoNE20",
    "https://huggingface.co/RedHatAI/Qwen3.6-35B-A3B-NVFP4-MoNE20"
  ]
};

function refresh(js) {
  const marker = 'const intelligenceEntities = [';
  const start = js.indexOf(marker) + marker.length - 1;
  const end = js.indexOf('];', start) + 1;
  if (!js.includes(marker) || end <= start) return null;
  const rows = JSON.parse(js.slice(start, end));
  const ids = new Set(rows.map(r=>r.id));
  if (ids.size !== rows.length || !ids.has('cloudflare')) return null;
  for (const [id, names] of Object.entries(data.add)) {
    const row = rows.find(r=>r.id===id);
    if (!row) return null;
    if (!row.models.includes(names)) row.models = row.models.replace('PRESENT: ',()=> 'PRESENT: '+names+', ');
    if (!row.models.includes(names)) return null;
  }
  const cf = rows.find(r=>r.id==='cloudflare');
  cf.models = cf.models.replace('with 1017 scheduled to route to 1214 on 2026-12-28','with a 1017-to-1214 alias announced for 2026-12-28');
  for (const [id,parent,models] of data.extra) {
    if (!/^[a-z0-9-]+$/.test(id) || ids.has(id)) return null;
    ids.add(id);
    rows.push({id,parent,jurisdiction:'Jurisdiction unverified',models,checked:true});
  }
  if (rows.length>200 || rows.some(r=>[r.parent,r.models].some(v=>!v||v.length>8192||/[\x00-\x1f<>]/.test(v)))) return null;
  return js.slice(0,start)+JSON.stringify(rows,null,4)+js.slice(end);
}
export default {
  async fetch(req,env) {
    const url = new URL(req.url);
    const page = url.pathname==='/' || url.pathname==='/index.html';
    if((!page && url.pathname!=='/app.js')||!['GET','HEAD'].includes(req.method)) return env.ORIGIN.fetch(req);
    const headers = new Headers(req.headers);
    for (const key of ['if-none-match','if-modified-since','range','if-range']) headers.delete(key);
    headers.set('accept-encoding','identity');
    const upstream = await env.ORIGIN.fetch(new Request(req,{method:'GET',headers}));
    if(upstream.status!==200) return req.method==='HEAD'?new Response(null,upstream):upstream;
    const h = new Headers(upstream.headers);
    if(page){
      if(!/^text\/html\b/i.test(h.get('content-type')||'')) return req.method==='HEAD'?new Response(null,upstream):upstream;
      const html=await upstream.text();
      const revised=html.replace(/(<script\b[^>]*\bsrc=["']\/?app\.js)(["'])/i,(_,prefix,quote)=>prefix+'?registry='+encodeURIComponent(data.revision)+quote);
      for(const k of ['content-length','content-encoding','etag','last-modified','accept-ranges','content-md5','digest']) h.delete(k);
      h.set('cache-control','no-store');
      return new Response(req.method==='HEAD'?null:revised,{headers:h});
    }
    const js = await upstream.text();
    let result;
    try { result = refresh(js); } catch {}
    for (const k of ['content-length','content-encoding','etag','last-modified','accept-ranges','content-md5','digest']) h.delete(k);
    h.set('cache-control','no-store');
    h.set('x-snda-registry',result?data.revision:'upstream');
    if(result) h.set('content-type','application/javascript; charset=utf-8');
    return new Response(req.method==='HEAD'?null:(result||js),{headers:h});
  }
};
