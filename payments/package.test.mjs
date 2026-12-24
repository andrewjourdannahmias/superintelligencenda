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

const al = mode.states.find(state=>state.code==='AL');
assert.match(al.limitation,/State trade secrets only .*2 years/);
assert.match(al.venue,/6-3-2 and 6-3-7/);
for (const [i, text] of expected.entries()) {
    const covered = i===1 || text.startsWith('STATE OF ALABAMA (AL)');
    assert.equal(text.includes(al.rider),covered);
    if (!covered) continue;
    for (const term of ['8-27-2','8-27-3','8-27-4(a)(3)','8-27-5','8-27-6','6-2-34(9)',
        '1836(d)','8-1A-3','8-1-191','reasonable diligence','six years from breach'])
        assert.ok(text.includes(term),term);
}

const ak = mode.states.find(state=>state.code==='AK');
assert.match(ak.limitation,/State trade secrets only .*3 years/);
assert.match(ak.venue,/Alaska Civil Rule 3/);
for (const [i, text] of expected.entries()) {
    const covered = i===1 || text.startsWith('STATE OF ALASKA (AK)');
    assert.equal(text.includes(ak.rider),covered);
    if (!covered) continue;
    for (const term of ['45.50.940','45.50.925','Continuing misappropriation is one claim',
        '09.10.053','three years from breach','45.50.930','45.50.910','45.50.915',
        '45.50.920','Rule 82','09.80.020','09.80.060','39.90.110'])
        assert.ok(text.includes(term),term);
}

const az = mode.states.find(state=>state.code==='AZ');
assert.match(az.limitation,/State trade secrets only .*3 years/);
assert.match(az.venue,/12-401/);
assert.match(az.eSignStatute,/44-7001 to 44-7061/);
for (const [i, text] of expected.entries()) {
    const covered = i===1 || text.startsWith('STATE OF ARIZONA (AZ)');
    assert.equal(text.includes(az.rider),covered);
    if (!covered) continue;
    for (const term of ['44-401','44-402','44-403','44-404','44-405','44-406','44-407',
        'Continuing misappropriation is one claim','12-541(3)','one year','12-548',
        '44-7008','save and print immediately','44-7009','44-7014','23-1501(A)(3)(c)(ii)'])
        assert.ok(az.rider.includes(term),term);
}

const ar = mode.states.find(state=>state.code==='AR');
assert.match(ar.limitation,/State trade secrets only .*3 years/);
assert.match(ar.venue,/16-60-101/);
assert.match(ar.eSignStatute,/25-32-101 to 25-32-122/);
assert.doesNotMatch(ar.rider,/twice|exemplary damages|double damages/i);
for (const term of ['4-75-601','4-75-602','4-75-603','4-75-604','4-75-605','4-75-606','4-75-607',
    'Continuing misappropriation is one claim','16-56-111','five-year period','without double counting',
    '25-32-108','save and print immediately','25-32-109','25-32-114','21-1-603'])
    assert.ok(ar.rider.includes(term),term);
const arkansasDocs = expected.filter(text=>text.includes(ar.rider));
assert.equal(arkansasDocs.length,2);
assert.equal(arkansasDocs[0],expected[1]);
assert.match(arkansasDocs[1],/^STATE OF ARKANSAS \(AR\)/);

const ca = mode.states.find(state=>state.code==='CA');
assert.match(ca.limitation,/State trade secrets only .*3 years/);
assert.match(ca.venue,/395 and 395\.5/);
for (const term of ['3426.1','3426.2','3426.3','3426.4','3426.5','3426.6','3426.7',
    'Continuing misappropriation is one claim','four years','two years','2019.210',
    'reasonable particularity','1633.8','save and print immediately','12964.5','16600'])
    assert.ok(ca.rider.includes(term),term);
const california = expected.find(text=>text.startsWith('STATE OF CALIFORNIA (CA)'));
assert.ok(california);
for (const text of expected) {
    const covered = text===expected[1] || text===california;
    assert.equal(text.includes(ca.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['California workplace protections','workplace harassment, discrimination',
        'wages and working conditions','general skills and experience','Labor Code § 2870',
        '§ 2872','Labor Code § 925'])
        assert.equal(articles.includes(term),covered,term);
}

const co = mode.states.find(state=>state.code==='CO');
assert.match(co.limitation,/State trade secrets only .*3 years/);
assert.match(co.venue,/98\(c\)/);
for (const term of ['7-74-102','7-74-103','7-74-104','7-74-105','7-74-106','7-74-107','7-74-108',
    'Continuing misappropriation is one claim','13-80-108(6)','13-80-103.5','24-71.3-108',
    'up to the amount awarded under subsection (1)','24-34-407','8-2-113(3)(b)'])
    assert.ok(co.rider.includes(term),term);
assert.doesNotMatch(co.rider,/twice|double damages/i);
const colorado = expected.find(text=>text.startsWith('STATE OF COLORADO (CO)'));
assert.ok(colorado);
for (const text of expected) {
    const covered = text===expected[1] || text===colorado;
    assert.equal(text.includes(co.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Colorado worker protections','general training','readily ascertainable by the public',
        'Colorado workplace disclosures','prospective employees','wage discussions','8-2-113(6)'])
        assert.equal(articles.includes(term),covered,term);
}

const ct = mode.states.find(state=>state.code==='CT');
assert.match(ct.limitation,/State trade secrets only .*3 years.*35-56/);
assert.match(ct.venue,/51-345/);
for (const term of ['35-51','35-52','35-53(b)','35-54','35-55','35-56','35-57','Dur-A-Flex',
    'Continuing misappropriation is one claim','six years from accrual','52-576','52-581',
    'up to twice the subsection (a) award','1-273','1-284','nonwaivable presumption'])
    assert.ok(ct.rider.includes(term),term);
const connecticut = expected.find(text=>text.startsWith('STATE OF CONNECTICUT (CT)'));
assert.ok(connecticut);
for (const text of expected) {
    const covered = text===expected[1] || text===connecticut;
    assert.equal(text.includes(ct.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Connecticut employee protections','ask about coworkers’ wages',
        'wages voluntarily shared','31-40z','through a representative, or for participation requested by a public body','31-51m'])
        assert.equal(articles.includes(term),covered,term);
}

const de = mode.states.find(state=>state.code==='DE');
assert.match(de.limitation,/State trade secrets only .*3 years.*2006/);
assert.match(de.venue,/341, 342 and 5102/);
for (const term of ['2001','2002','2003(b)','2004','2005','2006','2007','preserves contractual remedies',
    'Continuing misappropriation is one claim','three years from breach','8106(c)','$100,000',
    '20-year ceiling from accrual','No extension is made here','8121','up to twice the subsection (a) award',
    '12A-108','12A-117','1-301 and 2708'])
    assert.ok(de.rider.includes(term),term);
const delaware = expected.find(text=>text.startsWith('STATE OF DELAWARE (DE)'));
assert.ok(delaware);
for (const text of expected) {
    const covered = text===expected[1] || text===delaware;
    assert.equal(text.includes(de.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Delaware employee protections','711(j)','1702 and 1703','independent contractors under § 1702','imminent reports, participation or requests to participate',
        '12A-117','exclusive only if the parties expressly say so','unreasonable and unjust forum choice'])
        assert.equal(articles.includes(term),covered,term);
}

const fl = mode.states.find(state=>state.code==='FL');
assert.match(fl.limitation,/State trade secrets only .*3 years.*688\.007/);
assert.match(fl.venue,/47\.011 and 47\.051/);
for (const term of ['688.002','688.003','688.004(2)','688.005','688.006','688.007','688.008',
    'Continuing misappropriation is one claim','five years from accrual','95.11(2)(b)','95.031(1)',
    'up to twice the subsection (1) award','542.335','542.45','448.102(1)','448.102(3)',
    'would violate the law if carried out','Neither completion nor a prior adjudication','668.50','printing and storage'])
    assert.ok(fl.rider.includes(term),term);
assert.doesNotMatch(fl.rider,/actual violation must be established/i);
const florida = expected.find(text=>text.startsWith('STATE OF FLORIDA (FL)'));
assert.ok(florida);
for (const text of expected) {
    const covered = text===expected[1] || text===florida;
    assert.equal(text.includes(fl.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Florida public hazards and reporting','69.081','Trade secrets unrelated to public hazards',
        '448.101–448.103','no term shortens the statutory time','95.03'])
        assert.equal(articles.includes(term),covered,term);
}

const ga = mode.states.find(state=>state.code==='GA');
assert.match(ga.limitation,/State trade secrets only .*5 years.*10-1-766/);
assert.match(ga.venue,/14-2-510/);
for (const term of ['10-1-761','10-1-762','10-1-763','10-1-764','10-1-765','10-1-766','10-1-767',
    'reverse engineering','one claim against that person','each downstream recipient separately',
    'six years','9-3-24','9-3-25','Only if neither damages nor unjust enrichment',
    'preponderance','up to twice the subsection (a) award','10-12-8','10-12-14'])
    assert.ok(ga.rider.includes(term),term);
const georgia = expected.find(text=>text.startsWith('STATE OF GEORGIA (GA)'));
assert.ok(georgia);
for (const text of expected) {
    const covered = text===expected[1] || text===georgia;
    assert.equal(text.includes(ga.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Georgia disclosures','9-11-63','9-3-33.1','related facts, to any other person',
        '45-1-4(d)(4)','Georgia confidentiality limits','13-8-53','does not extend any agreed period'])
        assert.equal(articles.includes(term),covered,term);
}

const hi = mode.states.find(state=>state.code==='HI');
assert.match(hi.limitation,/State trade secrets only .*3 years.*482B-7/);
assert.match(hi.venue,/603-36\(5\)/);
for (const term of ['482B-2','482B-3','482B-4(b)','482B-5','482B-6','482B-7','482B-8',
    'Continuing misappropriation is one claim','six years from accrual','657-1',
    'up to twice the subsection (a) award','378-63','two years from the alleged violation',
    '489E-8','489E-14'])
    assert.ok(hi.rider.includes(term),term);
const hawaii = expected.find(text=>text.startsWith('STATE OF HAWAII (HI)'));
assert.ok(hawaii);
for (const text of expected) {
    const covered = text===expected[1] || text===hawaii;
    assert.equal(text.includes(hi.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Hawaii employment limits','480-4(c)(4)','without undue hardship',
        'Hawaii workplace disclosures','378-2.2(c)','624-25.5','378-2.3(b)',
        'imminent reports to an employer or public body','through a representative, about actual or suspected violations',
        'covered government contracts','378-62 and 378-66'])
        assert.equal(articles.includes(term),covered,term);
}

const idahoState = mode.states.find(state=>state.code==='ID');
assert.match(idahoState.limitation,/State trade secrets only .*3 years.*48-805/);
assert.match(idahoState.venue,/5-404/);
for (const term of ['48-801(4)','prominent copyright notice','48-802','48-803(2)','48-804','48-805','48-806',
    'Continuing misappropriation is one claim','five years for written contracts','four years for contracts',
    '5-216','5-217','up to twice the subsection (1) award','12-120(3)','180 days','6-2105',
    '28-50-108','28-50-114','44-2704'])
    assert.ok(idahoState.rider.includes(term),term);
const idaho = expected.find(text=>text.startsWith('STATE OF IDAHO (ID)'));
assert.ok(idaho);
for (const text of expected) {
    const covered = text===expected[1] || text===idaho;
    assert.equal(text.includes(idahoState.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Idaho public records','74-107(1)','74-112','Idaho public employees',
        '6-2104','6-2108','29-110','enforcement of contractual rights in Idaho tribunals',
        'shortens the time for enforcement','arbitration outside Idaho'])
        assert.equal(articles.includes(term),covered,term);
}

const il = mode.states.find(state=>state.code==='IL');
assert.match(il.limitation,/State trade secrets only .*5 years.*1065\/7/);
assert.match(il.venue,/2-101 and 5\/2-102/);
for (const term of ['1065/2','1065/3','1065/5','1065/7','Reverse engineering','Continuing misappropriation is one claim',
    'ten years','13-206','13-205','overriding public interest','Only if neither damages nor unjust enrichment',
    'preponderance','up to twice the subsection (a) award','separate consideration','815 ILCS 333/3','printing and storage'])
    assert.ok(il.rider.includes(term),term);
const illinois = expected.find(text=>text.startsWith('STATE OF ILLINOIS (IL)'));
assert.ok(illinois);
for (const text of expected) {
    const covered = text===expected[1] || text===illinois;
    assert.equal(text.includes(il.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Illinois workplace disclosures','including covered nonemployees','concerted activity about work-related issues',
        '96/1-20','96/1-45','allegations made by others','protected testimony','112/10(b)','740 ILCS 174/10','96/1-25',
        'no waiver, mandatory arbitration or shortened filing period','litigate those claims outside Illinois'])
        assert.equal(articles.includes(term),covered,term);
}

const indianaState = mode.states.find(state=>state.code==='IN');
assert.match(indianaState.limitation,/State trade secrets only .*3 years.*24-2-3-7/);
assert.match(indianaState.venue,/Trial Rule 75\(A\)/);
for (const term of ['24-2-3-1(c)','24-2-3-2','24-2-3-3','24-2-3-4(a)','24-2-3-5','24-2-3-6',
    'Continuing misappropriation is one claim','ten years','six-year periods','34-11-2-11','34-11-2-9',
    '34-11-2-7','34-11-2-1','neither damages nor unjust enrichment can be proved',
    'up to twice the subsection (a) award under subsection (c)','26-2-8-107','26-2-8-114'])
    assert.ok(indianaState.rider.includes(term),term);
const indiana = expected.find(text=>text.startsWith('STATE OF INDIANA (IN)'));
assert.ok(indiana);
for (const text of expected) {
    const covered = text===expected[1] || text===indiana;
    assert.equal(text.includes(indianaState.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Indiana public records','5-14-3-4(a)(4)','5-14-3-6','Indiana protected reports',
        '4-15-10-4','22-5-3-3','employer-first rule','Indiana electronic delivery',
        '26-2-8-107','print and download electronic records'])
        assert.equal(articles.includes(term),covered,term);
}

const ia = mode.states.find(state=>state.code==='IA');
assert.match(ia.limitation,/State trade secrets only .*3 years.*550\.8/);
assert.match(ia.venue,/616\.7, 616\.14 and 616\.17/);
assert.match(ia.eSignStatute,/554D\.101 to 554D\.124/);
assert.doesNotMatch(ia.eSignStatute,/554D\.125/);
for (const term of ['550.2','550.3','550.4(2)','550.5','550.6','550.7','550.8',
    'express or implied owner consent','complete defense for that disclosure',
    'Continuing misappropriation is one claim','ten years','five years','614.1(5)(a)','614.1(4)',
    'up to twice the subsection 1 award','554D.110','554D.117'])
    assert.ok(ia.rider.includes(term),term);
const iowa = expected.find(text=>text.startsWith('STATE OF IOWA (IA)'));
assert.ok(iowa);
for (const text of expected) {
    const covered = text===expected[1] || text===iowa;
    assert.equal(text.includes(ia.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Iowa employment limits','prejudicing the public interest','Iowa public records and reporting',
        '22.7(3)','22.13A','70A.28 and 70A.29','Iowa computer information agreements',
        '554D.125','principal place of business in Iowa','Iowa law then governs interpretation'])
        assert.equal(articles.includes(term),covered,term);
}

const ks = mode.states.find(state=>state.code==='KS');
assert.match(ks.limitation,/State trade secrets only .*3 years.*60-3325/);
assert.match(ks.venue,/60-603 to 60-605/);
for (const term of ['60-3320','60-3321','60-3322(b)','60-3323','60-3324','60-3325','60-3326','60-3330',
    'Continuing misappropriation is one claim','five years','unwritten contracts three years','60-511','60-512',
    'up to twice the subsection (a) award','90-day procedures','50-163','16-1608','16-1615'])
    assert.ok(ks.rider.includes(term),term);
const kansas = expected.find(text=>text.startsWith('STATE OF KANSAS (KS)'));
assert.ok(kansas);
for (const text of expected) {
    const covered = text===expected[1] || text===kansas;
    assert.equal(text.includes(ks.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Kansas employee inventions','output transfer above excludes employee invention rights','44-130','written notice when making that agreement',
        'Kansas protected reports','75-2973','without prior supervisory notice or approval',
        'Kansas public records','45-221(d)'])
        assert.equal(articles.includes(term),covered,term);
}

const ky = mode.states.find(state=>state.code==='KY');
assert.match(ky.limitation,/State trade secrets only .*3 years.*365\.890/);
assert.match(ky.venue,/452\.450.*452\.480/);
for (const term of ['365.880','365.882','365.884','365.886','365.888','365.890','365.892',
    'Continuing misappropriation is one claim','twice the subsection (1) award','after July 15, 2014',
    'ten years','fifteen years','five years','90 days','369.108(3)'])
    assert.ok(ky.rider.includes(term),term);
const kentucky = expected.find(text=>text.startsWith('STATE OF KENTUCKY (KY)'));
assert.ok(kentucky);
for (const text of expected) {
    const covered = text===expected[1] || text===kentucky;
    assert.equal(text.includes(ky.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Kentucky schools','160.148','public charter school must not enter','misconduct involving a minor or student',
        'Kentucky protected reports','61.102(3)','Kentucky public records','61.878(1)(c)',
        'Kentucky employment','336.700','Kentucky electronic delivery','print and store upon receipt'])
        assert.equal(articles.includes(term),covered,term);
}

const la = mode.states.find(state=>state.code==='LA');
assert.match(la.limitation,/State trade secrets only .*3 years.*reasonable diligence.*51:1436/);
assert.match(la.venue,/parish.*42 and 76\.1/);
for (const term of ['51:1431','51:1432','51:1433','51:1434','51:1435','51:1436','51:1437',
    'Continuing misappropriation is one claim','nonduplicative unjust enrichment','no exemplary damages multiplier',
    'independent of misappropriation','ten years','3499','9:2608(C)'])
    assert.ok(la.rider.includes(term),term);
const louisiana = expected.find(text=>text.startsWith('STATE OF LOUISIANA (LA)'));
assert.ok(louisiana);
for (const text of expected) {
    const covered = text===expected[1] || text===louisiana;
    assert.equal(text.includes(la.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Louisiana competition','9:2717.3','hostile work environment or sexual harassment',
        '23:967','42:1169','44:3.2(D)(1)','DOCUMENT CONTAINS CONFIDENTIAL PROPRIETARY OR TRADE SECRET INFORMATION',
        '23:921(A)(2)','ratifies the respective choice after the incident','Louisiana forum and prescription',
        'art. 3471','Louisiana electronic delivery','9:2608'])
        assert.equal(articles.includes(term),covered,term);
}

const me = mode.states.find(state=>state.code==='ME');
assert.match(me.limitation,/State trade secrets only .*4 years.*reasonable diligence.*1547/);
assert.match(me.venue,/county.*14 M\.R\.S\. § 501/);
for (const term of ['1542','1543','1544','1545','1546','1547','1548','twice the subsection 1 award',
    'Continuing misappropriation is one claim','six years from accrual','14 M.R.S. § 752','9408(3)'])
    assert.ok(me.rider.includes(term),term);
const maine = expected.find(text=>text.startsWith('STATE OF MAINE (ME)'));
assert.ok(maine);
for (const text of expected) {
    const covered = text===expected[1] || text===maine;
    assert.equal(text.includes(me.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Maine employment mobility','599-A and 599-B','599-C','employees, interns and applicants',
        'unlawful employment discrimination in the workplace or at work-related events','Maine protected activity','26 M.R.S. § 628','§ 833(2)','specific reason to believe internal reporting',
        'Maine electronic delivery','9405 and 9408'])
        assert.equal(articles.includes(term),covered,term);
}

const md = mode.states.find(state=>state.code==='MD');
assert.match(md.limitation,/State trade secrets only .*3 years.*reasonable diligence.*11-1206/);
assert.match(md.venue,/6-201 to 6-203/);
for (const term of ['11-1201','11-1202','11-1203','11-1204','11-1205','11-1206','11-1207',
    'twice the subsection (a) award','Continuing misappropriation is one claim','three years from accrual',
    'contracts under seal','5-101 and 5-102','21-107(c)'])
    assert.ok(md.rider.includes(term),term);
const maryland = expected.find(text=>text.startsWith('STATE OF MARYLAND (MD)'));
assert.ok(maryland);
for (const text of expected) {
    const covered = text===expected[1] || text===maryland;
    assert.equal(text.includes(md.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Maryland employment mobility','3-716','job change alone','Maryland employee rights','3-715',
        '3-304.1','Maryland public records','4-335','MARYLAND — OPTIONAL SEPARATE CONSENT',
        '21-104','Disclosing Party consent signature and date','Receiving Party consent signature and date',
        '21-102(b)(3)','22-112'])
        assert.equal(articles.includes(term),covered,term);
}

const ma = mode.states.find(state=>state.code==='MA');
assert.match(ma.limitation,/State trade secrets only .*3 years.*reasonable diligence.*42E/);
assert.match(ma.venue,/223, §§ 1 and 8/);
for (const term of ['42A','42B','42C','42D','42E','42F','twice the subsection (a) award',
    'before related discovery','Continuing disclosure or use is one claim','six years','twenty years','§ 8(c)'])
    assert.ok(ma.rider.includes(term),term);
const massachusetts = expected.find(text=>text.startsWith('STATE OF MASSACHUSETTS (MA)'));
assert.ok(massachusetts);
for (const text of expected) {
    const covered = text===expected[1] || text===massachusetts;
    assert.equal(text.includes(ma.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Massachusetts employment mobility','§ 24L','Massachusetts reverse engineering',
        'properly accessed materials','Massachusetts wage rights','§ 105A','Massachusetts whistleblowing',
        '§ 185(c)(2)','Massachusetts contract remedies','§ 42F(b)(1)','considering the contract terms and circumstances',
        'Massachusetts electronic delivery','M.G.L. c. 110G'])
        assert.equal(articles.includes(term),covered,term);
}

const mi = mode.states.find(state=>state.code==='MI');
assert.match(mi.limitation,/State trade secrets only .*3 years.*reasonable diligence.*445\.1907/);
assert.match(mi.venue,/600\.1621 and 600\.1629/);
for (const term of ['445.1902','445.1903','445.1904','445.1905','445.1906','445.1907','445.1908',
    'nonduplicative unjust enrichment','Continuing misappropriation is one claim','six years','600.5807(9)',
    '90-day period','15.363','450.838(3)'])
    assert.ok(mi.rider.includes(term),term);
const michigan = expected.find(text=>text.startsWith('STATE OF MICHIGAN (MI)'));
assert.ok(michigan);
for (const text of expected) {
    const covered = text===expected[1] || text===michigan;
    assert.equal(text.includes(mi.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Michigan employment mobility','445.774a','Michigan wage disclosures','408.483a',
        'Michigan protected reports','being about to report','employee knows the report is false',
        'Michigan public records','15.243(1)(f)','15.244','445.1904 supplies no exemplary damages multiplier',
        'Michigan electronic delivery','450.835 and 450.838'])
        assert.equal(articles.includes(term),covered,term);
}

const mn = mode.states.find(state=>state.code==='MN');
assert.match(mn.limitation,/State trade secrets only .*3 years.*reasonable diligence.*325C\.06/);
assert.match(mn.venue,/542\.09.*181\.988/);
for (const term of ['325C.01','325C.02','325C.03','325C.04','325C.05','325C.06','325C.07',
    'Lack of express notice alone','twice the paragraph (a) award','Continuing misappropriation is one claim',
    'six years','541.05','325L.08(c)'])
    assert.ok(mn.rider.includes(term),term);
const minnesota = expected.find(text=>text.startsWith('STATE OF MINNESOTA (MN)'));
assert.ok(minnesota);
for (const text of expected) {
    const covered = text===expected[1] || text===minnesota;
    assert.equal(text.includes(mn.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Minnesota employment mobility','181.9881','Minnesota employee inventions','181.78','statutory written notice at the time of contracting',
        'Minnesota wage rights','181.172','Minnesota protected reports','181.932','Minnesota government data',
        'Minnesota employment claims','181.988 only','Minnesota forum','adjudicated in Minnesota under Minnesota law',
        'Minnesota electronic delivery','325L.08'])
        assert.equal(articles.includes(term),covered,term);
}

const ms = mode.states.find(state=>state.code==='MS');
assert.match(ms.limitation,/State trade secrets only .*3 years.*reasonable diligence.*75-26-13/);
assert.match(ms.venue,/circuit court.*11-11-3/);
for (const term of ['75-26-3','75-26-5','75-26-7','75-26-9','75-26-11','75-26-13','75-26-15',
    'Continuing misappropriation is one claim','unwritten employment contracts generally have one year',
    '15-1-49','15-1-29','75-12-15(c)'])
    assert.ok(ms.rider.includes(term),term);
const mississippi = expected.find(text=>text.startsWith('STATE OF MISSISSIPPI (MS)'));
assert.ok(mississippi);
for (const text of expected) {
    const covered = text===expected[1] || text===mississippi;
    assert.equal(text.includes(ms.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Mississippi reverse engineering','Mississippi public employees','25-9-171',
        'Mississippi public records','25-61-9','within 21 days after notice','petitions chancery court',
        'Mississippi exemplary damages','75-26-7(2)','Mississippi filing periods','§ 15-1-5 applies',
        'Mississippi electronic delivery','75-12-15'])
        assert.equal(articles.includes(term),covered,term);
}

const mo = mode.states.find(state=>state.code==='MO');
assert.match(mo.limitation,/State trade secrets only .*5 years.*reasonable diligence.*417\.461/);
assert.match(mo.venue,/first injury.*508\.010/);
for (const term of ['417.453','417.455','417.457','417.459','417.461','417.463',
    'Continuing misappropriation is one claim','five years','516.120','ten-year rule','516.110(1)',
    '516.100','432.235.3'])
    assert.ok(mo.rider.includes(term),term);
const missouri = expected.find(text=>text.startsWith('STATE OF MISSOURI (MO)'));
assert.ok(missouri);
for (const text of expected) {
    const covered = text===expected[1] || text===missouri;
    assert.equal(text.includes(mo.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Missouri protected employees','285.575','Missouri public employees','105.055',
        'Missouri public records','610.021(15)','610.024','Missouri punitive damages','417.457.2',
        'reckless indifference to others’ rights','510.261','Missouri filing periods','431.030',
        'Missouri electronic delivery','432.220 and 432.235'])
        assert.equal(articles.includes(term),covered,term);
}

const mt = mode.states.find(state=>state.code==='MT');
assert.match(mt.limitation,/State trade secrets only .*3 years.*reasonable diligence.*30-14-407/);
assert.match(mt.venue,/25-2-121 and 25-2-122/);
for (const term of ['30-14-402','30-14-403','30-14-404','30-14-405','30-14-406','30-14-407','30-14-408',
    'Continuing misappropriation is one claim','27-2-202','filed on or after October 1, 2025',
    'six years','five years','30-18-107(3)'])
    assert.ok(mt.rider.includes(term),term);
const montana = expected.find(text=>text.startsWith('STATE OF MONTANA (MT)'));
assert.ok(montana);
for (const text of expected) {
    const covered = text===expected[1] || text===montana;
    assert.equal(text.includes(mt.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Montana lawful work','28-2-703','Montana protected activity','39-2-904','39-2-911',
        'Montana public information','2-6-1003','Montana exemplary damages','30-14-404(2)',
        'Montana enforcement','28-2-708','Montana electronic delivery','30-18-107'])
        assert.equal(articles.includes(term),covered,term);
}

const ne = mode.states.find(state=>state.code==='NE');
assert.match(ne.limitation,/State trade secrets only .*4 years.*reasonable diligence.*87-506/);
assert.match(ne.venue,/transaction.*25-403\.01/);
for (const term of ['87-502','87-503','87-504','87-505','87-506','87-507','does not constitute abandonment',
    'Continuing misappropriation is one claim','five years','25-205','four years','25-206','86-635(3)'])
    assert.ok(ne.rider.includes(term),term);
const nebraska = expected.find(text=>text.startsWith('STATE OF NEBRASKA (NE)'));
assert.ok(nebraska);
for (const text of expected) {
    const covered = text===expected[1] || text===nebraska;
    assert.equal(text.includes(ne.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Nebraska trade secret status','87-502(4)','even if difficult to obtain',
        'Nebraska protected activity','48-1114(2)(b)','Nebraska public records','84-712.05(3)','84-712.06',
        'Nebraska remedies','Nebraska forum','25-414 and 25-415','Nebraska electronic delivery','86-632 and 86-635'])
        assert.equal(articles.includes(term),covered,term);
}

const nv = mode.states.find(state=>state.code==='NV');
assert.match(nv.limitation,/State trade secrets only .*3 years.*reasonable diligence.*600A\.080/);
assert.match(nv.venue,/13\.010 and 13\.040/);
for (const term of ['600A.030','600A.040','600A.050','600A.070','Continuing misappropriation is one claim',
    '600A.080','600A.090','600A.100','11.190','six years','four for unwritten'])
    assert.ok(nv.rider.includes(term),term);
const nevada = expected.find(text=>text.startsWith('STATE OF NEVADA (NV)'));
assert.ok(nevada);
for (const text of expected) {
    const covered = text===expected[1] || text===nevada;
    assert.equal(text.includes(nv.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Nevada secrecy measures','600A.032','613.200(4)','Nevada Internet disclosure',
        '600A.055','within a reasonable time after discovery, and actual removal must occur within a reasonable time after issuance',
        '600.500','613.330 and 613.340','NRS 10.195','239.010(3)','Nevada remedies','twice the NRS 600A.050(1) award',
        '600A.060','Nevada electronic delivery','719.240 to 719.260'])
        assert.equal(articles.includes(term),covered,term);
}

const nh = mode.states.find(state=>state.code==='NH');
assert.match(nh.limitation,/State trade secrets only .*3 years.*reasonable diligence.*350-B:6/);
assert.match(nh.venue,/507:9.*where a party resides/);
for (const term of ['350-B:1','350-B:2','350-B:3','350-B:5','Continuing misappropriation is one claim',
    '350-B:6','508:4','508:5','275:70 and 275:70-a'])
    assert.ok(nh.rider.includes(term),term);
const newHampshire = expected.find(text=>text.startsWith('STATE OF NEW HAMPSHIRE (NH)'));
assert.ok(newHampshire);
for (const text of expected) {
    const covered = text===expected[1] || text===newHampshire;
    assert.equal(text.includes(nh.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['350-B:1, IV','New Hampshire pay disclosures','salary or paid benefits','275:41-b and 275:38-a',
        '275-E:2 and 275-E:3','91-A:4 and 91-A:5','twice the RSA 350-B:3, I award','350-B:4','350-B:7',
        'Mortgage Specialists v. Davey','New Hampshire electronic delivery','294-E:5 through 294-E:9'])
        assert.equal(articles.includes(term),covered,term);
}

const nj = mode.states.find(state=>state.code==='NJ');
assert.match(nj.limitation,/State trade secrets only .*3 years.*reasonable diligence.*56:15-8/);
assert.match(nj.venue,/4:3-2.*nonresident defendant/);
for (const term of ['56:15-2','56:15-3','56:15-4','56:15-7','Continuing misappropriation is one claim',
    '56:15-8','56:15-9','2A:14-1(a)','six years','10:5-12.8(b)','10:5-12.9'])
    assert.ok(nj.rider.includes(term),term);
const newJersey = expected.find(text=>text.startsWith('STATE OF NEW JERSEY (NJ)'));
assert.ok(newJersey);
for (const text of expected) {
    const covered = text===expected[1] || text===newJersey;
    assert.equal(text.includes(nj.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['10:5-12.8(c)(2)','New Jersey proper means','56:15-5','New Jersey protected claims',
        '10:5-12.7 through 10:5-12.10','10:5-12(d)','34:19-3','34:19-4','47:1A-1.1',
        'twice the N.J.S.A. 56:15-4(a) award','56:15-6','New Jersey electronic delivery','12A:12-12 and 12A:12-24'])
        assert.equal(articles.includes(term),covered,term);
}

const nm = mode.states.find(state=>state.code==='NM');
assert.match(nm.limitation,/State trade secrets only .*3 years.*reasonable diligence.*57-3A-7/);
assert.match(nm.venue,/foreign corporation.*38-3-1/);
for (const term of ['57-3A-2','57-3A-3','57-3A-4','Continuing misappropriation is one claim',
    '57-3A-7','37-1-3 and 37-1-4','six years','four years','50-4-36','employee’s sole request'])
    assert.ok(nm.rider.includes(term),term);
const newMexico = expected.find(text=>text.startsWith('STATE OF NEW MEXICO (NM)'));
assert.ok(newMexico);
for (const text of expected) {
    const covered = text===expected[1] || text===newMexico;
    assert.equal(text.includes(nm.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['57-3A-2(D)','New Mexico workplace claims','50-4-36','28-1-7(I)(2)','28-23-5','10-16C-3',
        '14-2-1(F) and 14-2-9(A)','New Mexico return of property','twice the § 57-3A-4(A) award','57-3A-5',
        '57-3A-6','New Mexico electronic delivery','14-16-5 through 14-16-9','14-16-12'])
        assert.equal(articles.includes(term),covered,term);
}

const ny = mode.states.find(state=>state.code==='NY');
assert.match(ny.limitation,/3 years from accrual .*214\(4\).*distinct later acts/);
assert.match(ny.venue,/501 and 503/);
assert.match(ny.statute,/common-law.*Ashland.*Schroeder/);
assert.match(ny.eSignStatute,/ESRA/);
for (const term of ['six years','213(2)','CPLR 202','6301 and 6312','3103','5-1401 and 5-1402',
    'up to 21 days','CPLR 5003-b','full 21 days','at least seven days','5-336(3)'])
    assert.ok(ny.rider.includes(term),term);
const newYork = expected.find(text=>text.startsWith('STATE OF NEW YORK (NY)'));
assert.ok(newYork);
for (const text of expected) {
    const covered = text===expected[1] || text===newYork;
    assert.equal(text.includes(ny.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['New York trade secrets','Labor Law § 203-f','New York discrimination notice',
        'New York State Division of Human Rights','5-336(2)','Labor Law § 194(4)','740(2)(a)','740(3)',
        'Public Officers Law § 87(2)(d)','New York damages','E.J. Brooks','New York electronic signatures',
        'State Technology Law §§ 302, 304, 305, 307 and 309'])
        assert.equal(articles.includes(term),covered,term);
}

const nc = mode.states.find(state=>state.code==='NC');
assert.match(nc.statute,/66-152 to 66-157/);
assert.match(nc.eSignStatute,/66-311 to 66-330/);
assert.match(nc.limitation,/3 years after discovery.*reasonably.*66-157/);
assert.match(nc.venue,/1-82 and 1-83/);
for (const term of ['1-52(1)','66-155','22B-3','66-329','180 days','90 days'])
    assert.ok(nc.rider.includes(term),term);
const northCarolina = expected.find(text=>text.startsWith('STATE OF NORTH CAROLINA (NC)'));
assert.ok(northCarolina);
for (const text of expected) {
    const covered = text===expected[1] || text===northCarolina;
    assert.equal(text.includes(nc.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['North Carolina trade secrets','North Carolina employee inventions','66-57.1',
        'North Carolina protected activity','95-241','132-1.2(1)','North Carolina remedies',
        'greater of economic loss or unjust enrichment','66-156','North Carolina electronic records',
        'sender inhibits storage or printing','66-327'])
        assert.equal(articles.includes(term),covered,term);
}

const nd = mode.states.find(state=>state.code==='ND');
assert.match(nd.statute,/47-25.1-01 to 47-25.1-08/);
assert.match(nd.eSignStatute,/9-16-01 to 9-16-19/);
assert.match(nd.limitation,/3 years.*reasonable diligence.*one claim.*47-25.1-06/);
assert.match(nd.venue,/28-04-04 and 28-04-05/);
for (const term of ['47-25.1-07','six years','28-01-16(1)','9-08-05','180 days','300 days'])
    assert.ok(nd.rider.includes(term),term);
const northDakota = expected.find(text=>text.startsWith('STATE OF NORTH DAKOTA (ND)'));
assert.ok(northDakota);
for (const text of expected) {
    const covered = text===expected[1] || text===northDakota;
    assert.equal(text.includes(nd.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['North Dakota trade secrets','North Dakota mobility','9-08-06',
        'North Dakota protected activity','34-01-20','44-04-18.4','North Dakota remedies',
        'actual loss plus nonduplicative unjust enrichment','twice the § 47-25.1-03(1) award',
        '9-08-04','North Dakota electronic records','9-16-08'])
        assert.equal(articles.includes(term),covered,term);
}

const oh = mode.states.find(state=>state.code==='OH');
assert.match(oh.statute,/1333\.61 to 1333\.69/);
assert.match(oh.eSignStatute,/1306\.01 to 1306\.15/);
assert.match(oh.limitation,/4 years.*reasonable diligence.*one claim.*1333\.66/);
assert.ok(oh.venue.includes('Civ.R. 3(C)'));
for (const term of ['1333.67','six years','four years','2305.07','4113.52(A)(1)(f)','24 hours','180 days','124.341(A)'])
    assert.ok(oh.rider.includes(term),term);
const ohio = expected.find(text=>text.startsWith('STATE OF OHIO (OH)'));
assert.ok(ohio);
for (const text of expected) {
    const covered = text===expected[1] || text===ohio;
    assert.equal(text.includes(oh.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Ohio trade secrets','Ohio protected reports','Ohio public records',
        'Ohio remedies','three times the § 1333.63(A) award','Ohio electronic records','1306.11'])
        assert.equal(articles.includes(term),covered,term);
}

const ok = mode.states.find(state=>state.code==='OK');
assert.match(ok.statute,/78 Okla\. Stat\. §§ 85 to 94/);
assert.match(ok.eSignStatute,/15-101 to 15-120.*15-121 separately/);
assert.match(ok.limitation,/3 years.*reasonable diligence.*one claim.*78 O\.S\. § 91/);
assert.match(ok.venue,/134.*137.*139/);
for (const term of ['78 O.S. § 92','five years','three years','95(A)(1)','15 O.S. § 216','219B'])
    assert.ok(ok.rider.includes(term),term);
const oklahoma = expected.find(text=>text.startsWith('STATE OF OKLAHOMA (OK)'));
assert.ok(oklahoma);
for (const text of expected) {
    const covered = text===expected[1] || text===oklahoma;
    assert.equal(text.includes(ok.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Oklahoma trade secrets','Oklahoma mobility','217 and 219A',
        'Oklahoma public records','24A.10(B)','Oklahoma remedies','twice the § 88(A) award',
        'Oklahoma electronic records','15-107 to 15-109'])
        assert.equal(articles.includes(term),covered,term);
}

const orState = mode.states.find(state=>state.code==='OR');
assert.match(orState.statute,/646\.461 to 646\.475/);
assert.match(orState.eSignStatute,/84\.001 to 84\.061/);
assert.match(orState.limitation,/3 years.*reasonable diligence.*one claim.*646\.471/);
assert.ok(orState.venue.includes('14.080'));
for (const term of ['646.473','six years','12.080(1)','659A.370(2)','659A.375','at least seven days','653.298'])
    assert.ok(orState.rider.includes(term),term);
const oregon = expected.find(text=>text.startsWith('STATE OF OREGON (OR)'));
assert.ok(oregon);
for (const text of expected) {
    const covered = text===expected[1] || text===oregon;
    assert.equal(text.includes(orState.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Oregon trade secrets','Oregon mobility','Oregon workplace disclosures',
        '659A.199','Oregon public records','192.345(2)','Oregon remedies','A reasonable royalty is the minimum',
        'willful or malicious misappropriation, punitive damages may reach twice','Oregon electronic records','84.022'])
        assert.equal(articles.includes(term),covered,term);
}

const pa = mode.states.find(state=>state.code==='PA');
assert.match(pa.statute,/5301 to 5308/);
assert.match(pa.eSignStatute,/Act 69 of 1999.*901/);
assert.match(pa.limitation,/3 years.*reasonable diligence.*5307.*each act separately/);
assert.match(pa.venue,/1006.*2179/);
for (const term of ['Heraeus Medical','separate accrual','four years','5525(a)(3)','5308','180 days'])
    assert.ok(pa.rider.includes(term),term);
const pennsylvania = expected.find(text=>text.startsWith('STATE OF PENNSYLVANIA (PA)'));
assert.ok(pennsylvania);
for (const text of expected) {
    const covered = text===expected[1] || text===pennsylvania;
    assert.equal(text.includes(pa.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Pennsylvania trade secrets','Pennsylvania whistleblowers',
        'Pennsylvania public records','Right-to-Know Law § 707(b)','708(b)(11)',
        'Pennsylvania remedies','twice the § 5304(a) award','Pennsylvania electronic records',
        'Act 69 of 1999'])
        assert.equal(articles.includes(term),covered,term);
}

const ri = mode.states.find(state=>state.code==='RI');
assert.match(ri.statute,/6-41-1 to 6-41-11/);
assert.match(ri.eSignStatute,/42-127\.1-1 to 42-127\.1-20/);
assert.match(ri.limitation,/3 years.*reasonable diligence.*one claim.*6-41-6/);
assert.match(ri.venue,/9-4-3 to 9-4-5/);
for (const term of ['6-41-7','ten years','9-1-13(a)','28-59-3','28-50-4','treble damages'])
    assert.ok(ri.rider.includes(term),term);
const rhodeIsland = expected.find(text=>text.startsWith('STATE OF RHODE ISLAND (RI)'));
assert.ok(rhodeIsland);
for (const text of expected) {
    const covered = text===expected[1] || text===rhodeIsland;
    assert.equal(text.includes(ri.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Rhode Island trade secrets','Rhode Island workplace disclosures',
        '28-5-7(1)(vi)','28-6-18(f)','Rhode Island whistleblowers','28-50-3','38-2-2(4)(B)',
        'Rhode Island remedies','twice the § 6-41-3(a) award','Rhode Island electronic records','42-127.1-12'])
        assert.equal(articles.includes(term),covered,term);
}

const sc = mode.states.find(state=>state.code==='SC');
assert.match(sc.statute,/39-8-10 to 39-8-130/);
assert.match(sc.eSignStatute,/26-6-10 to 26-6-210/);
assert.match(sc.limitation,/3 years.*reasonable diligence.*one claim.*39-8-70/);
assert.ok(sc.venue.includes('15-7-30'));
for (const term of ['39-8-110','15-3-530(1)','15-3-520','15-3-140','39-8-60','180-day','8-27-30'])
    assert.ok(sc.rider.includes(term),term);
const southCarolina = expected.find(text=>text.startsWith('STATE OF SOUTH CAROLINA (SC)'));
assert.ok(southCarolina);
for (const text of expected) {
    const covered = text===expected[1] || text===southCarolina;
    assert.equal(text.includes(sc.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['South Carolina trade secrets','39-8-30(B)','South Carolina disclosures',
        '30-4-40(a)(1)','South Carolina duration','South Carolina remedies','willful, wanton or reckless disregard',
        'twice the § 39-8-40(A) award','39-8-80','South Carolina forum','15-7-120',
        'South Carolina electronic records','26-6-120'])
        assert.equal(articles.includes(term),covered,term);
}

const sd = mode.states.find(state=>state.code==='SD');
assert.match(sd.statute,/37-29-1 to 37-29-11/);
assert.match(sd.eSignStatute,/53-12-17.*53-12-19.*53-12-25/);
assert.match(sd.limitation,/3 years.*reasonable diligence.*one claim.*37-29-6/);
assert.ok(sd.venue.includes('15-5-6'));
for (const term of ['37-29-7','six years','15-2-13(1)','two-year limit','53-9-11.2'])
    assert.ok(sd.rider.includes(term),term);
const southDakota = expected.find(text=>text.startsWith('STATE OF SOUTH DAKOTA (SD)'));
assert.ok(southDakota);
for (const text of expected) {
    const covered = text===expected[1] || text===southDakota;
    assert.equal(text.includes(sd.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['South Dakota trade secrets','South Dakota mobility','South Dakota public employees',
        'South Dakota public records','1-27-1.5(3)','South Dakota remedies','twice the § 37-29-3(a) award',
        'South Dakota enforcement','South Dakota electronic records','53-12-19'])
        assert.equal(articles.includes(term),covered,term);
}

const tn = mode.states.find(state=>state.code==='TN');
assert.match(tn.statute,/47-25-1701 to 47-25-1709/);
assert.match(tn.eSignStatute,/47-10-101 to 47-10-123/);
assert.match(tn.limitation,/3 years.*reasonable diligence.*one claim.*separately.*recipient.*47-25-1707/);
assert.match(tn.venue,/20-4-101.*20-4-104/);
for (const term of ['47-25-1708','written contract','six years','28-3-109(a)(3)','47-25-1703'])
    assert.ok(tn.rider.includes(term),term);
const tennessee = expected.find(text=>text.startsWith('STATE OF TENNESSEE (TN)'));
assert.ok(tennessee);
for (const text of expected) {
    const covered = text===expected[1] || text===tennessee;
    assert.equal(text.includes(tn.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Tennessee trade secrets','Tennessee workplace disclosures','50-1-108',
        '50-1-304(a)(3)','Tennessee duration','47-25-1708(b)(1)','Tennessee remedies',
        'twice the § 47-25-1704(a) award','Tennessee electronic records','47-10-112'])
        assert.equal(articles.includes(term),covered,term);
}

const tx = mode.states.find(state=>state.code==='TX');
assert.match(tx.statute,/134A\.001 to 134A\.008/);
assert.match(tx.eSignStatute,/322\.001 to 322\.021/);
assert.match(tx.limitation,/3 years.*reasonable diligence.*one cause of action.*16\.010/);
assert.ok(tx.venue.includes('15.002'));
for (const term of ['134A.007','four years','16.051','16.070','16.071','134A.0065','14 days','554.006','day 61'])
    assert.ok(tx.rider.includes(term),term);
const texas = expected.find(text=>text.startsWith('STATE OF TEXAS (TX)'));
assert.ok(texas);
for (const text of expected) {
    const covered = text===expected[1] || text===texas;
    assert.equal(text.includes(tx.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Texas trade secrets','Texas worker mobility','Texas public employees',
        'Texas public information','552.110(b)','Texas remedies','twice the § 134A.004(a) award',
        'Texas electronic records','322.012'])
        assert.equal(articles.includes(term),covered,term);
}

const ut = mode.states.find(state=>state.code==='UT');
assert.match(ut.statute,/13-24-1 to 13-24-9/);
assert.match(ut.eSignStatute,/46-4-101 to 46-4-503/);
assert.match(ut.limitation,/3 years.*reasonable diligence.*one claim.*13-24-7/);
assert.match(ut.venue,/78B-3-304.*78B-3-307/);
for (const term of ['13-24-8','six years','78B-2-309(1)(b)','78B-2-307(1)(a)','three business days'])
    assert.ok(ut.rider.includes(term),term);
const utah = expected.find(text=>text.startsWith('STATE OF UTAH (UT)'));
assert.ok(utah);
for (const text of expected) {
    const covered = text===expected[1] || text===utah;
    assert.equal(text.includes(ut.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Utah trade secrets','Utah employee inventions','34-39-3','Utah workplace disclosures',
        '34A-5-114','Utah government records','63G-2-309','Utah remedies','twice the § 13-24-4(1) award',
        'Utah electronic records','46-4-301'])
        assert.equal(articles.includes(term),covered,term);
}

const vt = mode.states.find(state=>state.code==='VT');
assert.match(vt.statute,/4601 to 4609.*§ 523/);
assert.match(vt.eSignStatute,/270 to 290/);
assert.match(vt.limitation,/6 years.*reasonably should have been discovered.*523/);
assert.match(vt.venue,/402 and 404/);
for (const term of ['4607','six years from accrual','§ 511','4609','495h(h)','future rights'])
    assert.ok(vt.rider.includes(term),term);
const vermont = expected.find(text=>text.startsWith('STATE OF VERMONT (VT)'));
assert.ok(vermont);
for (const text of expected) {
    const covered = text===expected[1] || text===vermont;
    assert.equal(text.includes(vt.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Vermont trade secrets','Vermont workplace disclosures','495h(g)',
        'Vermont public records','317(c)(9)','Vermont remedies','4603(a)(4)',
        'must award a substantially prevailing party','4603(b)','Vermont electronic records','287 and 288'])
        assert.equal(articles.includes(term),covered,term);
}

const va = mode.states.find(state=>state.code==='VA');
assert.match(va.statute,/59\.1-336 to 59\.1-343/);
assert.match(va.eSignStatute,/59\.1-479 to 59\.1-497/);
assert.match(va.limitation,/3 years.*reasonable diligence.*one claim.*59\.1-340/);
assert.ok(va.venue.includes('8.01-262'));
for (const term of ['59.1-341','five years','three years','from breach','8.01-246','40.1-27.3(C)','one year','40.1-28.7:8'])
    assert.ok(va.rider.includes(term),term);
const virginia = expected.find(text=>text.startsWith('STATE OF VIRGINIA (VA)'));
assert.ok(virginia);
for (const text of expected) {
    const covered = text===expected[1] || text===virginia;
    assert.equal(text.includes(va.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Virginia trade secrets','Virginia workplace disclosures','40.1-28.01',
        '40.1-28.7:9','Virginia protected activity','Virginia public procurement','2.2-4342(F)',
        'Virginia remedies','lesser of twice the § 59.1-338(A) award or $350,000','59.1-338.1',
        'Virginia electronic records','Electronic payment alone does not establish consent','59.1-483'])
        assert.equal(articles.includes(term),covered,term);
}

const wa = mode.states.find(state=>state.code==='WA');
assert.match(wa.statute,/19\.108\.010 to 19\.108\.930/);
assert.match(wa.eSignStatute,/1\.80\.010 to 1\.80\.900/);
assert.match(wa.limitation,/3 years.*reasonable diligence.*one claim.*19\.108\.060/);
assert.ok(wa.venue.includes('4.12.025'));
for (const term of ['19.108.900','six years','three years','4.16.080','49.44.211(9)','49.62.010'])
    assert.ok(wa.rider.includes(term),term);
const washington = expected.find(text=>text.startsWith('STATE OF WASHINGTON (WA)'));
assert.ok(washington);
for (const text of expected) {
    const covered = text===expected[1] || text===washington;
    assert.equal(text.includes(wa.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Washington trade secrets','Washington employee invention notice','49.44.150',
        'Washington workplace disclosures','existence of a related settlement','Washington wages',
        'Washington public records','42.56.540','Washington remedies','twice the RCW 19.108.030(1) award',
        'Washington electronic records','1.80.110'])
        assert.equal(articles.includes(term),covered,term);
}

const wv = mode.states.find(state=>state.code==='WV');
assert.match(wv.statute,/47-22-1 to 47-22-10/);
assert.match(wv.eSignStatute,/39A-1-1 to 39A-1-17/);
assert.match(wv.limitation,/3 years.*reasonable diligence.*one claim.*47-22-6/);
assert.match(wv.venue,/56-1-1.*nonresident plaintiffs.*affidavit/);
for (const term of ['47-22-7','55-2-6','ten years','five years','6C-1-4','two years'])
    assert.ok(wv.rider.includes(term),term);
const westVirginia = expected.find(text=>text.startsWith('STATE OF WEST VIRGINIA (WV)'));
assert.ok(westVirginia);
for (const text of expected) {
    const covered = text===expected[1] || text===westVirginia;
    assert.equal(text.includes(wv.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['West Virginia statutory protection','West Virginia public employees','6C-1-3',
        'West Virginia public records','29B-1-4(a)(1)','West Virginia statutory remedies',
        'twice the § 47-22-3(a) award','West Virginia electronic delivery','39A-1-12'])
        assert.equal(articles.includes(term),covered,term);
}

const wi = mode.states.find(state=>state.code==='WI');
assert.ok(wi.statute.includes('134.90'));
assert.ok(wi.eSignStatute.includes('137.26'));
assert.match(wi.limitation,/3 years.*reasonable diligence.*one claim.*6 years from accrual/);
assert.ok(wi.venue.includes('801.50'));
for (const term of ['103.465','111.322','19.36(5)','137.16','contractual remedies'])
    assert.ok(wi.rider.includes(term),term);
const wisconsin = expected.find(text=>text.startsWith('STATE OF WISCONSIN (WI)'));
assert.ok(wisconsin);
for (const text of expected) {
    const covered = text===expected[1] || text===wisconsin;
    assert.equal(text.includes(wi.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Wisconsin trade secrets','Wisconsin employment','Wisconsin workplace disclosures',
        'Wisconsin public records','Wisconsin remedies','Wisconsin electronic records',
        'twice the subsection (4)(a) award','§ 137.16(3)'])
        assert.equal(articles.includes(term),covered,term);
}

const wy = mode.states.find(state=>state.code==='WY');
assert.ok(wy.statute.includes('40-24-110'));
assert.ok(wy.eSignStatute.includes('40-21-119'));
assert.match(wy.limitation,/4 years.*reasonable diligence.*one claim.*10 years for written.*8 years for unwritten/);
for (const term of ['1-5-105','1-5-107','1-5-108']) assert.ok(wy.venue.includes(term),term);
for (const term of ['40-24-107','July 1, 2025','1-23-108','6-3-501(a)(xi)','16-4-203(d)(v)','40-21-108'])
    assert.ok(wy.rider.includes(term),term);
const wyoming = expected.find(text=>text.startsWith('STATE OF WYOMING (WY)'));
assert.ok(wyoming);
for (const text of expected) {
    const covered = text===expected[1] || text===wyoming;
    assert.equal(text.includes(wy.rider),covered);
    const articles=text.split('EXHIBIT A —')[0];
    for (const term of ['Wyoming trade secrets','Wyoming employment','Wyoming public records',
        'Wyoming remedies','Wyoming electronic records','twice the § 40-24-103(a) award','§ 40-21-108(c)'])
        assert.equal(articles.includes(term),covered,term);
}
assert.equal(new Set(mode.states.map(state=>state.code)).size,50);
for (const state of mode.states) {
    assert.notEqual(state.limitation,'Check by claim',state.code);
    assert.notEqual(state.venue,'Confirm jurisdiction',state.code);
    assert.ok(state.rider && !state.rider.startsWith('Confirm applicable exceptions,'),state.code);
}
