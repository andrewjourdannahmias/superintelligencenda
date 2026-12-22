/* Shared pure template functions for browser previews and Worker delivery. Mode C remains legally separate. */
(() => {
    'use strict';
    const title = 'International Worldwide Superintelligence Non-Disclosure & Cross-Border Intellectual Property Protection Agreement';
    const regimes = [
        ['TRIPS-PARIS', 'WTO TRIPS / Paris Convention', 'TRIPS Article 39 and Paris Article 10bis: undisclosed information and unfair competition.', 'Member obligations and domestic implementation; secrecy, commercial value and reasonable protective steps matter.', 'https://www.wto.org/english/docs_e/legal_e/31bis_trips_04d_e.htm'],
        ['BERNE-WCT', 'Berne Convention / WIPO Copyright Treaty', 'International copyright framework for qualifying works and digital uses.', 'Does not create copyright in every AI output or transfer another person’s rights.', 'https://www.wipo.int/en/web/treaties/ip/wct/index'],
        ['UNCITRAL', 'UNCITRAL electronic contracting framework', 'Electronic Commerce Model Law (1996), Electronic Signatures Model Law (2001), Electronic Communications Convention (2005).', 'Model laws require enactment; the Convention applies only within its territorial and substantive scope.', 'https://uncitral.un.org/en/texts/ecommerce'],
        ['NYC-1958', '1958 New York Convention', 'Recognition of arbitration agreements and foreign or non-domestic arbitral awards.', 'Subject to treaty status, reservations, local procedure and refusal grounds; this is a multilateral treaty, not U.S. domestic law.', 'https://uncitral.un.org/en/texts/arbitration/conventions/foreign_arbitral_awards'],
        ['EU-EEA', 'European Union / EEA', 'Trade Secrets Directive (EU) 2016/943; eIDAS framework; relevant national copyright and contract law.', 'Specify a national governing law. EEA incorporation and national implementation must be checked; protected public-interest disclosures remain available.', 'https://eur-lex.europa.eu/eli/dir/2016/943/oj/eng'],
        ['UK', 'United Kingdom', 'Trade Secrets Regulations 2018, confidence and contract principles; Electronic Communications Act 2000.', 'England and Wales, Scotland and Northern Ireland are distinct legal jurisdictions; specify the intended law.', 'https://www.legislation.gov.uk/uksi/2018/597/contents'],
        ['CH', 'Switzerland', 'Unfair competition and confidentiality protections; Swiss Code of Obligations and electronic-signature framework.', 'Assess the applicable cantonal/federal procedure and any required signature form.', 'https://www.fedlex.admin.ch/en/cc'],
        ['CA', 'Canada', 'Provincial contract/confidence law, Québec civil law, federal copyright and applicable electronic-commerce legislation.', 'Choose a province; electronic-commerce model legislation is not itself a single nationwide enactment.', 'https://laws-lois.justice.gc.ca/eng/'],
        ['JP', 'Japan', 'Unfair Competition Prevention Act, Copyright Act and electronic-signature legislation.', 'Trade-secret management requirements and nonwaivable rights require local assessment.', 'https://www.japaneselawtranslation.go.jp/en/'],
        ['SG', 'Singapore', 'Contract and confidence principles, Copyright Act 2021 and Electronic Transactions Act 2010.', 'Use an agreed forum; choosing an AI provider does not confer jurisdiction or bind it.', 'https://sso.agc.gov.sg/Act/ETA2010'],
        ['AU', 'Australia', 'Confidence and contract principles, Copyright Act 1968 and federal/state electronic-transactions legislation.', 'Specify a state or territory and assess applicable federal law and signature exceptions.', 'https://www.legislation.gov.au/'],
        ['NZ', 'New Zealand', 'Confidence and contract principles, Copyright Act 1994 and Contract and Commercial Law Act 2017 Part 4.', 'Electronic records and execution must meet applicable statutory conditions.', 'https://www.legislation.govt.nz/'],
        ['UAE', 'United Arab Emirates', 'Relevant mainland industrial-property/confidentiality law or the distinct DIFC/ADGM contract, IP and electronic-transactions frameworks.', 'Mainland UAE, DIFC and ADGM are not interchangeable; identify the legal system and competent forum.', 'https://uaelegislation.gov.ae/en'],
        ['KR', 'Republic of Korea', 'Unfair Competition Prevention and Trade Secret Protection Act; electronic-document and signature frameworks.', 'Special technology-transfer restrictions and mandatory local requirements may apply.', 'https://elaw.klri.re.kr/eng_service/main.do'],
        ['IN', 'India', 'Applicable contract and confidence principles, Copyright Act and Information Technology Act electronic-signature provisions.', 'Do not treat Contract Act section 27 as a general confidentiality grant; restraint-of-trade restrictions and execution exceptions require review.', 'https://www.indiacode.nic.in/'],
        ['BR', 'Brazil', 'Industrial Property Law 9.279/1996, including Article 195 XI–XII; Civil Code and applicable electronic-signature rules.', 'Brazilian law does not automatically govern Mercosur or other Latin American countries.', 'https://www.planalto.gov.br/ccivil_03/leis/l9279.htm'],
        ['MX', 'Mexico', 'Federal Law for Protection of Industrial Property industrial-secret provisions; Commercial Code electronic-commerce rules.', 'Assess secrecy measures, authorized access, applicable formalities and local enforcement.', 'https://www.diputados.gob.mx/LeyesBiblio/'],
        ['CN', 'China', 'Applicable Anti-Unfair Competition Law trade-secret provisions, Copyright Law and Electronic Signature Law.', 'Review current legislation, protected-information criteria and cross-border data/technology restrictions for the specific transaction.', 'https://www.wipo.int/en/web/wipolex']
    ].map(([code,region,authority,limits,source]) => Object.freeze({code,region,authority,limits,source}));
    const laws = ['England and Wales', 'Switzerland', 'Singapore', 'France', 'Germany', 'Ontario, Canada', 'Québec, Canada', 'Japan', 'New South Wales, Australia', 'New Zealand', 'DIFC, United Arab Emirates', 'ADGM, United Arab Emirates', 'Republic of Korea', 'India', 'Brazil', 'Mexico', 'China'];
    const seats = ['Geneva, Switzerland', 'Singapore', 'London, England', 'Paris, France', 'Stockholm, Sweden', 'Toronto, Ontario, Canada', 'Tokyo, Japan', 'Sydney, Australia', 'Auckland, New Zealand', 'DIFC, Dubai, United Arab Emirates'];
    const fields = [
        ['intlCountry', 'Disclosing party country / territory', 'text'],
        ['intlDisclosingAddress', 'Disclosing party address', 'text'],
        ['intlRegion', 'Province / region (optional)', 'text'],
        ['intlReceivingParty', 'Receiving party legal name', 'text'],
        ['intlReceivingAddress', 'Receiving party address and country', 'text'],
        ['intlReceivingEmail', 'Receiving party notice email', 'email'],
        ['intlPurpose', 'Permitted confidential project / purpose', 'text'],
        ['intlGoverningLaw', 'Agreed non-U.S. governing law', laws],
        ['intlSeat', 'Agreed non-U.S. arbitration seat', seats],
        ['intlLanguage', 'Arbitration language', 'text'],
        ['intlEffectiveDate', 'Proposed effective date', 'date']
    ];
    let adapter, revision = 0;
    const read = id => document.getElementById(id)?.value.trim() || '';
    function data() {
        return {...adapter.identity(), address:read('intlDisclosingAddress'), country:read('intlCountry'), region:read('intlRegion'), receiver:read('intlReceivingParty'), receiverAddress:read('intlReceivingAddress'), receiverEmail:read('intlReceivingEmail'), purpose:read('intlPurpose'), law:read('intlGoverningLaw'), seat:read('intlSeat'), language:read('intlLanguage'), effective:read('intlEffectiveDate'), training:document.getElementById('intlTrainingConsent').checked, providers:adapter.providers()};
    }
    const blank = (value, label) => value || '[' + label + ']';
    function sharedArticles(d) {
        return [
            ['I. Parties, purpose and affirmative assent', `This proposed business-to-business agreement is between ${blank(d.name,'DISCLOSING PARTY')} (Disclosing Party) and ${blank(d.receiver,'RECEIVING PARTY')} (Receiving Party), for ${blank(d.purpose,'AGREED CONFIDENTIAL PURPOSE')}. Only identified parties that validly accept this instrument are bound. Selecting a provider, paying a platform fee, uploading a signature image or generating a hash does not establish the Receiving Party’s acceptance. Authorized representatives must separately execute the final version.`],
            ['II. Standalone international scope', 'Mode C is an independent instrument for the agreed cross-border relationship. It does not incorporate the U.S. master omnibus, any individual U.S. state contract, Exhibit B, or U.S. domestic statutes. It neither amends nor combines those separate instruments. The parties choose a non-U.S. governing law and arbitration seat. Nothing purports to exclude overriding mandatory law or the procedural requirements of a competent enforcement court.'],
            ['III. Confidential information and exclusions', 'Confidential Information means nonpublic information disclosed for the Purpose, including inputs, source code, research, designs, commercial plans, personal data and outputs that reveal that information, which is identified as confidential or reasonably understood to be confidential. Receiving Party may establish an exclusion by reliable records showing lawful prior possession, independent development without use, lawful receipt without a duty of confidence, or public availability without breach. A public item does not alone make a confidential combination public. Statutory trade-secret status requires the applicable legal criteria.'],
            ['IV. Restricted use and AI training', `Receiving Party shall use Confidential Information solely for the Purpose and shall not sell, license, publish, reverse-engineer protected materials where lawfully restricted, or use them for unrelated products or customers. Processing is limited to the agreed service and documented, necessary security operations. No model training, fine-tuning, reinforcement learning, distillation, alignment, evaluation datasets, synthetic training data, reusable embeddings, shared weights, cross-customer reuse or third-party commercialization is permitted without an express supplemental agreement signed by both parties. ${d.training ? 'Isolated training proposed only. Before training begins, both parties must sign Exhibit D. This proposal grants no permission.' : ''}`],
            ['V. Non-disclosure and authorized personnel', 'Receiving Party shall not disclose Confidential Information to third parties without Disclosing Party’s prior written approval, except as required or protected by law under Article IX. Its own personnel may access only what they need for the Purpose and must owe enforceable duties at least as protective as this agreement. Affiliates, external model hosts and subprocessors require written approval and equivalent safeguards. Receiving Party remains responsible for its authorized recipients to the extent permitted by law. Exhibit A is a reference list, not approval to disclose to every listed provider.'],
            ['VI. Security and incident response', 'Receiving Party shall apply reasonable organizational and technical safeguards proportionate to sensitivity, including least-privilege access, appropriate encryption, environment isolation and access records. It shall promptly contain suspected unauthorized use and notify Disclosing Party without undue delay after becoming aware of a confidentiality or security breach, giving available material facts and updates. Agree a maximum notice interval in Exhibit G. Required regulatory deadlines remain applicable. On reasonable request it shall provide proportionate compliance evidence without exposing other customers’ data, system secrets or legally privileged material.'],
            ['VII. Background rights, inputs and outputs', 'Each party retains its pre-existing intellectual property and provider technology. List exclusions in Exhibit F and execute any invention assignment separately. Disclosing Party retains rights it holds in disclosed inputs; Receiving Party receives only the limited permission needed for the Purpose. As between the parties, Receiving Party assigns to Disclosing Party its legally transferable economic rights, if any, in outputs specifically created for the Purpose, excluding identified background materials and third-party components; it shall execute further documents reasonably needed to perfect that transfer. Any embedded background material requires a separately agreed license sufficient for the intended use. No clause creates copyright in unprotectable material, transfers third-party rights, overrides nonwaivable moral rights, establishes inventorship or guarantees patent novelty, priority or registration.'],
            ['VIII. Personal data and cross-border transfers', 'Each party shall comply with applicable privacy, cybersecurity, export-control and technology-transfer requirements. Before processing personal data or making a restricted cross-border transfer, the parties shall agree the required controller/processor terms, instructions, locations, approved recipients, security measures and lawful transfer mechanism. This NDA is not a data-processing agreement, adequacy decision, standard contractual clause instrument or export authorization. Processing that lacks the required legal basis shall not begin.'],
            ['IX. Required and protected disclosures', 'A party may make disclosures legally required by a competent authority, limiting them to what is required and, where lawful, giving advance notice and reasonable cooperation to seek protection. Nothing prevents protected whistleblowing, reporting suspected wrongdoing to competent authorities, exercising nonwaivable worker rights or other disclosures protected by mandatory law. No prior approval is required where law forbids it or protects the disclosure.'],
            ['X. Return, deletion and retained copies', 'On written request or termination, Receiving Party shall stop unauthorized use and within 30 days return or securely delete Confidential Information and confirm completion in writing. Require equivalent performance by subprocessors and certify deletion using Exhibit H. Retention required by law, legal hold or inaccessible routine backups must be identified, restricted to the applicable necessity and kept confidential until lawful deletion. Before authorized training, the schedule must specify handling of datasets, logs, embeddings, checkpoints and weights, including technically feasible deletion and residual risks. No claim of guaranteed machine unlearning is made.'],
            ['XI. Effective date, duration and prior disclosures', `The proposed effective date is ${blank(d.effective,'AGREED EFFECTIVE DATE')}, subject to valid acceptance by both parties. This agreement covers disclosures during a five-year disclosure period unless ended earlier on written notice. Non-trade-secret confidentiality and use obligations continue for five years after each disclosure unless the parties sign a different period of ___ years. Qualifying trade secrets remain protected while they retain that status, subject to applicable law. Earlier disclosures are covered only if both parties identify and accept them in a signed schedule. Unilateral selection of past, present or future models does not impose retroactive duties on a nonparty.`],
            ['XII. Platform payment and service credentials', 'Platform payment purchases the service or document access described at checkout. Payment verification and legal execution are separate events. A receipt, document hash, API credential or electronic seal does not prove provider assent, establish ownership or bind a nonparty. Private service credentials must remain outside this agreement and its exhibits. No new payment or subscription obligation between the contractual parties is created by this article.'],
            ['XIII. Remedies and responsibility', 'A party may seek remedies available under the governing law for proven breach, including appropriate interim relief, damages or specific performance where permitted. The tribunal or competent court decides the legal requirements and any security or evidence needed. This agreement does not guarantee an injunction, punitive award, immediate asset seizure or enforcement in every country. No contractual penalty or waiver of a nonwaivable right is implied.'],
            ['XIV. Agreed substantive law and Exhibit C', `The agreement is governed by the substantive law of ${blank(d.law,'AGREED NON-U.S. JURISDICTION')}, excluding its conflict-of-laws rules to the extent permitted. Exhibit C is a reference schedule of 18 multilateral and sovereign regimes, not 18 simultaneously chosen governing laws. Treaty applicability, territorial scope, reservations, implementation and mandatory local rules must be assessed for the transaction. No “most protective country” election allows either party to replace the agreed governing law unilaterally.`],
            ['XV. WIPO arbitration and cross-border enforcement', `Disputes arising from this agreement, including formation, validity, interpretation, breach or termination, shall be resolved by arbitration administered by the WIPO Arbitration and Mediation Center under the WIPO Arbitration Rules. There shall be one arbitrator. The legal seat shall be ${blank(d.seat,'AGREED NON-U.S. SEAT')}; the language shall be ${blank(d.language,'AGREED LANGUAGE')}. The award is binding subject to applicable law. Either party may seek lawful interim measures from a competent court without waiving arbitration. Recognition or enforcement under the 1958 New York Convention remains subject to its conditions, reservations, refusal grounds and local procedures. The WIPO rules govern cost allocation and confidentiality, subject to mandatory disclosure. Emergency relief may be requested where available under those rules. Non-arbitrable matters remain with the competent authority.`],
            ['XVI. Electronic records and signatures', 'The parties may sign counterparts electronically where permitted. The execution process must identify each authorized signatory, record affirmative acceptance of the same final version and retain an accessible audit trail. Any mandatory written, qualified-signature, witnessing, registration or assignment formalities remain applicable. SHA-256 identifies the exported text’s integrity; it does not authenticate identity, intent, authority or legal enforceability. Typed names displayed in this preview are proposed particulars, not completed signatures.'],
            ['XVII. Notices, amendments and severability', 'Notices shall be sent to the notice contacts recorded in the particulars, with evidence of receipt; a party shall promptly update its contact. Amendments, additional recipients, training permissions and country riders require both parties’ written acceptance. The latest mutually signed revision controls earlier inconsistent versions within its scope. No unilateral portal update amends a signed version. Mandatory law prevails; an expressly agreed country rider controls a conflicting clause only within its stated scope. Otherwise this instrument and its accepted schedules govern the Purpose. If a clause is invalid, the remainder continues where legally possible. Existing provider terms are altered only by an authorized bilateral agreement. Neither party may assign duties or permit delegation without the other’s written consent except where mandatory law provides otherwise.'],
            ['XVIII. Completion and execution', 'Execution record IDs: Disclosing Party ___ / Receiving Party ___. Before execution, complete the parties’ legal identities, addresses and notice contacts, the Purpose, effective date, governing law, seat and language; agree any required data, training, background-IP or prior-disclosure schedules. Each signatory confirms authority to bind the identified party. Disclosing Party signature: __________________; representative/title: __________________; date: __________. Receiving Party signature: __________________; representative/title: __________________; date: __________. This preview remains an unsigned draft until both parties validly accept the same completed version.']
        ];
    }
    const status = 'UNSIGNED TEMPLATE — MUTUAL EXECUTION REQUIRED';
    const version = '2.50';
    const registry = '74-r28';
    function metadata(id) {
        return [status, 'Instrument: SNDA-' + id, 'Template version: ' + version + ' | Registry baseline: ' + registry,
            'Each party: supply registration number (if applicable), representative and capacity before signing.',
            'Confirm the completed agreement and any required separate data-processing agreement with counsel.'];
    }
    function schedules() {
        return [
            '', 'OPTIONAL SUPPLEMENTS • identify the instrument and obtain both signatures and dates on each agreed schedule.',
            'D. Training authorization • Model/version ___ Dataset ___ Purpose ___ Operators ___ Isolation ___ Retention ___ Deletion and residual weights ___ Expiry ___',
            'E. Earlier disclosures • Date ___ Sender and recipient ___ Materials ___ Agreed coverage and start date ___',
            'F. Background IP • Owner ___ Excluded technology ___ Third-party licenses ___ Permitted embedded uses ___ Separate invention assignment ___',
            'G. Approved processors • Entity ___ Location ___ Task ___ Safeguards ___ Incident notice within ___ hours of awareness, subject to earlier legal deadlines.',
            'H. Deletion certificate • Custodian ___ Materials and copies removed ___ Processors confirmed ___ Exceptions, legal basis and expiry ___ Officer signature/date ___'
        ];
    }
    function text(d = data()) {
        return [title, 'MODE C • STANDALONE INTERNATIONAL INSTRUMENT • UNSIGNED DRAFT', ...metadata('INTL-WORLDWIDE-OMNIBUS'),
            'Disclosing Party: ' + blank(d.name,'LEGAL NAME'), 'Brand / portfolio: ' + (d.org || 'Not specified'), 'Notice email: ' + blank(d.email,'EMAIL'), 'Country / region: ' + blank([d.country,d.region].filter(Boolean).join(' / '),'COUNTRY'),
            'Disclosing Party address: ' + blank(d.address,'ADDRESS'), 'Receiving Party: ' + blank(d.receiver,'LEGAL NAME'), 'Receiving Party address: ' + blank(d.receiverAddress,'ADDRESS AND COUNTRY'), 'Receiving Party email: ' + blank(d.receiverEmail,'EMAIL'),
            ...sharedArticles(d).flatMap(([heading,body])=>['',heading,body]), '', 'EXHIBIT A — SELECTED PROVIDER REFERENCES', 'Listing is informational. Only a separately identified accepting party is bound; this list grants no disclosure or training permission.',
            ...d.providers.map((p,i)=>(i+1)+'. '+p.parent+' — '+p.models), '', 'EXHIBIT C — 18 MULTILATERAL AND SOVEREIGN REGIMES', 'Reference schedule only. No incorporation of U.S. domestic law or Exhibit B. No guarantee of worldwide enforceability.',
            ...regimes.map((r,i)=>(i+1)+'. ['+r.code+'] '+r.region+'\nAuthority: '+r.authority+'\nApplication: '+r.limits+'\nOfficial reference: '+r.source), ...schedules()
        ].join('\n');
    }
    function packageDetails() {
        if (validation()) return {};
        const {providers,...details} = data();
        return details;
    }
    async function digest(value) {
        return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),b=>b.toString(16).padStart(2,'0')).join('');
    }
    function validation() {
        if(!laws.includes(read('intlGoverningLaw')) || !seats.includes(read('intlSeat'))) return 'Choose the agreed non-U.S. governing law and arbitration seat.';
        for(const [id,label] of fields.filter(([id])=>id!=='intlRegion')) {
            const el = document.getElementById(id);
            if(!el.value.trim() || !el.checkValidity()) return 'Complete '+label.toLowerCase()+'.';
        }
        return '';
    }
    async function render() {
        if(!adapter) return;
        if (adapter.active()) adapter.setDigest('');
        const sequence = ++revision, d = data(), value = text(d);
        document.getElementById('intlContractText').textContent = value;
        const query = read('exhibitCSearch').toLowerCase();
        const tbody = document.getElementById('exhibitCRows');
        tbody.replaceChildren();
        for(const r of regimes.filter(r=>Object.values(r).join(' ').toLowerCase().includes(query))) {
            const row = document.createElement('tr');
            for(const content of [r.region,r.authority,r.limits]) {const cell=document.createElement('td');cell.textContent=content;row.appendChild(cell);}
            tbody.appendChild(row);
        }
        document.getElementById('intlDraftStatus').textContent = validation() ? 'Draft • complete the international particulars below' : 'Particulars complete • both parties’ execution is still required';
        let hash = '';
        try { hash = await digest(value); } catch { /* The preview will report an unavailable digest. */ }
        if (sequence === revision && adapter.active()) adapter.setDigest(hash);
    }
    function activate() {
        document.getElementById('domesticContract').hidden = true;
        document.getElementById('internationalContract').hidden = false;
        document.getElementById('intlParticulars').hidden = false;
        document.getElementById('userDomicileSelect').required = false;
        document.getElementById('userDomicileSelect').setAttribute('aria-required','false');
        for(const id of ['modeCardOmnibus','modeCardState']) document.getElementById(id).className='p-4 sm:p-5 rounded-2xl border-2 border-slate-800 bg-slate-950/80 cursor-pointer';
        document.getElementById('modeCardInternational').setAttribute('data-active','true');
        document.getElementById('modeAIndicator').textContent='SELECT U.S. MASTER';
        document.getElementById('modeBIndicator').textContent='SELECT U.S. STATE';
        document.getElementById('domesticStateSelector').hidden=true;
        document.getElementById('domesticSignatureCard').hidden=true;
        document.getElementById('heroActiveModeLabel').textContent='International Worldwide • Mode C';
        render();
    }
    function deactivate() {
        document.getElementById('domesticContract').hidden=false;
        document.getElementById('internationalContract').hidden=true;
        document.getElementById('intlParticulars').hidden=true;
        document.getElementById('userDomicileSelect').required=true;
        document.getElementById('userDomicileSelect').setAttribute('aria-required','true');
        document.getElementById('modeCardInternational').setAttribute('data-active','false');
        document.getElementById('domesticStateSelector').hidden=false;
        document.getElementById('domesticSignatureCard').hidden=false;
    }
    function init(config) {
        adapter=config;
        const host=document.getElementById('intlFields');
        for(const [id,label,type] of fields) {
            const wrap=document.createElement('div'), lab=document.createElement('label');lab.htmlFor=id;lab.textContent=label;
            const input=document.createElement(Array.isArray(type)?'select':'input');input.id=id;
            input.required=id!=='intlRegion';input.setAttribute('aria-required',String(input.required));
            if(Array.isArray(type)){const empty=document.createElement('option');empty.value='';empty.textContent='Select by agreement';input.appendChild(empty);for(const v of type){const o=document.createElement('option');o.value=v;o.textContent=v;input.appendChild(o);}}
            else {input.type=type;input.placeholder=label;}
            input.addEventListener('input',render);input.addEventListener('change',render);wrap.append(lab,input);host.appendChild(wrap);
        }
        document.getElementById('intlTrainingConsent').addEventListener('change',render);
        document.getElementById('exhibitCSearch').addEventListener('input',render);
        document.getElementById('modeCardInternational').addEventListener('click',config.select);
        document.getElementById('intlDownloadBtn').addEventListener('click',async()=>{
            if(!await config.paid())return;
            config.download('SuperintelligenceNDA-International-Worldwide-Mode-C.txt',text());
        });
        render();
    }
        // --- 1. COMPLETE 50-STATE TRADE SECRET, UETA E-SIGN & NDA STATUTORY DATABASE (ALABAMA THROUGH WYOMING) ---
        const US_STATES_LEGAL_DB = [
            {
                code: 'AL', name: 'Alabama',
                statute: 'Alabama Trade Secrets Act, Ala. Code §§ 8-27-1 to 8-27-6',
                eSignStatute: 'Alabama UETA, Ala. Code §§ 8-1A-1 to 8-1A-20',
                limitation: 'State trade secrets only • 2 years from actual or constructive discovery (§ 8-27-5)',
                venue: 'Check defendant and claim under §§ 6-3-2 and 6-3-7',
                rider: [
                    'Alabama law, if applicable',
                    'Trade secrets. Section 8-27-2 requires business use or intended use, a listed form such as software or a process, secrecy from the public and the relevant trade, no ready derivation from public sources, reasonable secrecy efforts and significant economic value. Marking an input confidential alone does not qualify it.',
                    'Misappropriation. Section 8-27-3 addresses unprivileged use or disclosure under specified circumstances, including breach of confidence. Section 8-27-6 displaces inconsistent trade-secret common law.',
                    'Remedies. Under § 8-27-4, a court may grant appropriate equitable relief for actual or threatened misappropriation. Actual loss and attributable gains cannot duplicate recovery. Prevailing-party fees require specified bad faith or willful and malicious misappropriation. Exemplary damages require willful and malicious conduct and are subject to § 8-27-4(a)(3).',
                    'Deadlines. Section 8-27-5 allows two years from discovery of misappropriation or when reasonable diligence should have revealed it. Analyze an independent simple-contract claim separately, generally six years from breach under § 6-2-34(9). A qualifying federal DTSA claim has its own three-year discovery rule under 18 U.S.C. § 1836(d). Check accrual, exceptions and tolling promptly.',
                    'Forum. For Alabama state venue, check individual defendants under § 6-3-2 and corporations under § 6-3-7. Confirm jurisdiction and any applicable forum agreement separately.',
                    'Electronic records. Check § 8-1A-3 exclusions. Both parties must agree to transact electronically. For a covered transaction, electronic form alone does not defeat validity. Document each signer’s act and authority and retain accurate, accessible records (§§ 8-1A-5, 7, 9 and 12).',
                    'Employment. This confidentiality agreement imposes no noncompete or ban on ordinary job skills. Review any separate restraint under §§ 8-1-190 and 8-1-191. Article IX preserves protected reporting.'
                ].join('\n')
            },
            {
                code: 'AK', name: 'Alaska',
                statute: 'Alaska Uniform Trade Secrets Act, AS 45.50.910–45.50.945',
                eSignStatute: 'Alaska Uniform Electronic Transactions Act, AS 09.80.010–09.80.195',
                limitation: 'State trade secrets only • 3 years from actual or constructive discovery (AS 45.50.925)',
                venue: 'Alaska Civil Rule 3 • check where the claim arose and personal service',
                rider: [
                    'Alaska law, if applicable',
                    'Scope. AS 45.50.940 requires independent actual or potential economic value from secrecy, information not generally known or readily ascertainable by proper means by those who could benefit, and reasonable secrecy measures. Misappropriation can include acquisition with notice of improper means or unauthorized use or disclosure under specified conditions.',
                    'Time limits. AS 45.50.925 generally allows three years from discovery or when reasonable diligence should have revealed the misappropriation. Continuing misappropriation is one claim. Under AS 09.10.053, contract claims generally have three years from breach. Check inquiry notice, tolling, exceptions and any waiver separately. A federal claim has its own rule under 18 U.S.C. § 1836(d).',
                    'Other claims. AS 45.50.930 displaces conflicting state civil rules on trade-secret misappropriation. Identify any independent contractual duty and assess overlap before relying on a separate remedy.',
                    'Relief. AS 45.50.910 permits injunctions for actual or threatened misappropriation. Under AS 45.50.915, actual loss and unjust enrichment must not overlap. For willful and malicious misappropriation, a court may award exemplary damages up to twice the damages under subsection (a). AS 45.50.920 requires reasonable steps to preserve alleged secrets in litigation. Sealing is one option.',
                    'Court procedure. Review Alaska Civil Rule 3 for venue and Rule 82 for prevailing-party attorney fees, subject to applicable exceptions. Confirm jurisdiction separately.',
                    'Electronic execution. Review AS 09.80.010 exclusions and both parties’ agreement to transact electronically under AS 09.80.020. Electronic form alone does not defeat validity. Document attribution and authority and keep accurate, accessible final records (AS 09.80.040, 09.80.060 and 09.80.090).',
                    'Protected reports. Article IX preserves lawful disclosures. For covered public employees, check AS 39.90.100 and AS 39.90.110 for protections, reporting procedures and exceptions.'
                ].join('\n')
            },
            {
                code: 'AZ', name: 'Arizona',
                statute: 'Arizona Uniform Trade Secrets Act, A.R.S. §§ 44-401 to 44-407',
                eSignStatute: 'Arizona Electronic Transactions Act, A.R.S. §§ 44-7001 to 44-7061',
                limitation: 'State trade secrets only • 3 years from actual or constructive discovery (§ 44-406)',
                venue: 'A.R.S. § 12-401 • check residence, performance and corporate exceptions',
                rider: [
                    'Arizona law, if applicable',
                    'Scope. Under § 44-401, a trade secret must derive actual or potential independent economic value from being neither generally known nor readily ascertainable by proper means to those who can benefit. Reasonable secrecy measures are required. Assess acquisition by improper means and unauthorized use or disclosure separately.',
                    'Contract protection. Section 44-407 preserves contractual remedies even when the conduct involves trade-secret misappropriation. Other confidential information may remain protected by an agreed duty. Identify that duty, the breach and the basis for relief.',
                    'Time limits. Section 44-406 allows three years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation is one claim. Analyze federal claims separately under 18 U.S.C. § 1836(d). For contract claims, check the obligation, place of execution and accrual. Section 12-541(3) can allow only one year for an employment-contract breach. Review §§ 12-544(3), 12-548 and 12-550 before relying on a longer period.',
                    'Relief. Section 44-402 permits injunctions for actual or threatened misappropriation. Under § 44-403, avoid double counting actual loss and unjust enrichment. A reasonable royalty may be an alternative. For willful and malicious misappropriation a court may award exemplary damages up to twice the subsection A award. Section 44-404 permits prevailing-party fees on specified bad-faith grounds or for willful and malicious misappropriation. Section 44-405 requires reasonable protection of alleged secrets in court. Sealing is one option.',
                    'Venue. Check defendant residence and applicable exceptions under § 12-401, including written place of performance and corporate venue. Confirm jurisdiction separately.',
                    'Electronic execution. Check scope and consent under §§ 44-7003 and 44-7005. Electronic form alone does not defeat validity (§ 44-7007). Confirm whose act or electronic agent is involved (§§ 44-7009 and 44-7014). A registry listing alone proves no participation. Give each party a final copy they can save and print immediately (§ 44-7008). A locked preview is not delivery. Retain accurate, accessible final records (§ 44-7012).',
                    'Protected reports. Preserve Article IX and review § 23-1501(A)(3)(c)(ii) for qualifying employee reports of Arizona constitutional or statutory violations.'
                ].join('\n')
            },
            {
                code: 'AR', name: 'Arkansas',
                statute: 'Arkansas Trade Secrets Act, Ark. Code Ann. §§ 4-75-601 to 4-75-607',
                eSignStatute: 'Arkansas Uniform Electronic Transactions Act, Ark. Code Ann. §§ 25-32-101 to 25-32-122 (§ 25-32-121 reserved)',
                limitation: 'State trade secrets only • 3 years from actual or constructive discovery (§ 4-75-603)',
                venue: 'Ark. Code § 16-60-101 • check county of events, residence or principal office and exceptions',
                rider: [
                    'Arkansas law, if applicable',
                    'Scope. Section 4-75-601 requires independent actual or potential economic value because information is neither generally known nor readily ascertainable by proper means to others who could benefit from it. Document reasonable secrecy measures. Assess improper acquisition separately from unauthorized disclosure or use.',
                    'Overlapping claims. Section 4-75-602 displaces conflicting state civil remedies for trade-secret misappropriation. Identify the specific confidentiality promise and any independent breach. Review overlapping theories before seeking relief.',
                    'Deadlines. Section 4-75-603 allows three years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation is one claim. Do not assume each later use restarts the clock. Enforcement of written obligations generally has a five-year period from accrual (§ 16-56-111). Check exceptions, tolling and any federal claim under 18 U.S.C. § 1836(d) separately.',
                    'Relief. Section 4-75-604 permits injunctions against actual or threatened misappropriation. Section 4-75-605 requires reasonable protection of alleged secrets during litigation. Sealing is one option. Section 4-75-606 permits recovery of actual loss and unjust enrichment without double counting. Under § 4-75-607 a court may award reasonable prevailing-party fees for a bad-faith claim, bad faith in seeking or opposing termination of an injunction, or willful and malicious misappropriation.',
                    'Venue. Under § 16-60-101, check special venue rules, where substantial events occurred and relevant residence or principal office at the time. Confirm jurisdiction separately.',
                    'Electronic execution. Review §§ 25-32-103 and 25-32-105 for scope and agreement to transact electronically. Electronic form alone does not defeat validity (§ 25-32-107). Give each party a final copy they can save and print immediately (§ 25-32-108). Verify attribution and authority, preserve accurate accessible records and assess actual electronic-agent interactions (§§ 25-32-109, 25-32-112 and 25-32-114). A registry entry alone does not show acceptance.',
                    'Protected reporting. Preserve Article IX. For covered public employees, review § 21-1-603 for good-faith reports to an appropriate authority and the applicable notice conditions.'
                ].join('\n')
            },
            {
                code: 'CA', name: 'California',
                statute: 'California Uniform Trade Secrets Act (CUTSA), Cal. Civ. Code §§ 3426 to 3426.11',
                eSignStatute: 'California UETA, Cal. Civ. Code §§ 1633.1 to 1633.17',
                limitation: 'State trade secrets only • 3 years from actual or constructive discovery (§ 3426.6)',
                venue: 'Cal. Code Civ. Proc. §§ 395 and 395.5 • check parties and performance. See Labor Code § 925 for employees.',
                rider: [
                    'California law, if applicable',
                    'Scope. Civil Code § 3426.1 requires actual or potential independent economic value from secrecy and reasonable secrecy measures. Identify what is not generally known to the public or to others who could benefit. Independent derivation or reverse engineering alone is not improper means. Assess unauthorized acquisition, use and disclosure separately. Section 3426.7 preserves contractual remedies even when based on misappropriation.',
                    'Deadlines. Section 3426.6 allows three years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation is one claim. Contract actions generally run from breach, with four years for written instruments and two years for oral agreements (Code Civ. Proc. §§ 337 and 339). Check exceptions, tolling and any federal claim under 18 U.S.C. § 1836(d) separately.',
                    'Relief. Civil Code § 3426.2 permits injunctions for actual or threatened misappropriation. Under § 3426.3 avoid duplicating actual loss and unjust enrichment. If neither is provable, the court may order a time-limited reasonable royalty. For willful and malicious misappropriation, the court may award exemplary damages up to twice the award under subdivision (a) or (b). Section 3426.4 permits prevailing-party fees and costs for specified bad faith or willful and malicious misappropriation.',
                    'Court procedure. In California state court, identify the alleged secret with reasonable particularity before discovery about it (Code Civ. Proc. § 2019.210). Seek appropriate protections under Civil Code § 3426.5. Check venue under Code Civ. Proc. §§ 395 and 395.5 and jurisdiction separately.',
                    'Electronic execution. Review Civil Code §§ 1633.3 and 1633.5 for scope and electronic consent. Electronic form alone does not defeat validity (§ 1633.7). Give each party a final copy they can save and print immediately (§ 1633.8). Document signer authority, attribution, retention and any electronic-agent interactions (§§ 1633.9, 1633.12 and 1633.14).',
                    'Employment. Review Business and Professions Code § 16600, Government Code § 12964.5 and Labor Code §§ 232, 232.5 and 1102.5. Separate review is needed for employment, separation or settlement terms, including Code Civ. Proc. § 1001 where applicable.'
                ].join('\n')
            },
            {
                code: 'CO', name: 'Colorado',
                statute: 'Colorado Uniform Trade Secrets Act, C.R.S. §§ 7-74-101 to 7-74-110',
                eSignStatute: 'Colorado Uniform Electronic Transactions Act, C.R.S. §§ 24-71.3-101 to 24-71.3-121',
                limitation: 'State trade secrets only • 3 years from actual or constructive discovery (§ 7-74-107)',
                venue: 'C.R.C.P. 98(c) • check residence, agreed performance and consumer exceptions',
                rider: [
                    'Colorado law, if applicable',
                    'Scope. Under § 7-74-102, identify the secret and valuable business or professional information and the measures the owner took to limit access to selected people for limited purposes. Distinguish improper acquisition from unauthorized disclosure or use. Section 7-74-108 preserves contractual remedies even when based on misappropriation.',
                    'Deadlines. Section 7-74-107 allows three years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation is one claim. Contract actions generally have three years from actual or reasonably diligent discovery of breach (§§ 13-80-101 and 13-80-108(6)). Check § 13-80-103.5 exceptions, tolling and federal claims under 18 U.S.C. § 1836(d) separately.',
                    'Relief. Section 7-74-103 permits injunctions for actual or threatened misappropriation. Under § 7-74-104, avoid double counting actual loss and unjust enrichment. A reasonable royalty may be an alternative. For fraud, malice or willful and wanton disregard of the injured party’s rights and feelings, a court or jury may add exemplary damages up to the amount awarded under subsection (1). This Colorado cap is separate from the federal rule in Article XIII.',
                    'Court procedure. Section 7-74-105 permits reasonable prevailing-party fees for specified bad faith or willful and malicious misappropriation. Section 7-74-106 requires reasonable protection of alleged secrets in court. Sealing is one option. Check venue under C.R.C.P. 98(c) and jurisdiction separately.',
                    'Electronic execution. Review §§ 24-71.3-103 and 24-71.3-105 for scope and electronic consent. Electronic form alone does not defeat validity (§ 24-71.3-107). Give each party a final copy they can save and print immediately (§ 24-71.3-108). Document attribution, accessible retention and any electronic-agent interactions (§§ 24-71.3-109, 24-71.3-112 and 24-71.3-114).',
                    'Workplace use. Review §§ 8-2-113(3)(b), 8-5-102 and 24-34-407. This template excludes restrictions on discussion of alleged discriminatory or unfair employment practices. Do not add such a restriction without reviewing all statutory conditions, including a separate compliance addendum signed by all parties.'
                ].join('\n')
            },
            {
                code: 'CT', name: 'Connecticut',
                statute: 'Connecticut Uniform Trade Secrets Act, Conn. Gen. Stat. §§ 35-50 to 35-58',
                eSignStatute: 'Connecticut Uniform Electronic Transactions Act, Conn. Gen. Stat. §§ 1-266 to 1-286',
                limitation: 'State trade secrets only • 3 years from actual or constructive discovery (§ 35-56)',
                venue: 'Conn. Gen. Stat. § 51-345 • check judicial district, residency, party type and exceptions',
                rider: [
                    'Connecticut law, if applicable',
                    'Scope. Under § 35-51, identify information with actual or potential independent economic value because others who could benefit do not generally know it and cannot readily ascertain it by proper means. Document reasonable secrecy measures and the facts supporting improper acquisition or unauthorized use or disclosure.',
                    'Overlapping claims. Unless otherwise agreed, § 35-57 supersedes conflicting state civil law on misappropriation. It preserves independent contract and other civil claims and legally required disclosures. Review noncontractual claims even if the information falls short of a trade secret (Dur-A-Flex, Inc. v. Dy).',
                    'Deadlines. Under § 35-56, count three years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation is one claim. Written contract claims generally have six years from accrual (§ 52-576). Check oral executory contracts (§ 52-581), exceptions, tolling and federal claims under 18 U.S.C. § 1836(d) separately.',
                    'Relief. Section 35-52 permits injunctions for actual or threatened misappropriation. If barring future use would be unreasonable, a court may condition that use on a time-limited reasonable royalty. Section 35-53(a) allows actual loss plus unjust enrichment without double counting. For wilful and malicious misappropriation, the court may add punitive damages up to twice the subsection (a) award and reasonable prevailing-party fees (§ 35-53(b)).',
                    'Procedure. Section 35-54 also permits reasonable prevailing-party fees for bad-faith claims or bad faith in seeking or resisting termination of an injunction. Section 35-55 requires reasonable judicial protection of alleged secrets. Request appropriate safeguards before filing. Verify jurisdiction separately from venue.',
                    'Electronic execution. Check scope and agreement to transact electronically (§§ 1-268 and 1-270). Electronic form alone does not defeat validity (§ 1-272). Allow immediate printing and storage of the final record (§ 1-273). Document attribution, retention and automated transactions (§§ 1-274, 1-277 and 1-279). If the sender knows a consumer did not receive a readable record, address the nonwaivable presumption of failed delivery (§ 1-284).'
                ].join('\n')
            },
            {
                code: 'DE', name: 'Delaware',
                statute: 'Delaware Uniform Trade Secrets Act, 6 Del. C. §§ 2001 to 2009',
                eSignStatute: 'Delaware Uniform Electronic Transactions Act, 6 Del. C. §§ 12A-101 to 12A-117',
                limitation: 'State trade secrets only • 3 years from actual or constructive discovery (6 Del. C. § 2006)',
                venue: 'Check court jurisdiction, county and cost consequences (10 Del. C. §§ 341, 342 and 5102)',
                rider: [
                    'Delaware law, if applicable',
                    'Scope. Under 6 Del. C. § 2001, document reasonable secrecy efforts and actual or potential independent economic value from information being neither generally known nor readily ascertainable by proper means to those who could profit from it. Check knowledge and circumstances for improper acquisition or unauthorized disclosure or use. Section 2007 preserves contractual remedies even when based on misappropriation but displaces conflicting civil remedies for misappropriation.',
                    'Deadlines. Section 2006 allows three years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation is one claim. Assess 18 U.S.C. § 1836(d) separately. Ordinary contract claims generally run three years from breach. Under 10 Del. C. § 8106(c), a qualifying written agreement involving at least $100,000 may specify a period subject to a 20-year ceiling from accrual. No extension is made here. Check tolling, exceptions and the borrowing rule for out-of-state claims (§ 8121).',
                    'Relief. Under 6 Del. C. § 2002, courts may enjoin actual or threatened misappropriation and in exceptional circumstances condition future use on a time-limited reasonable royalty. Section 2003(a) permits actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized disclosure or use, subject to equitable limits. For wilful and malicious misappropriation, the court may add exemplary damages up to twice the subsection (a) award (§ 2003(b)).',
                    'Procedure. Section 2004 permits reasonable prevailing-party fees for bad-faith claims, bad faith in seeking or resisting termination of an injunction, or wilful and malicious misappropriation. Section 2005 requires reasonable judicial protection of alleged secrets. Seek safeguards before filing. Check whether another Delaware court provides an adequate remedy before choosing Chancery.',
                    'Electronic execution. Check statutory exclusions, including entity-law matters, and agreement to transact electronically (6 Del. C. §§ 12A-103 and 12A-105). Electronic form alone does not defeat validity (§ 12A-107). Allow immediate printing and storage of the final record (§ 12A-108). Document attribution, retention, automated transactions and receipt (§§ 12A-109, 12A-112, 12A-114 and 12A-115). Review §§ 1-301 and 2708 for any exclusive forum choice under § 12A-117.'
                ].join('\n')
            },
            {
                code: 'FL', name: 'Florida',
                statute: 'Florida Uniform Trade Secrets Act (FUTSA), Fla. Stat. §§ 688.001 to 688.009',
                eSignStatute: 'Florida Uniform Electronic Transaction Act, Fla. Stat. § 668.50',
                limitation: 'State trade secrets only • 3 years from actual or constructive discovery (§ 688.007)',
                venue: 'Fla. Stat. §§ 47.011 and 47.051 • check county, nonresident and corporate rules',
                rider: [
                    'Florida law, if applicable',
                    'Scope. Under § 688.002, identify information with actual or potential independent economic value because those who could benefit do not generally know it and cannot readily ascertain it by proper means. Document reasonable secrecy efforts and the knowledge and circumstances of improper acquisition or unauthorized disclosure or use. Section 688.008 preserves contractual remedies even when based on misappropriation and displaces conflicting civil remedies for misappropriation.',
                    'Deadlines. Section 688.007 allows three years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation is one claim. Claims founded on a written contract generally have five years from accrual when the last element occurs (§§ 95.11(2)(b) and 95.031(1)). Section 95.03 voids terms shortening statutory filing periods for actions arising from the contract. Check exceptions, tolling and federal claims under 18 U.S.C. § 1836(d) separately.',
                    'Relief. Section 688.003 permits injunctions for actual or threatened misappropriation and, exceptionally, a time-limited royalty for future use. Subject to equitable limits, § 688.004(1) allows actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized disclosure or use. For willful and malicious misappropriation, a court may add exemplary damages up to twice the subsection (1) award (§ 688.004(2)).',
                    'Procedure. Section 688.005 permits reasonable prevailing-party fees for bad-faith claims, bad faith in seeking or resisting termination of an injunction, or willful and malicious misappropriation. Request reasonable judicial safeguards under § 688.006 subject to § 69.081. Check jurisdiction separately from venue.',
                    'Workers. Review § 542.335 and any applicable CHOICE Act provisions (§§ 542.43–542.45) before adding employment restraints. For private-sector retaliation claims, check coverage, reporting route, proof and deadlines under §§ 448.101–448.103. Section 448.102(1) has specific written notice, correction opportunity and sworn writing requirements. Under § 448.102(3), the employee must show that the challenged activity, policy or practice would violate the law if carried out. Belief alone is insufficient. Neither completion nor a prior adjudication is required (Gessner v. Southern Co.).',
                    'Electronic execution. Verify scope and consent under § 668.50(3) and (5). Electronic form alone does not defeat validity under subsection (7). Allow immediate printing and storage of the final record under subsection (8). Document attribution, accessible retention, automated transactions and receipt under subsections (9), (12), (14) and (15).'
                ].join('\n')
            },
            {
                code: 'GA', name: 'Georgia',
                statute: 'Georgia Trade Secrets Act of 1990, O.C.G.A. §§ 10-1-760 to 10-1-767',
                eSignStatute: 'Georgia Uniform Electronic Transactions Act, O.C.G.A. §§ 10-12-1 to 10-12-20',
                limitation: 'State trade secrets only • 5 years from actual or constructive discovery (§ 10-1-766)',
                venue: 'Ga. Const. Art. VI, Sec. II, Para. VI • check defendant residence, exceptions and corporate venue (§ 14-2-510)',
                rider: [
                    'Georgia law, if applicable',
                    'Scope. Under § 10-1-761, identify nonpublic information with actual or potential economic value because those who could benefit do not generally know it and cannot readily ascertain it by proper means. Document reasonable secrecy efforts. Distinguish improper acquisition from unauthorized disclosure or use. Independent development and reverse engineering of a secret acquired without misappropriation are not improper means under this statute.',
                    'Overlapping claims. Section 10-1-767 preserves contractual duties and remedies even when based on misappropriation. Check displacement of conflicting noncontractual remedies based on the same allegations (Robins v. Supermarket Equipment Sales).',
                    'Deadlines. Section 10-1-766 allows five years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation by one person is one claim against that person. Assess each downstream recipient separately. Simple written contracts generally have six years from when due and payable (§ 9-3-24). Check § 9-3-25, exceptions, tolling and federal claims under 18 U.S.C. § 1836(d) separately.',
                    'Relief. Section 10-1-762 permits injunctions for actual or threatened misappropriation. Section 10-1-763 allows actual loss plus nonduplicative unjust enrichment. Only if neither damages nor unjust enrichment is proved by a preponderance of the evidence may the court measure damages by a reasonable royalty for unauthorized disclosure or use, limited to the period use could have been prohibited. For willful and malicious misappropriation the court may add exemplary damages up to twice the subsection (a) award.',
                    'Procedure. Section 10-1-764 permits reasonable prevailing-party fees for bad-faith claims, bad faith in seeking or resisting termination of an injunction, or willful and malicious misappropriation. Section 10-1-765 requires reasonable judicial safeguards for alleged secrets. Request protection before filing and check jurisdiction separately from venue.',
                    'Electronic execution. Check scope and agreement to transact electronically (§§ 10-12-3 and 10-12-5). Electronic form alone does not defeat validity (§ 10-12-7). Allow immediate printing and storage of the final record (§ 10-12-8). Document attribution, accessible retention, automated transactions and receipt (§§ 10-12-9, 10-12-12, 10-12-14 and 10-12-15).'
                ].join('\n')
            },
            {
                code: 'HI', name: 'Hawaii',
                statute: 'Hawaii Uniform Trade Secrets Act, Haw. Rev. Stat. §§ 482B-1 to 482B-9',
                eSignStatute: 'Hawaii Uniform Electronic Transactions Act, Haw. Rev. Stat. §§ 489E-1 to 489E-19',
                limitation: 'State trade secrets only • 3 years from actual or constructive discovery (§ 482B-7)',
                venue: 'HRS § 603-36(5) • check circuit where claim arose, defendant domicile and multiple-defendant rule',
                rider: [
                    'Hawaii law, if applicable',
                    'Scope. Under § 482B-2, document reasonable secrecy efforts and actual or potential independent economic value from information being neither generally known nor readily ascertainable by proper means to those who could benefit. Check knowledge and circumstances for improper acquisition or unauthorized use or disclosure. Section 482B-8 preserves contractual remedies even when based on misappropriation and displaces conflicting civil remedies for misappropriation.',
                    'Deadlines. Section 482B-7 allows three years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation is one claim. Ordinary contract claims generally have six years from accrual (§ 657-1). Check exceptions, tolling and federal claims under 18 U.S.C. § 1836(d) separately.',
                    'Relief. Section 482B-3 permits injunctions for actual or threatened misappropriation and, exceptionally, a time-limited royalty for future use. Subject to equitable limits, § 482B-4(a) allows actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized disclosure or use. For wilful and malicious misappropriation, the court may add exemplary damages up to twice the subsection (a) award (§ 482B-4(b)).',
                    'Procedure. Section 482B-5 permits reasonable prevailing-party fees for bad-faith claims, bad faith in seeking or resisting termination of an injunction, or wilful and malicious misappropriation. Section 482B-6 requires reasonable judicial protection of alleged secrets. Request safeguards before filing and check jurisdiction separately from venue.',
                    'Employment. Review the technology business definition in § 480-4(d) before adding any employment restriction. Check § 378-2.2(c) for investigation and proceeding exceptions. Under § 378-63, a whistleblower retaliation action generally has two years from the alleged violation and its own venue rules.',
                    'Electronic execution. Check scope and consent to transact electronically (§§ 489E-3 and 489E-5). Electronic form alone does not defeat validity (§ 489E-7). Allow immediate printing and storage of the final record (§ 489E-8). Document attribution, accessible retention, automated transactions and receipt (§§ 489E-9, 489E-12, 489E-14 and 489E-15).'
                ].join('\n')
            },
            {
                code: 'ID', name: 'Idaho',
                statute: 'Idaho Trade Secrets Act, Idaho Code §§ 48-801 to 48-807',
                eSignStatute: 'Idaho Uniform Electronic Transactions Act, Idaho Code §§ 28-50-101 to 28-50-120',
                limitation: 'State trade secrets only • 3 years from actual or constructive discovery (§ 48-805)',
                venue: 'Idaho Code § 5-404 • check county where claim arose, defendant residence and Idaho corporation rules',
                rider: [
                    'Idaho law, if applicable',
                    'Scope. Under § 48-801(5), document reasonable secrecy efforts and actual or potential independent economic value from information being neither generally known nor readily ascertainable by proper means to those who could benefit. For the computer program definition in § 48-801(4), check functionality, input capability and a prominent copyright notice or proprietary or confidential marking within or on the media. Marking alone does not establish secrecy.',
                    'Claims. Distinguish improper acquisition from unauthorized disclosure or use. Section 48-806 preserves contractual remedies even when based on misappropriation and displaces conflicting civil remedies for misappropriation. Review any separate direct competition restriction under §§ 44-2701 to 44-2704.',
                    'Deadlines. Section 48-805 allows three years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation is one claim. From breach, generally allow five years for written contracts (§ 5-216) and four years for contracts not founded on a writing (§ 5-217). Check exceptions, tolling and federal claims under 18 U.S.C. § 1836(d) separately.',
                    'Relief. Section 48-802 permits injunctions for actual or threatened misappropriation and, exceptionally, a time-limited royalty for future use. Subject to equitable limits, § 48-803(1) permits actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized disclosure or use. For willful and malicious misappropriation, the court may add exemplary damages up to twice the subsection (1) award (§ 48-803(2)). Check § 6-1604 separately.',
                    'Procedure. Request reasonable judicial safeguards for alleged secrets under § 48-804 before filing. Assess prevailing-party fees separately under § 12-120(3) for qualifying commercial transactions. Check jurisdiction and special venue rules. Covered public employees generally have 180 days from the alleged violation to sue under § 6-2105.',
                    'Electronic execution. Check scope and consent to transact electronically (§§ 28-50-103 and 28-50-105). Electronic form alone does not defeat validity (§ 28-50-107). Allow immediate printing and storage of the final record (§ 28-50-108). Document attribution, accessible retention, automated transactions and receipt (§§ 28-50-109, 28-50-112, 28-50-114 and 28-50-115).'
                ].join('\n')
            },
            {
                code: 'IL', name: 'Illinois',
                statute: 'Illinois Trade Secrets Act (ITSA), 765 ILCS 1065/1 to 1065/9',
                eSignStatute: 'Illinois Uniform Electronic Transactions Act, 815 ILCS 333/1 to 333/20',
                limitation: 'State trade secrets only • 5 years from actual or constructive discovery (765 ILCS 1065/7)',
                venue: '735 ILCS 5/2-101 and 5/2-102 • check defendant residence, transaction county and corporate rules',
                rider: [
                    'Illinois law, if applicable',
                    'Scope. Under 765 ILCS 1065/2, identify information sufficiently secret to have actual or potential economic value because others who could benefit do not generally know it. Document reasonable confidentiality efforts. Reverse engineering and independent development are not improper means under this statute. Assess acquisition, disclosure and use separately. Section 8 preserves contractual remedies even when based on misappropriation and displaces conflicting civil remedies for misappropriation.',
                    'Deadlines. Under 765 ILCS 1065/7, count five years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation is one claim. From accrual, qualifying written contracts generally have ten years and unwritten contracts five years (735 ILCS 5/13-206 and 5/13-205). Check whether the writing identifies the parties and essential terms. Review special periods, tolling and federal claims under 18 U.S.C. § 1836(d) separately.',
                    'Relief. Under 765 ILCS 1065/3, courts may enjoin actual or threatened misappropriation. An overriding public interest may justify a limited royalty for future use if prohibition would be unreasonable. Section 4(a) allows actual loss plus nonduplicative unjust enrichment. Only if neither damages nor unjust enrichment is proved by a preponderance of the evidence may the court measure damages by a reasonable royalty for unauthorized disclosure or use. For willful and malicious misappropriation, the court may add exemplary damages up to twice the subsection (a) award (§ 4(b)).',
                    'Procedure. Under 765 ILCS 1065/5, reasonable prevailing-party fees are discretionary for bad-faith claims, bad faith in seeking or resisting termination of an injunction, or willful and malicious misappropriation. Section 6 requires reasonable judicial protection of alleged secrets. Request safeguards before filing. Confirm jurisdiction separately from venue.',
                    'Workplace use. Check the Workplace Transparency Act (820 ILCS 96/1-10 through 1-50), including covered nonemployees. This template does not settle employment claims. Review any separate settlement or termination agreement under Section 1-30, including separate consideration for confidentiality, review and revocation rights. Check 820 ILCS 90/5 before adding restraints on competition.',
                    'Electronic execution. Check scope and consent under 815 ILCS 333/3 and 333/5. Electronic form alone does not defeat validity (§ 7). Allow immediate printing and storage of the final record (§ 8). Document attribution, accessible retention, electronic agents and receipt (§§ 9, 12, 14 and 15).'
                ].join('\n')
            },
            {
                code: 'IN', name: 'Indiana',
                statute: 'Indiana Uniform Trade Secrets Act, Ind. Code §§ 24-2-3-1 to 24-2-3-8',
                eSignStatute: 'Indiana Uniform Electronic Transactions Act, Ind. Code §§ 26-2-8-101 to 26-2-8-302',
                limitation: 'State trade secrets only • 3 years from actual or constructive discovery (§ 24-2-3-7)',
                venue: 'Indiana Trial Rule 75(A) • check preferred venue, individual residences and relevant offices',
                rider: [
                    'Indiana law, if applicable',
                    'Scope. Under § 24-2-3-2, document reasonable secrecy efforts and actual or potential independent economic value because those who could benefit do not generally know the information and cannot readily ascertain it by proper means. Assess knowledge and circumstances for improper acquisition or unauthorized disclosure or use. Section 24-2-3-1(c) preserves contract and criminal law. Check displacement of overlapping civil theories even if trade-secret status fails (HDNet v. North American Boxing Council).',
                    'Deadlines. Section 24-2-3-7 allows three years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation is one claim. From accrual, modern written contracts other than for payment of money generally have ten years (§ 34-11-2-11). Check six-year periods for written payment obligations and unwritten contracts (§§ 34-11-2-9 and 34-11-2-7), employment exceptions (§ 34-11-2-1), tolling and federal claims under 18 U.S.C. § 1836(d) separately.',
                    'Relief. Section 24-2-3-3 permits injunctions for actual or threatened misappropriation and, exceptionally, a limited royalty if prohibiting future use would be unreasonable. Section 24-2-3-4(a) allows actual loss plus nonduplicative unjust enrichment. Only when neither damages nor unjust enrichment can be proved may the court order a reasonable royalty under subsection (b), limited to the period use could have been prohibited. For willful and malicious misappropriation, the court may add exemplary damages up to twice the subsection (a) award under subsection (c).',
                    'Procedure. Section 24-2-3-5 permits reasonable prevailing-party fees for bad-faith claims, bad faith in seeking or resisting termination of an injunction, or willful and malicious misappropriation. Request reasonable judicial protection of alleged secrets under § 24-2-3-6 before filing. Confirm jurisdiction, preferred venue and transfer deadlines separately.',
                    'Electronic execution. Check scope and agreement to transact electronically (§§ 26-2-8-103 and 26-2-8-104). Electronic form alone does not defeat validity (§ 26-2-8-106). Verify retention at receipt and printing and download capability (§ 26-2-8-107). Document attribution, accessible retention, automation and receipt (§§ 26-2-8-108, 26-2-8-111, 26-2-8-113 and 26-2-8-114).'
                ].join('\n')
            },
            {
                code: 'IA', name: 'Iowa',
                statute: 'Iowa Uniform Trade Secrets Act, Iowa Code §§ 550.1 to 550.8',
                eSignStatute: 'Iowa Uniform Electronic Transactions Act, Iowa Code ch. 554D, subch. I (§§ 554D.101 to 554D.124)',
                limitation: 'State trade secrets only • 3 years from actual or constructive discovery (§ 550.8)',
                venue: 'Iowa Code §§ 616.7, 616.14 and 616.17 • check specified performance, related office and defendant residence',
                rider: [
                    'Iowa law, if applicable',
                    'Scope. Under § 550.2, document reasonable secrecy efforts and actual or potential independent economic value from information being neither generally known nor readily ascertainable by proper means to those who could benefit. Check actual knowledge or reason to know for acquisition, disclosure and use. Under § 550.5, express or implied owner consent to the disclosure is a complete defense for that disclosure in a chapter 550 action for injunction or damages. Record the exact scope of consent. Evaluate contractual duties and training permissions separately.',
                    'Deadlines. Section 550.8 allows three years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation is one claim. From accrual, written contracts generally have ten years (§ 614.1(5)(a)) and unwritten contracts five years (§ 614.1(4)). Assess exceptions, tolling and federal claims under 18 U.S.C. § 1836(d) separately.',
                    'Relief. Under § 550.3 the owner may ask the district court to enjoin actual or threatened misappropriation. In exceptional circumstances the court may condition future use on a time-limited royalty. Subject to equitable limits, § 550.4(1) permits actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized disclosure or use. For willful and malicious misappropriation, the court may add exemplary damages up to twice the subsection 1 award (§ 550.4(2)).',
                    'Procedure. Section 550.6 permits actual and reasonable prevailing-party attorney fees for bad-faith claims, bad faith in seeking or resisting termination of an injunction, or willful and malicious misappropriation. Section 550.7 requires reasonable judicial protection of alleged secrets. Request safeguards before filing and check jurisdiction separately from venue.',
                    'Electronic execution. Check scope and agreement to transact electronically (§§ 554D.104 and 554D.106). Electronic form alone does not defeat validity (§ 554D.108). Allow immediate printing and storage of the final record (§ 554D.110). Document attribution, accessible retention, automated transactions and receipt (§§ 554D.111, 554D.114, 554D.116 and 554D.117).'
                ].join('\n')
            },
            {
                code: 'KS', name: 'Kansas',
                statute: 'Kansas Uniform Trade Secrets Act, K.S.A. §§ 60-3320 to 60-3330',
                eSignStatute: 'Kansas Uniform Electronic Transactions Act, K.S.A. §§ 16-1601 to 16-1620',
                limitation: 'State trade secrets only • 3 years from actual or constructive discovery (§ 60-3325)',
                venue: 'K.S.A. §§ 60-603 to 60-605 • check residence, corporate qualification and county where the claim arose',
                rider: [
                    'Kansas law, if applicable',
                    'Scope. Under § 60-3320, identify information with actual or potential independent economic value because others who could benefit do not generally know it and cannot readily ascertain it by proper means. Document reasonable secrecy efforts. Assess knowledge and circumstances for improper acquisition or unauthorized disclosure or use. Section 60-3326 preserves contractual remedies even when based on misappropriation and displaces conflicting civil remedies for misappropriation.',
                    'Deadlines. Section 60-3325 allows three years from discovery of misappropriation or when reasonable diligence should have revealed it. Continuing misappropriation is one claim. Check § 60-3330 for conduct predating the Act. From breach, written contracts generally have five years (§ 60-511) and unwritten contracts three years (§ 60-512). Review special periods, tolling and federal claims under 18 U.S.C. § 1836(d) separately.',
                    'Relief. Section 60-3321 permits injunctions for actual or threatened misappropriation and, in exceptional circumstances, a time-limited royalty for future use. Subject to equitable limits, § 60-3322(a) allows actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized disclosure or use. For willful and malicious misappropriation, the court may add exemplary damages up to twice the subsection (a) award (§ 60-3322(b)).',
                    'Procedure. Section 60-3323 permits reasonable prevailing-party fees for bad-faith claims, bad faith in seeking or resisting termination of an injunction, or willful and malicious misappropriation. Section 60-3324 requires reasonable judicial protection of alleged secrets. Seek safeguards before filing. Confirm jurisdiction separately from venue.',
                    'Employment. Review any separate restrictive covenant under § 50-163. Check invention disclosure and notice requirements under § 44-130. For covered state employees, check classified or unclassified status immediately. Section 75-2973(f) and (h) provide distinct 90-day procedures for disciplinary challenges.',
                    'Electronic execution. Check scope and agreement to transact electronically (§§ 16-1603 and 16-1605). Electronic form alone does not defeat validity (§ 16-1607). Allow immediate printing and storage of the final record (§ 16-1608). Document attribution, accessible retention, automated transactions and receipt (§§ 16-1609, 16-1612, 16-1614 and 16-1615).'
                ].join('\n')
            },
            {
                code: 'KY', name: 'Kentucky',
                statute: 'Kentucky Uniform Trade Secrets Act, KRS 365.880 to 365.900',
                eSignStatute: 'Kentucky Uniform Electronic Transactions Act, KRS 369.101 to 369.120',
                limitation: 'State trade secrets only • 3 years from actual or reasonably diligent discovery (KRS 365.890)',
                venue: 'Check special county rules including KRS 452.450 for corporations before applying KRS 452.480.',
                rider: [
                    'Kentucky law, if applicable',
                    'Scope. Under KRS 365.880, information must have actual or potential independent economic value from being neither generally known nor readily ascertainable by proper means to others who could profit from it. Reasonable secrecy efforts are required. Assess improper acquisition, use or disclosure and the applicable knowledge and duty requirements separately.',
                    'Relief. KRS 365.882 permits injunctions for actual or threatened misappropriation, protective acts and, exceptionally, a time-limited royalty for future use. KRS 365.884 allows actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized disclosure or use, subject to the inequitable change-of-position exception. For willful and malicious misappropriation, the court may add exemplary damages up to twice the subsection (1) award.',
                    'Fees and secrecy. Under KRS 365.886 the court may award reasonable prevailing-party attorney fees for a bad-faith claim, bad faith in bringing or opposing a motion to terminate an injunction, or willful and malicious misappropriation. KRS 365.888 requires reasonable judicial measures to preserve alleged secrets.',
                    'Deadlines. Under KRS 365.890 the clock starts when misappropriation is discovered or reasonably should have been discovered. Continuing misappropriation is one claim. KRS 365.892 preserves contractual remedies. From accrual, written contracts executed after July 15, 2014 generally have ten years, earlier writings including that date fifteen years, and unwritten contracts five years (KRS 413.160, 413.090 and 413.120). Check special rules and shorter deadlines, including 90 days under KRS 61.103(2).',
                    'Execution. Confirm electronic consent, attribution and retention under KRS 369.105, 369.107–369.109 and 369.112. A sender who inhibits printing or storage cannot enforce the electronic record against that recipient (KRS 369.108(3)).'
                ].join('\n')
            },
            {
                code: 'LA', name: 'Louisiana',
                statute: 'Louisiana Uniform Trade Secrets Act, La. R.S. 51:1431 to 51:1439',
                eSignStatute: 'Louisiana Uniform Electronic Transactions Act, La. R.S. 9:2601 to 9:2621',
                limitation: 'State trade secrets only • 3 years from discovery or when reasonable diligence should have revealed the misappropriation (La. R.S. 51:1436)',
                venue: 'Check defendant-specific parish rules and contract alternatives (La. C.C.P. arts. 42 and 76.1), subject to mandatory venue.',
                rider: [
                    'Louisiana law, if applicable',
                    'Scope. La. R.S. 51:1431 requires reasonable secrecy efforts and independent actual or potential economic value because others who could benefit do not generally know and cannot readily ascertain the information by proper means. Assess improper acquisition, disclosure or use, consent, knowledge and duties separately.',
                    'Relief. Under 51:1432 a court may enjoin actual or threatened misappropriation and order protective acts. If prohibiting future use would be unreasonable, a court may condition use on a royalty for no longer than the permissible prohibition. Section 51:1433 allows actual loss and nonduplicative unjust enrichment. It supplies no exemplary damages multiplier.',
                    'Fees and secrecy. Section 51:1434 permits reasonable prevailing-party attorney fees for a bad-faith claim, bad faith in seeking or opposing termination of an injunction, or willful and malicious misappropriation. Section 51:1435 requires reasonable judicial protection of alleged trade secrets.',
                    'Prescription. Continuing misappropriation is one claim (51:1436). Section 51:1437 displaces conflicting state civil liability rules for trade secret misappropriation. It preserves criminal liability and contractual or other civil relief independent of misappropriation. Check overlapping claims separately. Personal actions generally prescribe in ten years unless legislation provides otherwise (La. Civ. Code art. 3499).',
                    'Execution. Confirm scope, consent, recognition, attribution and retention under La. R.S. 9:2603, 9:2605, 9:2607–2609 and 9:2612. Sender interference with storage or printing makes the record unenforceable against the recipient under 9:2608(C).'
                ].join('\n')
            },
            {
                code: 'ME', name: 'Maine',
                statute: 'Maine Uniform Trade Secrets Act, 10 M.R.S. §§ 1541 to 1548',
                eSignStatute: 'Maine Uniform Electronic Transactions Act, 10 M.R.S. §§ 9401 to 9420',
                limitation: 'State trade secrets only • 4 years from discovery or when reasonable diligence should have revealed the misappropriation (10 M.R.S. § 1547)',
                venue: 'Check county of residence or where the cause of action arose, subject to party-specific rules and exceptions (14 M.R.S. § 501).',
                rider: [
                    'Maine law, if applicable',
                    'Scope. Under 10 M.R.S. § 1542, a trade secret requires reasonable secrecy efforts and actual or potential independent economic value because those who could benefit do not generally know and cannot readily ascertain it by proper means. Evaluate acquisition, disclosure or use, consent, duties and knowledge separately.',
                    'Relief. Section 1543 permits orders against actual or threatened misappropriation and affirmative protection. In exceptional circumstances a court may condition future use on a reasonable royalty for no longer than use could have been prohibited.',
                    'Damages. Section 1544 allows actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized use or disclosure, subject to the inequitable change-of-position exception. For willful and malicious misappropriation, the court may add exemplary damages up to twice the subsection 1 award.',
                    'Fees and secrecy. Section 1545 permits reasonable prevailing-party attorney fees for a bad-faith claim, bad faith in seeking or opposing termination of an injunction, or willful and malicious misappropriation. Section 1546 requires reasonable judicial safeguards for alleged secrets.',
                    'Deadlines. Continuing misappropriation is one claim (§ 1547). Section 1548 preserves contractual remedies even when based on misappropriation, express legal disclosure duties and the Maine Tort Claims Act. Ordinary contract actions generally have six years from accrual under 14 M.R.S. § 752. Check special periods separately.',
                    'Execution. Verify consent, attribution, retention and receipt (10 M.R.S. §§ 9405, 9407–9409, 9412 and 9415). Sender interference with storage or printing makes the electronic record unenforceable against the recipient under § 9408(3).'
                ].join('\n')
            },
            {
                code: 'MD', name: 'Maryland',
                statute: 'Maryland Uniform Trade Secrets Act, Md. Code, Com. Law §§ 11-1201 to 11-1209',
                eSignStatute: 'Maryland Uniform Electronic Transactions Act, Md. Code, Com. Law §§ 21-101 to 21-120',
                limitation: 'State trade secrets only • 3 years from discovery or when reasonable diligence should have revealed the misappropriation (Com. Law § 11-1206)',
                venue: 'Check defendant residence, regular business, employment or habitual vocation, corporate principal offices and exceptions (Md. Code, Cts. & Jud. Proc. §§ 6-201 to 6-203).',
                rider: [
                    'Maryland law, if applicable',
                    'Scope. Under Com. Law § 11-1201, information must have actual or potential independent economic value because others who could benefit do not generally know and cannot readily ascertain it by proper means. Reasonable secrecy measures are essential. Evaluate acquisition, use or disclosure, knowledge, duties and consent separately.',
                    'Relief. Section 11-1202 permits injunctions against actual or threatened misappropriation and affirmative protective orders. In exceptional circumstances a court may condition future use on a reasonable royalty for no longer than use could have been prohibited.',
                    'Damages. Section 11-1203 permits actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized disclosure or use, subject to the inequitable change-of-position exception. For willful and malicious misappropriation, a court may add exemplary damages up to twice the subsection (a) award.',
                    'Fees and secrecy. Section 11-1204 permits reasonable prevailing-party attorney fees for a bad-faith claim, bad faith seeking or opposing termination of an injunction, or willful and malicious misappropriation. Section 11-1205 requires reasonable judicial safeguards for alleged secrets.',
                    'Deadlines. Continuing misappropriation is one claim (§ 11-1206). Section 11-1207 preserves contractual remedies even when based on misappropriation and protects State personnel defenses and immunities. Ordinary contract claims generally have three years from accrual. Check the separate 12-year rule and exceptions for contracts under seal (Cts. & Jud. Proc. §§ 5-101 and 5-102).',
                    'Execution. Review Com. Law §§ 21-102, 21-104, 21-106 through 21-108, 21-111 and 21-114. Blocking storage or printing defeats enforcement of the electronic record against the affected recipient under § 21-107(c).'
                ].join('\n')
            },
            {
                code: 'MA', name: 'Massachusetts',
                statute: 'Massachusetts Uniform Trade Secrets Act, M.G.L. c. 93, §§ 42 to 42G',
                eSignStatute: 'Massachusetts Uniform Electronic Transactions Act, M.G.L. c. 110G, §§ 1 to 18',
                limitation: 'State trade secrets only • 3 years from discovery or when reasonable diligence should have revealed the misappropriation (M.G.L. c. 93, § 42E)',
                venue: 'Check residence, usual place of business and special corporate venue rules (M.G.L. c. 223, §§ 1 and 8).',
                rider: [
                    'Massachusetts law, if applicable',
                    'Scope. Under M.G.L. c. 93, § 42, identify specific information, recorded or otherwise. At the time of alleged misappropriation, it must offer actual or potential economic advantage because others who could benefit do not generally know and cannot readily ascertain it by proper means. Reasonable protective efforts are required. Assess acquisition, disclosure or use, duties, knowledge and consent separately.',
                    'Relief. Section 42A permits equitable relief for actual or threatened misappropriation, affirmative protective steps and, exceptionally, a royalty for future use limited to the permissible injunction period. Section 42B allows actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized use or disclosure, subject to the inequitable change-of-position exception. For willful and malicious misappropriation, a court may add exemplary damages up to twice the subsection (a) award.',
                    'Fees and procedure. Under § 42C, reasonable prevailing-party attorney fees and costs are discretionary for bad faith in bringing or defending a claim or seeking or resisting entry or termination of an injunction, or for willful and malicious misappropriation. Section 42D requires judicial secrecy safeguards, particularized allegations and sufficient identification of each secret before related discovery.',
                    'Deadlines. Continuing disclosure or use is one claim (§ 42E). Check § 42F before pursuing contract relief. From accrual, ordinary contract claims generally have six years and contracts under seal twenty years (M.G.L. c. 260, §§ 1 and 2). Check exceptions and separate statutory periods.',
                    'Execution. Confirm consent, attribution, retention and receipt under M.G.L. c. 110G, §§ 5, 7–9, 12 and 15. A sender blocking storage or printing cannot enforce that electronic record against the recipient (§ 8(c)).'
                ].join('\n')
            },
            {
                code: 'MI', name: 'Michigan',
                statute: 'Michigan Uniform Trade Secrets Act, MCL 445.1901 to 445.1910',
                eSignStatute: 'Michigan Uniform Electronic Transactions Act, MCL 450.831 to 450.849',
                limitation: 'State trade secrets only • 3 years from discovery or when reasonable diligence should have revealed the misappropriation (MCL 445.1907)',
                venue: 'Check defendant residence, business or corporate registered office, statutory fallback and claim-specific exceptions (MCL 600.1621 and 600.1629).',
                rider: [
                    'Michigan law, if applicable',
                    'Scope. Under MCL 445.1902, information must have actual or potential independent economic value because others who could benefit do not generally know and cannot readily ascertain it by proper means. Reasonable secrecy efforts are required. Assess acquisition, disclosure or use, consent, knowledge and duties separately.',
                    'Relief. MCL 445.1903 permits injunctions against actual or threatened misappropriation and affirmative protective steps. If prohibiting future use would be unreasonable, the court may condition use on a reasonable royalty for no longer than use could have been prohibited. MCL 445.1904 permits actual loss plus nonduplicative unjust enrichment or an alternative royalty for unauthorized disclosure or use, subject to the inequitable change-of-position exception.',
                    'Fees and secrecy. MCL 445.1905 permits discretionary reasonable prevailing-party attorney fees for a bad-faith claim, bad faith seeking or opposing termination of an injunction, or willful and malicious misappropriation. MCL 445.1906 requires reasonable judicial protection of alleged trade secrets.',
                    'Deadlines. Continuing misappropriation is one claim (MCL 445.1907). MCL 445.1908 preserves contractual remedies even when based on misappropriation. Ordinary breach claims for damages or money due generally have six years from accrual (MCL 600.5807(9) and 600.5827). The Whistleblowers’ Protection Act has a separate 90-day period from the alleged violation (MCL 15.363).',
                    'Execution. Verify consent, attribution, retention and receipt under MCL 450.835, 450.837 to 450.839, 450.842 and 450.845. Sender interference with storage or printing makes the electronic record unenforceable against the recipient under MCL 450.838(3).'
                ].join('\n')
            },
            {
                code: 'MN', name: 'Minnesota',
                statute: 'Minnesota Uniform Trade Secrets Act, Minn. Stat. §§ 325C.01 to 325C.07 (short title § 325C.08)',
                eSignStatute: 'Minnesota Uniform Electronic Transactions Act, Minn. Stat. §§ 325L.01 to 325L.19',
                limitation: 'State trade secrets only • 3 years from discovery or when reasonable diligence should have revealed the misappropriation (Minn. Stat. § 325C.06)',
                venue: 'Check defendant residence, where all or part of the cause arose and special rules for corporations and covered employee claims (§§ 542.09 and 181.988, subd. 3).',
                rider: [
                    'Minnesota law, if applicable',
                    'Scope. Minn. Stat. § 325C.01 requires reasonable secrecy efforts and actual or potential independent economic value because others who could benefit do not generally know and cannot readily ascertain the information by proper means. Lack of express notice alone does not defeat protection if the recipient knew or had reason to know the owner expected secrecy. Assess acquisition, use, disclosure, duties, knowledge and consent separately.',
                    'Relief. Section 325C.02 permits injunctions for actual or threatened misappropriation, affirmative protective measures and, exceptionally, a royalty for future use limited to the permissible prohibition period. Section 325C.03 allows actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized use or disclosure, subject to the inequitable change-of-position exception. For willful and malicious misappropriation a court may add exemplary damages up to twice the paragraph (a) award.',
                    'Fees and secrecy. Section 325C.04 permits reasonable prevailing-party attorney fees for a bad-faith claim, bad faith seeking or opposing termination of an injunction, or willful and malicious misappropriation. Section 325C.05 requires reasonable judicial protection of alleged secrets.',
                    'Deadlines. Continuing misappropriation is one claim (§ 325C.06). Section 325C.07 preserves contractual remedies even when based on misappropriation. Ordinary express or implied contract claims generally have six years under § 541.05, subd. 1(1), subject to the UCC and special periods.',
                    'Execution. Check consent, recognition, attribution, retention and receipt under §§ 325L.05, 325L.07 to 325L.09, 325L.12 and 325L.15. A sender blocking printing or storage cannot enforce that electronic record against the recipient (§ 325L.08(c)).'
                ].join('\n')
            },
            {
                code: 'MS', name: 'Mississippi',
                statute: 'Mississippi Uniform Trade Secrets Act, Miss. Code Ann. §§ 75-26-1 to 75-26-19',
                eSignStatute: 'Mississippi Uniform Electronic Transactions Act, Miss. Code Ann. §§ 75-12-1 to 75-12-39',
                limitation: 'State trade secrets only • 3 years from discovery or when reasonable diligence should have revealed the misappropriation (§ 75-26-13)',
                venue: 'For circuit court, check defendant residence, corporate principal place of business or substantial acts, omissions or injury-causing events (§ 11-11-3). Verify special venue separately.',
                rider: [
                    'Mississippi law, if applicable',
                    'Scope. Under Miss. Code Ann. § 75-26-3, information requires reasonable secrecy measures and independent actual or potential economic value because those who could benefit do not generally know and cannot readily ascertain it by proper means. Evaluate acquisition, disclosure or use, knowledge, duties and consent separately.',
                    'Relief. Section 75-26-5 permits injunctions for actual or threatened misappropriation, affirmative protection and, exceptionally, a future-use royalty for no longer than the permissible prohibition. Section 75-26-7 allows actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized use or disclosure, subject to the inequitable change-of-position exception.',
                    'Fees and secrecy. Section 75-26-9 permits discretionary reasonable prevailing-party attorney fees for a bad-faith claim, bad faith seeking or opposing termination of an injunction, or willful and malicious misappropriation. Section 75-26-11 requires reasonable judicial protection of alleged trade secrets.',
                    'Deadlines. Continuing misappropriation is one claim (§ 75-26-13). Section 75-26-15 preserves contractual remedies even when based on misappropriation. From accrual, ordinary written and unwritten contract claims generally have three years, but unwritten employment contracts generally have one year (§§ 15-1-49 and 15-1-29). Check special statutes and UCC rules.',
                    'Execution. Verify consent, recognition, attribution, retention and receipt under §§ 75-12-9, 75-12-13, 75-12-15, 75-12-17, 75-12-23 and 75-12-29. A sender blocking storage or printing cannot enforce the electronic record against that recipient (§ 75-12-15(c)).'
                ].join('\n')
            },
            {
                code: 'MO', name: 'Missouri',
                statute: 'Missouri Uniform Trade Secrets Act, RSMo §§ 417.450 to 417.467',
                eSignStatute: 'Missouri Uniform Electronic Transactions Act, RSMo §§ 432.200 to 432.295',
                limitation: 'State trade secrets only • 5 years from discovery or when reasonable diligence should have revealed the misappropriation (RSMo § 417.461)',
                venue: 'Check defendant residence and party configuration for non-tort suits. If any count alleges a tort, check first injury and special rules (RSMo § 508.010).',
                rider: [
                    'Missouri law, if applicable',
                    'Scope. Under § 417.453, information requires reasonable secrecy efforts and independent actual or potential economic value because others who could benefit do not generally know and cannot readily ascertain it by proper means. Assess acquisition, disclosure or use, knowledge, consent and duties separately.',
                    'Relief. Section 417.455 permits injunctions for actual or threatened misappropriation, affirmative protection and, exceptionally, a future-use royalty limited to the permissible prohibition period. Section 417.457 permits actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized disclosure or use, subject to the inequitable change-of-position exception. Section 417.459 requires reasonable judicial protection of alleged secrets.',
                    'Deadlines. Continuing misappropriation is one claim (§ 417.461). Section 417.463 preserves contractual remedies even when based on misappropriation. Ordinary contract claims generally have five years (§ 516.120). The ten-year rule in § 516.110(1) concerns enforcement of a written promise to pay money or property. Under § 516.100 check when damage was sustained and capable of ascertainment. Verify exceptions separately.',
                    'Execution. Check consent, recognition, attribution, retention and receipt under §§ 432.220, 432.230, 432.235, 432.240, 432.255 and 432.270. Sender interference with printing or storage makes the electronic record unenforceable against that recipient (§ 432.235.3).'
                ].join('\n')
            },
            {
                code: 'MT', name: 'Montana',
                statute: 'Montana Uniform Trade Secrets Act, MCA §§ 30-14-401 to 30-14-409',
                eSignStatute: 'Montana Uniform Electronic Transactions Act, MCA §§ 30-18-101 to 30-18-118',
                limitation: 'State trade secrets only • 3 years from discovery or when reasonable diligence should have revealed the misappropriation (MCA § 30-14-407)',
                venue: 'Check defendant residence or county of contract performance and separate tort rules (MCA §§ 25-2-121 and 25-2-122).',
                rider: [
                    'Montana law, if applicable',
                    'Scope. Under MCA § 30-14-402, information or computer software must have actual or potential independent economic value because others who could benefit do not generally know and cannot readily ascertain it by proper means. Reasonable secrecy efforts are required. Assess acquisition, disclosure or use, consent, knowledge and duties separately.',
                    'Relief. Section 30-14-403 permits injunctions for actual or threatened misappropriation, affirmative protection and, exceptionally, a future-use royalty limited to the permissible prohibition period. Section 30-14-404 allows actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized use, subject to the inequitable change-of-position exception.',
                    'Fees and secrecy. Section 30-14-405 permits reasonable prevailing-party costs and attorney fees for a bad-faith claim, bad faith seeking or opposing termination of an injunction, or willful and malicious misappropriation. Section 30-14-406 requires reasonable judicial protection of alleged secrets.',
                    'Deadlines. Continuing misappropriation is one claim (§ 30-14-407). Section 30-14-408 preserves contractual remedies even when based on misappropriation. Under § 27-2-202 and 2025 Mont. Laws ch. 174, § 3, covered written-contract damages actions filed on or after October 1, 2025 generally have six years. Unwritten contract claims generally have five years. Check accrual and special periods separately.',
                    'Execution. Verify consent, recognition, attribution, retention and receipt under §§ 30-18-104, 30-18-106 to 30-18-108, 30-18-111 and 30-18-114. Blocking printing or storage makes the electronic record unenforceable against the affected recipient (§ 30-18-107(3)).'
                ].join('\n')
            },
            {
                code: 'NE', name: 'Nebraska',
                statute: 'Nebraska Trade Secrets Act, Neb. Rev. Stat. §§ 87-501 to 87-507',
                eSignStatute: 'Nebraska Uniform Electronic Transactions Act, Neb. Rev. Stat. §§ 86-612 to 86-643',
                limitation: 'State trade secrets only • 4 years from discovery or when reasonable diligence should have revealed the misappropriation (§ 87-506)',
                venue: 'Check defendant residence, where the claim arose or where all or part of the underlying transaction occurred, subject to exceptions (§ 25-403.01).',
                rider: [
                    'Nebraska law, if applicable',
                    'Scope. Under Neb. Rev. Stat. § 87-502, information must derive actual or potential independent economic value from being unknown to and unascertainable by proper means by others who could benefit from disclosure or use. Reasonable secrecy efforts are required. Assess acquisition, disclosure or use, knowledge, duties and consent separately.',
                    'Relief. Section 87-503 permits injunctions for actual or threatened misappropriation, affirmative protection and, exceptionally, a royalty for future use limited to the permissible prohibition period. Section 87-504 permits actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized disclosure or use, subject to the inequitable change-of-position exception.',
                    'Secrecy. Section 87-505 requires reasonable judicial safeguards. Disclosure or publication in or resulting from a court proceeding does not constitute abandonment of the trade secret.',
                    'Deadlines. Continuing misappropriation is one claim (§ 87-506). Check § 87-507 for conduct beginning before July 9, 1988. Ordinary written contract claims generally have five years (§ 25-205) and unwritten contracts four years (§ 25-206). Check separate accrual rules, special periods and exceptions.',
                    'Execution. Verify consent, recognition, attribution, retention and receipt under §§ 86-632, 86-634 to 86-636, 86-639 and 86-642. A sender blocking storage or printing cannot enforce the electronic record against the affected recipient (§ 86-635(3)).'
                ].join('\n')
            },
            {
                code: 'NV', name: 'Nevada',
                statute: 'Nevada Uniform Trade Secrets Act, NRS 600A.010 to 600A.100',
                eSignStatute: 'Nevada Uniform Electronic Transactions Act, NRS 719.010 to 719.360',
                limitation: 'State trade secrets only • 3 years from discovery or when reasonable diligence should have revealed the misappropriation (NRS 600A.080)',
                venue: 'Check agreed performance, where the obligation arose and defendant residence under NRS 13.010 and 13.040. Confirm exceptions and jurisdiction separately.',
                rider: [
                    'Nevada law, if applicable',
                    'Scope. NRS 600A.030 requires independent economic value from secrecy and reasonable secrecy efforts. Assess improper acquisition, unauthorized use or disclosure and the applicable knowledge and duty requirements separately. A contract breach alone does not establish misappropriation.',
                    'Relief. Under NRS 600A.040 a court may enjoin actual or threatened misappropriation and order protective steps. On application, the injunction ends when the trade secret ceases to exist, subject to a reasonable extension to eliminate residual advantage. Exceptional royalty conditions cannot outlast the period use could be prohibited. Courts must take reasonable steps to protect alleged secrets under NRS 600A.070.',
                    'Damages. NRS 600A.050 allows actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized disclosure or use. Check whether a material, prejudicial change of position before knowledge or reason to know makes recovery inequitable.',
                    'Timing. Continuing misappropriation is one claim under NRS 600A.080. Check NRS 600A.100 for conduct beginning before July 1, 1987. Contract periods are separate, generally six years for written and four for unwritten obligations under NRS 11.190, subject to exceptions and accrual rules.',
                    'Overlap. NRS 600A.090 displaces conflicting Nevada civil remedies for misappropriation but preserves contract remedies, independent civil claims and criminal remedies subject to NRS 600A.035. Avoid duplicative recovery.'
                ].join('\n')
            },
            {
                code: 'NH', name: 'New Hampshire',
                statute: 'New Hampshire Uniform Trade Secrets Act, RSA 350-B:1 to 350-B:9',
                eSignStatute: 'New Hampshire Uniform Electronic Transactions Act, RSA 294-E:1 to 294-E:20',
                limitation: 'State trade secrets only • 3 years from discovery or when reasonable diligence should have revealed the misappropriation (RSA 350-B:6)',
                venue: 'For transitory actions under RSA 507:9, use a county or judicial district where a party resides if any party inhabits the state. Otherwise any county or judicial district is available under that rule. Check jurisdiction and special rules separately.',
                rider: [
                    'New Hampshire law, if applicable',
                    'Scope. RSA 350-B:1 covers acquisition with knowledge or reason to know of improper means. For use or disclosure without consent, assess improper acquisition, knowledge, duties of secrecy or limited use, and the special rules for accident or mistake.',
                    'Relief. Under RSA 350-B:2, courts may enjoin actual or threatened misappropriation and compel protective steps. On application, the injunction ends once the secret ceases to exist, subject to a reasonable extension to eliminate commercial advantage. Exceptional royalties for future use cannot outlast the permissible prohibition. Courts must reasonably preserve alleged secrets under RSA 350-B:5.',
                    'Damages. RSA 350-B:3 allows actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized disclosure or use. A material, prejudicial change of position before knowledge or reason to know may make monetary recovery inequitable.',
                    'Timing. Continuing misappropriation is one claim under RSA 350-B:6. Ordinary contract claims generally run three years from the act or omission under RSA 508:4, subject to delayed discovery of injury and causation and other exceptions. Check RSA 508:5 separately for debt actions on sealed contracts.',
                    'Employment. This NDA imposes no noncompete. Review any separate restraint for pre-acceptance delivery to new hires and the low-wage employee ban under RSA 275:70 and 275:70-a.'
                ].join('\n')
            },
            {
                code: 'NJ', name: 'New Jersey',
                statute: 'New Jersey Trade Secrets Act, N.J.S.A. 56:15-1 to 56:15-9',
                eSignStatute: 'New Jersey Uniform Electronic Transactions Act, N.J.S.A. 12A:12-1 to 12A:12-26',
                limitation: 'State trade secrets only • 3 years from discovery or when reasonable diligence should have revealed the misappropriation (N.J.S.A. 56:15-8)',
                venue: 'Under NJ Court Rule 4:3-2(a)(3) and (b), generally check county of accrual, party residence at filing or service on a nonresident defendant. Check business residence, special venue rules and jurisdiction separately.',
                rider: [
                    'New Jersey law, if applicable',
                    'Scope. N.J.S.A. 56:15-2 requires reasonable secrecy efforts and independent economic value from information being neither generally known nor readily ascertainable by proper means by those who could benefit. Check acquisition, use or disclosure, consent, knowledge and duties separately. Unauthorized or excessive access can be improper.',
                    'Relief. Under 56:15-3 courts may enjoin actual or threatened misappropriation and compel protective steps. On application the injunction ends when the secret ceases to exist, subject to a reasonable extension to eliminate commercial advantage. Exceptional future royalties cannot outlast the permissible prohibition. Courts must reasonably protect alleged secrets consistent with court rules under 56:15-7.',
                    'Damages. Under 56:15-4 assess actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized use or disclosure. Circumstances including material prejudicial reliance before knowledge or reason to know may make recovery inequitable.',
                    'Timing. Continuing misappropriation is one claim under 56:15-8. The Act excludes misappropriation beginning before January 5, 2012, including its continuation. Unsealed contract claims generally run six years from accrual under 2A:14-1(a), subject to exceptions.',
                    'Overlap. Under 56:15-9 remedies are cumulative except for conflicting state civil remedies for trade secret misappropriation. Conflicting New Jersey Tort Claims Act provisions control for public entities and public employees.',
                    'Employment settlements. Check the bold, prominent notice required by 10:5-12.8(b) in covered settlements. This Agreement is not a settlement. Attempted enforcement of prohibited terms can trigger employee fees and costs under 10:5-12.9.'
                ].join('\n')
            },
            {
                code: 'NM', name: 'New Mexico',
                statute: 'New Mexico Uniform Trade Secrets Act, NMSA 1978, §§ 57-3A-1 to 57-3A-7',
                eSignStatute: 'New Mexico Uniform Electronic Transactions Act, NMSA 1978, §§ 14-16-1 to 14-16-21',
                limitation: 'State trade secrets only • 3 years from discovery or when reasonable diligence should have revealed the misappropriation (§ 57-3A-7)',
                venue: 'For transitory district court actions check party residence, place of contracting or performance and where the claim arose. Review nonresident and foreign corporation rules separately (§ 38-3-1(A), (F)). Confirm jurisdiction.',
                rider: [
                    'New Mexico law, if applicable',
                    'Scope. Under § 57-3A-2 assess acquisition with knowledge or reason to know of improper means. For disclosure or use without consent, check improper acquisition, knowledge, secrecy or use duties and the timing of notice in accident or mistake cases.',
                    'Relief. Under § 57-3A-3 courts may enjoin actual or threatened misappropriation and order protective steps. On application the injunction ends when the secret ceases to exist, subject to a reasonable extension to eliminate commercial advantage. Exceptional royalty conditions for future use cannot exceed the permissible prohibition period.',
                    'Damages. Section 57-3A-4 permits actual loss plus nonduplicative unjust enrichment or an alternative reasonable royalty for unauthorized disclosure or use. A material and prejudicial change of position before knowledge or reason to know may make monetary recovery inequitable.',
                    'Timing. Continuing misappropriation is one claim under § 57-3A-7. Contract claims generally have separate periods of six years for written contracts and four years for unwritten contracts (§§ 37-1-3 and 37-1-4). Check accrual and exceptions.',
                    'Settlements. Under § 50-4-36 covered settlements may protect the amount, identifying facts at the employee’s request and underlying claim facts only at the employee’s sole request. Other covered confidentiality terms are void. This NDA is not a settlement or an employee request.'
                ].join('\n')
            },
            {
                code: 'NY', name: 'New York',
                statute: 'New York common-law trade secrets, Ashland Management v. Janien, 82 N.Y.2d 395, and Schroeder v. Pinterest, 133 A.D.3d 12',
                eSignStatute: 'New York Electronic Signatures and Records Act (ESRA), State Technology Law §§ 301 to 309',
                limitation: 'State trade secret tort generally 3 years from accrual (CPLR 214(4)). Check injury and distinct later acts. Do not assume discovery restarts the period.',
                venue: 'Check written venue terms, party residence at commencement, substantial events or omissions and the no-resident rule (CPLR 501 and 503). Confirm jurisdiction separately.',
                rider: [
                    'New York law, if applicable',
                    'Timing. Ordinary contract claims generally have six years from accrual under CPLR 213(2), subject to exceptions. Check CPLR 202 for claims accruing elsewhere, including its resident exception. Distinguish new wrongs from lasting harm.',
                    'Procedure. For a preliminary injunction assess likelihood of success, irreparable harm, equities and any required undertaking (CPLR 6301 and 6312). Seek appropriate discovery protection under CPLR 3103.',
                    'Forum. General Obligations Law §§ 5-1401 and 5-1402 provide special routes for eligible transactions of at least $250,000 for law selection and $1 million for forum access. Check exclusions, covered defendants, New York law selection and consent to jurisdiction. Other agreements require separate analysis.',
                    'Covered settlements. Confidentiality of underlying facts must reflect the complainant’s preference. Provide terms to all parties in plain written English and the complainant’s primary language if applicable. General Obligations Law § 5-336(1) allows up to 21 days to consider. Where CPLR 5003-b applies, wait the full 21 days before documenting the preference. All parties must sign. Allow at least seven days to revoke before effectiveness.',
                    'Releases. Under § 5-336(3), a covered release is unenforceable if the complainant must pay liquidated damages or forfeit consideration for nondisclosure or non-disparagement breaches, or affirmatively deny the unlawful conduct.'
                ].join('\n')
            },
            {
                code: 'NC', name: 'North Carolina',
                statute: 'North Carolina Trade Secrets Protection Act, N.C. Gen. Stat. §§ 66-152 to 66-157',
                eSignStatute: 'North Carolina UETA, N.C.G.S. §§ 66-311 to 66-330',
                limitation: 'State misappropriation claims must be filed within 3 years after discovery or when discovery reasonably should have occurred (§ 66-157).',
                venue: 'Check special rules first, then county of residence at filing, nonresident rules and transfer (§§ 1-82 and 1-83).',
                rider: [
                    'North Carolina law, if applicable',
                    'Timing. Ordinary contract claims generally have three years from accrual (§§ 1-15 and 1-52(1)). Check exceptions separately.',
                    'Proof. Under § 66-155, assess substantial evidence of actual or constructive knowledge and a specific opportunity to acquire for use or disclosure, or unauthorized acquisition, disclosure or use. Preserve rebuttal evidence and other defenses.',
                    'Forum. For contracts entered into in North Carolina, § 22B-3 generally voids terms requiring out-of-state litigation or arbitration of contract disputes. Check non-consumer loans, unanimous consent when the dispute arises and federal preemption. For computer information agreements, check § 66-329 before selecting another state’s law.',
                    'Retaliation. Under §§ 95-242 and 95-243, employees generally have 180 days from the alleged violation to file a written complaint with the Commissioner of Labor and 90 days from issuance of a right-to-sue letter to sue. Check filing requirements and special venue.'
                ].join('\n')
            },
            {
                code: 'ND', name: 'North Dakota',
                statute: 'North Dakota Uniform Trade Secrets Act, N.D. Cent. Code §§ 47-25.1-01 to 47-25.1-08',
                eSignStatute: 'North Dakota Electronic Transactions, N.D.C.C. §§ 9-16-01 to 9-16-19',
                limitation: 'File within 3 years after actual discovery or when reasonable diligence would have revealed the misappropriation. Continuing misappropriation is one claim (§ 47-25.1-06).',
                venue: 'Check special rules, including where a domestic corporation or LLC transacts business. Otherwise use a defendant’s county of residence at filing. If none resides in the state, check plaintiff residence or where the claim arose (§§ 28-04-04 and 28-04-05).',
                rider: [
                    'North Dakota law, if applicable',
                    'Claims. Section 47-25.1-07 displaces conflicting state civil remedies for trade secret misappropriation but preserves contract remedies, independent civil claims and criminal remedies. Ordinary contract claims generally have six years from accrual, subject to §§ 28-01-15 and 41-02-104 (§ 28-01-16(1)).',
                    'Enforcement. Section 9-08-05 generally voids contractual restrictions on ordinary judicial enforcement or the time to enforce rights. Check statutory authorization and controlling federal law before relying on a forum or arbitration clause.',
                    'Retaliation. Under § 34-01-20(3) and (4), calendar 180 days for an employee civil action from the latest applicable event: violation, completion of department proceedings or completion of a qualifying grievance procedure. Exhaust required remedies and check whether statutory appeal forecloses this action. A complaint for optional department assistance is due within 300 days of the alleged wrongdoing. Do not wait for that deadline to assess suit.'
                ].join('\n')
            },
            {
                code: 'OH', name: 'Ohio',
                statute: 'Ohio Uniform Trade Secrets Act, Ohio Rev. Code §§ 1333.61 to 1333.69',
                eSignStatute: 'Ohio Uniform Electronic Transactions Act, Ohio Rev. Code §§ 1306.01 to 1306.15 (§ 1306.05)',
                limitation: 'File within 4 years after discovery or when reasonable diligence would have revealed the misappropriation. Continuing misappropriation is one claim (§ 1333.66).',
                venue: 'Ohio Civ.R. 3(C) options include the defendant’s residence, principal place of business, relevant activities or where all or part of the claim arose. Check special rules and transfer.',
                rider: [
                    'Ohio law, if applicable',
                    'Claims. Section 1333.67 displaces conflicting state civil remedies for trade secret misappropriation. It preserves contractual remedies, civil remedies independent of misappropriation and criminal remedies.',
                    'Timing. From accrual, ordinary written contract claims generally have six years and unwritten contract claims four years (§§ 2305.06 and 2305.07). Check consumer transactions, special statutes and transition rules separately.',
                    'Reporting. For qualifying violations under § 4113.52(A)(1)(f), notify a supervisor or responsible officer orally, then provide a detailed written report. If the employer neither corrects nor makes a reasonable good-faith effort within 24 hours from the earlier of oral notice or receipt of the report, that provision permits detailed written reporting to specified authorities. Other reporting rights remain independent.',
                    'Retaliation. Section 4113.52(D) generally allows 180 days from discipline or retaliation to sue in common pleas court. Check the exclusion for appointing-authority action following a § 124.341(A) report.'
                ].join('\n')
            },
            {
                code: 'OK', name: 'Oklahoma',
                statute: 'Oklahoma Uniform Trade Secrets Act, 78 Okla. Stat. §§ 85 to 94',
                eSignStatute: 'Oklahoma Uniform Electronic Transactions Act, 12A O.S. §§ 15-101 to 15-120. See § 15-121 separately for certification authorities.',
                limitation: 'File within 3 years after discovery or when reasonable diligence would have revealed the misappropriation. Continuing misappropriation is one claim (78 O.S. § 91).',
                venue: 'Check domestic corporations and LLCs under 12 O.S. § 134, nonresidents and foreign corporations under § 137, then the residual residence and summons rules in § 139.',
                rider: [
                    'Oklahoma law, if applicable',
                    'Claims. Under 78 O.S. § 92, conflicting state civil remedies for trade secret misappropriation are displaced. Contract remedies, other civil remedies independent of misappropriation and criminal remedies remain available where otherwise supported.',
                    'Timing. Ordinary written contract claims generally have five years from accrual and unwritten contract claims three years (12 O.S. § 95(A)(1) and (2)). Check special statutes. Review limitations on ordinary judicial enforcement and shortened deadlines under 15 O.S. § 216 before relying on a dispute clause.',
                    'Mobility. Check the narrow goodwill sale and partnership dissolution exceptions under 15 O.S. §§ 218 and 219. Section 219B separately addresses recruitment of employees and independent contractors. This agreement creates no recruitment restriction.'
                ].join('\n')
            },
            {
                code: 'OR', name: 'Oregon',
                statute: 'Oregon Uniform Trade Secrets Act, Or. Rev. Stat. §§ 646.461 to 646.475',
                eSignStatute: 'Oregon UETA, ORS §§ 84.001 to 84.061',
                limitation: 'File within 3 years after discovery or when reasonable diligence would have revealed the misappropriation. Continuing misappropriation is one claim (ORS 646.471).',
                venue: 'Under ORS 14.080, absent a special rule, use the county where a defendant resides at commencement or the claim arose. Check entity residence. If no defendant resides in Oregon, any county is available under that rule.',
                rider: [
                    'Oregon law, if applicable',
                    'Claims. ORS 646.473 supersedes conflicting state civil remedies for trade secret misappropriation but preserves contract remedies, other civil remedies independent of misappropriation, criminal remedies and specified public defenses. Ordinary contract claims generally have six years from accrual, subject to exceptions (ORS 12.010 and 12.080(1)).',
                    'Workplace releases. Under ORS 659A.370(2) and (3), include covered confidentiality, nondisparagement, settlement secrecy or no-rehire terms only at the employee’s request. Do not condition a settlement offer on that request. Provide the ORS 659A.375 policy and allow at least seven days after signing to revoke. Effectiveness must await expiration of that period. Check statutory exceptions separately.',
                    'Medical licensees. Review ORS 653.297 and 653.298 before use. Check the parties, statutory definition of an NDA, protected proprietary material, exceptions and applicable dates. Covered restrictions may be void.'
                ].join('\n')
            },
            {
                code: 'PA', name: 'Pennsylvania',
                statute: 'Pennsylvania Uniform Trade Secrets Act (PUTSA), 12 Pa.C.S. §§ 5301 to 5308',
                eSignStatute: 'Pennsylvania Electronic Transactions Act, Act 69 of 1999, §§ 301, 303 to 305, 308 and 901',
                limitation: 'File within 3 years after discovery or when reasonable diligence would have revealed the misappropriation (12 Pa.C.S. § 5307). Assess each act separately.',
                venue: 'Check Pa.R.Civ.P. 1006 for individuals and 2179 for corporations and similar entities. Review where the claim arose, relevant transactions, service on individuals and corporate office or regular business locations.',
                rider: [
                    'Pennsylvania law, if applicable',
                    'Timing. In Heraeus Medical GmbH v. Esschem, Inc., the Third Circuit applied separate accrual to continuing misappropriation under Pennsylvania law. Later acts do not revive expired claims. Check current controlling authority. Ordinary written and express oral contract claims generally have four years from accrual, subject to exceptions (42 Pa.C.S. §§ 5502 and 5525(a)(3), (8)).',
                    'Claims. Under 12 Pa.C.S. § 5308, PUTSA displaces conflicting state civil remedies for trade secret misappropriation. It preserves contractual remedies, other civil remedies independent of trade secret misappropriation and criminal remedies.',
                    'Protected reports. Check public body status, funding, covered work and statutory definitions. Under § 4(a) of the Pennsylvania Whistleblower Law, a civil action must be brought within 180 days after the alleged violation. Review civil service procedures separately.'
                ].join('\n')
            },
            {
                code: 'RI', name: 'Rhode Island',
                statute: 'Rhode Island Uniform Trade Secrets Act, R.I. Gen. Laws §§ 6-41-1 to 6-41-11',
                eSignStatute: 'Rhode Island UETA, R.I.G.L. §§ 42-127.1-1 to 42-127.1-20',
                limitation: 'File within 3 years after discovery or when reasonable diligence would have revealed the misappropriation. Continuing misappropriation is one claim (§ 6-41-6).',
                venue: 'Check residence of a party or where a defendant is found, corporate location and nonresident rules. Distinguish superior court counties from district court divisions (§§ 9-4-3 to 9-4-5).',
                rider: [
                    'Rhode Island law, if applicable',
                    'Claims. Section 6-41-7 displaces conflicting state civil remedies for trade secret misappropriation but preserves contractual remedies, independent civil remedies and criminal remedies. Ordinary contract claims generally have ten years from accrual unless a special period applies (§ 9-1-13(a)).',
                    'Employment. Sections 28-59-2 and 28-59-3 distinguish confidentiality agreements from noncompetes. Check protections for nonexempt employees, qualifying students, employees age 18 or younger and low-wage employees. This agreement creates no noncompete.',
                    'Whistleblower claims. Section 28-50-4 allows a civil action within three years after the alleged violation for injunctive relief, treble damages or both. Check superior court venue where the violation occurred, the complainant resides or the respondent resides or has its principal place of business.'
                ].join('\n')
            },
            {
                code: 'SC', name: 'South Carolina',
                statute: 'South Carolina Trade Secrets Act, S.C. Code Ann. §§ 39-8-10 to 39-8-130',
                eSignStatute: 'South Carolina UETA, S.C. Code Ann. §§ 26-6-10 to 26-6-210',
                limitation: 'File within 3 years after discovery or when reasonable diligence would have revealed the misappropriation. Continuing misappropriation is one claim (§ 39-8-70).',
                venue: 'Under § 15-7-30, check defendant type, residence, principal place of business and where the most substantial part of the act or omission occurred. Check special venue rules first.',
                rider: [
                    'South Carolina law, if applicable',
                    'Claims. Section 39-8-110 displaces conflicting state civil remedies for trade secret misappropriation but preserves contractual remedies and the South Carolina Tort Claims Act. Assess independent civil claims separately.',
                    'Timing. Ordinary contract claims generally have three years (§ 15-3-530(1)). Check sealed instruments under § 15-3-520 and other exceptions. Section 15-3-140 generally prevents a shorter contractual deadline from barring a timely suit.',
                    'Discovery. Under § 39-8-60, assess substantial need before compelled discovery of designated trade secrets. Require a written protective order limiting recipients and use to that action. Check additional limits on direct database access.',
                    'Public employees. Check the 180-day reporting rule in § 8-27-10(4)(a), separate legislative testimony route, qualifying adverse actions, exhaustion, prior findings and one-year filing rule in § 8-27-30. The chapter excludes nonpublic private corporations (§ 8-27-50).'
                ].join('\n')
            },
            {
                code: 'SD', name: 'South Dakota',
                statute: 'South Dakota Uniform Trade Secrets Act, S.D. Codified Laws §§ 37-29-1 to 37-29-11',
                eSignStatute: 'South Dakota Electronic Transactions, SDCL ch. 53-12, especially §§ 53-12-8, 53-12-13, 53-12-17, 53-12-19, 53-12-21 and 53-12-25',
                limitation: 'File within 3 years after discovery or when reasonable diligence would have revealed the misappropriation. Continuing misappropriation is one claim (§ 37-29-6).',
                venue: 'Check special rules including § 15-5-8 for property damage or conversion. Under § 15-5-6, generally use a defendant’s county of residence at commencement. If none resides in the state, the plaintiff may designate a county subject to transfer.',
                rider: [
                    'South Dakota law, if applicable',
                    'Claims. Section 37-29-7 displaces conflicting state civil remedies for trade secret misappropriation. It preserves contractual remedies, other civil remedies independent of misappropriation and criminal remedies.',
                    'Timing. Ordinary contract claims generally have six years from accrual, subject to special statutes and the exceptions in § 15-2-13(1).',
                    'Employment. Check any separate employee covenant under § 53-9-11 for agreement timing, the two-year limit, geographic scope, existing customers and continued business. Review § 53-9-11.2 separately for practitioners and community services providers.'
                ].join('\n')
            },
            {
                code: 'TN', name: 'Tennessee',
                statute: 'Tennessee Uniform Trade Secrets Act, Tenn. Code Ann. §§ 47-25-1701 to 47-25-1709',
                eSignStatute: 'Tennessee UETA, T.C.A. §§ 47-10-101 to 47-10-123',
                limitation: 'File within 3 years after discovery or when reasonable diligence would have revealed the misappropriation. Continuing misuse by one person is one claim against that person. Apply the deadline separately to claims against each other recipient from a misappropriator (§ 47-25-1707).',
                venue: 'Check § 20-4-101 for transitory actions against individuals, including where the claim arose and residence. Under § 20-4-104, check substantial events or omissions, a Tennessee entity’s principal office or a foreign entity’s service agent.',
                rider: [
                    'Tennessee law, if applicable',
                    'Claims. Section 47-25-1708 displaces conflicting state civil remedies for trade secret misappropriation but preserves contractual remedies, independent civil remedies and criminal remedies. A written contract is unnecessary to sue or recover damages for proven statutory misappropriation.',
                    'Timing. Contract claims generally have six years from accrual under § 28-3-109(a)(3) unless another period specifically applies.',
                    'Procedure. Review the grounds for extending an injunction after secrecy ends, including residual commercial advantage, deterrence of willful and malicious misconduct or improper loss of secrecy. Distinguish exceptional royalty conditions on future use from a damages royalty (§§ 47-25-1703 and 47-25-1704).'
                ].join('\n')
            },
            {
                code: 'TX', name: 'Texas',
                statute: 'Texas Uniform Trade Secrets Act (TUTSA), Tex. Civ. Prac. & Rem. Code §§ 134A.001 to 134A.008',
                eSignStatute: 'Texas UETA, Tex. Bus. & Com. Code §§ 322.001 to 322.021',
                limitation: 'File within 3 years after discovery or when reasonable diligence would have revealed the misappropriation. Continuing misappropriation is one cause of action and does not restart the period (Civil Practice and Remedies Code § 16.010).',
                venue: 'Under Civil Practice and Remedies Code § 15.002, check special rules, substantial events or omissions, individual defendant residence at accrual or entity defendant principal office in Texas. Plaintiff residence at accrual is a fallback only.',
                rider: [
                    'Texas law, if applicable',
                    'Claims. Section 134A.007 displaces conflicting Texas civil remedies for trade secret misappropriation. It preserves contractual remedies, independent civil remedies, criminal remedies and public information disclosure law.',
                    'Timing. The residual period for ordinary contract claims is four years from accrual absent a specific period (§ 16.051). Section 16.070 generally voids contractual suit periods shorter than two years. Check the business sale exception. Under § 16.071, a damages notice required before suit must generally be reasonable and allow at least 90 days. Check special exceptions.',
                    'Court filings. Under § 134A.0065, distinguish filings involving your own alleged trade secret from another person’s. Follow notice, affidavit or statement, sealed delivery and service requirements. An alleged secret holder receiving subsection (b) notice must file the required affidavit within 14 days after receipt. If late, the document is treated as public until the affidavit is filed.',
                    'Public employees. Under Government Code §§ 554.005 and 554.006, check the 90-day grievance and suit deadlines from the violation or reasonably diligent discovery. Initiate the applicable procedure before suit. Account for excluded time and the election if no final decision issues before day 61.'
                ].join('\n')
            },
            {
                code: 'UT', name: 'Utah',
                statute: 'Utah Uniform Trade Secrets Act, Utah Code Ann. §§ 13-24-1 to 13-24-9',
                eSignStatute: 'Utah UETA, Utah Code Ann. §§ 46-4-101 to 46-4-503',
                limitation: 'File within 3 years after discovery or when reasonable diligence would have revealed the misappropriation. Continuing misappropriation is one claim (§ 13-24-7).',
                venue: 'For an ordinary written NDA signed in Utah, check the county of performance, signing or defendant residence (§ 78B-3-304). For other claims check special rules before applying § 78B-3-307.',
                rider: [
                    'Utah law, if applicable',
                    'Claims. Section 13-24-8 displaces conflicting state civil remedies for trade secret misappropriation but preserves contractual remedies, independent civil remedies and criminal remedies.',
                    'Timing. Claims founded on a written instrument generally have six years (§ 78B-2-309(1)(b)). For unwritten obligations, check the four-year period and last charge or payment rule in § 78B-2-307(1)(a). Verify the trigger and exceptions separately.',
                    'Workplace settlements. Under § 34A-5-114(2)(c), employees may withdraw from a settlement containing a covered sexual misconduct confidentiality clause within three business days after the day of agreement. Review the exceptions for monetary settlement amounts and employee-requested identity protections.'
                ].join('\n')
            },
            {
                code: 'VT', name: 'Vermont',
                statute: 'Vermont Trade Secrets, 9 V.S.A. chapter 143, §§ 4601 to 4609 and 12 V.S.A. § 523',
                eSignStatute: 'Vermont UETA, 9 V.S.A. §§ 270 to 290',
                limitation: 'File a state trade secret action within 6 years after the misappropriation was discovered or reasonably should have been discovered (12 V.S.A. § 523).',
                venue: 'If either party resides in Vermont, generally file in a Superior Court unit where a party resides. Check special rules and transfer for impartial trial (12 V.S.A. §§ 402 and 404).',
                rider: [
                    'Vermont law, if applicable',
                    'Claims. Under 9 V.S.A. § 4607, conflicting Vermont civil remedies for trade secret misappropriation are displaced. Contract remedies, independent civil remedies and criminal remedies remain available where otherwise supported.',
                    'Timing. Ordinary contract claims generally have six years from accrual unless otherwise provided (12 V.S.A. § 511). Assess accrual separately from trade secret discovery. Check 9 V.S.A. § 4609 if the alleged misuse began before July 1, 1996.',
                    'Workplace settlements. Under 21 V.S.A. § 495h(h), sexual harassment settlements cannot restrict work for the employer or related entities covered by the statute. They must expressly preserve agency complaints and participation, valid civil discovery, testimony, protected concerted activity and future rights and claims. This agreement does not settle those claims.'
                ].join('\n')
            },
            {
                code: 'VA', name: 'Virginia',
                statute: 'Virginia Uniform Trade Secrets Act (VUTSA), Va. Code Ann. §§ 59.1-336 to 59.1-343',
                eSignStatute: 'Virginia UETA, Va. Code Ann. §§ 59.1-479 to 59.1-497',
                limitation: 'File within 3 years after discovery or when reasonable diligence would have revealed the misappropriation. Continuing misappropriation is one claim (§ 59.1-340).',
                venue: 'Check Category A preferred venue first. Under § 8.01-262, consider a county or city where any part of the claim arose, the individual defendant resides or principally works, or the entity defendant has its principal office or principal place of business.',
                rider: [
                    'Virginia law, if applicable',
                    'Claims. Section 59.1-341 displaces conflicting state civil remedies for trade secret misappropriation but preserves contractual remedies, independent civil remedies and criminal remedies.',
                    'Timing. Ordinary written contracts signed by the party to be charged or its agent generally have five years. Unsigned writings and unwritten contracts generally have three years. Time usually runs from breach, subject to exceptions including solely equitable relief (§§ 8.01-230 and 8.01-246(A)(2), (4)).',
                    'Employment. Section 40.1-27.3(C) allows one year from prohibited retaliation to sue under that section. Check § 40.1-28.7:8 separately for noncompete restrictions, including worker eligibility, health care professionals, termination and payment terms.'
                ].join('\n')
            },
            {
                code: 'WA', name: 'Washington',
                statute: 'Washington Uniform Trade Secrets Act, RCW 19.108.010 to 19.108.930',
                eSignStatute: 'Washington UETA, RCW 1.80.010 to 1.80.900',
                limitation: 'File within 3 years after discovery or when reasonable diligence would have revealed the misappropriation. Continuing misappropriation is one claim (RCW 19.108.060).',
                venue: 'Check defendant residence at commencement. For corporations, review statutory residence and counties where the tort occurred, work was performed for the corporation or the agreement was made (RCW 4.12.025).',
                rider: [
                    'Washington law, if applicable',
                    'Claims. RCW 19.108.900 displaces conflicting state civil liability rules for trade secret misappropriation. It preserves contractual or other civil relief independent of misappropriation and criminal liability. Assess overlapping claims separately.',
                    'Timing. From accrual, ordinary written contract claims generally have six years and unwritten contract claims three years. Check exceptions including accounts receivable (RCW 4.16.005, 4.16.040 and 4.16.080).',
                    'Employment. Washington law governs nondisclosure and nondisparagement terms signed by Washington residents covered by RCW 49.44.211(9). Check the limited retroactivity rule for agreements predating June 9, 2022. Review any separate restraint under RCW 49.62.010.'
                ].join('\n')
            },
            {
                code: 'WV', name: 'West Virginia',
                statute: 'West Virginia Uniform Trade Secrets Act, W. Va. Code §§ 47-22-1 to 47-22-10',
                eSignStatute: 'West Virginia UETA, W. Va. Code §§ 39A-1-1 to 39A-1-17',
                limitation: 'File within 3 years after discovery or when reasonable diligence would have revealed the misappropriation. Continuing misappropriation is one claim (§ 47-22-6).',
                venue: 'Check special rules, then defendant residence, where the claim arose, corporate venue and transfer (§ 56-1-1). For nonresident plaintiffs, check substantial in-state conduct, the West Virginia defendant exception and any required jurisdictional affidavit with the complaint.',
                rider: [
                    'West Virginia law, if applicable',
                    'Claims. Section 47-22-7 displaces conflicting state civil remedies for trade secret misappropriation but preserves contractual remedies, independent civil remedies and criminal remedies. Check § 47-22-10 for misuse beginning before July 1, 1986.',
                    'Timing. For money claims under § 55-2-6, generally allow ten years from accrual for sealed writings or written contracts signed by the party to be charged or its agent. Other express or implied contracts generally have five years. Check special statutes and account rules.',
                    'Public employment. Section 6C-1-4 allows two years from the alleged violation to sue for injunctive relief, damages or both. Check public-body status, reporting requirements and civil service grievance options.'
                ].join('\n')
            },
            {
                code: 'WI', name: 'Wisconsin',
                statute: 'Wisconsin Uniform Trade Secrets Act, Wis. Stat. § 134.90',
                eSignStatute: 'Wisconsin electronic transactions, Wis. Stat. §§ 137.11 to 137.26',
                limitation: 'Under § 893.51(2), bring a § 134.90 action within 3 years after actual discovery or when reasonable diligence would have revealed the misappropriation, whichever comes first. Continuing misappropriation is one claim. Contract actions generally have 6 years from accrual under § 893.43(1), subject to exceptions.',
                venue: 'Check jurisdiction separately. Under § 801.50(2), subject to special rules, use the county where the claim arose, where real or tangible personal property at issue lies, or where a defendant resides or does substantial business. Only if none applies may the plaintiff designate any county under that subsection.',
                rider: [
                    'Wisconsin law, if applicable',
                    'Claims. Section 134.90 covers actual or threatened misappropriation. Subsection (6) preserves contractual remedies. Assess displacement of overlapping civil claims separately.',
                    'Employment. Check § 103.465 if confidentiality limits competition in practice. Preserve protected complaints and participation under § 111.322(2m) and (3).',
                    'Records. An authority may withhold qualifying trade secrets under § 19.36(5). A confidentiality label alone cannot require withholding.',
                    'Delivery. Check electronic consent and give each recipient a copy they can print and save at receipt under §§ 137.13 and 137.16.'
                ].join('\n')
            },
            {
                code: 'WY', name: 'Wyoming',
                statute: 'Wyoming Uniform Trade Secrets Act, Wyo. Stat. Ann. §§ 40-24-101 to 40-24-110',
                eSignStatute: 'Wyoming UETA, Wyo. Stat. Ann. §§ 40-21-101 to 40-21-119',
                limitation: 'Under § 40-24-106, sue within 4 years after discovery of misappropriation or when reasonable diligence would have revealed it, whichever comes first. Continuing misappropriation counts as one claim. Under § 1-3-105(a)(i)–(ii), contract actions generally run from accrual with 10 years for written contracts and 8 years for unwritten contracts. Check exceptions.',
                venue: 'Check jurisdiction separately. Review domestic corporations under § 1-5-105 and nonresidents or foreign corporations under § 1-5-107. Unless a special rule applies, § 1-5-108 generally uses a county where a defendant resides or may be summoned.',
                rider: [
                    'Wyoming law, if applicable',
                    'Claims. Section 40-24-107 preserves contractual remedies and displaces conflicting state civil remedies for trade-secret misappropriation. Check the basis of each claim.',
                    'Work. For contracts entered into on or after July 1, 2025, review § 1-23-108. Its trade-secret exception uses § 6-3-501(a)(xi). Check physician protections separately.',
                    'Records. Apply § 16-4-203(d)(v) to qualifying public records. Review § 40-21-108 before electronic delivery and allow printing and saving on receipt.'
                ].join('\n')
            }
        ];

        function domesticText(st, d) {
            const articles = sharedArticles(d);
            articles[1] = ['II. Technology and scope', 'The Purpose is the service identified in Article I. These terms apply to present and future systems used for that service by the accepting party. A new entity must accept or legally assume these obligations. No model listing, affiliation, infrastructure location or registry change establishes assent, liability or agency.'];
            articles[8][1] += ' DTSA notice (18 U.S.C. § 1833(b)). Individuals, including employees, contractors and consultants, have immunity from federal and state trade secret liability for confidential disclosure of a trade secret directly or indirectly to a federal, state or local official or to an attorney solely to report or investigate a suspected legal violation, or disclosure in a complaint or other filing under seal in a lawsuit or proceeding. In a suit alleging employer retaliation for reporting a suspected violation, the individual may disclose the secret to counsel and use it in court if every filing containing it is sealed and further disclosure occurs only by court order. This does not authorize unlawful access. No advance notice or permission is required for protected reports.';
            articles[12][1] += ' Under 18 U.S.C. § 1836(b)(3), a court may award exemplary damages for willful and malicious misappropriation up to twice the damages awarded under subparagraph (B). Fees require statutory grounds. Missing required employee notice may bar employer recovery of both enhancements.';
            articles[13] = ['XIV. Governing law', 'The parties propose the substantive law of ' + (st ? st.name : '[ONE AGREED U.S. STATE]') + ', subject to mandatory law and applicable federal law. Exhibit B is informational only. Domicile does not select a forum or combine state remedies.'];
            articles[14] = ['XV. Dispute resolution', 'The parties propose [AGREED COURT AND LOCATION] subject to jurisdiction and lawful venue. A competent court decides relief. Verify claim-specific filing periods, accrual, tolling and mandatory exceptions separately for contract and misappropriation claims.'];
            if (!st || st.code === 'CA') {
                articles[6][1] += ' Where California law applies, this instrument requires no employee invention assignment. Any separate agreement must respect Labor Code § 2870 and provide the written notice required by § 2872 when applicable.';
                articles[8][1] += '\nCalifornia workplace protections. Where California law applies, you may discuss or disclose workplace harassment, discrimination and any other conduct you have reason to believe is unlawful. This agreement preserves lawful discussion of wages and working conditions and protected internal and external reporting without prior permission or notice. It does not restrict lawful work, competition or use of general skills and experience. Confidentiality obligations remain only to the extent consistent with these protections.';
                articles[14][1] += ' No forum or choice-of-law term requires a covered employee to litigate or arbitrate outside California or surrender California protections in violation of Labor Code § 925.';
            }
            if (!st || st.code === 'CO') {
                articles[2][1] += '\nColorado worker protections. Where Colorado law applies, worker confidentiality duties extend only to reasonable protections relevant to the employer’s business. Workers may disclose information arising from general training, knowledge, skills or experience gained on or off the job, information readily ascertainable by the public and information they have a protected right to disclose. This agreement does not restrict lawful competition.';
                articles[8][1] += '\nColorado workplace disclosures. Where Colorado law applies, nothing in this agreement limits employees or prospective employees from discussing or disclosing, orally or in writing, any alleged discriminatory or unfair employment practice or its underlying facts. No permission or advance notice is required. These disclosures do not constitute disparagement or breach. Lawfully protected wage discussions and reports to government agencies remain unrestricted.';
                articles[14][1] += ' Any dispute about enforceability of a covenant not to compete remains subject to the mandatory forum and governing-law protections of C.R.S. § 8-2-113(6) where applicable.';
            }
            if (!st || st.code === 'CT') {
                articles[8][1] += '\nConnecticut employee protections. Where Connecticut law applies, employees may ask about coworkers’ wages and disclose or discuss their own wages or wages voluntarily shared by coworkers of the same employer. No employee must share pay information under this agreement. Nothing here requires a waiver or permits retaliation (§ 31-40z). No prior notice or permission is required for protected reports of actual or suspected violations to a public body, directly or through a representative, or for participation requested by a public body in investigations, hearings, inquiries or court actions (§ 31-51m).';
            }
            if (!st || st.code === 'DE') {
                articles[8][1] += '\nDelaware employee protections. Where Delaware law applies, employees may ask about, discuss or disclose their own or another employee’s wages without waiver or retaliation. This agreement requires no wage disclosure (19 Del. C. § 711(j)). Nothing here requires advance permission or notice for protected reports to employers, supervisors or public bodies. Covered workers, including independent contractors under § 1702, retain protections against retaliation for covered reports and imminent reports, participation or requests to participate in proceedings, and refusal to commit or assist violations (19 Del. C. §§ 1702 and 1703).';
                articles[14][1] += ' Where 6 Del. C. § 12A-117 applies, a judicial forum is exclusive only if the parties expressly say so. An unreasonable and unjust forum choice cannot be enforced in a consumer contract.';
            }
            if (!st || st.code === 'FL') {
                articles[8][1] += '\nFlorida public hazards and reporting. Where Florida law applies, no term may be used to conceal a public hazard, information about it or information useful to the public in preventing resulting injury (§ 69.081). Trade secrets unrelated to public hazards remain protected under chapter 688. This agreement requires no prior permission for protected disclosures, cooperation with investigations, objections or refusals to participate in unlawful conduct. It neither authorizes retaliation nor changes statutory requirements for relief (§§ 448.101–448.103).';
                articles[14][1] += ' Where Florida law applies, no term shortens the statutory time to bring an action arising from this agreement (§ 95.03).';
            }
            if (!st || st.code === 'GA') {
                articles[8][1] += '\nGeorgia disclosures. Where Georgia law applies, anyone may disclose an act of childhood sexual abuse as defined in O.C.G.A. § 9-3-33.1(a) and (b), or related facts, to any other person without notice or permission under this agreement. No party may use this agreement to prevent or penalize that disclosure (Trey’s Law, § 9-11-63). Nothing here restricts protected public employee reports to supervisors or government agencies, objections or refusals to participate, or permits retaliation. Preserve privileges and confidentiality duties recognized by law under § 45-1-4(d)(4).';
                articles[10][1] += '\nGeorgia confidentiality limits. Where O.C.G.A. §§ 13-8-51 through 13-8-53 apply, confidentiality duties apply only while the information retains its applicable confidential or trade-secret status. This does not extend any agreed period or restrict lawful competition.';
            }
            if (!st || st.code === 'HI') {
                articles[2][1] += '\nHawaii employment limits. Where Hawaii law applies, this agreement imposes no noncompete or employee nonsolicitation restriction. Any restriction on competitive use of an employer’s or principal’s trade secrets applies only for a reasonably necessary period without undue hardship to the employee or agent (HRS § 480-4(c)(4) and (d)).';
                articles[8][1] += '\nHawaii workplace disclosures. Where Hawaii law applies, employees may disclose or discuss sexual harassment or sexual assault in the workplace, at work-related events, between employees or between an employer and an employee without retaliation. Preserve the exceptions in HRS § 378-2.2(c) for specified investigation duties, requests during ongoing human resources investigations and § 624-25.5 proceedings. Employees may disclose their own wages, discuss or ask about other employees’ wages and help others exercise their rights without discrimination or retaliation (§ 378-2.3(b)).';
                articles[8][1] += '\nThis agreement requires no advance permission for protected oral or written reports or imminent reports to an employer or public body, directly or through a representative, about actual or suspected violations of law or covered government contracts. It permits no retaliation for these activities or requests by a public body to participate in proceedings. Preserve statutory and common-law confidentiality and collective bargaining rights (§§ 378-62 and 378-66).';
            }
            if (!st || st.code === 'ID') {
                articles[8][1] += '\nIdaho public records. Where Idaho law applies, this agreement does not prevent required public access or make records exempt by designation alone. Public agencies must separate exempt material, including qualifying trade secrets, from nonexempt material and provide the access required by Idaho Code §§ 74-107(1) and 74-112.';
                articles[8][1] += '\nIdaho public employees. Where Idaho Code §§ 6-2103 and 6-2104 apply, nothing here unreasonably restricts documentation of public waste or suspected violations, limits protected good-faith reports or participation in inquiries, or permits retaliation. This includes protected objections or refusals to follow directives reasonably believed unlawful. Preserve collective bargaining rights and confidentiality of communications protected by statute or common law (§ 6-2108).';
                articles[14][1] += ' Where Idaho Code § 29-110 applies, no term restricts enforcement of contractual rights in Idaho tribunals, shortens the time for enforcement or requires arbitration outside Idaho.';
            }
            if (!st || st.code === 'IL') {
                articles[8][1] += '\nIllinois workplace disclosures. Where the Illinois Workplace Transparency Act applies, current, prospective and former employees, including covered nonemployees, may report alleged unlawful conduct to federal, state or local officials for investigation, make truthful disclosures about alleged unlawful employment practices and engage in concerted activity about work-related issues. Nothing here limits protected testimony, including requested or required testimony at proceedings or depositions (820 ILCS 96/1-20, 1-25 and 1-40). No prior approval or notice under this agreement is required for these protected activities. Preserve lawful confidentiality duties concerning allegations made by others in the limited circumstances of 820 ILCS 96/1-45, including specified investigation, personnel and privilege duties.';
                articles[8][1] += '\nIllinois compensation and whistleblowing. Employees may discuss or disclose their own compensation and exercise protected rights to inquire about and compare pay (820 ILCS 112/10(b)). This grants no access to confidential payroll records. Nothing here prevents protected internal or external disclosures, threats to disclose or good-faith refusals to participate in unlawful activity, or permits retaliation. Preserve attorney-client privilege (740 ILCS 174/10, 15, 20 and 35).';
                articles[14][1] += ' For covered unlawful employment practice claims under 820 ILCS 96/1-25, this agreement imposes no waiver, mandatory arbitration or shortened filing period. It does not require an Illinois employee to litigate those claims outside Illinois or under another jurisdiction’s law.';
            }
            if (!st || st.code === 'IN') {
                articles[8][1] += '\nIndiana public records. Where Indiana law applies, a confidentiality label alone creates no exemption. Public agencies must protect qualifying trade secrets subject to statutory and court-ordered discovery exceptions, separate disclosable material and provide required access (Ind. Code §§ 5-14-3-4(a)(4) and 5-14-3-6).';
                articles[8][1] += '\nIndiana protected reports. Nothing here restricts protected written reports of legal violations or misuse of public resources or authorizes retaliation. Covered state employees may report to a supervisor or the inspector general (§ 4-15-10-4). For employees of private employers under public contract, § 22-5-3-3 addresses reports about performance of that contract. Its employer-first rule allows reporting to specified officials or agencies when the employee believes the employer is responsible. This agreement adds no reporting prerequisite or limit on other protected channels.';
                articles[17][1] += '\nIndiana electronic delivery. Where Ind. Code § 26-2-8-107 applies, use a system that allows recipients to print and download electronic records. Each recipient must be able to retain the agreement upon receipt.';
            }
            if (!st || st.code === 'IA') {
                articles[2][1] += '\nIowa employment limits. Where Iowa law applies, employee restrictions on disclosure extend only as reasonably necessary to protect the employer’s business, without unreasonably restricting employee rights or prejudicing the public interest. This agreement does not prohibit lawful competition.';
                articles[8][1] += '\nIowa public records and reporting. Where Iowa law applies, nothing here overrides public access requirements or creates an exemption by designation alone. Preserve legally protected trade secrets subject to Iowa Code § 22.7(3). This agreement does not restrict disclosure of public settlements under § 22.13 or impose confidentiality on covered state personnel settlements under § 22.13A. It requires no prior permission or notice for protected state and local employee disclosures under §§ 70A.28 and 70A.29, permits no reprisal and does not authorize disclosures prohibited by statute.';
                articles[13][1] += ' Iowa computer information agreements. Where Iowa Code § 554D.125 applies, an Iowa resident or a party with its principal place of business in Iowa against whom the choice is asserted may avoid a clause selecting the law of a state whose Uniform Computer Information Transactions Act or substantially similar law would govern the agreement. Iowa law then governs interpretation.';
            }
            if (!st || st.code === 'KS') {
                articles[6][1] += '\nKansas employee inventions. Where Kansas law applies, the output transfer above excludes employee invention rights. This agreement does not require employees to assign or offer to assign inventions. Where K.S.A. § 44-130 applies, preserve statutory exclusions and disclosure duties. An employer requiring assignment in a separate employment agreement must provide the required written notice when making that agreement.';
                articles[8][1] += '\nKansas protected reports. Where K.S.A. § 75-2973 applies, state agency employees may report violations of state or federal law or regulations to any person, agency or organization without prior supervisory notice or approval. Preserve protected discussions with legislators and auditing agencies and the statutory limits for false, exempt, confidential or privileged information. Nothing here authorizes retaliation for protected good-faith reports.';
                articles[8][1] += '\nKansas public records. Where Kansas open records law applies, a confidentiality designation alone does not exempt a record. Public agencies must separate or remove material exempt from disclosure and make the remaining public material available as required by K.S.A. § 45-221(d).';
            }
            if (!st || st.code === 'KY') {
                articles[8][1] += '\nKentucky schools. Where KRS 160.148 applies, a public school district or public charter school must not enter this agreement if it relates to misconduct involving a minor or student, including abusive conduct under KRS 160.380. This agreement imposes no confidentiality duty on such a school or district concerning that misconduct.';
                articles[8][1] += '\nKentucky protected reports. Under KRS 61.101–61.103, covered public employees may make protected good-faith reports to appropriate authorities without prior notice or approval. Neither party may interfere with or retaliate for protected reporting or assistance. Preserve the limits in KRS 61.102(3), including those for false, exempt or legally confidential information.';
                articles[8][1] += '\nKentucky public records. A confidentiality label alone creates no exemption. Where KRS 61.878 applies, agencies must separate exempt material and make the remainder available as required by law. Assess proprietary information under KRS 61.878(1)(c) before disclosure.';
                articles[14][1] += '\nKentucky employment. Where KRS 336.700 applies, this agreement requires no employee or applicant to waive or diminish statutory claims, rights or benefits as a condition of employment and shortens no filing period.';
                articles[15][1] += '\nKentucky electronic delivery. Where KRS 369.108 applies, each party must agree to transact electronically and receive a final record it can print and store upon receipt. Preserve mandatory delivery methods and formats.';
            }
            if (!st || st.code === 'LA') {
                articles[2][1] += '\nLouisiana competition. Where La. R.S. 23:921 applies, confidentiality duties do not restrict lawful competition, the practice of a profession or trade, or the use of general knowledge, skills and experience. This agreement creates no noncompete.';
                articles[8][1] += '\nLouisiana workplace disclosures. Where La. R.S. 9:2717.3 applies, employees are free to disclose and discuss a hostile work environment or sexual harassment, including allegations of either. This agreement does not settle any dispute or limit a lawful separate confidential settlement after a report is filed or a dispute arises.';
                articles[8][1] += '\nLouisiana protected reporting. Neither party may retaliate for protected disclosures or threats to disclose, cooperation with public inquiries, objections or refusals to participate in unlawful practices. Preserve the good-faith and prior employer advisement requirements of La. R.S. 23:967 where applicable. No advance notice is added for other protected reports, including qualifying public employee reports to competent authorities under La. R.S. 42:1169.';
                articles[8][1] += '\nLouisiana public records. For submissions covered by La. R.S. 44:3.2(D)(1), use a separate cover sheet bearing in bold type “DOCUMENT CONTAINS CONFIDENTIAL PROPRIETARY OR TRADE SECRET INFORMATION” and mark each protected item. The custodian determines status and must give the required immediate notice before release. This agreement does not override public access rights.';
                articles[13][1] += '\nLouisiana employment choices. Where La. R.S. 23:921(A)(2) applies, neither the law proposed here nor the forum in Article XV binds the employee unless the employee expressly, knowingly and voluntarily agrees to and ratifies the respective choice after the incident at issue. Signing in advance is insufficient.';
                articles[14][1] += '\nLouisiana forum and prescription. The proposed forum is subject to Article XIV. Where Louisiana law applies, this agreement does not exclude or extend prescription or make its requirements more onerous (La. Civ. Code art. 3471).';
                articles[15][1] += '\nLouisiana electronic delivery. Where La. R.S. 9:2605 and 9:2608 apply, obtain each party’s agreement to transact electronically and provide a final copy each recipient can store and print upon receipt. Observe mandatory delivery and format rules.';
            }
            if (!st || st.code === 'ME') {
                articles[2][1] += '\nMaine employment mobility. Where 26 M.R.S. §§ 599-A and 599-B apply, this agreement creates no noncompete and does not restrict one employer from soliciting or hiring another employer’s current or former employees. Confidentiality obligations protect information without barring lawful work.';
                articles[8][1] += '\nMaine discrimination disclosures. Where 26 M.R.S. § 599-C applies, employees, interns and applicants may report or discuss unlawful employment discrimination in the workplace or at work-related events. No advance notice or permission is required by this agreement. Preserve law enforcement reports, reporting and evidence to enforcement agencies, and court testimony and evidence. This agreement does not settle a claim or restrict disclosure of discrimination claim facts. Lawful protections for proprietary information, trade secrets and information confidential by law continue subject to these rights.';
                articles[8][1] += '\nMaine protected activity. Preserve wage inquiries and disclosures protected by 26 M.R.S. § 628. No retaliation is permitted for protected reports, participation or refusals under 26 M.R.S. § 833. For public-body reports covered by § 833(2), first notify a supervisor and allow a reasonable opportunity to correct the problem unless there is specific reason to believe internal reporting will not lead to prompt correction. This agreement adds no notice condition and does not delay mandatory abuse, neglect or exploitation reports or limit independent reporting rights.';
                articles[15][1] += '\nMaine electronic delivery. Where 10 M.R.S. §§ 9405 and 9408 apply, obtain each party’s agreement to transact electronically and ensure each recipient can save and print the final record at the time of receipt. Observe mandatory presentation, delivery and formatting rules.';
            }
            if (!st || st.code === 'MD') {
                articles[2][1] += '\nMaryland employment mobility. Where Maryland law applies, this agreement does not bar new employment or self-employment in a competing business (Labor & Employment § 3-716). A job change alone does not establish inevitable disclosure. Duties against actual or threatened misuse remain in force.';
                articles[8][1] += '\nMaryland employee rights. Where Labor & Employment § 3-715 applies, no term waives substantive or procedural rights or remedies for future sexual harassment claims or related retaliation claims. No adverse action may follow refusal to accept a prohibited waiver. Preserve protected wage inquiries, discussions, disclosures, requests for explanations and assistance to others under § 3-304.1 without retaliation, subject to lawful limits and statutory exceptions.';
                articles[8][1] += '\nMaryland public records. Where General Provisions § 4-335 applies, the custodian must deny inspection of portions containing trade secrets or confidential commercial, financial, geological or geophysical information. A label alone does not decide access. Preserve all mandatory disclosures.';
                articles[15][1] += '\n\nMARYLAND — OPTIONAL SEPARATE CONSENT TO ELECTRONIC TRANSACTIONS\nWhere Com. Law § 21-104 applies, use paper unless each party separately consents below or in a separate optional authorization. Payment or acceptance of the NDA alone supplies no consent. Each party may decline electronic processing for other transactions.\nI agree to conduct this transaction electronically.\nDisclosing Party consent signature and date ____________________\nReceiving Party consent signature and date ____________________\nProvide each recipient a final record it can save and print when received. Preserve mandatory delivery and format requirements (§ 21-107). To the extent Maryland’s Uniform Computer Information Transactions Act governs, apply its rules instead of Title 21 (§ 21-102(b)(3)). Confirm scope and assent under §§ 22-102, 22-103 and 22-112.';
            }
            if (!st || st.code === 'MA') {
                articles[2][1] += '\nMassachusetts employment mobility. Where M.G.L. c. 149, § 24L applies, this confidentiality agreement imposes no noncompetition covenant. It does not prevent lawful work for a competitor or use of general professional skills.';
                articles[3][1] += '\nMassachusetts reverse engineering. Under M.G.L. c. 93, § 42, reverse engineering of properly accessed materials or information is not itself an improper means. Article IV restricts that conduct only to the extent independently enforceable by contract. This distinction grants no additional access or training rights.';
                articles[8][1] += '\nMassachusetts wage rights. Preserve protected inquiries, discussions and disclosures concerning an employee’s own or another employee’s wages without retaliation (M.G.L. c. 149, § 105A). Preserve lawful limits on disclosure of others’ compensation by personnel with job-related access, subject to prior written consent and public-record exceptions.';
                articles[8][1] += '\nMassachusetts whistleblowing. Where M.G.L. c. 149, § 185 applies, covered public and utility employees may make protected reports, threaten disclosure, cooperate, testify, object or refuse participation without retaliation. For public-body disclosures under § 185(b)(1), preserve written notice to a supervisor and a reasonable opportunity to correct, subject to § 185(c)(2) exceptions for qualifying emergencies, fear of physical harm and specified crime reports. This agreement adds no reporting prerequisite.';
                articles[12][1] += '\nMassachusetts contract remedies. Where M.G.L. c. 93, § 42F(b)(1) applies, to the extent a contractual remedy depends on the economic advantage of information claimed as confidential, assess confidentiality under the § 42 trade secret definition, considering the contract terms and circumstances. Designation alone does not establish that remedy.';
                articles[15][1] += '\nMassachusetts electronic delivery. Where M.G.L. c. 110G applies, obtain both parties’ agreement to transact electronically and give each recipient a final record it can print and save at receipt. Preserve applicable delivery and format requirements and each party’s right to decline electronic handling of other transactions.';
            }
            if (!st || st.code === 'MI') {
                articles[2][1] += '\nMichigan employment mobility. Where Michigan law applies, this agreement imposes no post-employment ban on competing work (MCL 445.774a). General claims about trade secrets known to an employee and a move to a competitor alone do not establish threatened misappropriation. Duties against unauthorized use and disclosure remain in force.';
                articles[8][1] += '\nMichigan wage disclosures. Where MCL 408.483a applies, employees may disclose their own wages. No employee must promise wage secrecy or waive that right. No employer may discharge, formally discipline or discriminate in advancement for that disclosure.';
                articles[8][1] += '\nMichigan protected reports. Where MCL 15.361 to 15.363 apply, no retaliation is permitted for reporting or being about to report an actual or suspected violation of law, rule or regulation to a public body, orally or in writing, directly or through a person acting for the employee, unless the employee knows the report is false. Preserve participation requested by a public body in an investigation, hearing, inquiry or court action. This agreement requires no prior permission or notice for those activities.';
                articles[8][1] += '\nMichigan public records. A confidentiality label alone creates no exemption. MCL 15.243(1)(f) allows withholding only for qualifying voluntary policy submissions meeting its authorized confidentiality and public description requirements. That exemption excludes submissions required by law or as a condition of a government contract, license or other benefit. Separate exempt material and release nonexempt portions as MCL 15.244 requires.';
                articles[12][1] += '\nMichigan damages. MCL 445.1904 supplies no exemplary damages multiplier. Any federal enhancement depends on a separate federal basis and its own requirements.';
                articles[15][1] += '\nMichigan electronic delivery. Where MCL 450.835 and 450.838 apply, obtain each party’s agreement to transact electronically and provide a final copy each recipient can print and save when received. Preserve mandatory delivery and format rules and each party’s choice for future transactions.';
            }
            if (!st || st.code === 'MN') {
                articles[2][1] += '\nMinnesota employment mobility. Where Minn. Stat. § 181.988 applies, this agreement imposes no restriction on competing work after employment, including for covered independent contractors. Where § 181.9881 applies, no term restricts a customer from directly or indirectly soliciting or hiring a service provider’s employees or contractors.';
                articles[6][1] += '\nMinnesota employee inventions. Where Minn. Stat. § 181.78 applies, the output transfer excludes employee invention rights. This agreement requires no assignment or offer to assign employee inventions. Any separate covered employment agreement must preserve the statutory exclusions and the employer must provide the statutory written notice at the time of contracting.';
                articles[8][1] += '\nMinnesota wage rights. Under Minn. Stat. § 181.172, employees may disclose their own wages and discuss another employee’s voluntarily disclosed wages without waiver or retaliation. Preserve statutory limits concerning protected information and disclosure of others’ wages to competitors, as well as independent federal rights.';
                articles[8][1] += '\nMinnesota protected reports. Under Minn. Stat. §§ 181.931 and 181.932, preserve good-faith reports of actual, suspected or planned violations to an employer, government body or law enforcement, requested public inquiries, qualifying refusals and other protected communications without retaliation. This agreement adds no prior approval requirement. Preserve statutory limits on knowingly or recklessly false statements, legally protected data and confidential communications.';
                articles[8][1] += '\nMinnesota government data. Where Minn. Stat. § 13.37 applies, qualifying trade secret data about individuals are private and qualifying trade secret data about others are nonpublic. A confidentiality label alone does not establish that classification or override legally required access.';
                articles[13][1] += '\nMinnesota employment claims. For claims under Minn. Stat. § 181.988 only, no employer may require an employee who primarily resides and works in Minnesota, as a condition of employment, to surrender Minnesota substantive protections for a controversy arising there.';
                articles[14][1] += '\nMinnesota forum. Under § 181.988, subd. 3, employees who primarily reside and work in Minnesota cannot be required as a condition of employment to litigate or arbitrate a Minnesota claim under that section outside Minnesota. The employee may void a prohibited choice of forum or law at any time. If voided at the employee’s request, the matter must be adjudicated in Minnesota under Minnesota law.';
                articles[15][1] += '\nMinnesota electronic delivery. Where Minn. Stat. §§ 325L.05 and 325L.08 apply, obtain both parties’ agreement to transact electronically and give each recipient a final record it can save and print when received. Preserve mandatory delivery and format rules and each party’s right to decline electronic handling of other transactions.';
            }
            if (!st || st.code === 'MS') {
                articles[3][1] += '\nMississippi reverse engineering. Where Mississippi law applies, assess whether the information is readily ascertainable by proper means, including lawful reverse engineering. A contractual restriction alone does not establish statutory trade secret status. Preserve independently enforceable use restrictions.';
                articles[8][1] += '\nMississippi public employees. Where Miss. Code Ann. §§ 25-9-171 to 25-9-175 apply, preserve the right to testify or provide information to a state investigative body, under oath or otherwise, without prior contractual notice, permission or retaliation. Preserve protections for covered perceived whistleblowers. This agreement does not excuse knowingly and intentionally false information.';
                articles[8][1] += '\nMississippi public records. Under § 25-61-9, for covered third-party records containing trade secrets or confidential commercial or financial information, the public body must notify the third party before access and release the records within 21 days after notice unless the third party timely petitions chancery court for a protective order. The petitioner must notify the requester under the applicable civil rules. Preserve access to nonexempt portions and mandatory procurement disclosures. A confidentiality designation alone cannot prevent release.';
                articles[12][1] += '\nMississippi exemplary damages. For willful and malicious misappropriation, § 75-26-7(2) permits a discretionary award without specifying a multiplier. The federal multiplier does not set the state award. All applicable limits and procedures remain in force.';
                articles[14][1] += '\nMississippi filing periods. Where § 15-1-5 applies, no term alters any limitation period prescribed by Mississippi Code Title 15, Chapter 1.';
                articles[15][1] += '\nMississippi electronic delivery. Where §§ 75-12-9 and 75-12-15 apply, obtain each party’s agreement to transact electronically and provide a final record each recipient can print and save when received. Preserve mandatory delivery and format requirements and each party’s choice for other transactions.';
            }
            if (!st || st.code === 'MO') {
                articles[8][1] += '\nMissouri protected employees. Where RSMo § 285.575 applies, no covered employer may discharge an employee because of protected status arising from reporting employer illegality to proper authorities, reporting qualifying serious misconduct to the employer or refusing an unlawful directive. Preserve statutory recipient, role and coverage limits. This agreement adds no reporting precondition.';
                articles[8][1] += '\nMissouri public employees. Where § 105.055 applies, preserve protected discussions of public operations, disclosures and testimony without interference or unlawful discipline. No advance notice to a supervisor or appointing authority is required for disclosures protected by subsection 3. Preserve subsection 4 limits, including those for known falsehoods, closed or legally confidential information and the employee’s own misconduct.';
                articles[8][1] += '\nMissouri public records. Section 610.021(15) permits a public governmental body to close qualifying records concerning scientific or technological innovations in which the owner has a proprietary interest. This agreement alone does not close a record. Separate exempt material and provide access to nonexempt portions as required by § 610.024.';
                articles[12][1] += '\nMissouri punitive damages. Under § 417.457.2, a court may award punitive damages for outrageous misappropriation motivated by evil intent or showing reckless indifference to others’ rights. No federal multiplier or federal fee provision applies automatically to this state claim. Preserve applicable proof and pleading requirements, including § 510.261 where applicable.';
                articles[14][1] += '\nMissouri filing periods. Where § 431.030 applies, no term directly or indirectly shortens the time to bring suit.';
                articles[15][1] += '\nMissouri electronic delivery. Where §§ 432.220 and 432.235 apply, obtain each party’s agreement to transact electronically and provide each recipient a final record it can save and print at receipt. Preserve mandatory delivery and format rules and the right to decline electronic handling of other transactions.';
            }
            if (!st || st.code === 'MT') {
                articles[2][1] += '\nMontana lawful work. Where MCA § 28-2-703 applies, this agreement imposes no noncompete and does not prevent anyone from practicing a lawful profession, trade or business. Duties against unauthorized use and disclosure remain subject to applicable law.';
                articles[8][1] += '\nMontana protected activity. Where MCA §§ 39-2-903 and 39-2-904 apply, nothing here authorizes discharge in retaliation for refusing to violate public policy or reporting a public policy violation, or solely for lawful expression protected by that statute, including on social media. Preserve statutory coverage limits and exemptions (§ 39-2-912). Check the separate one-year filing period from discharge, internal appeals, tolling and service rules under § 39-2-911.';
                articles[8][1] += '\nMontana public information. Where MCA §§ 2-6-1002 and 2-6-1003 apply, preserve legally required public access and protect information confidential under applicable law. Neither a private designation alone nor the prospect of litigation supplies authority to withhold public information.';
                articles[12][1] += '\nMontana exemplary damages. Under MCA § 30-14-404(2), a court may award exemplary damages for willful and malicious misappropriation. This section specifies no multiplier. Apply any governing proof requirements and limits under §§ 27-1-220 and 27-1-221. A contract breach alone does not establish entitlement.';
                articles[14][1] += '\nMontana enforcement. Where MCA § 28-2-708 applies, the proposed forum is nonexclusive. No term restricts ordinary judicial enforcement of contract rights or shortens the time to enforce them. Preserve any separate arbitration agreement enforceable under Title 27, chapter 5.';
                articles[15][1] += '\nMontana electronic delivery. Where MCA §§ 30-18-104 and 30-18-107 apply, confirm both parties agree to transact electronically and provide a final record each can print and store at receipt. Preserve required presentation, delivery and formatting rules and each party’s right to decline future electronic transactions.';
            }
            if (!st || st.code === 'NE') {
                articles[2][1] += '\nNebraska trade secret status. Under Neb. Rev. Stat. § 87-502(4), information ascertainable by proper means by others who could derive economic value from it falls outside statutory protection even if difficult to obtain. A confidentiality label alone does not establish a trade secret. Assess contractual duties separately.';
                articles[8][1] += '\nNebraska protected activity. Where § 48-1114 applies, preserve protected opposition to unlawful practices, refusal to carry out unlawful acts, charges, testimony, assistance and participation without retaliation. Preserve protected inquiries, discussions and disclosures about wages, benefits and other compensation. Pay information alone is not proprietary under § 48-1114(2)(b). Observe the statutory limits on job-related access, disclosure to competitors or the general public, working hours and protected information, subject to applicable state and federal rights.';
                articles[8][1] += '\nNebraska public records. Where § 84-712.05(3) applies, the lawful custodian may withhold qualifying trade secrets subject to the statutory disclosure limits. For other commercial or proprietary material, assess both competitive advantage from release and absence of public purpose. A private designation alone does not decide access. Make reasonably segregable public portions available on request under § 84-712.06.';
                articles[12][1] += '\nNebraska remedies. The Nebraska Trade Secrets Act supplies no exemplary damages multiplier or independent attorney-fee award. Any federal enhancement or fee request requires a separate legal basis. Preserve court-ordered safeguards for alleged secrets.';
                articles[14][1] += '\nNebraska forum. Where §§ 25-414 and 25-415 apply, a proposed court alone does not establish jurisdiction or require exclusive proceedings elsewhere. Preserve statutory safeguards concerning service, convenience, effective relief, consent and fairness.';
                articles[15][1] += '\nNebraska electronic delivery. Where §§ 86-632 and 86-635 apply, obtain each party’s agreement to transact electronically and provide a final record each recipient can store and print when received. Preserve mandatory presentation and delivery rules and the right to decline future electronic transactions.';
            }
            if (!st || st.code === 'NV') {
                articles[2][1] += '\nNevada secrecy measures. Where Nevada law applies, conspicuously marking media or containers that describe or contain any part of a trade secret as Confidential or Private creates a presumption of reasonable secrecy efforts rebuttable only by clear and convincing evidence (NRS 600A.032). Marking neither establishes all elements nor conditions contractual protection.';
                articles[2][1] += '\nNevada employment. Any post-employment disclosure restriction under NRS 613.200(4) requires valuable consideration and applies only to a reasonable scope and duration, including any period in Article XI. This Agreement imposes no noncompetition covenant.';
                articles[5][1] += '\nNevada Internet disclosure. Subject to protected disclosures and applicable law, promptly notify the owner of discovered online misappropriation and cooperate in lawful removal. For continued protection under NRS 600A.055, the owner must obtain a court order or injunction requiring removal within a reasonable time after discovery, and actual removal must occur within a reasonable time after issuance.';
                articles[6][1] += '\nNevada employee ownership. Subject to any express written agreement to the contrary, the employer solely owns a patentable invention or trade secret developed by an employee in the course and scope of employment and directly related to work performed in that scope (NRS 600.500). No party transfers rights it lacks.';
                articles[8][1] += '\nNevada protected activity. Preserve lawful wage inquiries, discussions and voluntary disclosures, subject to the essential-job-function exception and its limits, and protected opposition to discrimination and participation in proceedings (NRS 613.330 and 613.340). Preserve factual disclosures protected in covered settlements under NRS 10.195. Public bodies must release accessible portions after required redactions under NRS 239.010(3).';
                articles[12][1] += '\nNevada remedies. For willful, wanton or reckless misappropriation or disregard of the owner’s rights, the court may award exemplary damages up to twice the NRS 600A.050(1) award. Under NRS 600A.060, reasonable prevailing-party attorney fees are discretionary for a bad-faith misappropriation claim, bad faith in seeking or opposing termination of an injunction, or willful and malicious misappropriation.';
                articles[15][1] += '\nNevada electronic delivery. Where NRS Chapter 719 applies, both parties must agree to transact electronically and may refuse later electronic transactions. Preserve attribution and required delivery methods. Provide each entitled recipient a record they can retain and accurately reproduce at receipt. Sender restrictions on storage or printing make the record unenforceable against the recipient (NRS 719.220, 719.240 to 719.260).';
            }
            if (!st || st.code === 'NH') {
                articles[2][1] += '\nNew Hampshire trade secrets. Contractual confidentiality can cover information beyond RSA 350-B:1, IV. Statutory protection requires reasonable secrecy efforts and actual or potential independent economic value from information being neither generally known nor readily ascertainable by proper means by those who could benefit from its disclosure or use.';
                articles[8][1] += '\nNew Hampshire pay disclosures. Employees may disclose the amount of their own wages, salary or paid benefits without waiver or retaliation. Preserve protected inquiries, discussions and disclosures about other employees’ wages, subject to the essential job access exception and its complaint and investigation safeguards (RSA 275:41-b and 275:38-a).';
                articles[8][1] += '\nNew Hampshire whistleblowers. Preserve protected good-faith reports based on reasonable cause, objections or refusals based on good-faith belief in illegality, participation in government inquiries and refusal of actually unlawful directives (RSA 275-E:2 and 275-E:3). No contractual notice or consent is required for protected activity.';
                articles[8][1] += '\nNew Hampshire public records. Honor mandatory public access, including covered settlement agreements. Evaluate any exemption for confidential, commercial or financial information independently of NDA labels (RSA 91-A:4 and 91-A:5, IV).';
                articles[12][1] += '\nNew Hampshire remedies. For willful and malicious misappropriation the court may award exemplary damages up to twice the RSA 350-B:3, I award. Reasonable prevailing-party attorney fees are discretionary for that misconduct, a bad-faith misappropriation claim or bad faith seeking or resisting termination of an injunction (RSA 350-B:4).';
                articles[12][1] += '\nNew Hampshire overlapping claims. RSA 350-B:7 preserves contractual and criminal remedies and independent civil claims. Conflicting noncontract civil claims based solely on misuse of information may be displaced even if the information falls short of trade secret status (Mortgage Specialists v. Davey, 153 N.H. 764).';
                articles[15][1] += '\nNew Hampshire electronic delivery. Where RSA 294-E:5 through 294-E:9 apply, each party must agree to transact electronically and retains the right to decline future electronic transactions. Verify attribution and required delivery and format. Provide required writings in a form retainable on receipt. A sender who inhibits storage or printing cannot enforce the record against the recipient.';
            }
            if (!st || st.code === 'NJ') {
                articles[2][1] += '\nNew Jersey employment. Where N.J.S.A. 10:5-12.8(c)(2) applies, the proprietary information exception covers only nonpublic trade secrets, business plans and customer information. No broader definition here expands that exception or limits protected disclosures.';
                articles[3][1] += '\nNew Jersey proper means. Independent invention and reverse engineering of a lawfully acquired product are proper means under N.J.S.A. 56:15-2. Any separate contractual restriction applies only as lawfully enforceable. The mere availability of proper means is no defense to actual misappropriation (56:15-5).';
                articles[8][1] += '\nNew Jersey protected claims. No confidentiality, non-disparagement or other term may conceal details of discrimination, retaliation or harassment claims by current or former employees. Preserve nonwaivable rights and remedies. No retaliation for refusing prohibited terms (N.J.S.A. 10:5-12.7 through 10:5-12.10).';
                articles[8][1] += '\nNew Jersey reporting. Preserve protected pay and benefits inquiries, discussions and disclosures, legal consultations, complaints, testimony, reports, objections and refusals without contractual permission or retaliation (10:5-12(d), (r) and 34:19-3). For covered public-body disclosures check statutory written supervisor notice, reasonable opportunity to correct and exceptions under 34:19-4. This Agreement adds no reporting prerequisite.';
                articles[8][1] += '\nNew Jersey public records. Honor mandatory access and assess statutory exclusions independently of labels, including trade secrets, proprietary commercial or financial information and covered software, applications and code licensed to a public body under terms prohibiting disclosure (47:1A-1.1).';
                articles[12][1] += '\nNew Jersey remedies. For willful and malicious misappropriation, a court may award punitive damages up to twice the N.J.S.A. 56:15-4(a) award. Under 56:15-6, reasonable prevailing-party attorney fees and costs, including reasonable expert witness costs, are discretionary for that misconduct, a bad-faith misappropriation claim or bad faith seeking or resisting termination of an injunction.';
                articles[15][1] += '\nNew Jersey electronic delivery. Where N.J.S.A. 12A:12-5 through 12A:12-9 apply, each party must agree to electronic transactions and may decline future ones. Verify attribution, required format and delivery. Make required writings retainable on receipt. Sender interference with storage or printing makes the record unenforceable against the recipient. Preserve required access and accurate reproduction under 12A:12-12 and 12A:12-24.';
            }
            if (!st || st.code === 'NM') {
                articles[2][1] += '\nNew Mexico trade secrets. Under § 57-3A-2(D), statutory status requires reasonable secrecy efforts and actual or potential independent economic value from information being neither generally known nor readily ascertainable by proper means by those who could benefit from disclosure or use. Contractual designation alone is insufficient.';
                articles[8][1] += '\nNew Mexico workplace claims. No private employer may use this Agreement as a condition of employment to require settlement nondisclosure or prevent an employee from disclosing sexual harassment, discrimination or retaliation claims arising at work or at a work-related event coordinated by or through the employer (§ 50-4-36).';
                articles[8][1] += '\nNew Mexico protected activity. Preserve protected opposition, complaints, testimony and participation under § 28-1-7(I)(2), fair pay claims, assistance and informing others of legal rights under § 28-23-5, and qualifying public employee reports, testimony, objections and refusals under § 10-16C-3. No contractual permission or advance notice is required for protected activity.';
                articles[8][1] += '\nNew Mexico public records. Custodians must separate exempt material, including qualifying trade secrets, and make nonexempt portions available for inspection (§§ 14-2-1(F) and 14-2-9(A)). A confidentiality label alone creates no exemption.';
                articles[9][1] += '\nNew Mexico return of property. Loss of trade secret status does not by itself extinguish an independent duty to return another party’s property, including source code. Honor any applicable return order and legal preservation obligations.';
                articles[12][1] += '\nNew Mexico remedies. For willful and malicious misappropriation the court may award exemplary damages up to twice the § 57-3A-4(A) award. Reasonable prevailing-party attorney fees are discretionary for that misconduct, a bad-faith misappropriation claim or bad faith seeking or resisting injunction termination (§ 57-3A-5). Courts must take reasonable measures to protect alleged secrets in actions under the Act (§ 57-3A-6).';
                articles[15][1] += '\nNew Mexico electronic delivery. Where §§ 14-16-5 through 14-16-9 apply, each party must agree to transact electronically and may decline later electronic transactions. Verify attribution, format and delivery. Provide required writings in a form retainable on receipt. Sender interference with storage or printing makes a record unenforceable against the recipient. Preserve accuracy and accessibility where § 14-16-12 requires retention.';
            }
            if (!st || st.code === 'NC') {
                articles[2][1] += '\nNorth Carolina trade secrets. Business or technical information must derive actual or potential independent commercial value from secrecy and be reasonably protected. Assess whether those who could benefit generally know it or can readily ascertain it through independent development or reverse engineering. Neither route nor receipt from an authorized source constitutes statutory misappropriation (§ 66-152).';
                articles[6][1] += '\nNorth Carolina employee inventions. No assignment or offer to assign is required for inventions developed entirely on personal time without employer equipment, supplies, facilities or trade secrets, unless related to the employer’s business or actual or demonstrably anticipated research or development, or resulting from work for the employer. The employee bears the burden of proving the exclusion. An employer cannot condition employment or continued employment on a prohibited term. Permitted reporting to determine rights remains available (§§ 66-57.1 and 66-57.2).';
                articles[8][1] += '\nNorth Carolina protected activity. Preserve good-faith complaints, inquiries, testimony, information sharing and threats to take protected action on matters covered by § 95-241, without retaliation.';
                articles[8][1] += '\nNorth Carolina public records. Identify private trade secrets as confidential or trade secrets at initial submission to a public agency. Confirm private ownership, trade secret status and a qualifying reason for submission under § 132-1.2(1). A label alone is insufficient.';
                articles[12][1] += '\nNorth Carolina remedies. The owner may sue under § 66-153. Section 66-154 allows preliminary relief for actual or threatened misuse and generally requires an injunction after a finding of misappropriation, subject to statutory exceptions. Check royalty alternatives and good-faith recipient limits. Actual damages use the greater of economic loss or unjust enrichment caused by misappropriation. Willful and malicious conduct may support punitive damages subject to Chapter 1D. The court may award reasonable fees to the prevailing party for such misappropriation or a bad-faith claim. Seek reasonable secrecy safeguards under § 66-156.';
                articles[15][1] += '\nNorth Carolina electronic records. Confirm agreement to transact electronically, signing intent, attribution and any required consumer consent and disclosures. Provide each recipient an accurate, reproducible record they can save and print at receipt. If the sender inhibits storage or printing, the electronic record is unenforceable against that recipient (§§ 66-315, 66-317 to 66-319, 66-322 and 66-327).';
            }
            if (!st || st.code === 'ND') {
                articles[2][1] += '\nNorth Dakota trade secrets. Under § 47-25.1-01, information must have actual or potential independent economic value because others who could benefit neither generally know it nor can readily ascertain it by proper means. Reasonable secrecy efforts are required. Assess improper acquisition, unauthorized use or disclosure, duties and what the recipient knew or had reason to know.';
                articles[2][1] += '\nNorth Dakota mobility. These terms do not bar a lawful profession, trade or business. Section 9-08-06 generally voids restraints to that extent. No goodwill sale or ownership exception is presumed.';
                articles[8][1] += '\nNorth Dakota protected activity. Preserve good-faith reports of actual or suspected legal violations by employees or their representatives to the employer, government or law enforcement. Section 34-01-20 protects employees against retaliation for such reports, requests by public officials or bodies to participate in inquiries, investigations or hearings, and refusal of an order believed unlawful on objective facts when the employee informs the employer of that reason.';
                articles[8][1] += '\nNorth Dakota public records. Under § 44-04-18.4, check the statutory category, privileged nature and absence of prior public disclosure. Review permit, licensing and law enforcement exceptions before relying on confidentiality.';
                articles[12][1] += '\nNorth Dakota remedies. Under §§ 47-25.1-02 to 47-25.1-05, a court may enjoin actual or threatened misappropriation and must reasonably safeguard alleged secrets in litigation. Subject to equitable limits, damages may include actual loss plus nonduplicative unjust enrichment, or an alternative reasonable royalty for unauthorized disclosure or use. For willful and malicious misappropriation, the court may award exemplary damages up to twice the § 47-25.1-03(1) award. Reasonable prevailing-party fees are discretionary for such misconduct, a bad-faith claim or bad faith in seeking or resisting injunction termination. Sections 9-08-03 and 9-08-04 void contractual penalties and generally bar preset damages unless actual damages would be impracticable or extremely difficult to determine.';
                articles[15][1] += '\nNorth Dakota electronic records. Confirm coverage, agreement to transact electronically, intent and attribution. Give each recipient an accurate record they can save and print upon receipt and access later. A sender who inhibits saving or printing cannot enforce that electronic record against the recipient (§§ 9-16-02, 9-16-04, 9-16-06 to 9-16-08 and 9-16-11).';
            }
            if (!st || st.code === 'OH') {
                articles[2][1] += '\nOhio trade secrets. Under § 1333.61, information must derive actual or potential independent economic value from being neither generally known nor readily ascertainable by proper means to others who could benefit. Reasonable secrecy efforts are required. Assess improper means, consent, duties and knowledge or reason to know for each acquisition, disclosure or use.';
                articles[8][1] += '\nOhio protected reports. Preserve required and protected reports and related accuracy inquiries without retaliation. Check the reporting route and reasonable good-faith verification requirements under § 4113.52. No internal process here delays or restricts independently protected disclosures.';
                articles[8][1] += '\nOhio public records. Identify specific material claimed as a trade secret and substantiate its economic value and secrecy safeguards. An NDA label alone cannot establish an exception under §§ 149.43 and 1333.61(D). Release nonexempt portions as required by law.';
                articles[12][1] += '\nOhio remedies. Under §§ 1333.62 to 1333.65, courts may enjoin actual or threatened misappropriation and must reasonably protect alleged secrets in litigation. Subject to equitable limits, recoverable damages may include actual loss and unjust enrichment not already counted, or an alternative equitable royalty for unauthorized disclosure or use. For willful and malicious misappropriation the court may award additional punitive or exemplary damages up to three times the § 1333.63(A) award. Reasonable prevailing-party fees are discretionary for that misconduct, a bad-faith claim or bad faith in seeking or opposing injunction termination.';
                articles[15][1] += '\nOhio electronic records. Confirm scope, agreement to transact electronically, signing intent and attribution. Consent to one transaction does not waive the right to decline electronic means for others. Provide an accurate, complete record each recipient can save and print at receipt and access later. A sender who prevents the recipient from saving or printing the record cannot enforce it against that recipient (§§ 1306.04, 1306.06 to 1306.08 and 1306.11).';
            }
            if (!st || st.code === 'OK') {
                articles[2][1] += '\nOklahoma trade secrets. Under 78 O.S. § 86, information must derive actual or potential independent economic value from being neither generally known nor readily ascertainable by proper means to others who could benefit. Reasonable efforts to maintain secrecy are required. Assess improper acquisition, unauthorized disclosure or use, duties and knowledge or reason to know.';
                articles[2][1] += '\nOklahoma mobility. Confidentiality does not bar lawful competition. Under 15 O.S. §§ 217 and 219A, a former employee subject to a noncompete may pursue the same or similar business so long as the employee does not directly solicit sales of goods or services from the former employer’s established customers. This agreement adds no customer solicitation restriction.';
                articles[8][1] += '\nOklahoma public records. Before submitting information to a public body, identify a statutory basis for withholding it. Under 51 O.S. § 24A.10(B) and (C), check the specific recipient, record category, purpose and any competitive harm or timing requirements. An NDA alone cannot guarantee confidentiality or prevent legally required disclosure.';
                articles[12][1] += '\nOklahoma remedies. Under 78 O.S. §§ 87 to 90, courts may enjoin actual or threatened misappropriation and must reasonably safeguard alleged secrets in litigation. Subject to equitable limits, damages may include actual loss and unjust enrichment not already counted, or an alternative reasonable royalty for unauthorized disclosure or use. For willful and malicious misappropriation, the court may award additional exemplary damages up to twice the § 88(A) award. Reasonable prevailing-party fees are discretionary for that misconduct, a bad-faith claim or bad faith in seeking or resisting termination of an injunction.';
                articles[15][1] += '\nOklahoma electronic records. Confirm coverage, agreement to transact electronically, intent to sign and attribution. Provide each recipient an accurate record they can save and print upon receipt and retrieve later. A sender who inhibits either saving or printing cannot enforce the electronic record against that recipient (12A O.S. §§ 15-105, 15-107 to 15-109 and 15-112).';
            }
            if (!st || st.code === 'OR') {
                articles[2][1] += '\nOregon trade secrets. ORS 646.461 requires actual or potential independent economic value from secrecy relative to the public or others who could benefit and reasonable secrecy measures. Assess knowledge, acquisition, disclosure, consent and use. Reverse engineering or independent development alone is not an improper means under the statute. Assess any separate contractual restriction independently.';
                articles[2][1] += '\nOregon mobility. This agreement creates no post-employment noncompete. Check ORS 653.295 separately for notice, eligibility, protectable interests, compensation, delivery and duration of any such covenant.';
                articles[8][1] += '\nOregon workplace disclosures. Prospective, current and former employees remain free to discuss and disclose discrimination and sexual assault covered by ORS 659A.370. Preserve good-faith reports of information employees believe shows a state or federal legal violation without retaliation (ORS 659A.199). Respect care-provider disclosure protections under ORS 659A.340 and medical licensee protections under ORS 653.297 and 653.298.';
                articles[8][1] += '\nOregon public records. The trade secret exemption under ORS 192.345(2) is conditional. Assess whether public interest requires disclosure in the particular case. Preserve statutory immunity for qualifying public disclosures under ORS 646.473(3).';
                articles[12][1] += '\nOregon remedies. Courts may enjoin actual or threatened misappropriation and must reasonably protect alleged secrets in litigation (ORS 646.463 and 646.469). Subject to ORS 646.465(1), damages may include actual loss plus unjust enrichment not already counted. A reasonable royalty is the minimum for unauthorized disclosure or use. For willful or malicious misappropriation, punitive damages may reach twice the award under ORS 646.465(1) and (2). Courts may award reasonable prevailing-party fees for that misconduct, a bad-faith claim or bad faith in seeking or opposing termination of an injunction (ORS 646.467).';
                articles[15][1] += '\nOregon electronic records. Confirm agreement to transact electronically, intent and attribution. Give each recipient an accurate record they can print and save at receipt and access later. A sender who inhibits printing or storage cannot enforce the electronic record against that recipient (ORS 84.013, 84.019, 84.022, 84.025 and 84.034).';
            }
            if (!st || st.code === 'PA') {
                articles[2][1] += '\nPennsylvania trade secrets. Under 12 Pa.C.S. § 5302, even a customer list must derive actual or potential independent economic value from being neither generally known nor readily ascertainable by proper means to others who could benefit. Reasonable secrecy measures are required. Assess improper means, consent, duties and what the recipient knew or had reason to know for each acquisition, disclosure or use.';
                articles[8][1] += '\nPennsylvania whistleblowers. Preserve covered employees’ protection from retaliation for good-faith reports or impending reports to an employer or appropriate authority of public-body wrongdoing or waste, or waste by another covered employer. Preserve protection when an appropriate authority requests participation in an investigation, hearing, inquiry or court action (Whistleblower Law §§ 2 and 3).';
                articles[8][1] += '\nPennsylvania public records. For Right-to-Know Law § 707(b) notice, submit a signed statement from the submitting party’s representative with records containing trade secrets or confidential proprietary information. The submitter has five business days from receipt of notice to provide input. Substantiate the exemption under § 708(b)(11). A designation alone does not decide disclosure.';
                articles[12][1] += '\nPennsylvania remedies. Courts may enjoin actual or threatened misappropriation and must reasonably protect alleged secrets in litigation (12 Pa.C.S. §§ 5303 and 5306). Subject to equitable limits, damages may include actual loss plus unjust enrichment not already counted, or an alternative reasonable royalty for unauthorized use or disclosure. For willful and malicious misappropriation as defined in § 5302, the court may award exemplary damages up to twice the § 5304(a) award. Under § 5305, reasonable attorney fees, expenses and costs may go to the prevailing party for that misconduct, a bad-faith claim or bad faith in seeking or opposing termination of an injunction.';
                articles[15][1] += '\nPennsylvania electronic records. Confirm agreement to transact electronically, signing intent and attribution. Provide an accurate record each recipient can save and print upon receipt and access later. A sender who inhibits storage or printing cannot enforce that electronic record against the recipient. For electronic steps authorized in a nonelectronic consumer agreement, obtain separate express acknowledgment and specify which steps and how they will occur (Act 69 of 1999, §§ 301, 303 to 305, 308 and 901).';
            }
            if (!st || st.code === 'RI') {
                articles[2][1] += '\nRhode Island trade secrets. Section 6-41-1 requires actual or potential independent economic value from information being neither generally known nor readily ascertainable by proper means to others who could benefit. Reasonable secrecy efforts are required. Assess improper means, consent, duties and knowledge or reason to know for each acquisition, disclosure or use.';
                articles[8][1] += '\nRhode Island workplace disclosures. No employment condition here requires secrecy about alleged civil rights violations or restricts disparagement concerning those allegations or alleged unlawful conduct. Contrary terms are void (§ 28-5-7(1)(vi)). Employees may inquire about, discuss or disclose their own or other employees’ wages and assist others without retaliation. No wage disclosure is required (§ 28-6-18(f)).';
                articles[8][1] += '\nRhode Island whistleblowers. Preserve protected reports and impending reports to public bodies, internal reports to employers or supervisors, participation requested by a public body and refusals to violate or assist in violating the law. Apply the reasonable-belief and false-report rules in § 28-50-3. Prohibited retaliation includes reporting or threatening to report immigration status for protected activity.';
                articles[8][1] += '\nRhode Island public records. Identify trade secrets and privileged or confidential commercial or financial information submitted to a public body. Substantiate the exclusion under § 38-2-2(4)(B). A confidentiality label alone does not control disclosure.';
                articles[12][1] += '\nRhode Island remedies. Courts may enjoin actual or threatened misappropriation and must reasonably safeguard alleged trade secrets in litigation (§§ 6-41-2 and 6-41-5). Subject to equitable limits, damages may include actual loss plus unjust enrichment not already counted, or an alternative reasonable royalty for unauthorized use or disclosure. For willful and malicious misappropriation the court may award exemplary damages up to twice the § 6-41-3(a) award. Section 6-41-4 permits reasonable prevailing-party fees for such misconduct, a bad-faith claim or bad faith in seeking or resisting termination of an injunction.';
                articles[15][1] += '\nRhode Island electronic records. Confirm agreement to transact electronically, intent to sign and attribution. Provide each recipient an accurate record they can print and save at receipt and access later. If the sender prevents printing or storage, the electronic record is unenforceable against that recipient (§§ 42-127.1-5, 42-127.1-7 to 42-127.1-9 and 42-127.1-12).';
            }
            if (!st || st.code === 'SC') {
                articles[2][1] += '\nSouth Carolina trade secrets. Under § 39-8-20, assess the collective value of a sequence or combination, including code or procedures. Check independent economic value from secrecy, general knowledge, ready ascertainability by proper means and reasonable secrecy measures. Employees informed of an employer’s trade secret or who reasonably should know of it owe an independent duty against unauthorized use or disclosure (§ 39-8-30(B)).';
                articles[8][1] += '\nSouth Carolina disclosures. Preserve covered public employees’ reports of wrongdoing to appropriate authorities without retaliation (§ 8-27-20). For public records, check the specific trade secret definition in § 30-4-40(a)(1). That exemption permits withholding at the public body’s discretion. An NDA alone cannot guarantee withholding.';
                articles[10][1] += '\nSouth Carolina duration. Trade secret protection continues until disclosure or discovery by proper means. A contractual duty to protect a trade secret or limit its use does not fail merely because it lacks time or geographic limits (§ 39-8-30(A), (D)). This rule does not extend statutory trade secret status to all confidential information.';
                articles[12][1] += '\nSouth Carolina remedies. Courts may enjoin actual or threatened misappropriation (§ 39-8-50). Assess actual loss or nonduplicative unjust enrichment, or a reasonable royalty as an alternative for unauthorized use or disclosure. Prejudicial reliance before notice may reduce recovery. For willful, wanton or reckless disregard of the claimant’s rights, the court may award separate exemplary damages up to twice the § 39-8-40(A) award. Section 39-8-80 permits reasonable prevailing-party attorney fees for willful misappropriation, a bad-faith claim or bad faith in seeking or resisting termination of an injunction.';
                articles[14][1] += '\nSouth Carolina forum. Section 15-7-120 preserves statutory venue alternatives despite a conflicting contract term. Before any separate arbitration election, review out-of-state hearing limits, the first-page notice rule and exceptions under § 15-48-10, and controlling federal law.';
                articles[15][1] += '\nSouth Carolina electronic records. Confirm agreement to transact electronically, intent and attribution. Consent does not waive the right to decline electronic means for other transactions. Provide each recipient an accurate record they can print and save upon receipt and access later. A sender who prevents storage or printing cannot enforce the record against that recipient (§§ 26-6-50, 26-6-70 to 26-6-90 and 26-6-120).';
            }
            if (!st || st.code === 'SD') {
                articles[2][1] += '\nSouth Dakota trade secrets. Section 37-29-1 requires actual or potential independent economic value from information being neither generally known nor readily ascertainable by proper means to others who could benefit. Reasonable secrecy measures are required. Assess improper acquisition, unauthorized disclosure or use, consent, duties and knowledge or reason to know.';
                articles[2][1] += '\nSouth Dakota mobility. These terms impose no noncompete or customer solicitation ban. Section 53-9-8 generally voids restraints on a lawful profession, trade or business to that extent, subject to statutory exceptions.';
                articles[8][1] += '\nSouth Dakota public employees. Preserve good-faith reports to appropriate authorities of actual or suspected legal or rule violations, abuse of funds or authority, or substantial and specific public health or safety dangers without retaliation. Section 3-16-9 excludes legally prohibited reports and reports known to be false or made with reckless disregard for truth.';
                articles[8][1] += '\nSouth Dakota public records. Identify the trade secret or other qualifying proprietary or commercial material and document the basis for excluding it from public inspection under § 1-27-1.5(3). A confidentiality label alone does not determine disclosure.';
                articles[12][1] += '\nSouth Dakota remedies. Courts may enjoin actual or threatened misappropriation and must reasonably safeguard alleged secrets in litigation (§§ 37-29-2 and 37-29-5). Subject to equitable limits, damages may include actual loss plus unjust enrichment not already counted, or an alternative reasonable royalty for unauthorized use or disclosure. For willful and malicious misappropriation the court may award additional exemplary damages up to twice the § 37-29-3(a) award. Section 37-29-4 permits reasonable prevailing-party attorney fees for such misconduct, a bad-faith claim or bad faith in seeking or opposing termination of an injunction.';
                articles[14][1] += '\nSouth Dakota enforcement. Section 53-9-6 generally voids contractual limits on ordinary judicial enforcement or the time to enforce rights. Check authorized arbitration and surety exceptions. A venue stipulation outside the choices listed in § 15-5-6 requires a court order addressing juror fees and mileage.';
                articles[15][1] += '\nSouth Dakota electronic records. Verify consent to electronic dealings, signing intent and attribution. Give each recipient an accurate record they can print and save on receipt and retrieve later. A sender who inhibits printing or storage cannot enforce that record against the recipient (§§ 53-12-8, 53-12-13, 53-12-17, 53-12-19, 53-12-21 and 53-12-25).';
            }
            if (!st || st.code === 'TN') {
                articles[2][1] += '\nTennessee trade secrets. Under § 47-25-1702, information in any form must derive actual or potential independent economic value from being neither generally known nor readily ascertainable by proper means to others who could benefit. Reasonable secrecy measures are required. Assess the source, consent, duties and knowledge or reason to know for each acquisition, disclosure or use.';
                articles[8][1] += '\nTennessee workplace disclosures. No employee or job applicant must sign or renew this agreement as a condition of employment to keep workplace sexual harassment confidential (§ 50-1-108). This agreement does not restrict reporting or discussing such harassment. Section 50-1-304(b) bars dismissal solely for refusing to participate in or remain silent about covered illegal activities. Apply the definition and exclusions in § 50-1-304(a)(3) without limiting separate discrimination protections.';
                articles[10][1] += '\nTennessee duration. A contractual duty to maintain trade secret confidentiality or limit trade secret use does not fail solely because it lacks a time or geographic limit (§ 47-25-1708(b)(1)). This rule does not confer trade secret status on all confidential information.';
                articles[12][1] += '\nTennessee remedies. Courts may enjoin actual or threatened misappropriation and must reasonably protect alleged secrets in litigation (§§ 47-25-1703 and 47-25-1706). Subject to equitable limits, damages may include actual loss plus unjust enrichment not already counted, or an alternative reasonable royalty for unauthorized disclosure or use. For willful and malicious misappropriation, courts may award exemplary damages up to twice the § 47-25-1704(a) award. Section 47-25-1705 permits reasonable prevailing-party attorney fees for that misconduct, a bad-faith claim or bad faith in seeking or resisting termination of an injunction.';
                articles[15][1] += '\nTennessee electronic records. Verify agreement to transact electronically, signing intent and attribution. Provide each recipient an accurate record they can save and print at receipt and retrieve later. A sender who inhibits saving or printing cannot enforce that electronic record against the recipient (§§ 47-10-105, 47-10-107 to 47-10-109 and 47-10-112).';
            }
            if (!st || st.code === 'TX') {
                articles[2][1] += '\nTexas trade secrets. Under § 134A.002, the owner must take reasonable secrecy measures. Information must derive actual or potential independent economic value from being neither generally known nor readily ascertainable through proper means by others who could benefit. Proper means include independent development and, unless prohibited, reverse engineering of lawfully acquired products or devices.';
                articles[2][1] += '\nTexas worker mobility. This agreement creates no noncompete. Review separate covenants under Business and Commerce Code §§ 15.50 and 15.501 for an otherwise enforceable agreement, reasonable limits on time, area and activity, necessity and any health care restrictions.';
                articles[8][1] += '\nTexas public employees. Preserve protection against adverse personnel action for good-faith reports to an appropriate law enforcement authority of legal violations by the employing state or local government entity or another public employee (Government Code § 554.002).';
                articles[8][1] += '\nTexas public information. A trade secret claim requires specific factual evidence under Government Code § 552.110(b), subject to § 552.0222. On receiving § 552.305(d) notice, submit withholding reasons and supporting material to the attorney general within a reasonable time, no later than the tenth business day after receipt.';
                articles[12][1] += '\nTexas remedies. Under §§ 134A.003 to 134A.006, injunctions may address actual or threatened misappropriation while preserving use of general knowledge, skill and experience acquired during employment. Courts must reasonably protect alleged secrets in litigation. Damages may include actual loss and any unjust enrichment not counted in that loss, or an alternative reasonable royalty for unauthorized use or disclosure. Clear and convincing proof of willful and malicious misappropriation permits exemplary damages up to twice the § 134A.004(a) award. Courts may award reasonable prevailing-party attorney fees for such misconduct, a bad-faith claim or bad faith in seeking or resisting injunction termination.';
                articles[15][1] += '\nTexas electronic records. Confirm agreement to transact electronically, signing intent and attribution. Give each recipient an accurate record they can print and save at receipt and retrieve later. A sender who inhibits printing or storage cannot enforce that electronic record against the recipient (Business and Commerce Code §§ 322.005, 322.007 to 322.009 and 322.012).';
            }
            if (!st || st.code === 'UT') {
                articles[2][1] += '\nUtah trade secrets. Section 13-24-2 requires actual or potential independent economic value from information being neither generally known nor readily ascertainable by proper means to others who could benefit. Reasonable efforts to maintain secrecy are required. Assess consent, duties, improper means and knowledge or reason to know for each acquisition, disclosure or use.';
                articles[6][1] += '\nUtah employee inventions. This agreement does not require assignment, licensing or an offer to assign or license an invention created entirely on personal time that is not an employment invention. Check scope of work, employer time or resources, work results, industry or trade, and current or demonstrably anticipated business, research or development. Review statutory exceptions and separate consideration under §§ 34-39-2 and 34-39-3.';
                articles[8][1] += '\nUtah workplace disclosures. No term here restricts current or former employees from discussing sexual harassment, sexual assault or allegations of either. Covered confidentiality and nondisparagement terms imposed as employment conditions are void. Preserve protections against retaliation for allegations and covered refusals to sign. Respect legal privilege and independent data protections (§ 34A-5-114). This agreement creates no noncompete (§ 34-51-102).';
                articles[8][1] += '\nUtah government records. For trade secret protection under § 63G-2-305(1), provide a written business confidentiality claim and concise reasons with the record or within a reasonable time afterward. Review the duty to defend and indemnify the governmental entity and staff before claiming protection. Monitor notice and appeal rights. Disclosure or acquisition under this records chapter is not statutory misappropriation (§ 63G-2-309).';
                articles[12][1] += '\nUtah remedies. Courts may enjoin actual or threatened misappropriation and must reasonably protect alleged secrets in litigation (§§ 13-24-3 and 13-24-6). Subject to equitable limits, damages may include actual loss and unjust enrichment not already counted, or an alternative reasonable royalty for unauthorized use or disclosure. For willful and malicious misappropriation, the court may award exemplary damages up to twice the § 13-24-4(1) award. Section 13-24-5 permits reasonable prevailing-party attorney fees for that misconduct, a bad-faith claim or bad faith in seeking or opposing termination of an injunction.';
                articles[15][1] += '\nUtah electronic records. Confirm agreement to transact electronically, signing intent and attribution. Provide each recipient an accurate record they can save and print at receipt and access later. A sender who prevents printing or saving cannot enforce the electronic record against that recipient (§§ 46-4-105, 46-4-201 to 46-4-203 and 46-4-301).';
            }
            if (!st || st.code === 'VT') {
                articles[2][1] += '\nVermont trade secrets. Under 9 V.S.A. § 4601, information must derive actual or potential independent economic value from being neither generally known nor readily ascertainable by proper means to others who could benefit. Reasonable secrecy efforts are required. Assess improper means, consent, duties and knowledge or reason to know for each acquisition, disclosure or use.';
                articles[8][1] += '\nVermont workplace disclosures. Employees and applicants remain free to oppose, disclose or report sexual harassment and participate in investigations. No employment condition here waives their sexual harassment rights or remedies (21 V.S.A. § 495h(g)). Employees may disclose their own pay and inquire about or discuss other employees’ pay without retaliation. Check the limited exception for human resources managers disclosing others’ wages (21 V.S.A. § 495(a)(7)(B) and (8)(D)).';
                articles[8][1] += '\nVermont public records. Before submitting material to a public agency, check the separate exemption for unpatented confidential business information, including reasonable secrecy efforts and competitive advantage. Preserve mandatory disclosures, including those under 18 V.S.A. § 4632 (1 V.S.A. § 317(c)(9)).';
                articles[12][1] += '\nVermont remedies. Courts may enjoin actual or threatened misappropriation and must reasonably protect alleged secrets in litigation (9 V.S.A. §§ 4602 and 4605). Subject to equitable limits, damages may include actual loss and unjust enrichment not already counted, or an alternative reasonable royalty for unauthorized disclosure or use. Under 9 V.S.A. § 4603(a)(4), the court must award a substantially prevailing party costs and fees, including reasonable attorney fees, in a chapter 143 action. Punitive damages are discretionary for malicious misappropriation under § 4603(b).';
                articles[15][1] += '\nVermont electronic records. Confirm agreement, signing intent and attribution. Give each recipient a record they can save and print upon receipt and reproduce accurately later. A sender who inhibits saving or printing cannot enforce the record against that recipient. For required written consumer disclosures, check affirmative consent, paper and withdrawal options, technical requirements and demonstrated electronic access (9 V.S.A. §§ 274, 276 to 278, 281, 287 and 288).';
            }
            if (!st || st.code === 'VA') {
                articles[2][1] += '\nVirginia trade secrets. Section 59.1-336 requires actual or potential independent economic value from information being neither generally known nor readily ascertainable by proper means to others who could benefit. Reasonable secrecy efforts are required. Assess improper means, consent, duties and knowledge or reason to know for each acquisition, disclosure or use. This agreement creates no noncompete.';
                articles[8][1] += '\nVirginia workplace disclosures. No employment condition here requires employees or applicants to sign or renew confidentiality or nondisparagement terms concealing details of covered sexual assault or sexual harassment claims. Such provisions are void (§ 40.1-28.01). Preserve protected compensation discussions among employees and complaints without retaliation. Check the limited exception for access to pay information through essential job duties and its exceptions (§ 40.1-28.7:9).';
                articles[8][1] += '\nVirginia protected activity. Preserve good-faith reports of federal or state violations to supervisors, government bodies or law enforcement, protected participation and testimony, and qualifying refusals of unlawful conduct without retaliation. For refusal of an unlawful order, inform the employer of that reason. Respect privilege, protected data and statutory limits on false or reckless disclosures (§ 40.1-27.3).';
                articles[8][1] += '\nVirginia public procurement. Invoke § 2.2-4342(F) protection before or upon submission, identify qualifying trade secrets or proprietary material and explain why protection is needed. Do not designate entire submissions, unprotected portions, line item prices or total prices.';
                articles[12][1] += '\nVirginia remedies. Courts may enjoin actual or threatened misappropriation and must reasonably safeguard alleged secrets in litigation (§§ 59.1-337 and 59.1-339). Subject to equitable limits, damages may include actual loss and unjust enrichment not already counted. If greater damages cannot be proved by other methods, a reasonable royalty may be the sole measure for unauthorized use or disclosure. For willful and malicious misappropriation, punitive damages are discretionary and capped at the lesser of twice the § 59.1-338(A) award or $350,000. Courts may award reasonable prevailing-party attorney fees for that misconduct or a bad-faith claim (§ 59.1-338.1).';
                articles[15][1] += '\nVirginia electronic records. Display a standard-form electronic transaction term conspicuously and obtain separate consent unless the statutory exception for a separate optional authorization agreement applies. Electronic payment alone does not establish consent. Verify signing intent and attribution. Provide each recipient an accurate record they can save and print at receipt and retrieve later. A sender who prevents saving or printing cannot enforce that electronic record against the recipient (§§ 59.1-483, 59.1-485 to 59.1-487 and 59.1-490).';
            }
            if (!st || st.code === 'WA') {
                articles[2][1] += '\nWashington trade secrets. RCW 19.108.010 requires actual or potential independent economic value from information being neither generally known nor readily ascertainable by proper means to others who could benefit. Reasonable secrecy efforts are required. Assess improper means, consent, duties and knowledge or reason to know. This agreement creates no noncompete.';
                articles[6][1] += '\nWashington employee invention notice. No assignment or offer to assign is required for an invention developed entirely on personal time without employer equipment, supplies, facilities or trade secrets, unless it relates directly to the employer’s business, relates to its actual or demonstrably anticipated research or development, or results from work for the employer. Provide this written notice when making a covered employment agreement. Employees must disclose all inventions being developed to determine rights even when the exclusion applies (RCW 49.44.140 and 49.44.150).';
                articles[8][1] += '\nWashington workplace disclosures. Prospective, current and former employees and independent contractors may disclose or discuss covered conduct they reasonably believe constitutes illegal discrimination, harassment, retaliation, wage and hour violations, sexual assault or conduct contrary to a clear public policy mandate, and the existence of a related settlement. Employers may not request, require or attempt to enforce contrary terms or retaliate for protected disclosures. Settlement amounts may remain confidential, as may trade secrets and other confidential or proprietary information unrelated to illegal acts (RCW 49.44.211).';
                articles[8][1] += '\nWashington wages. Preserve protected pay inquiries, comparisons, discussions, disclosures and assistance without retaliation. Disclosure is voluntary. Check the limits and exceptions for compensation data accessed through essential job duties (RCW 49.58.040).';
                articles[8][1] += '\nWashington public records. Check the applicable exemption for each submission. Do not assume advance notice of release. For judicial relief, promptly assess the motion, affidavit, public interest and irreparable harm requirements of RCW 42.56.540.';
                articles[12][1] += '\nWashington remedies. Courts may enjoin actual or threatened misappropriation. If prohibiting future use is unreasonable, an injunction may condition that use on royalties for no longer than the permissible prohibition period. Recoverable damages include actual loss and unjust enrichment not already counted. For willful and malicious misappropriation, courts may award exemplary damages up to twice the RCW 19.108.030(1) award. Reasonable prevailing-party attorney fees are discretionary for such misconduct, a bad-faith claim or bad faith in seeking or resisting injunction termination. Courts must reasonably protect alleged secrets in litigation (RCW 19.108.020 to 19.108.050).';
                articles[15][1] += '\nWashington electronic records. Confirm consent to transact electronically, signing intent and attribution. Give each recipient an accurate record they can print and save upon receipt and retrieve later. A sender who inhibits printing or saving cannot enforce that electronic record against the recipient (RCW 1.80.040, 1.80.060 to 1.80.080 and 1.80.110).';
            }
            if (!st || st.code === 'WV') {
                articles[2][1] += '\nWest Virginia statutory protection. Under § 47-22-1, a trade secret must derive actual or potential independent economic value from being neither generally known nor readily ascertainable by proper means to others who could benefit. Reasonable secrecy efforts are required. Assess improper means, duties, consent and knowledge or reason to know for each acquisition, disclosure or use.';
                articles[8][1] += '\nWest Virginia public employees. Preserve protection against retaliation for covered good-faith reports or impending reports of wrongdoing or waste to the employer or an appropriate authority, including reports made on an employee’s behalf. Preserve participation requested or subpoenaed by an appropriate authority in investigations, hearings, inquiries or court actions (§§ 6C-1-2 and 6C-1-3).';
                articles[8][1] += '\nWest Virginia public records. Assess the specific trade secret exemption in § 29B-1-4(a)(1) before submitting information to a public body. Document limited knowledge, commercial value and competitive advantage. A confidentiality label alone does not determine disclosure.';
                articles[12][1] += '\nWest Virginia statutory remedies. Courts may enjoin actual or threatened misappropriation and must reasonably safeguard alleged trade secrets during litigation (§§ 47-22-2 and 47-22-5). Subject to equitable limits, damages may include actual loss and unjust enrichment caused by misuse, or an alternative reasonable royalty for unauthorized use or disclosure. For willful and malicious misappropriation, the court may award exemplary damages up to twice the § 47-22-3(a) award, subject to applicable law. Section 47-22-4 permits reasonable prevailing-party attorney fees for that misconduct, a bad-faith claim or bad faith in seeking or resisting injunction termination.';
                articles[15][1] += '\nWest Virginia electronic delivery. Verify agreement to transact electronically, signing intent and attribution. Provide each recipient an accurate record they can print and save upon receipt and retrieve later. A sender who inhibits saving or printing cannot enforce the electronic record against that recipient (§§ 39A-1-5, 39A-1-7 to 39A-1-9 and 39A-1-12).';
            }
            if (!st || st.code === 'WI') {
                articles[2][1] += '\nWisconsin trade secrets. Section 134.90 requires reasonable secrecy measures and independent economic value, actual or potential, from information being neither generally known nor readily ascertainable by proper means to others who could benefit. Assess the means of acquisition, duties, knowledge and consent for each alleged misuse.';
                articles[2][1] += '\nWisconsin employment. Workers may compete and draw on their general knowledge, experience and skills. If § 103.465 applies, any restraint must be reasonably necessary to protect the employer or principal and reasonable in time and territory. An unreasonable indivisible covenant fails in full, even as to otherwise reasonable parts.';
                articles[8][1] += '\nWisconsin workplace disclosures. Neither party may require permission for or retaliate against protected opposition to discrimination, complaints, rights enforcement, testimony or assistance within § 111.322(2m) or (3).';
                articles[8][1] += '\nWisconsin public records. A public authority decides disclosure under applicable law. Section 19.36(5) permits withholding a record or portion containing a qualifying trade secret. This agreement creates no independent exemption.';
                articles[12][1] += '\nWisconsin remedies. Under § 134.90(3)–(5), the court may enjoin violations. For interim relief describe each secret in sufficient detail and comply with service rules. Subject to statutory limits, damages may cover loss and enrichment without double counting. A royalty alone may measure damages if no other method proves a higher amount. Willful and malicious conduct may support punitive damages up to twice the subsection (4)(a) award. The court may award reasonable prevailing-party attorney fees for a bad-faith claim, bad faith in making or resisting a motion to end an injunction, or a willful and deliberate violation.';
                articles[15][1] += '\nWisconsin electronic records. Use electronic transactions only by mutual agreement. Under §§ 137.13–137.17, verify attribution and provide each recipient a record they can print and store on receipt. Under § 137.16(3), a sender who prevents either operation cannot enforce that electronic record against the recipient.';
            }
            if (!st || st.code === 'WY') {
                articles[2][1] += '\nWyoming trade secrets. Under § 40-24-101, information must have actual or potential independent economic value because others who could benefit do not generally know it and cannot readily ascertain it by proper means. The holder must take reasonable steps to maintain secrecy. Assess improper acquisition, knowledge, consent and duties governing use or disclosure.';
                articles[2][1] += '\nWyoming employment. This agreement leaves each person free to compete and earn compensation for work. For contracts made on or after July 1, 2025, § 1-23-108(a) generally voids noncompetes restricting paid labor, subject to exceptions. Subsection (a)(ii) applies only to the extent a restraint protects trade secrets defined by § 6-3-501(a)(xi). Preserve physician practice and patient communication rights under subsections (b) and (c).';
                articles[8][1] += '\nWyoming public records. Unless another law provides otherwise, § 16-4-203(d)(v) requires custodians to deny inspection of trade secrets, privileged information and covered confidential commercial, financial, geological or geophysical data. A private designation alone does not establish coverage. Allow all legally required disclosures.';
                articles[12][1] += '\nWyoming remedies. Under §§ 40-24-102 through 40-24-105, courts may enjoin actual or threatened misappropriation and must reasonably protect alleged secrets in litigation. Subject to statutory limits, damages may include loss and any enrichment excluded from that loss, or a reasonable royalty for unauthorized use or disclosure. Willful and malicious misappropriation may support exemplary damages up to twice the § 40-24-103(a) award. Courts may award reasonable attorney fees to the prevailing party for such misconduct, a bad-faith claim or bad faith in bringing or opposing a motion to terminate an injunction.';
                articles[15][1] += '\nWyoming electronic records. Under §§ 40-21-105 and 40-21-107 through 40-21-109, confirm both parties agree to transact electronically and verify attribution. Give each recipient a copy they can immediately save and print when it arrives. Under § 40-21-108(c), if the sender prevents either operation, the electronic record is unenforceable against that recipient.';
            }
            if (!st || st.code === 'NY') {
                articles[2][1] += '\nNew York trade secrets. Assess knowledge outside and inside the business, secrecy measures, competitive value, development effort or cost and ease of lawful acquisition or duplication. A common-law claim requires possession of a trade secret and another’s use in breach of an agreement, confidence or duty or following discovery by improper means. A label alone does not establish secrecy.';
                articles[6][1] += '\nNew York employee inventions. No assignment or offer to assign is required for inventions developed entirely on personal time without employer equipment, supplies, facilities or trade secret information, except as Labor Law § 203-f permits for inventions related at conception or reduction to practice to the employer’s business or actual or demonstrably anticipated research or development, or resulting from work for the employer. No assignment arises from those exceptions alone.';
                articles[8][1] += '\nNew York discrimination notice. Employees, potential employees and independent contractors may disclose facts about future discrimination claims. Nothing here prohibits speaking with law enforcement, the Equal Employment Opportunity Commission, the New York State Division of Human Rights, the Attorney General, a local human rights commission or your retained attorney (General Obligations Law § 5-336(2)). Preserve agency participation, subpoena compliance and disclosures necessary for public benefits. This NDA neither resolves a claim nor records a preference for settlement confidentiality.';
                articles[8][1] += '\nNew York workplace protections. Preserve wage inquiries, discussions and disclosures subject to Labor Law § 194(4), including limits on written policies and the essential job access exception and its safeguards. Preserve protected reports, threatened reports, testimony, objections and refusals without retaliation. For public-body disclosures under Labor Law § 740(2)(a), check the good-faith supervisor notice effort, reasonable opportunity to correct and statutory exceptions in § 740(3). This NDA adds no notice condition.';
                articles[8][1] += '\nNew York public records. Agencies must assess trade secrets and qualifying commercial information under Public Officers Law § 87(2)(d). A confidentiality designation alone does not compel withholding.';
                articles[12][1] += '\nNew York damages. For common-law trade secret misappropriation, prove loss caused by the misuse. The defendant’s avoided development costs alone do not measure compensatory damages (E.J. Brooks Co. v. Cambridge Security Seals, 31 N.Y.3d 441). Assess federal remedies separately.';
                articles[15][1] += '\nNew York electronic signatures. Use of electronic records and signatures is voluntary unless law requires otherwise. Verify intent to sign and the signature’s association with the record. Check exceptions before relying on electronic equivalence (State Technology Law §§ 302, 304, 305, 307 and 309).';
            }
            articles[17][1] = articles[17][1].replace('seat and language','judicial forum and language');
            const references = st ? [st] : US_STATES_LEGAL_DB;
            return [
                st ? 'STATE OF '+st.name.toUpperCase()+' ('+st.code+') STANDALONE SUPERINTELLIGENCE NDA & IP AGREEMENT' : 'MASTER U.S. 50-STATE OMNIBUS NDA',
                ...metadata(st ? 'STATE-'+st.code : '50US-OMNIBUS'),
                'Disclosing Party: '+(d.name || '[DISCLOSING PARTY]')+' | Address ___',
                'Brand: '+(d.org || 'Unspecified'),
                'Contact: '+(d.email || '[EMAIL]'),
                'Domicile: '+(d.domicile || '[STATE IF APPLICABLE]'),
                'Receiving Party: '+(d.receiver || '[RECEIVING PARTY]')+' | Address and notice email ___',
                ...articles.flatMap(([heading,body])=>['',heading,body]),
                '', 'EXHIBIT A — INFORMATIONAL PROVIDER REFERENCES • No assent or processing authority. See package model index.',
                ...d.providers.map(e=>e.parent),
                '', 'EXHIBIT B — RESEARCH REFERENCES ONLY • Independent legal review required before use.',
                ...references.map(s=>[s.name,s.statute,s.eSignStatute,s.rider].join(' | ')),
                ...schedules()
            ].join('\n');
        }

        function documentsFor(draft) {
            const {us,international,providers} = draft;
            const details = {...us, providers};
            return [
                ['C',text({...international,providers})],
                ['A',domesticText(null,details)],
                ...US_STATES_LEGAL_DB.map(s=>['B-'+s.code,domesticText(s,details)])
            ];
        }
    const host = typeof window === 'undefined' ? globalThis : window;
    host.SNDAModeC=Object.freeze({states:US_STATES_LEGAL_DB,domesticText,documentsFor,metadata,schedules,packageDetails,status,version,registry,title,regimes,laws,seats,articles:sharedArticles,text,digest,validation,render,activate,deactivate,init});
})();
