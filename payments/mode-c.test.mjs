import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {webcrypto,createHash} from 'node:crypto';
// index.html markup plus app.js (its main script, loaded from the same site).
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')+'\n'+readFileSync(new URL('../app.js',import.meta.url),'utf8');
const source=readFileSync(new URL('../mode-c.js',import.meta.url),'utf8');
const elements=new Map();
function element(){const el={value:'',checked:false,textContent:'',hidden:false,children:[],attributes:{},handlers:{},append(...a){this.children.push(...a);},appendChild(c){this.children.push(c);},replaceChildren(){this.children=[];},setAttribute(k,v){this.attributes[k]=v;},addEventListener(k,fn){this.handlers[k]=fn;},checkValidity(){return this.type!=='email'||/^[^@]+@[^@]+\.[^@]+$/.test(this.value);}};Object.defineProperty(el,'id',{set(id){elements.set(id,el);},get(){return [...elements].find(([,v])=>v===el)?.[0];}});return el;}
const document={createElement:element,getElementById(id){if(!elements.has(id))elements.set(id,element());return elements.get(id);}};
const context=vm.createContext({window:{},document,crypto:webcrypto,TextEncoder,Uint8Array});
vm.runInContext(source,context);
const api=context.window.SNDAModeC;
let active=true,paid=false,downloads=0,shownHash='',who={name:'Alpha User',org:'Alpha Brand',email:'alpha@example.test'};
api.init({identity:()=>who,providers:()=>[{parent:'Example Provider',models:'Example model'}],active:()=>active,setDigest:h=>shownHash=h,paid:async()=>paid,download:()=>downloads++,select:()=>{active=true;api.activate();}});
assert.equal(api.regimes.length,18);
assert.equal(api.laws.length,17);
assert.equal(api.seats.length,10);
assert.equal(new Set(api.regimes.map(r=>r.code)).size,18);
assert.equal(api.articles({}).length,18);
assert.match(api.validation(),/governing law/);
assert.equal(JSON.stringify(api.packageDetails()),'{}');
const details={intlCountry:'Singapore',intlDisclosingAddress:'2 Example Road, Singapore',intlReceivingParty:'Example Receiver',intlReceivingAddress:'1 Example Road, Singapore',intlReceivingEmail:'receiver@example.test',intlPurpose:'Private research',intlGoverningLaw:'Singapore',intlSeat:'Singapore',intlLanguage:'English',intlEffectiveDate:'2026-11-20'};
for(const [id,value] of Object.entries(details))document.getElementById(id).value=value;
assert.equal(api.validation(),'');
document.getElementById('intlReceivingEmail').value='invalid';assert.match(api.validation(),/email/);
document.getElementById('intlReceivingEmail').value=details.intlReceivingEmail;
document.getElementById('intlGoverningLaw').value='Florida';assert.match(api.validation(),/non-U.S./);
document.getElementById('intlGoverningLaw').value='Singapore';
await api.render();
const alpha=api.text();
assert.equal(api.text({...api.packageDetails(),providers:[{parent:'Example Provider',models:'Example model'}]}),alpha);
assert.equal(shownHash,createHash('sha256').update(alpha).digest('hex'));
assert.match(alpha,/Alpha User/);assert.match(alpha,/Example Receiver/);assert.match(alpha,/Example Provider/);
assert.ok(!/18 U\.S\.C|15 U\.S\.C|Fla\. Stat|snda_live_|SERVICE-CREDENTIAL/.test(alpha));
assert.match(alpha,/No model training/);assert.match(alpha,/UNSIGNED DRAFT/);
assert.doesNotMatch(html,/Binds across|172\+ nations|WORLDWIDE TREATY ENGINE/i);
assert.match(alpha,/foreign demand alone does not establish permission/i);
assert.match(alpha,/do not apply to legally protected reporting/);
assert.match(alpha,/Suspend the affected processing or transfer/);
for (const training of [false,true]) {
    const restriction=api.articles({training})[3][1];
    assert.match(restriction,/sign a separate written schedule|separate written schedule signed by both parties/);
    assert.match(restriction,/Neither this agreement nor a training schedule permits model distillation, public or shared-model training/);
}
assert.match(alpha,/at the controller’s choice/);
assert.match(alpha,/processor shall notify the controller without undue delay/);
assert.match(alpha,/where feasible within 72 hours/);
assert.match(alpha,/Article 48 for foreign orders/);
for (const [law, expected] of [['France',/each right transferred/],['Germany',/Copyright remains with the author/]]) {
    document.getElementById('intlGoverningLaw').value=law;
    const draft=api.text();
    assert.match(draft,expected);
    assert.doesNotMatch(draft,/Receiving Party assigns/);
    assert.equal(api.articles({law}).length,18);
}
document.getElementById('intlGoverningLaw').value='Singapore';
assert.equal(api.text(),alpha);
assert.match(alpha,/Receiving Party assigns/);
assert.match(alpha,/EU GDPR or UK GDPR/);
assert.match(alpha,/UK data protection test/);
assert.match(alpha,/UK Addendum/);
assert.match(alpha,/section 17 of the Victims and Prisoners Act 2024/);
const lawField=document.getElementById('intlGoverningLaw');
const seatField=document.getElementById('intlSeat');
for(const law of ['England and Wales','France']) {
    for(const seat of ['London, England','Singapore']) {
        lawField.value=law;
        seatField.value=seat;
        assert.equal(api.validation(),'');
        const draft=api.text();
        assert.equal(draft.includes('sections 90 and 91'),law==='England and Wales');
        assert.equal(draft.includes('section 6A of the Arbitration Act'),seat==='London, England');
        assert.equal(draft.includes('each right transferred'),law==='France');
    }
}
// Swiss processing duties can apply independently of the law and seat.
for (const law of ['Switzerland','England and Wales']) {
    for (const seat of ['Geneva, Switzerland','London, England']) {
        lawField.value=law;
        seatField.value=seat;
        assert.equal(api.validation(),'');
        const draft=api.text();
        assert.match(draft,/Swiss FADP Article 24/);
        assert.match(draft,/as quickly as possible if a breach is likely to result in a high risk/);
        assert.match(draft,/specific Article 17 exception/);
        assert.equal(draft.includes('qualified electronic timestamp'),law==='Switzerland');
        assert.equal(draft.includes('author retains moral rights'),law==='Switzerland');
        assert.equal(draft.includes('Swiss PILA Article 176'),seat==='Geneva, Switzerland');
        assert.equal(draft.includes('section 6A of the Arbitration Act'),seat==='London, England');
        assert.equal(api.articles({law,seat}).length,18);
    }
}
for (const law of ['Ontario, Canada','Québec, Canada','Singapore']) {
    for (const seat of ['Toronto, Ontario, Canada','Singapore']) {
        lawField.value=law;
        seatField.value=seat;
        assert.equal(api.validation(),'');
        await api.render();
        const draft=api.text();
        assert.equal(shownHash,createHash('sha256').update(draft).digest('hex'));
        assert.equal(draft.includes('Ontario Electronic Commerce Act'),law==='Ontario, Canada');
        assert.equal(draft.includes('French-first rule'),law==='Québec, Canada');
        assert.equal(document.getElementById('intlDraftStatus').textContent.includes('French version'),law==='Québec, Canada');
        assert.equal(draft.includes('Model Law Article 7'),seat==='Toronto, Ontario, Canada');
        assert.match(draft,/real risk of significant harm/);
        assert.match(draft,/risk of serious injury/);
        assert.match(draft,/keep incident records shall retain only the required information/);
        assert.match(draft,/processing outside Québec, complete a privacy impact assessment/);
        assert.match(draft,/Moral rights cannot be assigned/);
    }
}
// Japanese substantive terms and Tokyo procedure are independent.
for (const law of ['Japan','Singapore']) {
    for (const seat of ['Tokyo, Japan','Singapore']) {
        for (const training of [true,false]) {
            lawField.value=law;
            seatField.value=seat;
            document.getElementById('intlTrainingConsent').checked=training;
            assert.equal(api.validation(),'');
            await api.render();
            const draft=api.text();
            assert.equal(shownHash,createHash('sha256').update(draft).digest('hex'));
            for (const clause of ['managed as secret','Articles 27 and 28 of the Japanese Copyright Act','moral rights protected by Article 59','Article 30-4','authenticity presumption under Article 3']) {
                assert.equal(draft.includes(clause),law==='Japan',clause);
            }
            assert.equal(draft.includes('Article 13 of the Japanese Arbitration Act'),seat==='Tokyo, Japan');
            assert.match(draft,/APPI applies, specify the use purpose/);
            assert.match(draft,/actual or suspected leakage/);
            assert.match(draft,training ? /proposal alone authorizes no training/ : /No model training/);
        }
    }
}
assert.match(html,/separate schedule to grant training permission/);
for (const law of ['Singapore','Ontario, Canada']) {
    for (const seat of ['Singapore','Toronto, Ontario, Canada']) {
        for (const training of [true,false]) {
            lawField.value=law;
            seatField.value=seat;
            document.getElementById('intlTrainingConsent').checked=training;
            assert.equal(api.validation(),'');
            await api.render();
            const draft=api.text();
            assert.equal(shownHash,createHash('sha256').update(draft).digest('hex'));
            assert.equal(draft.includes('circumstances giving rise to the duty of confidence'),law==='Singapore');
            assert.equal(draft.includes('section 140 of the Copyright Act 2021'),law==='Singapore');
            assert.equal(draft.includes('section 8 of the Singapore Electronic Transactions Act'),law==='Singapore');
            assert.equal(draft.includes('writing under section 2A'),seat==='Singapore');
            assert.match(draft,/section 187 of the Singapore Copyright Act/);
            assert.match(draft,/computational data analysis meeting sections 243 and 244/);
            assert.match(draft,/three calendar days after the day it determines/);
            assert.match(draft,training ? /proposal alone authorizes no training/ : /No model training/);
        }
    }
}
// Privacy scope depends on the transaction. NSW law and the Sydney seat are separate choices.
for (const law of ['New South Wales, Australia','Singapore']) {
    for (const seat of ['Sydney, Australia','Singapore']) {
        for (const training of [true,false]) {
            lawField.value=law;
            seatField.value=seat;
            document.getElementById('intlTrainingConsent').checked=training;
            assert.equal(api.validation(),'');
            await api.render();
            const draft=api.text();
            assert.equal(shownHash,createHash('sha256').update(draft).digest('hex'));
            for (const clause of ['For New South Wales','sections 196 and 197','section 9 of the Electronic Transactions Act 2000']) {
                assert.equal(draft.includes(clause),law==='New South Wales, Australia',clause);
            }
            assert.equal(draft.includes('For Sydney, check'),seat==='Sydney, Australia');
            assert.equal(draft.includes('writing under section 2A'),seat==='Singapore');
            assert.match(draft,/assessment within 30 days/);
            assert.match(draft,/notify individuals as soon as practicable/);
            assert.match(draft,/training under APP 6/);
            assert.match(draft,/accountability under section 16C/);
            assert.match(draft,/does not replace stricter return or deletion duties/);
            assert.match(draft,training ? /proposal alone authorizes no training/ : /No model training/);
        }
    }
}
// New Zealand privacy coverage can be independent of both the seat and governing law.
for (const law of ['New Zealand','New South Wales, Australia']) {
    for (const seat of ['Auckland, New Zealand','Sydney, Australia']) {
        for (const training of [true,false]) {
            lawField.value=law;
            seatField.value=seat;
            document.getElementById('intlTrainingConsent').checked=training;
            assert.equal(api.validation(),'');
            await api.render();
            const draft=api.text();
            assert.equal(shownHash,createHash('sha256').update(draft).digest('hex'));
            const bodies=api.articles({law,seat,training});
            assert.equal(bodies.length,18);
            assert.equal(bodies[6][1].includes('sections 114 and 116'),law==='New Zealand');
            assert.equal(bodies[6][1].includes('qualifying computer-generated work'),law==='New Zealand');
            assert.equal(bodies[15][1].includes('sections 226–228'),law==='New Zealand');
            assert.equal(bodies[14][1].includes('court proceedings are generally public'),seat==='Auckland, New Zealand');
            assert.equal(bodies[14][1].includes('For Sydney, check'),seat==='Sydney, Australia');
            assert.match(draft,/New Zealand Privacy Commissioner and affected individuals as soon as practicable/);
            assert.match(draft,/IPP 3A notices/);
            assert.match(draft,/provider reusing data for its own training/);
            assert.match(draft,/IPP 12 basis/);
            assert.match(draft,training ? /proposal alone authorizes no training/ : /No model training/);
        }
    }
}
// DIFC procedure is independent of the substantive law. No implicit mainland or ADGM seat.
for (const law of ['DIFC, United Arab Emirates','ADGM, United Arab Emirates','Singapore']) {
    for (const seat of ['DIFC, Dubai, United Arab Emirates','Singapore']) {
        for (const training of [true,false]) {
            lawField.value=law;
            seatField.value=seat;
            document.getElementById('intlTrainingConsent').checked=training;
            assert.equal(api.validation(),'');
            await api.render();
            const draft=api.text();
            assert.equal(shownHash,createHash('sha256').update(draft).digest('hex'));
            assert.equal(draft.includes('DIFC Electronic Transactions Law'),law.startsWith('DIFC'));
            assert.equal(draft.includes('ADGM Electronic Transactions Regulations'),law.startsWith('ADGM'));
            assert.equal(draft.includes('each right, purpose, duration and territory'),law!=='Singapore');
            assert.equal(draft.includes('Receiving Party assigns'),law==='Singapore');
            assert.equal(draft.includes('under the DIFC Arbitration Law'),seat.startsWith('DIFC'));
            assert.equal(draft.includes('writing under section 2A'),seat==='Singapore');
            assert.match(draft,/DIFC Data Protection Regulation 10/);
            assert.match(draft,/Under ADGM rules, the controller/);
            assert.match(draft,training ? /proposal alone authorizes no training/ : /No model training/);
        }
    }
}
// Selecting Korean substantive law must preserve each independently chosen seat.
lawField.value='Republic of Korea';
for (const seat of api.seats) {
    seatField.value=seat;
    for (const training of [true,false]) {
        document.getElementById('intlTrainingConsent').checked=training;
        assert.equal(api.validation(),'');
        await api.render();
        const draft=api.text();
        assert.equal(shownHash,createHash('sha256').update(draft).digest('hex'));
        assert.ok(draft.includes('The legal seat shall be '+seat+';'));
        assert.match(draft,/independent economic value/);
        assert.match(draft,/Articles 22 and 45 of the Korean Copyright Act/);
        assert.match(draft,/Article 3 of the Korean Electronic Signature Act/);
        assert.match(draft,/Article 39 of the Korean Arbitration Act/);
        assert.match(draft,/separately assess whether a report/);
        assert.match(draft,/Korean National Core Technology/);
        assert.match(draft,/assess high-impact status before provision/);
        assert.match(draft,training ? /proposal alone authorizes no training/ : /No model training/);
    }
}
assert.doesNotMatch(alpha,/Articles 22 and 45 of the Korean Copyright Act/);
assert.match(alpha,/Where Korean PIPA applies/);
// All existing seats remain foreign for an Indian governing-law choice.
lawField.value='India';
for (const seat of api.seats) {
    seatField.value=seat;
    for (const training of [true,false]) {
        document.getElementById('intlTrainingConsent').checked=training;
        assert.equal(api.validation(),'');
        await api.render();
        const draft=api.text();
        assert.equal(shownHash,createHash('sha256').update(draft).digest('hex'));
        assert.ok(draft.includes('The legal seat shall be '+seat+';'));
        assert.match(draft,/section 27 of the Indian Contract Act/);
        assert.match(draft,/duration, territory, royalty and other consideration/);
        assert.doesNotMatch(draft,/Receiving Party assigns/);
        assert.match(draft,/notified reciprocal territory/);
        assert.match(draft,/Check state stamp duty/);
        assert.match(document.getElementById('intlDraftStatus').textContent,/separate signed assignment/);
        assert.match(draft,training ? /proposal alone authorizes no training/ : /No model training/);
    }
}
assert.match(alpha,/listed cyber incidents within six hours/);
assert.match(alpha,/when applicable and in force, Indian DPDP Rule 7/);
assert.doesNotMatch(alpha,/section 27 of the Indian Contract Act/);
// Brazilian substantive law does not move the seat or supply adhesion-contract assent.
lawField.value='Brazil';
for (const seat of api.seats) {
    seatField.value=seat;
    for (const training of [true,false]) {
        document.getElementById('intlTrainingConsent').checked=training;
        assert.equal(api.validation(),'');
        await api.render();
        const draft=api.text();
        assert.equal(shownHash,createHash('sha256').update(draft).digest('hex'));
        assert.ok(draft.includes('The legal seat shall be '+seat+';'));
        assert.match(draft,/Article 195 XI of Law/);
        assert.match(draft,/five years of future production/);
        assert.match(draft,/software ownership separately/);
        assert.doesNotMatch(draft,/Receiving Party assigns/);
        assert.match(draft,/ICP-Brasil certification or an alternative/);
        assert.match(draft,/Superior Tribunal de Justiça/);
        assert.match(document.getElementById('intlDraftStatus').textContent,/separate arbitration assent/);
        assert.match(draft,training ? /proposal alone authorizes no training/ : /No model training/);
    }
}
assert.match(alpha,/complete, unmodified Annex II/);
assert.match(alpha,/three business days of learning/);
assert.doesNotMatch(alpha,/five years of future production/);
// Test the Mexico variant with both training choices at each available seat.
lawField.value='Mexico';
for (const seat of api.seats) {
    seatField.value=seat;
    for (const training of [true,false]) {
        document.getElementById('intlTrainingConsent').checked=training;
        assert.equal(api.validation(),'');
        await api.render();
        const draft=api.text();
        assert.equal(shownHash,createHash('sha256').update(draft).digest('hex'));
        assert.ok(draft.includes('The legal seat shall be '+seat+';'));
        assert.match(draft,/lawful acquisition exceptions under Article 164/);
        assert.match(draft,/prior written agreement under Articles 87 and 121/);
        assert.match(draft,/proportional revenue share or a flat fee specified in advance/);
        assert.match(draft,/Article 103 separately for software/);
        assert.doesNotMatch(draft,/Receiving Party assigns/);
        assert.match(draft,/Commercial Code Articles 93 and 97/);
        assert.match(draft,/official expert translation into Spanish/);
        assert.match(document.getElementById('intlDraftStatus').textContent,/Mexico: specify/);
        assert.match(draft,training ? /proposal alone authorizes no training/ : /No model training/);
    }
}
assert.match(alpha,/immediately inform affected individuals/);
assert.match(alpha,/consent or an Article 36 exception/);
assert.doesNotMatch(alpha,/Article 103 separately for software/);
// Mainland governing law must not overwrite the independent legal seat.
lawField.value='China';
for (const seat of api.seats) {
    seatField.value=seat;
    for (const training of [true,false]) {
        document.getElementById('intlTrainingConsent').checked=training;
        assert.equal(api.validation(),'');
        await api.render();
        const draft=api.text();
        assert.equal(shownHash,createHash('sha256').update(draft).digest('hex'));
        assert.ok(draft.includes('The legal seat shall be '+seat+';'));
        assert.match(draft,/as applied in mainland China/);
        assert.match(draft,/Article 10 of the Anti-Unfair Competition Law/);
        assert.match(draft,/Articles 27 and 29 of the PRC Copyright Law/);
        assert.doesNotMatch(draft,/Receiving Party assigns/);
        assert.match(draft,/Article 88 of the PRC Arbitration Law/);
        assert.match(draft,/clearly displayed and embedded labeling/);
        assert.match(draft,/exclusive signer control/);
        assert.match(document.getElementById('intlDraftStatus').textContent,/verify the foreign seat/);
        assert.match(draft,training ? /proposal alone authorizes no training/ : /No model training/);
    }
}
assert.match(alpha,/PIPL Article 57/);
assert.match(alpha,/PRC Data Security Law Article 36/);
assert.doesNotMatch(alpha,/as applied in mainland China/);
// Verify every offered law, seat and training choice, including restoration of the original preview below.
let combinations=0;
for (const law of api.laws) {
    for (const seat of api.seats) {
        for (const training of [true,false]) {
            lawField.value=law;
            seatField.value=seat;
            document.getElementById('intlTrainingConsent').checked=training;
            assert.equal(api.validation(),'');
            await api.render();
            const draft=api.text();
            assert.equal(document.getElementById('intlContractText').textContent,draft);
            assert.equal(shownHash,createHash('sha256').update(draft).digest('hex'));
            assert.equal(api.articles({law,seat,training}).length,18);
            assert.ok(api.regimes.every(r=>draft.includes('['+r.code+']')));
            assert.ok(draft.includes('The legal seat shall be '+seat+';'));
            assert.ok(draft.includes('substantive law of '+(law==='China'?'the People’s Republic of China as applied in mainland China':law)+','));
            assert.match(draft,training ? /proposal alone authorizes no training/ : /No model training/);
            assert.equal(draft.includes('Article 88 of the PRC Arbitration Law'),law==='China');
            assert.match(draft,/Mode C revision: C-2\.51/);
            assert.match(draft,/Execution record IDs/);
            assert.match(draft,/latest mutually signed revision/);
            assert.match(draft,/Emergency relief may be requested/);
            assert.match(draft,/unless both parties sign a different period/);
            assert.match(draft,/Neither this agreement nor a training schedule permits model distillation/);
            for (const [letter, label] of Object.entries({
                D:'Training authorization', E:'Earlier disclosures', F:'Background IP',
                G:'Approved processors', H:'Deletion certificate'
            })) {
                assert.ok(draft.includes('Exhibit '+letter),letter);
                assert.equal(draft.split('\n'+letter+'. '+label+' •').length,2);
            }
            combinations++;
        }
    }
}
assert.equal(combinations,340);
await import('./mode-c-package.mjs');
assert.throws(()=>api.text({domicile:'',providers:[]}),/Unexpected U.S. domicile/);
console.log('PASS: 340 international combinations, C-2.51 and Exhibits D–H');
lawField.value=details.intlGoverningLaw;
seatField.value=details.intlSeat;
await api.render();
assert.doesNotMatch(document.getElementById('intlDraftStatus').textContent,/Check stamp duty|separate arbitration assent|Mexico: specify|verify the foreign seat/);
assert.equal(api.text(),alpha);
who={name:'Beta <img src=x onerror=alert(1)>',org:'Beta Brand',email:'beta@example.test'};
await api.render();
assert.ok(!api.text().includes('Alpha User'));
assert.ok(document.getElementById('intlContractText').textContent.includes(who.name));
assert.equal(document.getElementById('intlContractText').children.length,0,'user values render as text, not markup');
assert.notEqual(shownHash,createHash('sha256').update(alpha).digest('hex'));
document.getElementById('intlTrainingConsent').checked=true;assert.match(api.text(),/Before training begins/);
document.getElementById('exhibitCSearch').value='Brazil';await api.render();assert.equal(document.getElementById('exhibitCRows').children.length,1);
document.getElementById('exhibitCSearch').value='';await api.render();assert.equal(document.getElementById('exhibitCRows').children.length,18);
api.activate();assert.equal(document.getElementById('domesticContract').hidden,true);assert.equal(document.getElementById('userDomicileSelect').required,false);
api.deactivate();assert.equal(document.getElementById('internationalContract').hidden,true);assert.equal(document.getElementById('userDomicileSelect').required,true);
await document.getElementById('intlDownloadBtn').handlers.click();assert.equal(downloads,0,'unpaid export denied');
paid=true;await document.getElementById('intlDownloadBtn').handlers.click();assert.equal(downloads,1,'verified export allowed');
paid=false;await document.getElementById('intlDownloadBtn').handlers.click();assert.equal(downloads,1,'revoked export denied');
assert.ok(JSON.parse(html.match(/const PAID_EXPORT_BUTTONS = (\[[^;]+\])/)[1]).includes("intlDownloadBtn"));
assert.match(html,/SNDAModeC\.packageDetails\(\)/,'new order snapshots include the standalone document');
console.log('PASS: Mode C isolation, 18 articles/regimes, non-U.S. forum validation, per-user text safety, exact SHA-256, training consent, filtering, mode switching and fresh paid/revoked export checks');
