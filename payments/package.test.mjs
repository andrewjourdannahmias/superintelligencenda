import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash,webcrypto} from 'node:crypto';
import {assemblePackage} from './worker.mjs';
import vm from 'node:vm';

const app = readFileSync(new URL('../app.js',import.meta.url),'utf8');
const fields = new Map();
const document = {getElementById(id){
    if(!fields.has(id)) fields.set(id,{value:'',checked:false,checkValidity:()=>true});
    return fields.get(id);
}};
const env = vm.createContext({document,window:{},crypto:webcrypto,TextEncoder});
vm.runInContext(readFileSync(new URL('../mode-c.js',import.meta.url),'utf8'),env);
env.SNDAModeC = env.window.SNDAModeC;
const segment = (a,b)=>app.slice(app.indexOf(a),app.indexOf(b,app.indexOf(a)));
vm.runInContext(segment('const US_STATES_LEGAL_DB','function getSelectedStateObj')+
    segment('async function computeSha256','let digestRevision')+
    segment('function generateOmnibusContractText','function triggerTextDownload')+
    'intelligenceEntities.forEach(e=>e.checked=true);',env);
const mode = env.SNDAModeC;
env.SNDAModeC = {...mode,packageDetails:()=>({})};
document.getElementById('userNameInput').value='Müller Example';
const hash = value => createHash('sha256').update(value).digest('hex');
document.getElementById('userEmailInput').value='test@example.org';
document.getElementById('userDomicileSelect').value='Florida';
const draft = env.orderDraft();
assert.equal(draft.providers.length,74);
await assert.rejects(assemblePackage({...draft,mode:'international'}));
await assert.rejects(assemblePackage({...draft,providers:[]}));
const {bundle,hashes} = await assemblePackage(draft);
assert.equal(hashes.length,52);
const [, , label, manifest] = bundle.split('\n');
assert.equal(label,'Manifest SHA-256: '+hash(manifest));
const {records} = JSON.parse(manifest);
assert.equal(new Set(records.map(r=>r.id)).size,52);
assert.equal(new Set(records.map(r=>r.sha256)).size,52);
const bytes = Buffer.from(bundle);
assert.ok(bytes.length<=1500000);
const expected = vm.runInContext('[SNDAModeC.text({providers:selectedProviders()}),generateOmnibusContractText(),...US_STATES_LEGAL_DB.map(generateSingleStateContractText)]',env);
let offset = bytes.indexOf(Buffer.from(manifest))+Buffer.byteLength(manifest);
for(const [i,entry] of records.entries()){
    assert.equal(bytes.subarray(offset,offset+2).toString(),'\n\n');
    offset+=2;
    const value=bytes.subarray(offset,offset+entry.bytes);
    assert.equal(hash(value),entry.sha256);
    assert.equal(hashes[i],entry.sha256);
    assert.equal(value.toString(),expected[i]);
    assert.ok(expected[i].includes(mode.status));
    assert.match(expected[i],/No model training/);
    assert.equal(expected[i].match(/^[IVX]+\. /gm).length,18);
    offset+=entry.bytes;
}
assert.equal(offset,bytes.length);
console.log('PASS: 52 exact templates plus manifest, all providers, '+bytes.length+' bytes');
