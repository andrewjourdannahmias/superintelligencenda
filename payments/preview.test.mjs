import {assemblePackage} from './worker.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {webcrypto,createHash} from 'node:crypto';
import vm from 'node:vm';

const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
const controls = new Map();
function control(){
    const el={value:'',checked:false,handlers:{},textContent:'',classList:{add(){},remove(){}},
        append(){},appendChild(){},replaceChildren(){},setAttribute(){},querySelector:control,
        checkValidity(){return true;},addEventListener(name,fn){this.handlers[name]=fn;}};
    Object.defineProperty(el,'id',{set(value){controls.set(value,el);this.key=value;},get(){return this.key;}});
    return el;
}
for(const [,id] of read('index.html').matchAll(/ id="([^"]+)"/g)) control().id=id;
const get=id=>controls.get(id);
const document={getElementById:get,createElement:control,createTextNode:String,documentElement:control(),querySelectorAll:()=>[],addEventListener(){}};
let corrupt=true, redirects=0;
const browser=vm.createContext({document,crypto:webcrypto,TextEncoder,URLSearchParams,
    addEventListener(){},location:{hostname:'example.test',search:'',assign(){redirects++;}},
    setTimeout(){},clearTimeout(){},localStorage:{setItem(){},removeItem(){},getItem(){return null;}},
    async fetch(url,options){
        assert.ok(url.endsWith('/v1/orders'));
        const {draft,accepted,proof,terms}=JSON.parse(options.body);
        assert.equal(accepted,true);
        assert.equal(terms,'device-2026-12-25-v1');
        assert.equal(proof.split('.').length,3);
        const {hashes}=await assemblePackage(draft);
        if(corrupt)hashes[0]='mismatch';
        return Response.json({hashes,order_id:'example',access_token:'test',checkout_url:'https://example.test'});
    }
});
browser.window=browser;
vm.runInContext(read('mode-c.js'),browser);
vm.runInContext(read('app.js'),browser);
browser.btoa=btoa;
const profile=await webcrypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign','verify']);
browser.profileKey=async()=>profile;
browser.onload();
get('userNameInput').value='Demo';
get('userEmailInput').value='demo@example.org';
get('userDomicileSelect').value='Florida';
get('userNameInput').handlers.input();
for(const id of ['domesticText','domesticText','intlContractText','domesticText']){
    await browser.updateLiveCryptographicHash();
    const value=get(id).textContent;
    assert.equal(vm.runInContext('latestSha256Hash',browser),createHash('sha256').update(value).digest('hex'));
    assert.ok(value.includes('UNSIGNED TEMPLATE'));
    get('toggleModeQuickBtn').handlers.click();
}
const checkout=get('executeNdaBtn').handlers.click;
assert.doesNotMatch(read('index.html').match(/<input id="purchaseConsent"[^>]*>/)[0], /checked/i);
get('purchaseConsent').checked=true;
await checkout();
assert.equal(redirects,0);
corrupt=false;
await checkout();
assert.equal(redirects,1);
assert.equal(get('purchaseConsent').checked,false);
get('purchaseConsent').checked=true;
get('modeCardInternational').handlers.click();
await checkout();
assert.equal(redirects,1);
const details={intlCountry:'Singapore',intlDisclosingAddress:'Example',intlReceivingParty:'Example Receiver',intlReceivingAddress:'Example',intlReceivingEmail:'receiver@example.org',intlPurpose:'Private research',intlGoverningLaw:'Singapore',intlSeat:'Singapore',intlLanguage:'English',intlEffectiveDate:'2027-01-01'};
for(const [id,value] of Object.entries(details)) get(id).value=value;
await checkout();
assert.equal(redirects,2);
console.log('PASS: page initialization, mode-switch digests, mismatched checkout, domestic and international orders');
