import '../mode-c.js';
const SNDAModeC = globalThis.SNDAModeC;

export async function assemblePackage(draft) {
    const {us,international,providers,mode,version} = draft;
    const valid = value => typeof value === 'string' && value.length <= 8192 && !/[\x00-\x1f]/.test(value);
    const email = value => valid(value) && /^[^@\s]+@[^@\s]+$/.test(value);
    if (version !== SNDAModeC.version || !['omnibus','state','international'].includes(mode) ||
        !Array.isArray(providers) || !providers.length || providers.length>200 ||
        !providers.every(p=>valid(p.parent) && p.parent.trim() && valid(p.models)) ||
        !['name','email','org','receiver','purpose','effective','domicile'].every(k=>valid(us[k])) ||
        !us.name.trim() || !email(us.email) || (mode!=='international' && !us.domicile.trim()))
        throw new TypeError('Invalid draft');
    if (mode==='international' || Object.keys(international).length) {
        if (!['name','email','address','country','receiver','receiverEmail','receiverAddress','purpose','law','seat','language','effective']
                .every(k=>valid(international[k]) && international[k].trim()) ||
            !valid(international.org) || !valid(international.region) || typeof international.training!=='boolean' ||
            !email(international.receiverEmail) || international.name!==us.name || international.email!==us.email ||
            !SNDAModeC.laws.includes(international.law) || !SNDAModeC.seats.includes(international.seat))
            throw new TypeError('Invalid international particulars');
    }
    const documents = SNDAModeC.documentsFor(draft);
    const models = providers.map(e=>e.parent+' — '+e.models).join('\n');
    const batch = crypto.randomUUID();
    const generated = new Date().toISOString();
    const records = await Promise.all(documents.map(async ([code,value])=>({
        id:batch+'-'+code, bytes:new TextEncoder().encode(value).length,
        sha256:await hash(value)
    })));
    const manifest = JSON.stringify({generated,status:SNDAModeC.status,template:SNDAModeC.version,
        registry:SNDAModeC.registry,records,modelIndex:models});
    const result = ['SUPERINTELLIGENCENDA.COM — COMPLETE NDA DOCUMENT PACKAGE',
        'UTF-8 / LF. Each entry starts after a blank line. Hash exactly the recorded byte count. Payment and hashes do not prove assent.',
        'Manifest SHA-256: '+await hash(manifest),manifest].join('\n')+
        documents.map(([,value])=>'\n\n'+value).join('');
    if (new TextEncoder().encode(result).length>1500000) throw new Error('Package exceeds the order size limit. Shorten custom entries.');
    return {bundle:result, hashes:records.map(r=>r.sha256)};
}


const encoder = new TextEncoder();
const ORIGIN = 'https://www.superintelligencenda.com';
const PAYMENT_LINK = 'https://buy.stripe.com/eVq6oJefs4aRcxGf6OfYY00';
const PAYMENT_LINK_ID = 'plink_1UdUHCPLxF0ESp8cJlU9fYN5';
const MAX_BODY = 1800000;
const hex = bytes => [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2,'0')).join('');
const hash = async text => hex(await crypto.subtle.digest('SHA-256', encoder.encode(text)));
async function hmac(secret, message) {
  const key = await crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  return hex(await crypto.subtle.sign('HMAC',key,encoder.encode(message)));
}
async function signatureOK(raw, header, secret) {
  if (!secret || !header) return false;
  const fields = header.split(',').map(x => x.trim().split('='));
  const t = fields.find(x => x[0] === 't')?.[1];
  if (!/^\d+$/.test(t || '') || Math.abs(Date.now()/1000 - Number(t)) > 300) return false;
  const key = await crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['verify']);
  for (const [,sig] of fields.filter(x => x[0] === 'v1')) {
    if (!/^[a-f0-9]{64}$/i.test(sig || '')) continue;
    const bytes = Uint8Array.from(sig.match(/../g),h=>parseInt(h,16));
    if (await crypto.subtle.verify('HMAC',key,bytes,encoder.encode(t+'.'+raw))) return true;
  }
  return false;
}
async function boundedBody(request, maximum=MAX_BODY) {
  if (Number(request.headers.get('content-length') || 0) > maximum) throw new Error('body_too_large');
  const reader=request.body?.getReader();
  if (!reader) return '';
  const chunks=[]; let length=0;
  while (true) {
    const {value,done}=await reader.read(); if(done) break;
    length+=value.byteLength;
    if(length>maximum){await reader.cancel();throw new Error('body_too_large');}
    chunks.push(value);
  }
  const bytes=new Uint8Array(length);let offset=0;
  for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
  return new TextDecoder().decode(bytes);
}
function json(data,status=200) {
  return Response.json(data,{status,headers:{
    'Access-Control-Allow-Origin':ORIGIN,'Vary':'Origin','Cache-Control':'no-store',
    'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'
  }});
}
function bearer(request) {return request.headers.get('authorization')?.match(/^Bearer (.+)$/i)?.[1] || '';}
async function license(env,id,revision=0) {return 'snda_live_'+id.replaceAll('-','')+'.'+await hmac(env.TOKEN_SECRET,'license:'+id+(revision?':'+revision:''));}
async function orderForToken(env,id,token) {
  if(!/^[a-f0-9-]{36}$/.test(id) || !token) return null;
  return env.DB.prepare('SELECT * FROM orders WHERE id=? AND token_hash=?').bind(id,await hash(token)).first();
}

// New orders use version-8 IDs. A missing device record must never make a new order legacy.
const TERMS = 'device-2026-12-25-v1';
const seconds = () => Math.floor(Date.now()/1000);
const legacy = id => id[14]==='4';
function decode64(s) {
  return Uint8Array.from(atob(s), c=>c.charCodeAt(0));
}
async function validProof(env,key,path,binding,proof) {
  if(typeof key!=='string'||key.length!==88||typeof proof!=='string'||proof.length>160)return false;
  const [ts,nonce,sig,extra]=proof.split('.');
  if(extra!==undefined||!/^\d{10}$/.test(ts)||Math.abs(seconds()-Number(ts))>180||
     !/^[0-9a-f-]{36}$/.test(nonce)||sig?.length!==88)return false;
  try {
    const k=await crypto.subtle.importKey('raw',decode64(key),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
    const payload=['snda-v1',path,ts,nonce,await hash(binding)].join('\n');
    if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,decode64(sig),encoder.encode(payload)))return false;
  } catch { return false; }
  return (await env.DB.prepare('INSERT OR IGNORE INTO device_proofs VALUES(?,?)')
    .bind(nonce,seconds()+420).run()).meta.changes===1;
}
async function checkDevice(request,env,order) {
  if(legacy(order.id))return true;
  const d=await env.DB.prepare('SELECT public_key FROM licensed_devices WHERE order_id=?').bind(order.id).first();
  return !!d && validProof(env,d.public_key,new URL(request.url).pathname,bearer(request),
    request.headers.get('X-SNDA-Proof'));
}
async function transferDevice(request,env) {
  if(request.headers.get('origin')!==ORIGIN||!request.headers.get('content-type')?.includes('application/json'))
    return json({error:'invalid_transfer'},403);
  let body;
  try {body=JSON.parse(await boundedBody(request,2048));} catch {return json({error:'invalid_transfer'},400);}
  const {code,publicKey,proof}=body||{};
  const denied=()=>json({error:'invalid_or_expired_transfer'},403);
  if(typeof code!=='string'||!/^[a-f0-9]{64}$/.test(code))return denied();
  const digest=await hash(code);
  const d=await env.DB.prepare("SELECT d.order_id,d.revision,d.public_key FROM licensed_devices d JOIN orders o ON o.id=d.order_id WHERE d.approval_hash=? AND d.expires_at>? AND o.status='paid'")
    .bind(digest,seconds()).first();
  if(!d||d.public_key===publicKey||!await validProof(env,publicKey,'/v1/transfer',code,proof))return denied();
  const id=d.order_id,token=crypto.randomUUID()+crypto.randomUUID(),rev=d.revision+1;
  const th=await hash(token),kh=await hash(await license(env,id,rev));
  // Both updates run in one D1 transaction. The fresh token hash ties the second to this redemption.
  const now=seconds();
  const result=await env.DB.batch([
    env.DB.prepare("UPDATE orders SET token_hash=?,license_hash=? WHERE id=? AND status='paid' AND EXISTS (SELECT 1 FROM licensed_devices WHERE order_id=? AND approval_hash=? AND expires_at>? AND revision=?)")
      .bind(th,kh,id,id,digest,now,d.revision),
    env.DB.prepare("UPDATE licensed_devices SET public_key=?,revision=?,transferred_at=?,approval_hash=NULL,expires_at=NULL WHERE order_id=? AND approval_hash=? AND EXISTS (SELECT 1 FROM orders WHERE id=? AND token_hash=?)")
      .bind(publicKey,rev,now,id,digest,id,th)
  ]);
  if(!result.every(r=>r.meta.changes===1))return denied();
  return json({order_id:id,access_token:token,device:true});
}

async function createOrder(request,env) {
  if(request.headers.get('origin')!==ORIGIN) return json({error:'origin_not_allowed'},403);
  if(!request.headers.get('content-type')?.includes('application/json')) return json({error:'json_required'},415);
  const ip=await hmac(env.TOKEN_SECRET,request.headers.get('cf-connecting-ip') || 'unknown');
  const bucket=Math.floor(Date.now()/3600000);
  const rate=await env.DB.prepare('INSERT INTO rate_limits (bucket,key,count) VALUES (?,?,1) ON CONFLICT(bucket,key) DO UPDATE SET count=count+1 RETURNING count').bind(bucket,ip).first();
  if(rate.count>10) return json({error:'too_many_orders_try_later'},429);
  let body;try{body=JSON.parse(await boundedBody(request));}catch{return json({error:'invalid_or_oversized_order'},400);}
  if(body?.terms!==TERMS||body.accepted!==true)return json({error:'current_terms_required'},400);
  if(!await validProof(env,body.publicKey,'/v1/orders',JSON.stringify([TERMS,body.draft]),body.proof))
    return json({error:'registration_required'},403);
  let snapshot;
  try { snapshot=await assemblePackage(body.draft); }
  catch { return json({error:'invalid_document_draft'},400); }
  const id=crypto.randomUUID().replace(/^(.{14})4/,(_,prefix)=>prefix+'8'), token=crypto.randomUUID()+crypto.randomUUID();
  const key=await license(env,id);
  const accepted=seconds();
  await env.DB.batch([
    env.DB.prepare('INSERT INTO orders (id,token_hash,license_hash,bundle,created_at,status) VALUES (?,?,?,?,?,?)')
    .bind(id,await hash(token),await hash(key),snapshot.bundle,accepted,'pending'),
    env.DB.prepare('INSERT INTO licensed_devices(order_id,public_key,terms_version,accepted_at) VALUES (?,?,?,?)')
      .bind(id,body.publicKey,TERMS,accepted)
  ]);
  const checkout=new URL(PAYMENT_LINK);checkout.searchParams.set('client_reference_id',id);
  return json({order_id:id,device:true,access_token:token,checkout_url:checkout.href,hashes:snapshot.hashes},201);
}
async function webhook(request,env) {
  let raw;try{raw=await boundedBody(request,1500000);}catch{return json({error:'payload_too_large'},413);}
  if(!await signatureOK(raw,request.headers.get('stripe-signature'),env.STRIPE_WEBHOOK_SECRET))return json({error:'invalid_signature'},400);
  let event;try{event=JSON.parse(raw);}catch{return json({error:'invalid_json'},400);}
  if(!event.livemode)return json({received:true,ignored:'test_event'});
  const s=event.data?.object;
  if(!s)return json({error:'missing_object'},400);
  if(['checkout.session.completed','checkout.session.async_payment_succeeded'].includes(event.type)){
    if(s.payment_link!==PAYMENT_LINK_ID || s.payment_status!=='paid' || s.mode!=='payment' ||
       !(s.amount_total>0) || !(s.amount_subtotal>0) ||
       (s.currency==='usd' && s.amount_subtotal!==27500))return json({received:true,ignored:'not_a_paid_bundle'});
    const id=s.client_reference_id;
    if(!/^[a-f0-9-]{36}$/.test(id || ''))return json({received:true,ignored:'unlinked_checkout'});
    const intent=typeof s.payment_intent==='string'?s.payment_intent:s.payment_intent?.id;
    if(!intent)return json({error:'missing_payment_intent'},400);
    const result=await env.DB.prepare(`UPDATE orders SET
      status=CASE WHEN status='revoked' OR EXISTS(SELECT 1 FROM revoked_intents WHERE payment_intent=?) THEN 'revoked' ELSE 'paid' END,
      session_id=?,payment_intent=?,paid_at=COALESCE(paid_at,?),amount_paid=?,currency=?
      WHERE id=? AND (session_id IS NULL OR session_id=?)`)
      .bind(intent,s.id,intent,event.created,s.amount_total,s.currency,id,s.id).run();
    if(!result.meta.changes)return json({error:'order_not_found_or_already_linked'},409);
    console.log(JSON.stringify({event:'payment_verified',order_id:id}));
  }else if(['charge.refunded','charge.dispute.created'].includes(event.type)){
    const intent=typeof s.payment_intent==='string'?s.payment_intent:s.payment_intent?.id;
    if(intent)await env.DB.batch([
      env.DB.prepare('INSERT OR IGNORE INTO revoked_intents (payment_intent,created_at) VALUES (?,?)').bind(intent,event.created),
      env.DB.prepare("UPDATE orders SET status='revoked' WHERE payment_intent=?").bind(intent)
    ]);
  }else if(['checkout.session.async_payment_failed','checkout.session.expired'].includes(event.type)){
    if(s.payment_link===PAYMENT_LINK_ID)await env.DB.prepare("UPDATE orders SET status='failed' WHERE id=? AND status='pending'").bind(s.client_reference_id || '').run();
  }
  return json({received:true});
}
async function authenticatedOrder(request,env,id) {
  const order=await orderForToken(env,id,bearer(request));
  if(!order)return {error:json({error:'invalid_order_access'},401)};
  if(order.status!=='paid')return {error:json({error:'payment_not_verified',status:order.status},402)};
  return {order};
}
async function apiOrder(request,env) {
  const token=bearer(request);
  if(!token.startsWith('snda_live_') || token.length>200)return null;
  return env.DB.prepare("SELECT * FROM orders WHERE license_hash=? AND status='paid'").bind(await hash(token)).first();
}
function receipt(order) {return {
  order_id:order.id,paid_at:new Date(order.paid_at*1000).toISOString(),
  amount_paid:order.amount_paid,currency:order.currency.toUpperCase(),
  stripe_checkout_session:order.session_id,document_sha256:order.bundle_hash,
  scope:'SuperintelligenceNDA document access only',
  note:'Payment verification is not proof of third-party assent or legal enforceability.'
};}
async function bundleResponse(order) {
  order.bundle_hash=await hash(order.bundle);
  return new Response(order.bundle+'\n\nPAYMENT RECEIPT\n'+JSON.stringify(receipt(order),null,2),{headers:{
    'Content-Type':'text/plain; charset=utf-8',
    'Content-Disposition':'attachment; filename="SuperintelligenceNDA-Complete-Bundle.txt"',
    'Access-Control-Allow-Origin':ORIGIN,'Vary':'Origin','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'
  }});
}
export default {
  async fetch(request,env) {
    try{
      const url=new URL(request.url),path=url.pathname;
      if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{
        'Access-Control-Allow-Origin':ORIGIN,'Access-Control-Allow-Headers':'Authorization,Content-Type,X-SNDA-Proof',
        'Access-Control-Allow-Methods':'GET,POST,OPTIONS','Vary':'Origin','Access-Control-Max-Age':'600'}});
      if(path==='/health' && request.method==='GET')return json({service:'SuperintelligenceNDA delivery',status:'ok'});
      if(path==='/webhooks/stripe' && request.method==='POST')return await webhook(request,env);
      if(path==='/v1/transfer' && request.method==='POST')return await transferDevice(request,env);
      if(path==='/v1/orders' && request.method==='POST')return await createOrder(request,env);
      const match=path.match(/^\/v1\/orders\/([a-f0-9-]{36})(?:\/(bundle|credentials))?$/);
      if(match && request.method==='GET'){
        const [ ,id,action]=match;
        const order=await orderForToken(env,id,bearer(request));
        if(!order)return json({error:'invalid_order_access'},401);
        if(!await checkDevice(request,env,order))return json({error:'registered_device_required'},403);
        if(!action)return json({order_id:id,status:order.status});
        const access=await authenticatedOrder(request,env,id);if(access.error)return access.error;
        if(action==='bundle')return await bundleResponse(order);
        const revision=legacy(id)?0:(await env.DB.prepare('SELECT revision FROM licensed_devices WHERE order_id=?').bind(id).first()).revision;
        const apiKey=await license(env,id,revision);
        if(await hash(apiKey)!==order.license_hash)return json({error:'credentials_changed'},403);
        return json({api_key:apiKey,api_base:'https://api.superintelligencenda.com/v1',
          scope:['documents:read'],note:'This credential works only with SuperintelligenceNDA endpoints.'});
      }
      if(['/v1/me','/v1/documents/bundle'].includes(path) && request.method==='GET'){
        const order=await apiOrder(request,env);if(!order)return json({error:'invalid_or_revoked_api_key'},401);
        if(!await checkDevice(request,env,order))return json({error:'registered_device_required'},403);
        if(path==='/v1/documents/bundle')return bundleResponse(order);
        return json({order_id:order.id,scope:['documents:read'],service:'SuperintelligenceNDA',payment_verified:true});
      }
      return json({error:'not_found'},404);
    }catch(error){
      console.error(JSON.stringify({event:'request_failed',type:error?.name || 'Error'}));
      return json({error:'service_temporarily_unavailable'},503);
    }
  },
  async scheduled(event,env){
    const now=Math.floor(Date.now()/1000);
    await env.DB.batch([
      env.DB.prepare('DELETE FROM device_proofs WHERE expires_at<?').bind(now),
      env.DB.prepare('UPDATE licensed_devices SET approval_hash=NULL,expires_at=NULL WHERE expires_at<?').bind(now),
      env.DB.prepare("DELETE FROM orders WHERE status IN ('pending','failed') AND created_at<?").bind(now-30*86400),
      env.DB.prepare('DELETE FROM rate_limits WHERE bucket<?').bind(Math.floor(Date.now()/3600000)-48)
    ]);
  }
};
export {signatureOK,hash,hmac,license};
