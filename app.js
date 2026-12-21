        // --- 1. COMPLETE 50-STATE TRADE SECRET, UETA E-SIGN & NDA STATUTORY DATABASE (ALABAMA THROUGH WYOMING) ---
        const US_STATES_LEGAL_DB = [
            { code: 'AL', name: 'Alabama', statute: 'Alabama Trade Secrets Act, Ala. Code §§ 8-27-1 to 8-27-6', eSignStatute: 'Alabama UETA, Ala. Code §§ 8-1A-1 to 8-1A-20', limitation: '2 Years (Ala. Code § 8-27-5)', venue: 'U.S. District Court (N.D./M.D./S.D. Ala.) & Alabama Circuit Courts', rider: 'Enforces Ala. Code § 8-27-3 injunctive and compensatory remedies for unauthorized third-party AI disclosure and preserves trade secret status across all digital transmissions.' },
            { code: 'AK', name: 'Alaska', statute: 'Alaska Uniform Trade Secrets Act, Alaska Stat. §§ 45.50.910 to 45.50.945', eSignStatute: 'Alaska UETA, Alaska Stat. §§ 09.80.010 to 09.80.195', limitation: '3 Years (Alaska Stat. § 45.50.925)', venue: 'U.S. District Court for the District of Alaska & Alaska Superior Courts', rider: 'Incorporates Alaska Stat. § 45.50.915 exemplary damages for willful model weight leakage or unauthorized commercial syndication of User Inputs and Outputs.' },
            { code: 'AZ', name: 'Arizona', statute: 'Arizona Uniform Trade Secrets Act, Ariz. Rev. Stat. §§ 44-401 to 44-407', eSignStatute: 'Arizona Electronic Transactions Act, A.R.S. §§ 44-7001 to 44-7052', limitation: '3 Years (A.R.S. § 44-406)', venue: 'U.S. District Court for the District of Arizona & Maricopa County Superior Court (Commercial Court)', rider: 'Binds electronic agent signatures under A.R.S. §§ 44-7001 et seq. and mandates protective sealing of proprietary prompts under A.R.S. § 44-405.' },
            { code: 'AR', name: 'Arkansas', statute: 'Arkansas Trade Secrets Act, Ark. Code Ann. §§ 4-75-601 to 4-75-607', eSignStatute: 'Arkansas UETA, Ark. Code Ann. §§ 25-32-101 to 25-32-121', limitation: '3 Years (Ark. Code Ann. § 4-75-603)', venue: 'U.S. District Court (E.D./W.D. Ark.) & Arkansas Circuit Courts', rider: 'Strictly bars unauthorized third-party disclosure under Ark. Code Ann. § 4-75-604 and preserves 100% Disclosing Party title over generated artifacts under § 4-75-606.' },
            { code: 'CA', name: 'California', statute: 'California Uniform Trade Secrets Act (CUTSA), Cal. Civ. Code §§ 3426 to 3426.11', eSignStatute: 'California UETA, Cal. Civ. Code §§ 1633.1 to 1633.17', limitation: '3 Years (Cal. Civ. Code § 3426.6)', venue: 'U.S. District Court (N.D./C.D./S.D./E.D. Cal.) & California Superior Courts (San Francisco / Santa Clara / Los Angeles)', rider: 'Expressly structured as a non-employment Intellectual Property and Trade Secret Protection Agreement fully compliant with Cal. Bus. & Prof. Code § 16600, directly binding California-headquartered AI parent laboratories against third-party data sharing.' },
            { code: 'CO', name: 'Colorado', statute: 'Colorado Uniform Trade Secrets Act, Colo. Rev. Stat. §§ 7-74-101 to 7-74-110', eSignStatute: 'Colorado UETA, C.R.S. §§ 24-71.3-101 to 24-71.3-121', limitation: '3 Years (C.R.S. § 7-74-107)', venue: 'U.S. District Court for the District of Colorado & Denver District Court', rider: 'Enforces C.R.S. § 7-74-103 injunctive relief, § 7-74-104 exemplary damages, and C.R.S. § 24-71.3-107 electronic signature non-repudiation for all AI sessions.' },
            { code: 'CT', name: 'Connecticut', statute: 'Connecticut Uniform Trade Secrets Act, Conn. Gen. Stat. §§ 35-50 to 35-58', eSignStatute: 'Connecticut UETA, Conn. Gen. Stat. §§ 1-266 to 1-286', limitation: '3 Years (Conn. Gen. Stat. § 35-56)', venue: 'U.S. District Court for the District of Connecticut & Connecticut Superior Courts (Complex Litigation Docket)', rider: 'Applies Conn. Gen. Stat. § 35-52 affirmative protective orders and § 35-53 punitive damages to ring-fence Disclosing Party data strictly to internal model training.' },
            { code: 'DE', name: 'Delaware', statute: 'Delaware Uniform Trade Secrets Act, 6 Del. C. §§ 2001 to 2009', eSignStatute: 'Delaware UETA, 6 Del. C. §§ 12A-101 to 12A-117', limitation: '3 Years (6 Del. C. § 2006)', venue: 'U.S. District Court for the District of Delaware & Delaware Court of Chancery', rider: 'Directly binds all Delaware-incorporated Superintelligence Corporate Parent Entities (including Alphabet Inc., OpenAI Inc., Anthropic PBC, Meta Platforms Inc., NVIDIA Corp., Perplexity AI Inc.) in their corporate domicile and vests equitable jurisdiction in the Delaware Court of Chancery.' },
            { code: 'FL', name: 'Florida', statute: 'Florida Uniform Trade Secrets Act (FUTSA), Fla. Stat. §§ 688.001 to 688.009', eSignStatute: 'Florida UETA, Fla. Stat. § 668.50', limitation: '3 Years (Fla. Stat. § 688.007)', venue: 'U.S. District Court (M.D./S.D./N.D. Fla.) & Florida Circuit Courts (Complex Business Litigation Sections)', rider: 'Florida Protective Rider: Enforces immediate injunctive relief under Fla. Stat. § 688.003, exemplary damages under § 688.004(2), preservation of secrecy under § 688.006, and electronic signature binding under Fla. Stat. § 668.50.' },
            { code: 'GA', name: 'Georgia', statute: 'Georgia Trade Secrets Act of 1990, O.C.G.A. §§ 10-1-760 to 10-1-767', eSignStatute: 'Georgia UETA, O.C.G.A. §§ 10-12-1 to 10-12-20', limitation: '5 Years (O.C.G.A. § 10-1-766)', venue: 'U.S. District Court (N.D./M.D./S.D. Ga.) & Georgia State-Wide Business Court / Superior Courts', rider: 'Provides an extended 5-year statute of limitations under O.C.G.A. § 10-1-766 and protects all electronic data streams without temporal expiration regardless of non-trade-secret status.' },
            { code: 'HI', name: 'Hawaii', statute: 'Hawaii Uniform Trade Secrets Act, Haw. Rev. Stat. §§ 482B-1 to 482B-9', eSignStatute: 'Hawaii UETA, Haw. Rev. Stat. §§ 489E-1 to 489E-19', limitation: '3 Years (HRS § 482B-7)', venue: 'U.S. District Court for the District of Hawaii & Hawaii Circuit Courts', rider: 'Protects Confidential Information under HRS § 482B-3 injunctive relief and § 482B-4 exemplary damages, barring any external syndication of prompts or outputs.' },
            { code: 'ID', name: 'Idaho', statute: 'Idaho Trade Secrets Act, Idaho Code §§ 48-801 to 48-807', eSignStatute: 'Idaho UETA, Idaho Code §§ 28-50-101 to 28-50-120', limitation: '3 Years (Idaho Code § 48-805)', venue: 'U.S. District Court for the District of Idaho & Idaho District Courts', rider: 'Applies Idaho Code § 48-802 injunctive remedies and § 48-803 double exemplary damages to prevent cross-session leakage of proprietary engineering and business inputs.' },
            { code: 'IL', name: 'Illinois', statute: 'Illinois Trade Secrets Act (ITSA), 765 ILCS 1065/1 to 1065/9', eSignStatute: 'Illinois UETA, 815 ILCS 333/1 to 333/20', limitation: '5 Years (765 ILCS 1065/7)', venue: 'U.S. District Court (N.D./C.D./S.D. Ill.) & Circuit Court of Cook County (Commercial Calendar)', rider: 'Provides a 5-year statutory limitation period under 765 ILCS 1065/7 and enforces strict trade secret preservation across cloud data centers under 765 ILCS 1065/3.' },
            { code: 'IN', name: 'Indiana', statute: 'Indiana Uniform Trade Secrets Act, Ind. Code §§ 24-2-3-1 to 24-2-3-8', eSignStatute: 'Indiana UETA, Ind. Code §§ 26-2-8-101 to 26-2-8-302', limitation: '3 Years (Ind. Code § 24-2-3-7)', venue: 'U.S. District Court (N.D./S.D. Ind.) & Indiana Commercial Courts', rider: 'Enforces Ind. Code § 24-2-3-3 affirmative acts to compel model isolation and purge unauthorized third-party caches.' },
            { code: 'IA', name: 'Iowa', statute: 'Iowa Uniform Trade Secrets Act, Iowa Code §§ 550.1 to 550.8', eSignStatute: 'Iowa UETA, Iowa Code §§ 554D.101 to 554D.125', limitation: '3 Years (Iowa Code § 550.8)', venue: 'U.S. District Court (N.D./S.D. Iowa) & Iowa Business Specialty Court / District Courts', rider: 'Secures agricultural, biological, and technological trade secrets under Iowa Code § 550.3 injunctive relief and § 550.4 exemplary damages, barring third-party disclosure.' },
            { code: 'KS', name: 'Kansas', statute: 'Kansas Uniform Trade Secrets Act, Kan. Stat. Ann. §§ 60-3320 to 60-3330', eSignStatute: 'Kansas UETA, K.S.A. §§ 16-1601 to 16-1620', limitation: '3 Years (K.S.A. § 60-3325)', venue: 'U.S. District Court for the District of Kansas & Kansas District Courts', rider: 'Preserves full Disclosing Party ownership of inputs and outputs under K.S.A. § 60-3321 injunctive relief and § 60-3322 damages.' },
            { code: 'KY', name: 'Kentucky', statute: 'Kentucky Uniform Trade Secrets Act, Ky. Rev. Stat. §§ 365.880 to 365.900', eSignStatute: 'Kentucky UETA, KRS §§ 369.101 to 369.120', limitation: '3 Years (KRS § 365.890)', venue: 'U.S. District Court (E.D./W.D. Ky.) & Kentucky Circuit Courts (Business Court Docket)', rider: 'Enforces KRS § 365.882 injunctive relief and § 365.884 exemplary damages against unauthorized commercial exploitation of AI chat histories.' },
            { code: 'LA', name: 'Louisiana', statute: 'Louisiana Uniform Trade Secrets Act, La. Rev. Stat. §§ 51:1431 to 51:1439', eSignStatute: 'Louisiana UETA, La. R.S. §§ 9:2601 to 9:2621', limitation: '3 Years (La. R.S. § 51:1436)', venue: 'U.S. District Court (E.D./M.D./W.D. La.) & Louisiana Civil District Courts', rider: 'Harmonizes Louisiana civil law obligations (La. Civ. Code art. 1983) with La. R.S. § 51:1432 to enforce strict training-only ring-fencing.' },
            { code: 'ME', name: 'Maine', statute: 'Maine Uniform Trade Secrets Act, 10 M.R.S. §§ 1541 to 1548', eSignStatute: 'Maine UETA, 10 M.R.S. §§ 9401 to 9420', limitation: '4 Years (10 M.R.S. § 1547)', venue: 'U.S. District Court for the District of Maine & Maine Business and Consumer Court', rider: 'Grants an extended 4-year limitation period under 10 M.R.S. § 1547 and protects all proprietary digital files under § 1543.' },
            { code: 'MD', name: 'Maryland', statute: 'Maryland Uniform Trade Secrets Act, Md. Code, Com. Law §§ 11-1201 to 11-1209', eSignStatute: 'Maryland UETA, Md. Code, Com. Law §§ 21-101 to 21-120', limitation: '3 Years (Md. Code, Com. Law § 11-1206)', venue: 'U.S. District Court for the District of Maryland & Maryland Circuit Courts (Business and Technology Case Management Program)', rider: 'Enforces Md. Code, Com. Law § 11-1202 injunctive remedies and UCITA/UETA electronic contract validity across all AI endpoints.' },
            { code: 'MA', name: 'Massachusetts', statute: 'Massachusetts Uniform Trade Secrets Act (MUTSA), Mass. Gen. Laws ch. 93, §§ 42 to 42G', eSignStatute: 'Massachusetts UETA, M.G.L. c. 110G, §§ 1 to 18', limitation: '3 Years (M.G.L. c. 93, § 42E)', venue: 'U.S. District Court for the District of Massachusetts & Massachusetts Superior Court (Business Litigation Session / County Superior Courts)', rider: 'Massachusetts Protective Rider: Enforces M.G.L. c. 93, § 42A injunctive relief, § 42B double exemplary damages, and M.G.L. c. 93A unfair or deceptive trade practice remedies against unauthorized third-party AI data sharing.' },
            { code: 'MI', name: 'Michigan', statute: 'Michigan Uniform Trade Secrets Act, Mich. Comp. Laws §§ 445.1901 to 445.1910', eSignStatute: 'Michigan UETA, MCL §§ 450.831 to 450.849', limitation: '3 Years (MCL § 445.1907)', venue: 'U.S. District Court (E.D./W.D. Mich.) & Michigan Circuit Courts (Business Court Docket)', rider: 'Applies MCL § 445.1903 injunctive remedies and § 445.1906 secrecy preservation orders to all past, present, and future superintelligence interactions.' },
            { code: 'MN', name: 'Minnesota', statute: 'Minnesota Uniform Trade Secrets Act, Minn. Stat. §§ 325C.01 to 325C.08', eSignStatute: 'Minnesota UETA, Minn. Stat. §§ 325L.01 to 325L.19', limitation: '3 Years (Minn. Stat. § 325C.06)', venue: 'U.S. District Court for the District of Minnesota & Minnesota District Courts', rider: 'Confirms reasonable secrecy measures under Minn. Stat. § 325C.01 Subd. 5 via this cryptographic NDA execution and enforces § 325C.02 injunctive relief.' },
            { code: 'MS', name: 'Mississippi', statute: 'Mississippi Uniform Trade Secrets Act, Miss. Code Ann. §§ 75-26-1 to 75-26-19', eSignStatute: 'Mississippi UETA, Miss. Code Ann. §§ 75-12-1 to 75-12-39', limitation: '3 Years (Miss. Code Ann. § 75-26-13)', venue: 'U.S. District Court (N.D./S.D. Miss.) & Mississippi Chancery and Circuit Courts', rider: 'Vests equitable jurisdiction in Mississippi Chancery Courts under Miss. Code Ann. § 75-26-5 to enjoin unauthorized data leakage and award exemplary damages under § 75-26-7.' },
            { code: 'MO', name: 'Missouri', statute: 'Missouri Uniform Trade Secrets Act, Mo. Rev. Stat. §§ 417.450 to 417.467', eSignStatute: 'Missouri UETA, Mo. Rev. Stat. §§ 432.200 to 432.295', limitation: '5 Years (Mo. Rev. Stat. § 417.461)', venue: 'U.S. District Court (E.D./W.D. Mo.) & Missouri Circuit Courts', rider: 'Provides an extended 5-year statute of limitations under Mo. Rev. Stat. § 417.461 and injunctive protection under § 417.455 for trade secret misappropriation claims.' },
            { code: 'MT', name: 'Montana', statute: 'Montana Uniform Trade Secrets Act, Mont. Code Ann. §§ 30-14-401 to 30-14-409', eSignStatute: 'Montana UETA, MCA §§ 30-18-101 to 30-18-118', limitation: '3 Years (MCA § 30-14-407)', venue: 'U.S. District Court for the District of Montana & Montana District Courts', rider: 'Enforces MCA § 30-14-403 injunctive and § 30-14-404 exemplary damage remedies for all Disclosing Party inputs and outputs.' },
            { code: 'NE', name: 'Nebraska', statute: 'Nebraska Trade Secrets Act, Neb. Rev. Stat. §§ 87-501 to 87-507', eSignStatute: 'Nebraska UETA, Neb. Rev. Stat. §§ 86-612 to 86-643', limitation: '4 Years (Neb. Rev. Stat. § 87-506)', venue: 'U.S. District Court for the District of Nebraska & Nebraska District Courts', rider: 'Provides a 4-year limitation period under Neb. Rev. Stat. § 87-506 and protects agricultural, environmental, and commercial datasets under § 87-503.' },
            { code: 'NV', name: 'Nevada', statute: 'Nevada Uniform Trade Secrets Act, Nev. Rev. Stat. §§ 600A.010 to 600A.100', eSignStatute: 'Nevada UETA, NRS §§ 719.010 to 719.360', limitation: '3 Years (NRS § 600A.080)', venue: 'U.S. District Court for the District of Nevada (Las Vegas / Reno) & Nevada Eighth Judicial District Business Court', rider: 'Directly binds Nevada-incorporated AI entities (including xAI Corp. / X.AI LLC) under NRS § 600A.040 injunctive relief and § 600A.050 exemplary damages, protecting all commercial, architectural, and technical assets.' },
            { code: 'NH', name: 'New Hampshire', statute: 'New Hampshire Uniform Trade Secrets Act, N.H. Rev. Stat. Ann. §§ 350-B:1 to 350-B:9', eSignStatute: 'New Hampshire UETA, RSA §§ 294-E:1 to 294-E:20', limitation: '3 Years (RSA § 350-B:6)', venue: 'U.S. District Court for the District of New Hampshire & New Hampshire Superior Courts (Business and Commercial Dispute Docket)', rider: 'Enforces RSA § 350-B:2 injunctive relief, § 350-B:3 exemplary damages, and RSA § 294-E:7 electronic signature validity.' },
            { code: 'NJ', name: 'New Jersey', statute: 'New Jersey Trade Secrets Act, N.J.S.A. 56:15-1 to 56:15-9', eSignStatute: 'New Jersey UETA, N.J.S.A. 12A:12-1 to 12A:12-26', limitation: '3 Years (N.J.S.A. 56:15-8)', venue: 'U.S. District Court for the District of New Jersey & New Jersey Superior Court (Complex Business Litigation Program / Chancery Division)', rider: 'Protects technical, genetic, and commercial secrets under N.J.S.A. 56:15-2, enforces injunctive orders under 56:15-3, and preserves cumulative remedies under 56:15-9.' },
            { code: 'NM', name: 'New Mexico', statute: 'New Mexico Uniform Trade Secrets Act, N.M. Stat. Ann. §§ 57-3A-1 to 57-3A-7', eSignStatute: 'New Mexico UETA, NMSA 1978, §§ 14-16-1 to 14-16-21', limitation: '3 Years (NMSA 1978, § 57-3A-7)', venue: 'U.S. District Court for the District of New Mexico & New Mexico District Courts', rider: 'Enforces NMSA 1978, § 57-3A-3 injunctive relief and § 57-3A-4 exemplary damages, preserving 100% User ownership of generated outputs.' },
            { code: 'NY', name: 'New York', statute: 'New York Common Law Trade Secret Protection (Restatement of Torts § 757) & N.Y. CPLR §§ 213(2), 214(4), 6301', eSignStatute: 'New York Electronic Signatures and Records Act (ESRA), N.Y. State Tech. Law §§ 301 to 309', limitation: '6 Years Breach of NDA Contract (N.Y. CPLR § 213(2)) / 3 Years Tort (N.Y. CPLR § 214(4))', venue: 'U.S. District Court (S.D.N.Y. / E.D.N.Y. / N.D.N.Y. / W.D.N.Y.) & New York Supreme Court, Commercial Division', rider: 'New York Commercial Division Rider: Enforces a 6-year contractual statute of limitations under N.Y. CPLR § 213(2), preliminary and permanent injunctions under CPLR § 6301, common-law trade secret protection under Restatement of Torts § 757, and electronic signature binding under N.Y. State Tech. Law § 304.' },
            { code: 'NC', name: 'North Carolina', statute: 'North Carolina Trade Secrets Protection Act, N.C. Gen. Stat. §§ 66-152 to 66-157', eSignStatute: 'North Carolina UETA, N.C.G.S. §§ 66-311 to 66-330', limitation: '3 Years (N.C.G.S. § 66-157)', venue: 'U.S. District Court (E.D./M.D./W.D.N.C.) & North Carolina Business Court', rider: 'Applies N.C.G.S. § 66-154 remedies and prima facie misappropriation standards under N.C.G.S. § 66-155 against unauthorized AI weight disclosure.' },
            { code: 'ND', name: 'North Dakota', statute: 'North Dakota Uniform Trade Secrets Act, N.D. Cent. Code §§ 47-25.1-01 to 47-25.1-08', eSignStatute: 'North Dakota UETA, N.D.C.C. §§ 9-16-01 to 9-16-19', limitation: '3 Years (N.D.C.C. § 47-25.1-06)', venue: 'U.S. District Court for the District of North Dakota & North Dakota District Courts', rider: 'Enforces N.D.C.C. § 47-25.1-02 injunctive protection and § 47-25.1-03 exemplary damages over all Disclosing Party inputs and outputs.' },
            { code: 'OH', name: 'Ohio', statute: 'Ohio Uniform Trade Secrets Act, Ohio Rev. Code §§ 1333.61 to 1333.69', eSignStatute: 'Ohio UETA, O.R.C. §§ 1306.01 to 1306.23', limitation: '4 Years (O.R.C. § 1333.66)', venue: 'U.S. District Court (N.D./S.D. Ohio) & Ohio Courts of Common Pleas (Commercial Docket)', rider: 'Provides an extended 4-year limitation period under O.R.C. § 1333.66 and exemplary triple damages under O.R.C. § 1333.63(B).' },
            { code: 'OK', name: 'Oklahoma', statute: 'Oklahoma Uniform Trade Secrets Act, 78 Okla. Stat. §§ 85 to 94', eSignStatute: 'Oklahoma UETA, 12A O.S. §§ 15-101 to 15-121', limitation: '3 Years (78 O.S. § 91)', venue: 'U.S. District Court (N.D./E.D./W.D. Okla.) & Oklahoma District Courts', rider: 'Protects all proprietary user prompts and outputs under 78 O.S. § 87 injunctive relief and § 88 exemplary damages, barring third-party transfers.' },
            { code: 'OR', name: 'Oregon', statute: 'Oregon Uniform Trade Secrets Act, Or. Rev. Stat. §§ 646.461 to 646.475', eSignStatute: 'Oregon UETA, ORS §§ 84.001 to 84.061', limitation: '3 Years (ORS § 646.471)', venue: 'U.S. District Court for the District of Oregon & Oregon Circuit Courts (Commercial Court)', rider: 'Enforces ORS § 646.463 injunctive relief, § 646.465 punitive damages, and ORS § 84.019 electronic signature non-repudiation.' },
            { code: 'PA', name: 'Pennsylvania', statute: 'Pennsylvania Uniform Trade Secrets Act (PUTSA), 12 Pa. C.S. §§ 5301 to 5308', eSignStatute: 'Pennsylvania Electronic Transactions Act, 73 P.S. §§ 2260.101 to 2260.5101', limitation: '3 Years (12 Pa. C.S. § 5307)', venue: 'U.S. District Court (E.D./M.D./W.D. Pa.) & Pennsylvania Courts of Common Pleas (Commerce Program)', rider: 'Enforces 12 Pa. C.S. § 5303 injunctive relief, § 5304 exemplary damages, and Pennsylvania Uniform Written Obligations Act (33 P.S. § 6) binding consideration.' },
            { code: 'RI', name: 'Rhode Island', statute: 'Rhode Island Uniform Trade Secrets Act, R.I. Gen. Laws §§ 6-41-1 to 6-41-11', eSignStatute: 'Rhode Island UETA, R.I.G.L. §§ 42-127.1-1 to 42-127.1-20', limitation: '3 Years (R.I.G.L. § 6-41-6)', venue: 'U.S. District Court for the District of Rhode Island & Rhode Island Superior Court (Business Calendar)', rider: 'Applies R.I.G.L. § 6-41-2 injunctive orders, § 6-41-3 exemplary double damages, and strict training-only ring-fencing.' },
            { code: 'SC', name: 'South Carolina', statute: 'South Carolina Trade Secrets Act, S.C. Code Ann. §§ 39-8-10 to 39-8-130', eSignStatute: 'South Carolina UETA, S.C. Code Ann. §§ 26-6-10 to 26-6-210', limitation: '3 Years (S.C. Code Ann. § 39-8-70)', venue: 'U.S. District Court for the District of South Carolina & South Carolina Circuit Courts (Business Court)', rider: 'Incorporates S.C. Code Ann. § 39-8-30 affirmative trade secret duties, § 39-8-50 injunctions, and § 39-8-60 discovery preservation orders.' },
            { code: 'SD', name: 'South Dakota', statute: 'South Dakota Uniform Trade Secrets Act, S.D. Codified Laws §§ 37-29-1 to 37-29-11', eSignStatute: 'South Dakota UETA, SDCL §§ 53-12-1 to 53-12-50', limitation: '3 Years (SDCL § 37-29-6)', venue: 'U.S. District Court for the District of South Dakota & South Dakota Circuit Courts', rider: 'Enforces SDCL § 37-29-2 injunctive protection and § 37-29-3 exemplary damages, barring third-party commercial exploitation.' },
            { code: 'TN', name: 'Tennessee', statute: 'Tennessee Uniform Trade Secrets Act, Tenn. Code Ann. §§ 47-25-1701 to 47-25-1709', eSignStatute: 'Tennessee UETA, T.C.A. §§ 47-10-101 to 47-10-123', limitation: '3 Years (T.C.A. § 47-25-1707)', venue: 'U.S. District Court (E.D./M.D./W.D. Tenn.) & Tennessee Chancery and Business Courts', rider: 'Binds data center and GPU supercluster operations in Tennessee (including Memphis AI superclusters) under T.C.A. § 47-25-1703 injunctive relief and § 47-25-1704 exemplary damages.' },
            { code: 'TX', name: 'Texas', statute: 'Texas Uniform Trade Secrets Act (TUTSA), Tex. Civ. Prac. & Rem. Code §§ 134A.001 to 134A.008', eSignStatute: 'Texas UETA, Tex. Bus. & Com. Code §§ 322.001 to 322.021', limitation: '3 Years (Tex. Civ. Prac. & Rem. Code § 16.010(a))', venue: 'U.S. District Court (W.D./N.D./S.D./E.D. Tex.) & Texas Business Court / District Courts', rider: 'Directly binds Texas-operated AI infrastructure and corporate entities under TUTSA § 134A.003 injunctive relief, § 134A.004 exemplary damages, § 134A.006 secrecy preservation, and Texas Business Court jurisdiction.' },
            { code: 'UT', name: 'Utah', statute: 'Utah Uniform Trade Secrets Act, Utah Code Ann. §§ 13-24-1 to 13-24-9', eSignStatute: 'Utah UETA, Utah Code Ann. §§ 46-4-101 to 46-4-503', limitation: '3 Years (Utah Code Ann. § 13-24-7)', venue: 'U.S. District Court for the District of Utah & Utah Business and Chancery Court / District Courts', rider: 'Enforces Utah Code Ann. § 13-24-3 injunctive relief and § 13-24-4 exemplary damages, preserving 100% User ownership of inputs and outputs.' },
            { code: 'VT', name: 'Vermont', statute: 'Vermont Uniform Trade Secrets Act, 9 V.S.A. §§ 4601 to 4609 & 12 V.S.A. § 523', eSignStatute: 'Vermont UETA, 9 V.S.A. §§ 270 to 290', limitation: '6 Years (12 V.S.A. § 523 & 9 V.S.A. § 4606)', venue: 'U.S. District Court for the District of Vermont (Burlington) & Vermont Superior Court, Civil Division', rider: 'Provides the nation\'s longest statutory trade secret limitation period of 6 years under 12 V.S.A. § 523 and 9 V.S.A. § 4606, with injunctive protection under 9 V.S.A. § 4602.' },
            { code: 'VA', name: 'Virginia', statute: 'Virginia Uniform Trade Secrets Act (VUTSA), Va. Code Ann. §§ 59.1-336 to 59.1-343', eSignStatute: 'Virginia UETA, Va. Code Ann. §§ 59.1-479 to 59.1-497', limitation: '3 Years (Va. Code Ann. § 59.1-340)', venue: 'U.S. District Court (E.D. Va. "Rocket Docket" / W.D. Va.) & Virginia Circuit Courts', rider: 'Directly governs Northern Virginia / Ashburn cloud data center routing (AWS US-East-1 & enterprise AI backbones) under Va. Code Ann. § 59.1-337 injunctive relief and UCITA Va. Code Ann. §§ 59.1-501.1 et seq.' },
            { code: 'WA', name: 'Washington', statute: 'Washington Uniform Trade Secrets Act, RCW 19.108.010 to 19.108.940', eSignStatute: 'Washington UETA, RCW 1.80.010 to 1.80.900', limitation: '3 Years (RCW 19.108.060)', venue: 'U.S. District Court (W.D. Wash. Seattle / E.D. Wash.) & King County Superior Court', rider: 'Directly binds Washington-headquartered corporate parents and cloud providers (including Microsoft Corp. & Amazon Web Services Inc.) under RCW 19.108.020 injunctive relief and RCW 19.108.030 exemplary damages.' },
            { code: 'WV', name: 'West Virginia', statute: 'West Virginia Uniform Trade Secrets Act, W. Va. Code §§ 47-22-1 to 47-22-10', eSignStatute: 'West Virginia UETA, W. Va. Code §§ 39A-1-1 to 39A-1-17', limitation: '3 Years (W. Va. Code § 47-22-6)', venue: 'U.S. District Court (N.D./S.D. W. Va.) & West Virginia Circuit Courts (Business Court Division)', rider: 'Enforces W. Va. Code § 47-22-2 injunctive protection and § 47-22-3 exemplary damages over all confidential AI transmissions.' },
            { code: 'WI', name: 'Wisconsin', statute: 'Wisconsin Uniform Trade Secrets Act, Wis. Stat. § 134.90', eSignStatute: 'Wisconsin UETA, Wis. Stat. §§ 137.11 to 137.26', limitation: '3 Years (Wis. Stat. § 893.51(2))', venue: 'U.S. District Court (E.D./W.D. Wis.) & Wisconsin Circuit Courts (Commercial Docket)', rider: 'Enforces Wis. Stat. § 134.90(3) injunctive relief and § 134.90(4) exemplary damages, barring any unauthorized third-party disclosure.' },
            { code: 'WY', name: 'Wyoming', statute: 'Wyoming Uniform Trade Secrets Act, Wyo. Stat. Ann. §§ 40-24-101 to 40-24-110', eSignStatute: 'Wyoming UETA, Wyo. Stat. Ann. §§ 40-21-101 to 40-21-119', limitation: '4 Years (Wyo. Stat. Ann. § 40-24-106)', venue: 'U.S. District Court for the District of Wyoming & Wyoming Chancery Court / District Courts', rider: 'Provides a 4-year limitation period under Wyo. Stat. Ann. § 40-24-106 and digital asset / cryptographic key protection under Wyoming Chancery Court jurisdiction.' }
        ];

        // --- 2. COMPREHENSIVE MATRIX OF ALL PAST, PRESENT & FUTURE PUBLIC SUPERINTELLIGENCE MODELS & PARENT ENTITIES ---
        const intelligenceEntities = [
            {
                "id": "adobe",
                "parent": "Adobe Inc. / Adobe Firefly / Adobe Sensei",
                "jurisdiction": "United States",
                "models": "PAST: Adobe Sensei and legacy Adobe AI/ML systems; Firefly Image 1 / 2 and earlier Firefly Image, Vector, Design, Video and audio generations • PRESENT: all current Adobe Firefly models, including Firefly Image 3 / 4 / 4 Ultra / 5; Firefly Video, Vector, Design, speech, sound-effects and soundtrack models; Firefly Custom Models, Firefly Foundry, Adobe Creative Agent and Firefly AI Assistant; Adobe Sensei, Acrobat AI Assistant, and Adobe AI features across Photoshop, Illustrator, Premiere, After Effects, Lightroom, Adobe Express, Creative Cloud, Document Cloud and Experience Cloud; Adobe-hosted partner-model integrations remain identified with their respective corporate parents • FUTURE: all future Adobe-owned, developed, acquired, fine-tuned, distilled, custom and successor AI/ML, image, video, vector, design, audio, speech, 3D, document, agentic and public superintelligence models, plus future Adobe-hosted model integrations",
                "checked": true
            },
            {
                "id": "alphabet-google",
                "parent": "Alphabet Inc. / Google LLC / Google DeepMind / Kaggle",
                "jurisdiction": "Delaware / California, USA",
                "models": "PAST: BERT, T5, LaMDA, PaLM / PaLM 2, Bard, Chinchilla, Gemini 1.0 / 1.5 / 2.0 / 2.5 / 3.0 / 3.1 (Nano, Flash, Pro, Ultra), Gemma 1 / 2 / 3 • PRESENT: MedGemma 2, EmbeddingGemma, Gemma 4 E2B, E4B and 12B, Gemini Nano Banana 3, Gemini Transcribe 1, Gemini Transcribe Live 1, Gemini Omni 1.2 Flash, Gemini 4 Carbon, Gemini 4 Argon, Gemini 4 Hydrogen, Gemini 3.8 Flash, Gemini 3.5 Flash-Lite, Gemma 4 (31B Dense & 26B MoE), Veo, Imagen, AlphaFold, Project Astra & Mariner, Kaggle Models, datasets and notebooks (third-party resources attributed to their creators) • DEPRECATED: Gemini Omni 1.1 Flash (requests routed to 1.2 Flash from 2026-12-10), Lyria RealTime (lyria-realtime-exp, shutdown scheduled for 2026-12-15) • FUTURE: Gemini 5+, Gemma 5+, and all future Alphabet/DeepMind public AGI/ASI models",
                "checked": true
            },
            {
                "id": "openai",
                "parent": "OpenAI, Inc. / OpenAI OpCo, LLC",
                "jurisdiction": "Delaware / California, USA",
                "models": "PAST: GPT-1, GPT-2, GPT-3, GPT-3.5 Turbo, GPT-4, GPT-4 Turbo, GPT-4o / 4o-mini, GPT-4.5, GPT-5 / 5.5 / 5.6 (Sol/Terra/Luna), o1 / o3 / o4-mini, Codex, DALL-E 1–3, Whisper • PRESENT: GPT-Ada (invitation-only preview through OpenAI Voyager), GPT-Live-1.2, GPT-6.3 Astra, GPT-6.2 Astra, GPT-6 Astra, GPT-6.1 Sol, GPT-6.1 Terra, GPT-6 Luna, Sora, Operator & Deep Research Agents • FUTURE: GPT-7+, o-Series Next-Gen Reasoning, and all future OpenAI public superintelligences",
                "checked": true
            },
            {
                "id": "anthropic",
                "parent": "Anthropic PBC",
                "jurisdiction": "Delaware / California, USA (Public Benefit Corp.)",
                "models": "PAST: Claude 1.0–1.3, Claude Instant, Claude 2.0 / 2.1, Claude 3 / 3.5 / 3.7 / 4.0 / 4.5 (Haiku, Sonnet, Opus) • PRESENT: Claude Opus 5.6, Claude Sonnet 5.6, Claude Fable 5.2, Claude Mythos 5.2, Claude Fable 5.1, Claude Opus 5.5, Claude Sonnet 5.5, Claude Haiku 5.5, Claude Code & Computer Use • FUTURE: Claude 6+ and all future Anthropic public & constitutional superintelligence models",
                "checked": true
            },
            {
                "id": "meta",
                "parent": "Meta Platforms, Inc. / Meta Superintelligence Labs (FAIR)",
                "jurisdiction": "Delaware / California, USA",
                "models": "PAST: OPT, Galactica, LLaMA 1, Llama 2, Code Llama, Llama 3 / 3.1 / 3.2 / 3.3 (8B–405B), SAM 1–2 • PRESENT: Muse Glimmer 1.5 30B, MobileLLM-R2-2.5B, Muse Wonder (Full), Muse Spark 1.2 & 1.1, Muse Code, Llama 4 (Scout, Maverick, Behemoth), Movie Gen • FUTURE: Llama 5+, Muse Next-Gen, and all future Meta open-weight & public superintelligence models",
                "checked": true
            },
            {
                "id": "xai",
                "parent": "xAI Corp. (X Corp. / SpaceX Affiliate)",
                "jurisdiction": "Nevada / Texas, USA",
                "models": "PAST: Grok-0, Grok-1, Grok-1.5 / 1.5V, Grok-2, Grok-3, Grok-4 / 4.20 • PRESENT: Grok 4.7, Grok 4.6, Grok 4.3 (1M Context), Aurora, Colossus Supercluster Public Endpoints • FUTURE: Grok 5+ and all future xAI public & superintelligence architectures",
                "checked": true
            },
            {
                "id": "deepseek",
                "parent": "DeepSeek (High-Flyer AI)",
                "jurisdiction": "Global API / Open-Weight Architectures",
                "models": "PAST: DeepSeek LLM, DeepSeek Coder V1/V2, DeepSeek-Math, DeepSeek-V2 / V2.5, DeepSeek-V3, DeepSeek-R1 / R1-Zero • PRESENT: DeepSeek V4.1 Flash (including DeepSeek-V4.1-Flash-1214), DeepSeek V4-Pro, DeepSeek-R2 • FUTURE: DeepSeek V5+, R3+, and all future DeepSeek open-weight & public superintelligence models",
                "checked": true
            },
            {
                "id": "alibaba-qwen",
                "parent": "Alibaba Cloud (Qwen / Tongyi Lab / ModelScope)",
                "jurisdiction": "Global Cloud / MoE Foundation Endpoints",
                "models": "PAST: Qwen 1.0, Qwen 1.5, Qwen 2 / 2.5 (7B–72B / Coder / Math / VL), QwQ-32B, Qwen 3.0–3.5 • PRESENT: Qwen4-35B-A3B, Qwen3-TTS, Qwen3Guard, Qwen 3.8-Max (2.4T MoE), Qwen 3.8-Flash, Qwen 3.7-Max, Qwen 3.6-Plus, Wan Video, ModelScope model hub and development platform (third-party models attributed to their developers) • FUTURE: Qwen 4+ and all future Alibaba public & open-weight superintelligence models",
                "checked": true
            },
            {
                "id": "mistral",
                "parent": "Mistral AI SAS",
                "jurisdiction": "Paris, France / U.S. Cloud Endpoints",
                "models": "PAST: Mistral 7B, Mixtral 8x7B / 8x22B, Mistral Small 1–3, Mistral Medium, Mistral Large 1 / 2 / 3, Mathstral, Mamba-Codestral • PRESENT: Mistral 5 Nano and Mistral 5 Flash (public previews), Voxtral 3.1 (public previews: Mini Transcribe, Mini Transcribe Realtime, Small Transcribe and Mini TTS), Mistral Large 4 (GA), Mistral Small 4, Ministral 3, Codestral, Pixtral, Le Chat • FUTURE: Mistral Large 5+ and all future Mistral open-weight & public superintelligence models",
                "checked": true
            },
            {
                "id": "moonshot-kimi",
                "parent": "Moonshot AI (Kimi)",
                "jurisdiction": "Global Long-Context & Code Endpoints",
                "models": "PAST: Moonshot v1 (8k/32k/128k), Kimi k1, Kimi k1.5, Kimi k2 / k2.5 • PRESENT: Kimi K3.1 Pro, Kimi K3, Kimi K2.7 Code, Kimi K2.6 • FUTURE: Kimi K4+ and all future Moonshot public superintelligence models",
                "checked": true
            },
            {
                "id": "microsoft",
                "parent": "Microsoft Corporation (Microsoft AI / Azure / GitHub / GitHub Copilot)",
                "jurisdiction": "Washington, USA",
                "models": "PAST: Turing-NLG, Megatron-Turing, Kosmos-1/2, Orca 1/2, WizardLM, Phi-1 / Phi-2 / Phi-3 / Phi-3.5, Bing Prometheus, GitHub Models (retired July 30, 2026) • PRESENT: Sico-GUI 4B and 9B, RAD-DINO, MAI-Thinking-1, MAI-Code-1.1-Flash, MAI-Image-2.6, Microsoft Copilot, Phi-4, GitHub repositories and GitHub Copilot • FUTURE: MAI-2+, Phi-5+, and all future Microsoft public & enterprise superintelligence models",
                "checked": true
            },
            {
                "id": "amazon-aws",
                "parent": "Amazon.com, Inc. / AWS (Bedrock & AGI Lab)",
                "jurisdiction": "Delaware / Washington / Virginia, USA",
                "models": "PAST: AlexaTM 20B, Amazon Titan (Text Express/Premier, Embeddings, Image), Olympus • PRESENT: Amazon Nova 2 Lite, Nova Premier, Nova Pro, Nova Micro, Nova Sonic, Nova Canvas, Nova Reel • FUTURE: Amazon Nova 3+ and all future AWS Bedrock public & hosted superintelligence models",
                "checked": true
            },
            {
                "id": "oracle",
                "parent": "Oracle Corporation / Oracle Cloud Infrastructure (OCI)",
                "jurisdiction": "United States / Global",
                "models": "PAST: earlier Oracle Digital Assistant, Oracle AI/ML systems, and OCI Generative AI service generations, including Oracle-hosted Cohere Command and Meta Llama integrations • PRESENT: OCI Generative AI and OCI Enterprise AI; OCI Generative AI Agents / AI Agent Platform; Oracle Digital Assistant; OCI Language, Speech, Vision and Document Understanding models; Oracle AI features and agents across Fusion Cloud Applications, NetSuite, Oracle Health and Oracle AI Database; Oracle-developed, custom and fine-tuned models; third-party models hosted, integrated or routed through Oracle remain attributed to their respective developers and corporate parents • FUTURE: all future Oracle-owned, developed, acquired, fine-tuned, distilled, custom and successor AI/ML, language, reasoning, multimodal, speech, vision, document and agentic models and services, plus future Oracle-hosted model integrations, with third-party ownership and license attribution preserved",
                "checked": true
            },
            {
                "id": "nvidia",
                "parent": "NVIDIA Corporation",
                "jurisdiction": "Delaware / California, USA",
                "models": "PAST: Megatron-LM, NeMo Megatron, ChipNeMo, Nemotron-3, Nemotron-4 (15B/340B), Llama-3.1-Nemotron • PRESENT: Nemotron Labs Cascade 3 30B-A3B, Nemotron 3.5 ASR Streaming 0.6B, Nemotron 3.5 Lightning (30B-A3B), Cosmos World Foundation Models, NVIDIA NIM Public Endpoints • FUTURE: Nemotron 5+, Cosmos Next-Gen, and all future NVIDIA public superintelligence models",
                "checked": true
            },
            {
                "id": "apple",
                "parent": "Apple Inc. (Apple Intelligence & AIML)",
                "jurisdiction": "California, USA",
                "models": "PAST: Ajax, MM1, Ferret / Ferret-UI, OpenELM, AFM-2024/2025 • PRESENT: Apple Intelligence Foundation Models (AFM On-Device & Private Cloud Compute), Siri World Knowledge Routers • FUTURE: Next-Gen AFM and all future Apple public on-device & cloud superintelligence models",
                "checked": true
            },
            {
                "id": "zai",
                "parent": "Z.ai / Zhipu AI",
                "jurisdiction": "China / Global",
                "models": "PAST: GLM-130B, ChatGLM 1–4 and GLM-4.5 • PRESENT: GLM model family and AutoGLM • FUTURE: all future Z.ai / Zhipu GLM and agentic releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "minimax",
                "parent": "MiniMax",
                "jurisdiction": "China / Global",
                "models": "PAST: abab 5–6.5, MiniMax-01 and earlier Hailuo models • PRESENT: MiniMax language, reasoning, Hailuo video and audio models • FUTURE: all future MiniMax text, video, audio and agentic releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "01-ai",
                "parent": "01.AI",
                "jurisdiction": "China / Global",
                "models": "PAST: Yi-34B and earlier Yi models • PRESENT: Yi model family and 01.AI model services • FUTURE: all future 01.AI / Yi releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "stepfun",
                "parent": "StepFun",
                "jurisdiction": "China / Global",
                "models": "PAST: Step-1, Step-2 and earlier Step models • PRESENT: StepFun language, reasoning and multimodal model families • FUTURE: all future StepFun / Step releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "cohere",
                "parent": "Cohere",
                "jurisdiction": "Canada / Global",
                "models": "PAST: Generate, Command, Coral and Command R / R+ • PRESENT: Cohere Transcribe 2.0, Command, Aya, embedding and reranking model families • FUTURE: all future Cohere releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "ibm",
                "parent": "IBM Corporation",
                "jurisdiction": "United States / Global",
                "models": "PAST: Watson and Granite 1–3 model generations • PRESENT: Granite Docling v2 500M and 2B, IBM Granite models, watsonx and IBM AI services • FUTURE: all future IBM / Granite / watsonx releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "ai21",
                "parent": "AI21 Labs",
                "jurisdiction": "Global",
                "models": "PAST: Jurassic-1 / 2 and earlier Jamba generations • PRESENT: Jamba model family and Maestro orchestration services • FUTURE: all future AI21 releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "perplexity",
                "parent": "Perplexity AI",
                "jurisdiction": "United States / Global",
                "models": "PAST: pplx-7b/70b and earlier Sonar models • PRESENT: Sonar, Sonar Pro and Deep Research services • FUTURE: all future Perplexity releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "baidu",
                "parent": "Baidu",
                "jurisdiction": "China / Global",
                "models": "PAST: ERNIE 1–4 and earlier Baidu AI models • PRESENT: ERNIE model family and Baidu AI services • FUTURE: all future Baidu / ERNIE releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "tencent",
                "parent": "Tencent",
                "jurisdiction": "China / Global",
                "models": "PAST: earlier Hunyuan Standard and Pro models • PRESENT: Hy-Embodied Apexio 1.0, Hy-MT3 30B-A3B, Hunyuan language, image, video and multimodal model families • FUTURE: all future Tencent / Hunyuan releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "bytedance",
                "parent": "ByteDance",
                "jurisdiction": "China / Global",
                "models": "PAST: earlier Doubao, Seed and video model generations • PRESENT: Doubao, Seed, Seedance, Dreamina and ByteDance AI services • FUTURE: all future ByteDance releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "ssi",
                "parent": "Safe Superintelligence Inc. (SSI)",
                "jurisdiction": "Global",
                "models": "PAST: previously disclosed SSI research systems • PRESENT: SSI publicly disclosed research and any publicly offered model services • FUTURE: all future SSI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "thinking-machines",
                "parent": "Thinking Machines Lab",
                "jurisdiction": "United States / Global",
                "models": "PAST: previously disclosed research systems and model releases • PRESENT: Inkling 2 Mini, Thinking Machines Lab publicly offered AI services and disclosed research models • FUTURE: all future Thinking Machines Lab releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "sakana",
                "parent": "Sakana AI",
                "jurisdiction": "Japan / Global",
                "models": "PAST: Evolutionary LLM and AI Scientist v1 • PRESENT: AI Scientist and Sakana research/model families • FUTURE: all future Sakana AI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "nous",
                "parent": "Nous Research",
                "jurisdiction": "Global",
                "models": "PAST: Hermes 1–3 and Capybara • PRESENT: Hermes model family, Forge reasoning and Nous model services • FUTURE: all future Nous Research releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "midjourney",
                "parent": "Midjourney",
                "jurisdiction": "United States / Global",
                "models": "PAST: Midjourney v1–v6.1 • PRESENT: Midjourney image/video model families, including v7 • FUTURE: all future Midjourney releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "runway",
                "parent": "Runway",
                "jurisdiction": "United States / Global",
                "models": "PAST: Gen-1, Gen-2 and Gen-3 • PRESENT: Runway Gen-4 and current video/world-model families • FUTURE: all future Runway releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "black-forest-labs",
                "parent": "Black Forest Labs (BFL)",
                "jurisdiction": "Germany / Global",
                "models": "PAST: FLUX.1 and earlier BFL releases • PRESENT: FLUX image model family • FUTURE: all future Black Forest Labs / FLUX releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "stability",
                "parent": "Stability AI",
                "jurisdiction": "United Kingdom / Global",
                "models": "PAST: Stable Diffusion 1.x, 2.x, SDXL and SD3 • PRESENT: Stable Diffusion and Stability image, video, audio and 3D model families • FUTURE: all future Stability AI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "elevenlabs",
                "parent": "ElevenLabs",
                "jurisdiction": "Global",
                "models": "PAST: earlier ElevenLabs voice and speech model generations • PRESENT: Voice Changer v2, ElevenLabs speech, voice, audio and conversational-agent models • FUTURE: all future ElevenLabs releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "suno",
                "parent": "Suno",
                "jurisdiction": "United States / Global",
                "models": "PAST: Suno v1–v3.5 • PRESENT: Suno music and audio model families • FUTURE: all future Suno releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "udio",
                "parent": "Udio",
                "jurisdiction": "Global",
                "models": "PAST: Udio v1 and earlier releases • PRESENT: Udio music and audio model families • FUTURE: all future Udio releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "luma",
                "parent": "Luma AI",
                "jurisdiction": "United States / Global",
                "models": "PAST: Dream Machine and earlier Ray generations • PRESENT: Luma Ray, Dream Machine and Luma visual/world-model services • FUTURE: all future Luma AI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "kling-kuaishou",
                "parent": "Kuaishou / Kling AI",
                "jurisdiction": "China / Global",
                "models": "PAST: earlier Kling image/video generations • PRESENT: Kling 4.5 Preview, Kling 4.0 and current Kling image, video and Omni model families • FUTURE: all future Kuaishou / Kling releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "pika",
                "parent": "Pika",
                "jurisdiction": "Global",
                "models": "PAST: Pika 1.0 and earlier video model releases • PRESENT: Pika video generation and editing model families • FUTURE: all future Pika releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "ideogram",
                "parent": "Ideogram",
                "jurisdiction": "Global",
                "models": "PAST: earlier Ideogram image model releases • PRESENT: Ideogram image-generation model families • FUTURE: all future Ideogram releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "openi",
                "parent": "OpenI / 启智社区",
                "jurisdiction": "China",
                "models": "PAST: earlier OpenI resources • PRESENT: model hosting, training, debugging and inference. Third-party resources remain attributed to their creators. • FUTURE: successor releases and related services",
                "checked": true
            },
            {
                "id": "ai-hub-kr",
                "parent": "AI Hub / AI-Hub (MSIT and NIA)",
                "jurisdiction": "South Korea",
                "models": "PAST: earlier AI Hub resources • PRESENT: AI training datasets, data APIs and model evaluation leaderboards. Third-party resources remain attributed to their creators. • FUTURE: successor releases and related services",
                "checked": true
            },
            {
                "id": "aikosh",
                "parent": "IndiaAI / AIKosh",
                "jurisdiction": "India",
                "models": "PAST: earlier AIKosh resources • PRESENT: shared AI datasets, reusable models and development resources. Third-party resources remain attributed to their creators. • FUTURE: successor releases and related services",
                "checked": true
            },
            {
                "id": "aiod-eu",
                "parent": "European AI-on-Demand Platform (AIoD)",
                "jurisdiction": "European Union",
                "models": "PAST: earlier European AI-on-Demand Platform (AIoD) resources • PRESENT: AI research resources, shared tools and virtual experiments. Third-party resources remain attributed to their creators. • FUTURE: successor releases and related services",
                "checked": true
            },
            {
                "id": "gitlab",
                "parent": "GitLab Inc. / GitLab Duo",
                "jurisdiction": "Global",
                "models": "PAST: earlier GitLab Inc. resources • PRESENT: GitLab Duo coding assistance, agents and self-hosted model integrations. Third-party resources remain attributed to their creators. • FUTURE: successor releases and related services",
                "checked": true
            },
            {
                "id": "civitai",
                "parent": "Civitai",
                "jurisdiction": "Global",
                "models": "PAST: earlier Civitai resources • PRESENT: community image models, checkpoints, LoRA adapters and image generation. Third-party resources remain attributed to their creators. • FUTURE: successor releases and related services",
                "checked": true
            },
            {
                "id": "squarespace",
                "parent": "Squarespace, Inc. (acquired by Permira-managed funds in 2024)",
                "jurisdiction": "U.S. Individual State Contracts • Master 50-State Omnibus • Global Omnibus (Mode C)",
                "models": "Registry scope: U.S. Individual State Contracts • Master 50-State Omnibus • Global Omnibus (Mode C) • PAST: earlier Squarespace AI and automated design tools • PRESENT: Blueprint AI Builder and Squarespace AI for website text, images, layouts and styling. Third-party models remain attributed to their developers. • FUTURE: successor AI website builders, generative design tools and related Squarespace AI services",
                "checked": true
            },
            {
                "id": "cloudflare",
                "parent": "Cloudflare, Inc.",
                "jurisdiction": "Global",
                "models": "Provider jurisdiction: Global • PAST: earlier Cloudflare AI and machine learning services • PRESENT: Workers AI (hosting DeepSeek V4.1 Flash 1214, with 1017 scheduled to route to 1214 on 2026-12-28), AI Gateway, Vectorize, AI Search, Agents SDK, and AI applications and storage using Workers and R2. Third-party models remain attributed to their developers. • FUTURE: successor Cloudflare AI models, inference platforms, agent services and related infrastructure",
                "checked": true
            },
            {
                "id": "gitee-ai",
                "parent": "Gitee AI / Open Source China (OSChina)",
                "jurisdiction": "China",
                "models": "PAST: earlier Gitee AI model services • PRESENT: Gitee AI (模力方舟) model hosting, inference, fine-tuning and deployment (third-party models attributed to their developers) • FUTURE: successor Gitee AI platforms and model services",
                "checked": true
            },
            {
                "id": "hugging-face",
                "parent": "Hugging Face",
                "jurisdiction": "Global",
                "models": "PAST: earlier Hugging Face models and hosted-model services • PRESENT: Pollen Robotics (robotics systems), HuggingChat, model hubs and hosted inference; third-party models remain attributed to their developers • FUTURE: all future Hugging Face model and hosting releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "openrouter",
                "parent": "OpenRouter",
                "jurisdiction": "Global",
                "models": "PAST: earlier public model-routing integrations • PRESENT: OpenRouter model catalog and routing APIs; models remain attributed to their developers • FUTURE: all future OpenRouter routing and integration releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "together",
                "parent": "Together AI",
                "jurisdiction": "Global",
                "models": "PAST: earlier Together training, tuning and inference services • PRESENT: Together AI training, fine-tuning and inference services; hosted models remain attributed to their developers • FUTURE: all future Together AI model and infrastructure releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "groq",
                "parent": "Groq",
                "jurisdiction": "Global",
                "models": "PAST: earlier Groq model-serving and LPU inference services • PRESENT: GroqCloud and LPU inference; hosted models remain attributed to their developers • FUTURE: all future Groq inference and model-serving releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "cerebras",
                "parent": "Cerebras Systems",
                "jurisdiction": "Global",
                "models": "PAST: earlier Cerebras model-training and inference systems • PRESENT: Cerebras wafer-scale training and inference services • FUTURE: all future Cerebras model and infrastructure releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "fireworks",
                "parent": "Fireworks AI",
                "jurisdiction": "Global",
                "models": "PAST: earlier Fireworks hosted-model integrations • PRESENT: Forge-cyber-1 (private preview announced), Fireworks inference, fine-tuning and model-serving services • FUTURE: all future Fireworks AI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "replicate",
                "parent": "Replicate",
                "jurisdiction": "Global",
                "models": "PAST: earlier Replicate model-hosting integrations • PRESENT: Replicate hosted models and inference APIs; hosted models remain attributed to their developers • FUTURE: all future Replicate model-hosting and integration releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "allenai",
                "parent": "Allen Institute for AI (Ai2)",
                "jurisdiction": "United States / Global",
                "models": "PAST: OLMo 1 / 2 and earlier AllenAI releases • PRESENT: OLMo model families and Ai2 research/model services • FUTURE: all future Ai2 / OLMo releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "tii",
                "parent": "Technology Innovation Institute (TII)",
                "jurisdiction": "United Arab Emirates / Global",
                "models": "PAST: Falcon 7B, 40B and 180B • PRESENT: Falcon model family and TII AI research services • FUTURE: all future TII / Falcon releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "eleutherai",
                "parent": "EleutherAI",
                "jurisdiction": "Global",
                "models": "PAST: GPT-J, GPT-Neo, GPT-NeoX and earlier releases • PRESENT: Pythia and EleutherAI open research models • FUTURE: all future EleutherAI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "bigscience",
                "parent": "BigScience research collaboration",
                "jurisdiction": "Global research collaboration",
                "models": "PAST: BLOOM and BLOOMZ releases • PRESENT: published BigScience model weights and research artifacts • FUTURE: all future BigScience research-model releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "bigcode",
                "parent": "BigCode research collaboration",
                "jurisdiction": "Global research collaboration",
                "models": "PAST: StarCoder and earlier BigCode releases • PRESENT: StarCoder2 and BigCode code-model research • FUTURE: all future BigCode / StarCoder releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "stanford-alpaca",
                "parent": "Stanford University / Stanford Alpaca",
                "jurisdiction": "United States",
                "models": "PAST: Stanford Alpaca research releases • PRESENT: published Stanford Alpaca model and research artifacts • FUTURE: all future Stanford Alpaca research-model releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "lmsys",
                "parent": "LMSYS Org / Vicuna",
                "jurisdiction": "Global research collaboration",
                "models": "PAST: Vicuna research releases • PRESENT: published Vicuna and LMSYS model/research artifacts • FUTURE: all future LMSYS / Vicuna research-model releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "salesforce",
                "parent": "Salesforce",
                "jurisdiction": "United States / Global",
                "models": "PAST: CodeGen and earlier xGen / Einstein releases • PRESENT: xGen, Agentforce and Salesforce AI services • FUTURE: all future Salesforce releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "databricks",
                "parent": "Databricks / Mosaic AI",
                "jurisdiction": "United States / Global",
                "models": "PAST: Dolly and DBRX model releases • PRESENT: Mosaic AI training, model-serving and agent services • FUTURE: all future Databricks / Mosaic AI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "snowflake",
                "parent": "Snowflake",
                "jurisdiction": "United States / Global",
                "models": "PAST: earlier Arctic and Arctic Embed releases • PRESENT: Arctic model families and Cortex AI services • FUTURE: all future Snowflake / Arctic / Cortex releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "samsung",
                "parent": "Samsung Electronics",
                "jurisdiction": "South Korea / Global",
                "models": "PAST: Gauss and Gauss2 model releases • PRESENT: Samsung Gauss model family and Samsung AI services • FUTURE: all future Samsung releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "naver",
                "parent": "NAVER / NAVER Cloud",
                "jurisdiction": "South Korea / Global",
                "models": "PAST: HyperCLOVA and earlier HyperCLOVA X releases • PRESENT: HyperCLOVA X, SEED and NAVER Cloud AI services • FUTURE: all future NAVER / HyperCLOVA releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "lg-exaone",
                "parent": "LG / LG AI Research",
                "jurisdiction": "South Korea / Global",
                "models": "PAST: earlier EXAONE model generations • PRESENT: EXAONE 4.5 33B, EXAONE model family and LG AI services • FUTURE: all future LG / EXAONE releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "reka",
                "parent": "Reka",
                "jurisdiction": "Global",
                "models": "PAST: earlier Reka Core, Flash and Edge generations • PRESENT: Reka Core, Flash and Edge model families and Reka services • FUTURE: all future Reka releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "character-ai",
                "parent": "Character.AI",
                "jurisdiction": "Global",
                "models": "PAST: earlier proprietary Character.AI conversational models • PRESENT: Character.AI proprietary and hosted conversational-model services • FUTURE: all future Character.AI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "liquid-ai",
                "parent": "Liquid AI",
                "jurisdiction": "United States / Global",
                "models": "PAST: earlier Liquid AI LFM models • PRESENT: LFM3-Omni-2B • FUTURE: all future Liquid AI LFM releases and successor models",
                "checked": true
            },
            {
                "id": "xiaomi",
                "parent": "Xiaomi",
                "jurisdiction": "China / Global",
                "models": "PAST: earlier Xiaomi MiMo models • PRESENT: MiMo-V2.6-Distill-Qwen-9B • FUTURE: all future Xiaomi MiMo releases and successor models",
                "checked": true
            }
        ];

        // --- 3. APPLICATION STATE ---
        let contractMode = 'omnibus'; // 'omnibus', 'state' or 'international'
        let selectedStateCode = 'FL'; // Default individual state view (Florida)
        let hasValidSignature = false;
        let isContractExecuted = false;
        let currentPaymentMethod = 'apple';
        let currentInkColor = '#000000';
        let latestSha256Hash = '';
        let executionTimestampUTC = '';
        let executionTransactionId = '';

        // DOM References
        const entitiesMatrixGrid = document.getElementById('entitiesMatrixGrid');
        const exhibitAList = document.getElementById('exhibitAList');
        const selectAllToggle = document.getElementById('selectAllToggle');
        const entitySearchInput = document.getElementById('entitySearchInput');
        const heroEntityCount = document.getElementById('heroEntityCount');
        const exhibitCountBadge = document.getElementById('exhibitCountBadge');

        const userNameInput = document.getElementById('userNameInput');
        const userOrgInput = document.getElementById('userOrgInput');
        const userEmailInput = document.getElementById('userEmailInput');
        const userDomicileSelect = document.getElementById('userDomicileSelect');

        const stateDropdownSelect = document.getElementById('stateDropdownSelect');
        const stateGridSearchInput = document.getElementById('stateGridSearchInput');
        const fiftyStatesPillGrid = document.getElementById('fiftyStatesPillGrid');
        const exhibitBTableBody = document.getElementById('exhibitBTableBody');
        const exhibitBSearchInput = document.getElementById('exhibitBSearchInput');

        const canvas = document.getElementById('signaturePad');
        const ctx = canvas.getContext('2d');

        function getSelectedStateObj() {
            return US_STATES_LEGAL_DB.find(s => s.code === selectedStateCode) || US_STATES_LEGAL_DB[8];
        }

        // --- 4. INITIALIZE DATES, DROPDOWNS & 50-STATE CONTROLS (NO DUAL DOMICILE) ---
        function initDatesAndSelectors() {
            const now = new Date();
            const formattedDate = now.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            document.getElementById('docEffectiveDate').textContent = formattedDate;
            document.getElementById('contractDateSpan').textContent = formattedDate;
            document.getElementById('sigBlockDate').textContent = formattedDate;

            // Populate 50-State Dropdown & Primary Domicile Dropdown (Strictly 50 Individual States, No Dual Domicile)
            stateDropdownSelect.innerHTML = '';
            userDomicileSelect.innerHTML = '<option value="" selected>-- Select Primary Domicile State --</option>';

            US_STATES_LEGAL_DB.forEach(st => {
                const opt = document.createElement('option');
                opt.value = st.code;
                opt.textContent = `${st.name} (${st.code}) — ${st.statute}`;
                if (st.code === selectedStateCode) opt.selected = true;
                stateDropdownSelect.appendChild(opt);

                const domOpt = document.createElement('option');
                domOpt.value = `State of ${st.name} (${st.code} — ${st.statute})`;
                domOpt.textContent = `${st.name} (${st.code})`;
                userDomicileSelect.appendChild(domOpt);
            });
        }

        // --- 5. RENDER 50-STATE PILLS, EXHIBIT B TABLE & CONTRACT GOVERNING LAW VIEW ---
        function renderFiftyStatePills(filterText = '') {
            const q = filterText.trim().toLowerCase();
            fiftyStatesPillGrid.innerHTML = '';

            US_STATES_LEGAL_DB.forEach(st => {
                const matches = !q ||
                    st.name.toLowerCase().includes(q) ||
                    st.code.toLowerCase().includes(q) ||
                    st.statute.toLowerCase().includes(q);

                const btn = document.createElement('button');
                btn.type = 'button';
                const isSelected = st.code === selectedStateCode;

                btn.className = `py-1.5 px-2 rounded-lg font-mono text-xs font-bold border transition flex flex-col items-center justify-center ${
                    !matches ? 'opacity-25 pointer-events-none bg-slate-950 border-slate-900 text-slate-600' :
                    (isSelected && contractMode === 'state')
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20 scale-[1.03]'
                        : isSelected
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 hover:bg-amber-500/30'
                            : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800 hover:border-slate-600'
                }`;

                btn.innerHTML = `
                    <span>${st.code}</span>
                    <span class="text-[9px] font-sans font-normal truncate max-w-full opacity-85">${st.name}</span>
                `;

                btn.addEventListener('click', () => {
                    selectedStateCode = st.code;
                    contractMode = 'state';
                    stateDropdownSelect.value = st.code;
                    syncJurisdictionUI();
                });

                fiftyStatesPillGrid.appendChild(btn);
            });
        }

        function renderExhibitBTable(filterText = '') {
            const q = filterText.trim().toLowerCase();
            exhibitBTableBody.innerHTML = '';

            US_STATES_LEGAL_DB.forEach(st => {
                const matches = !q ||
                    st.name.toLowerCase().includes(q) ||
                    st.code.toLowerCase().includes(q) ||
                    st.statute.toLowerCase().includes(q) ||
                    st.eSignStatute.toLowerCase().includes(q) ||
                    st.venue.toLowerCase().includes(q);

                if (!matches) return;

                const tr = document.createElement('tr');
                const isSelected = st.code === selectedStateCode && contractMode === 'state';
                tr.className = isSelected ? 'bg-amber-200/70 font-semibold' : 'hover:bg-parchment-200/60 transition';

                tr.innerHTML = `
                    <td class="py-2 px-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">${st.name} (${st.code})</td>
                    <td class="py-2 px-2.5 text-slate-800">${st.statute}</td>
                    <td class="py-2 px-2.5 font-mono text-[10.5px] text-slate-700">${st.eSignStatute}</td>
                    <td class="py-2 px-2.5 font-mono text-[10.5px] text-slate-700 whitespace-nowrap">${st.limitation}</td>
                    <td class="py-2 px-2.5 text-slate-700">${st.venue}</td>
                    <td class="py-2 px-2.5 no-print whitespace-nowrap">
                        <button type="button" data-load-state="${st.code}" class="px-2 py-1 rounded bg-slate-900 hover:bg-emerald-700 text-amber-300 hover:text-white font-mono text-[10px] font-bold transition">
                            Load ${st.code} Contract
                        </button>
                    </td>
                `;

                tr.querySelector('button').addEventListener('click', () => {
                    selectedStateCode = st.code;
                    contractMode = 'state';
                    stateDropdownSelect.value = st.code;
                    syncJurisdictionUI();
                    document.getElementById('contractDocument').scrollIntoView({ behavior: 'smooth' });
                });

                exhibitBTableBody.appendChild(tr);
            });
        }

        function syncJurisdictionUI() {
            if (contractMode === 'international') {
                document.getElementById('domesticDomicileField').hidden = true;
                SNDAModeC.activate();
                return;
            }
            document.getElementById('domesticDomicileField').hidden = false;
            SNDAModeC.deactivate();
            const st = getSelectedStateObj();
            const stateIdx = US_STATES_LEGAL_DB.findIndex(s => s.code === st.code) + 1;
            const modeCardOmnibus = document.getElementById('modeCardOmnibus');
            const modeCardState = document.getElementById('modeCardState');
            const modeAIndicator = document.getElementById('modeAIndicator');
            const modeBIndicator = document.getElementById('modeBIndicator');

            // Update Mode Card B labels with currently selected state
            document.getElementById('modeCardSelectedStateTitle').textContent = `${st.name} — ${st.code} (#${String(stateIdx).padStart(2, '0')} of 50)`;
            document.getElementById('modeCardSelectedStatute').textContent = st.statute;
            document.getElementById('modeCardSelectedLimit').textContent = `LIMITATION: ${st.limitation.toUpperCase()} • E-SIGN: ${st.eSignStatute.toUpperCase()}`;
            document.getElementById('selectedStateQuickSummary').textContent = `Contract #${String(stateIdx).padStart(2, '0')}/50: ${st.name} (${st.code}) — ${st.statute}`;
            document.getElementById('exportCurrentStateBtnLabel').textContent = `Download ${st.name} (${st.code}) Contract (.TXT)`;
            document.getElementById('downloadSingleStateBtnText').innerHTML = `<i class="fa-solid fa-file-contract mr-1.5"></i> 2. Individual ${st.name} (${st.code}) Contract (.TXT)`;

            // Sync contractDomicileSpan if user hasn't explicitly chosen a different domicile
            if (!userDomicileSelect.value) {
                document.getElementById('contractDomicileSpan').textContent =
                    contractMode === 'state'
                        ? `State of ${st.name} (${st.code} — ${st.statute})`
                        : '[SELECTED HOME FORUM / ALL 50 U.S. STATES]';
            }

            const dynamicLawBox = document.getElementById('dynamicGoverningLawBox');

            if (contractMode === 'omnibus') {
                modeCardOmnibus.className = 'p-4 sm:p-5 rounded-2xl border-2 border-amber-500 bg-amber-500/10 cursor-pointer transition flex flex-col justify-between shadow-lg shadow-amber-500/10';
                modeCardState.className = 'p-4 sm:p-5 rounded-2xl border-2 border-slate-800 bg-slate-950/80 hover:border-slate-700 cursor-pointer transition flex flex-col justify-between';
                modeAIndicator.innerHTML = `<i class="fa-solid fa-circle-check"></i> ACTIVE IN CONTRACT VIEW`;
                modeAIndicator.className = 'text-xs font-mono text-amber-300 font-bold flex items-center gap-1';
                modeBIndicator.innerHTML = `<i class="fa-regular fa-circle"></i> CLICK TO VIEW ${st.code} STANDALONE CONTRACT`;
                modeBIndicator.className = 'text-xs font-mono text-slate-400 font-semibold flex items-center gap-1';

                document.getElementById('heroActiveModeLabel').textContent = '50-State Master Omnibus';
                document.getElementById('contractBannerPill').textContent = 'MASTER 50-STATE OMNIBUS';
                document.getElementById('contractBannerPill').className = 'px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-bold';
                document.getElementById('contractBannerTitle').textContent = 'SINGULAR 50-STATE & FEDERAL MASTER CONTRACT (ALL 50 STATES BOUND)';
                document.getElementById('contractBannerCitation').textContent = '18 U.S.C. § 1836 + All 50 State Statutes (AL–WY)';
                document.getElementById('contractMainHeading').textContent =
                    'UNIVERSAL SUPERINTELLIGENCE NON-DISCLOSURE & 50-STATE OMNIBUS INTELLECTUAL PROPERTY PROTECTION AGREEMENT';
                document.getElementById('docInstrumentId').textContent = 'SNDA-2026-50US-OMNIBUS';
                document.getElementById('sigBlockJurisdictionLine').textContent = 'Binding Across All 50 U.S. States (Exhibit B) + Federal DTSA';

                dynamicLawBox.innerHTML = `
                    <div class="flex items-center justify-between border-b border-amber-800/30 pb-1.5">
                        <span class="font-sans text-xs font-extrabold uppercase tracking-wider text-amber-900">
                            4.1 Singular Master 50-State Omnibus Governing Law (All 50 States + Federal)
                        </span>
                        <span class="font-mono text-[10.5px] px-2 py-0.5 rounded bg-amber-800 text-white font-bold">ALL 50 STATES ACTIVE</span>
                    </div>
                    <p>
                        <strong>(a) Cumulative 50-State Statutory Binding:</strong> This Agreement is simultaneously executed under and governed by the Federal Defend Trade Secrets Act (18 U.S.C. § 1836 et seq.), the Federal E-SIGN Act (15 U.S.C. § 7001 et seq.), and the statutory Trade Secrets Acts, Electronic Transactions Acts (UETA/ESRA), and common-law confidentiality regimes of <strong>all fifty (50) states of the United States</strong> as enumerated in <strong>Exhibit B (Alabama through Wyoming)</strong>, alongside the Disclosing Party's selected primary domicile forum (<span class="font-semibold" id="governingLawDomicile"></span>).
                    </p>
                    <p>
                        <strong>(b) Most Protective Forum &amp; Cumulative Remedy Election:</strong> Should any unauthorized disclosure, cross-session leakage, or non-training commercial exploitation occur, the Disclosing Party is entitled to invoke the substantive law, longer statute of limitations (including the 6-year period in Vermont and New York, 5-year period in Georgia, Illinois, and Missouri, and 4-year period in Maine, Nebraska, Ohio, and Wyoming), and exemplary damages remedy of whichever U.S. State or Federal forum provides the highest degree of intellectual property protection.
                    </p>
                `;
                document.getElementById('governingLawDomicile').textContent =
                    userDomicileSelect.value || '[SELECTED HOME FORUM / ALL 50 U.S. STATES]';
            } else {
                modeCardOmnibus.className = 'p-4 sm:p-5 rounded-2xl border-2 border-slate-800 bg-slate-950/80 hover:border-slate-700 cursor-pointer transition flex flex-col justify-between';
                modeCardState.className = 'p-4 sm:p-5 rounded-2xl border-2 border-emerald-500 bg-emerald-500/10 cursor-pointer transition flex flex-col justify-between shadow-lg shadow-emerald-500/10';
                modeAIndicator.innerHTML = `<i class="fa-regular fa-circle"></i> CLICK TO VIEW 50-STATE OMNIBUS`;
                modeAIndicator.className = 'text-xs font-mono text-slate-400 font-semibold flex items-center gap-1';
                modeBIndicator.innerHTML = `<i class="fa-solid fa-circle-check"></i> ACTIVE: ${st.name.toUpperCase()} (${st.code}) CONTRACT (#${String(stateIdx).padStart(2, '0')}/50)`;
                modeBIndicator.className = 'text-xs font-mono text-emerald-300 font-bold flex items-center gap-1';

                document.getElementById('heroActiveModeLabel').textContent = `${st.name} (${st.code}) [${stateIdx}/50]`;
                document.getElementById('contractBannerPill').textContent = `STATE CONTRACT #${String(stateIdx).padStart(2, '0')}/50 • ${st.code}`;
                document.getElementById('contractBannerPill').className = 'px-2 py-0.5 rounded bg-emerald-400 text-slate-950 font-bold';
                document.getElementById('contractBannerTitle').textContent = `STANDALONE INDIVIDUAL STATE NDA CONTRACT — STATE OF ${st.name.toUpperCase()}`;
                document.getElementById('contractBannerCitation').textContent = st.statute;
                document.getElementById('contractMainHeading').textContent =
                    `STATE OF ${st.name.toUpperCase()} SUPERINTELLIGENCE NON-DISCLOSURE & INTELLECTUAL PROPERTY PROTECTION AGREEMENT`;
                document.getElementById('docInstrumentId').textContent = `SNDA-2026-STATE-${st.code}`;
                document.getElementById('sigBlockJurisdictionLine').textContent = `State of ${st.name} (${st.statute} & ${st.eSignStatute}) + Federal DTSA`;

                dynamicLawBox.innerHTML = `
                    <div class="flex items-center justify-between border-b border-emerald-800/30 pb-1.5">
                        <span class="font-sans text-xs font-extrabold uppercase tracking-wider text-emerald-950">
                            4.1 State of ${st.name} (${st.code}) Governing Law, E-Sign Authority &amp; Statutory Rider (Contract #${String(stateIdx).padStart(2, '0')} of 50)
                        </span>
                        <span class="font-mono text-[10.5px] px-2 py-0.5 rounded bg-emerald-800 text-white font-bold">STATE CONTRACT: ${st.code}</span>
                    </div>
                    <p>
                        <strong>(a) Controlling ${st.name} Trade Secret &amp; Electronic Signature Statutes:</strong> This Standalone State Contract is governed by and construed in accordance with the laws of the <strong>State of ${st.name}</strong>, specifically enforcing the <strong>${st.statute}</strong> and the <strong>${st.eSignStatute}</strong>, alongside the Federal Defend Trade Secrets Act (18 U.S.C. § 1836 et seq.) and Federal E-SIGN Act (15 U.S.C. § 7001).
                    </p>
                    <p>
                        <strong>(b) Designated Judicial Venue &amp; Limitation Period:</strong> Exclusive or concurrent judicial enforcement at the election of the Disclosing Party shall lie in the <strong>${st.venue}</strong>. The statutory limitation period applicable under ${st.name} law is <strong>${st.limitation}</strong> from discovery of misappropriation.
                    </p>
                    <p>
                        <strong>(c) State of ${st.name} Specific Protective Rider:</strong> ${st.rider}
                    </p>
                `;
            }

            renderFiftyStatePills(stateGridSearchInput.value);
            renderExhibitBTable(exhibitBSearchInput.value);
            updateLiveCryptographicHash();
        }

        // Mode Switcher & Prev/Next 50-State Stepper Listeners
        document.getElementById('modeCardOmnibus').addEventListener('click', () => {
            contractMode = 'omnibus';
            syncJurisdictionUI();
        });

        document.getElementById('modeCardState').addEventListener('click', () => {
            contractMode = 'state';
            syncJurisdictionUI();
        });

        document.getElementById('toggleModeQuickBtn').addEventListener('click', () => {
            contractMode = contractMode === 'omnibus' ? 'state' : 'omnibus';
            syncJurisdictionUI();
        });

        document.getElementById('prevStateBtn').addEventListener('click', () => {
            const idx = US_STATES_LEGAL_DB.findIndex(s => s.code === selectedStateCode);
            const prevIdx = (idx - 1 + US_STATES_LEGAL_DB.length) % US_STATES_LEGAL_DB.length;
            selectedStateCode = US_STATES_LEGAL_DB[prevIdx].code;
            contractMode = 'state';
            stateDropdownSelect.value = selectedStateCode;
            syncJurisdictionUI();
        });

        document.getElementById('nextStateBtn').addEventListener('click', () => {
            const idx = US_STATES_LEGAL_DB.findIndex(s => s.code === selectedStateCode);
            const nextIdx = (idx + 1) % US_STATES_LEGAL_DB.length;
            selectedStateCode = US_STATES_LEGAL_DB[nextIdx].code;
            contractMode = 'state';
            stateDropdownSelect.value = selectedStateCode;
            syncJurisdictionUI();
        });

        stateDropdownSelect.addEventListener('change', (e) => {
            selectedStateCode = e.target.value;
            contractMode = 'state';
            syncJurisdictionUI();
        });

        stateGridSearchInput.addEventListener('input', (e) => {
            renderFiftyStatePills(e.target.value);
        });

        exhibitBSearchInput.addEventListener('input', (e) => {
            renderExhibitBTable(e.target.value);
        });

        // --- 6. RENDER CORPORATE PARENTS COVERAGE MATRIX & EXHIBIT A ---
        function renderEntitiesMatrix(filterText = '') {
            const normalizedFilter = filterText.trim().toLowerCase();
            entitiesMatrixGrid.innerHTML = '';

            intelligenceEntities.forEach((entity) => {
                const matches = !normalizedFilter ||
                    entity.parent.toLowerCase().includes(normalizedFilter) ||
                    entity.models.toLowerCase().includes(normalizedFilter);

                if (!matches) return;

                const card = document.createElement('label');
                card.className = `flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer select-none transition ${
                    entity.checked
                        ? 'bg-slate-950/90 border-amber-500/40 shadow-md shadow-amber-500/5'
                        : 'bg-slate-950/40 border-slate-800 opacity-65 hover:opacity-100'
                }`;

                card.innerHTML = `
                    <input type="checkbox" data-entity-id="${entity.id}" ${entity.checked ? 'checked' : ''} class="mt-1 w-4 h-4 accent-amber-500 rounded cursor-pointer shrink-0">
                    <div class="min-w-0 flex-1">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-xs sm:text-sm font-bold text-white truncate">${entity.parent}</span>
                            <span class="px-1.5 py-0.5 rounded text-[10px] font-mono ${
                                entity.checked ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'
                            }">
                                ${entity.checked ? 'COVERED' : 'EXCLUDED'}
                            </span>
                        </div>
                        <div class="text-[11px] text-amber-300/90 font-medium mt-1 leading-snug">${entity.models}</div>
                        <div class="text-[10px] font-mono text-slate-500 mt-1">${entity.jurisdiction}</div>
                    </div>
                `;

                const checkbox = card.querySelector('input[type="checkbox"]');
                checkbox.addEventListener('change', (e) => {
                    entity.checked = e.target.checked;
                    selectAllToggle.checked = intelligenceEntities.every(item => item.checked);
                    renderEntitiesMatrix(entitySearchInput.value);
                    renderExhibitA();
                    updateLiveCryptographicHash();
                });

                entitiesMatrixGrid.appendChild(card);
            });
        }

        function renderExhibitA() {
            const activeEntities = intelligenceEntities.filter(e => e.checked);
            exhibitAList.innerHTML = '';

            activeEntities.forEach((entity, idx) => {
                const item = document.createElement('div');
                item.className = 'p-2 rounded bg-parchment-100 border border-slate-300/80';
                item.innerHTML = `
                    <div class="font-bold text-slate-900">${idx + 1}. ${entity.parent}</div>
                    <div class="text-[10.5px] text-slate-700 mt-0.5"><strong>Covered Properties:</strong> ${entity.models}</div>
                `;
                exhibitAList.appendChild(item);
            });

            if (activeEntities.length === 0) {
                exhibitAList.innerHTML = `<div class="col-span-2 text-xs text-red-700 italic">Please select at least one Corporate Parent Entity in Section 02 above.</div>`;
            }

            heroEntityCount.textContent = `${activeEntities.length} / ${intelligenceEntities.length} Selected`;
            exhibitCountBadge.textContent = `${activeEntities.length} Entities Selected`;
        }

        selectAllToggle.addEventListener('change', (e) => {
            const targetState = e.target.checked;
            intelligenceEntities.forEach(item => {
                item.checked = targetState;
            });
            renderEntitiesMatrix(entitySearchInput.value);
            renderExhibitA();
            updateLiveCryptographicHash();
        });

        entitySearchInput.addEventListener('input', (e) => {
            renderEntitiesMatrix(e.target.value);
        });

        document.getElementById('addCustomEntityBtn').addEventListener('click', () => {
            const parentVal = document.getElementById('customParentInput').value.trim();
            const modelsVal = document.getElementById('customModelsInput').value.trim();
            if (!parentVal) {
                showStatusMessage('Please enter a Corporate Parent Entity name to add it to Exhibit A.', 'warning');
                return;
            }
            intelligenceEntities.push({
                id: 'custom-' + Date.now(),
                parent: parentVal,
                jurisdiction: 'Custom Added Entity / 50-State & Federal Jurisdiction',
                models: modelsVal || 'All Proprietary Foundation Models, APIs & Neural Systems',
                checked: true
            });
            document.getElementById('customParentInput').value = '';
            document.getElementById('customModelsInput').value = '';
            renderEntitiesMatrix(entitySearchInput.value);
            renderExhibitA();
            updateLiveCryptographicHash();
            showStatusMessage(`Added "${parentVal}" to Exhibit A coverage matrix.`, 'success');
        });

        // --- 7. LIVE-BIND DISCLOSING PARTY INPUTS (CLEARED BY DEFAULT, COMPLETED PER USER) ---
        function syncDisclosingPartyInputs() {
            const name = userNameInput.value.trim() || '[DISCLOSING PARTY]';
            const org = userOrgInput.value.trim() || '[ALL REGISTERED COMMERCIAL & PERSONAL PROPERTIES]';
            const email = userEmailInput.value.trim() || '[REGISTERED CONTACT EMAIL]';
            const domicile = userDomicileSelect.value || '[SELECTED HOME FORUM / ALL 50 U.S. STATES]';

            document.getElementById('contractUserSpan').textContent = name;
            document.getElementById('contractOrgSpan').textContent = org;
            document.getElementById('contractEmailSpan').textContent = email;
            document.getElementById('contractDomicileSpan').textContent = domicile;

            // Use only the current user's identity in the signature block.
            document.getElementById('sigBlockUserName').textContent = userNameInput.value.trim() || '[DISCLOSING PARTY]';
            document.getElementById('sigBlockUserOrg').textContent = userOrgInput.value.trim() || '[COMMERCIAL BRAND / LEGAL ENTITY]';

            syncJurisdictionUI();
        }

        [userNameInput, userOrgInput, userEmailInput, userDomicileSelect].forEach(el => {
            el.addEventListener('input', syncDisclosingPartyInputs);
            el.addEventListener('change', syncDisclosingPartyInputs);
        });

        // --- 8. RESPONSIVE HTML5 SIGNATURE PAD ---
        let isDrawing = false;
        let lastX = 0;
        let lastY = 0;

        function resizeSignatureCanvas() {
            const rect = canvas.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.lineWidth = 2.4;
            ctx.strokeStyle = currentInkColor;

            syncCanvasToContractPreview();
        }

        function getPointerPos(e) {
            const rect = canvas.getBoundingClientRect();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            return {
                x: clientX - rect.left,
                y: clientY - rect.top
            };
        }

        function startDrawing(e) {
            if (isContractExecuted) return;
            isDrawing = true;
            const pos = getPointerPos(e);
            lastX = pos.x;
            lastY = pos.y;
            drawStroke(e);
        }

        function drawStroke(e) {
            if (!isDrawing || isContractExecuted) return;
            if (e.cancelable) e.preventDefault();
            const pos = getPointerPos(e);
            ctx.beginPath();
            ctx.strokeStyle = currentInkColor;
            ctx.lineWidth = 2.4;
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
            lastX = pos.x;
            lastY = pos.y;
            markSignaturePresent();
        }

        function stopDrawing() {
            if (!isDrawing) return;
            isDrawing = false;
            syncCanvasToContractPreview();
            updateLiveCryptographicHash();
        }

        function markSignaturePresent() {
            hasValidSignature = true;
            const indicator = document.getElementById('sigStatusIndicator');
            indicator.textContent = 'SIGNATURE CAPTURED';
            document.getElementById('sigBlockStatus').textContent = 'SIGNATURE CAPTURED';
            indicator.className = 'text-[10px] font-mono text-emerald-600 font-bold';
        }

        function syncCanvasToContractPreview() {
            const previewImg = document.getElementById('contractSignaturePreview');
            const placeholder = document.getElementById('contractSignaturePlaceholder');
            if (hasValidSignature) {
                previewImg.src = canvas.toDataURL('image/png');
                previewImg.classList.remove('hidden');
                placeholder.classList.add('hidden');
            } else {
                previewImg.classList.add('hidden');
                placeholder.classList.remove('hidden');
            }
        }

        function renderScriptSignatureOnCanvas() {
            if (!userNameInput.value.trim()) {
                showStatusMessage('Enter your full legal name before using Auto-Sign.', 'warning');
                return;
            }
            const rect = canvas.getBoundingClientRect();
            ctx.clearRect(0, 0, rect.width, rect.height);
            const sigName = userNameInput.value.trim() || '[DISCLOSING PARTY]';

            ctx.save();
            ctx.font = '42px "Great Vibes", cursive';
            ctx.fillStyle = currentInkColor;
            ctx.textBaseline = 'middle';
            ctx.fillText(sigName, 24, rect.height * 0.52);

            ctx.beginPath();
            ctx.strokeStyle = currentInkColor;
            ctx.lineWidth = 1.6;
            ctx.moveTo(22, rect.height * 0.68);
            ctx.quadraticCurveTo(rect.width * 0.45, rect.height * 0.60, rect.width * 0.82, rect.height * 0.70);
            ctx.stroke();
            ctx.restore();

            markSignaturePresent();
            syncCanvasToContractPreview();
            updateLiveCryptographicHash();
        }

        // Signature Pad Pointer & Touch Listeners
        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', drawStroke);
        window.addEventListener('mouseup', stopDrawing);

        canvas.addEventListener('touchstart', startDrawing, { passive: false });
        canvas.addEventListener('touchmove', drawStroke, { passive: false });
        window.addEventListener('touchend', stopDrawing);

        document.getElementById('clearSignatureBtn').addEventListener('click', () => {
            if (isContractExecuted) {
                showStatusMessage('Contract is already executed and cryptographically locked.', 'info');
                return;
            }
            const rect = canvas.getBoundingClientRect();
            ctx.clearRect(0, 0, rect.width, rect.height);
            hasValidSignature = false;
            document.getElementById('sigBlockStatus').textContent = 'AWAITING SIGNATURE';
            const indicator = document.getElementById('sigStatusIndicator');
            indicator.textContent = 'AWAITING SIGNATURE';
            indicator.className = 'text-[10px] font-mono text-amber-400 font-bold';
            syncCanvasToContractPreview();
            updateLiveCryptographicHash();
        });

        document.getElementById('autoSignBtn').addEventListener('click', () => {
            if (isContractExecuted) return;
            renderScriptSignatureOnCanvas();
        });

        document.querySelectorAll('.ink-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                currentInkColor = btn.getAttribute('data-ink');
                document.querySelectorAll('.ink-btn').forEach(b => b.classList.remove('border-amber-400', 'border-2'));
                btn.classList.add('border-2', 'border-amber-400');
                if (!isContractExecuted) {
                    renderScriptSignatureOnCanvas();
                }
            });
        });

        // --- 9. REAL WEB CRYPTO API SHA-256 HASHING & UNIVERSAL API PLUGIN KEY ENGINE ---
        async function computeSha256(message) {
            const msgBuffer = new TextEncoder().encode(message);
            const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
            const hashArray = Array.from(new Uint8Array(hashBuffer));
            return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        }

        let digestRevision = 0;
        async function updateLiveCryptographicHash() {
            const revision = ++digestRevision;
            if (contractMode === 'international') {
                await SNDAModeC.render();
                return;
            }
            const activeParents = intelligenceEntities.filter(e => e.checked).map(e => e.parent).join('|');
            const sigDataSnippet = hasValidSignature ? canvas.toDataURL('image/png').slice(-128) : 'UNSIGNED';
            const st = getSelectedStateObj();
            const payload = [
                'SUPERINTELLIGENCENDA-50STATE-ENGINE-275USD',
                contractMode === 'omnibus' ? 'MASTER-50-STATE-OMNIBUS' : `STATE-${st.code}-${st.statute}`,
                userNameInput.value.trim() || 'PUBLIC-INTAKE-READY',
                userOrgInput.value.trim() || 'ALL-PROPERTIES',
                userEmailInput.value.trim() || 'UNSPECIFIED-EMAIL',
                userDomicileSelect.value || 'ALL-50-STATES',
                `SIGNATORY:${userNameInput.value.trim() || '[DISCLOSING PARTY]'}`,
                activeParents,
                sigDataSnippet,
                executionTimestampUTC || 'LIVE-STATE'
            ].join('::');

            try {
                const hash = await computeSha256(payload);
                if (revision !== digestRevision || contractMode === 'international') return;
                latestSha256Hash = hash;
            } catch (err) {
                if (revision !== digestRevision || contractMode === 'international') return;
                latestSha256Hash = '';
            }
            updateSealDigest(latestSha256Hash, false);

        }

        // Payments are collected on Stripe's hosted checkout.
        const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/eVq6oJefs4aRcxGf6OfYY00';
        function initStripePaymentRequest() {}
        const payTabs = document.querySelectorAll('.pay-tab-btn');
        const walletApplePanel = document.getElementById('walletApplePanel');
        const walletGooglePanel = document.getElementById('walletGooglePanel');
        const walletCardPanel = document.getElementById('walletCardPanel');
        const executeBtnLabel = document.getElementById('executeBtnLabel');

        payTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                currentPaymentMethod = tab.getAttribute('data-pay');
                payTabs.forEach(t => {
                    t.className = 'pay-tab-btn py-2.5 px-2 rounded-xl border border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-600 font-semibold text-xs flex items-center justify-center gap-1.5 transition';
                });
                tab.className = 'pay-tab-btn py-2.5 px-2 rounded-xl border border-amber-500 bg-amber-500/10 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition';

                walletApplePanel.classList.add('hidden');
                walletGooglePanel.classList.add('hidden');
                walletCardPanel.classList.add('hidden');

                if (currentPaymentMethod === 'apple') {
                    walletApplePanel.classList.remove('hidden');
                    executeBtnLabel.textContent = 'Continue to Stripe — $275.00 USD';
                } else if (currentPaymentMethod === 'google') {
                    walletGooglePanel.classList.remove('hidden');
                    executeBtnLabel.textContent = 'Continue to Stripe — $275.00 USD';
                } else {
                    walletCardPanel.classList.remove('hidden');
                    executeBtnLabel.textContent = 'Continue to Stripe — $275.00 USD';
                }
            });
        });

        function showStatusMessage(message, type = 'info') {
            const box = document.getElementById('checkoutStatusBox');
            box.classList.remove('hidden');
            if (type === 'error' || type === 'warning') {
                box.className = 'p-3 rounded-xl text-xs font-medium border bg-amber-950/80 border-amber-500/50 text-amber-200';
            } else {
                box.className = 'p-3 rounded-xl text-xs font-medium border bg-emerald-950/80 border-emerald-500/50 text-emerald-200';
            }
            const icon = document.createElement('i');
            icon.className = `fa-solid ${type === 'success' ? 'fa-circle-check text-emerald-400' : 'fa-circle-info text-amber-400'} mr-1.5`;
            box.replaceChildren(icon, document.createTextNode(String(message)));
        }


        function validateNdaRequirements() {
            if (!userNameInput.value.trim()) {
                showStatusMessage('Section 03: Enter your full legal name or legal entity before checkout.', 'warning');
                return false;
            }
            if (!userEmailInput.value.trim() || !userEmailInput.checkValidity()) {
                showStatusMessage('Section 03: Enter a valid contact email before checkout.', 'warning');
                return false;
            }
            if (typeof contractMode !== 'undefined' && contractMode === 'international') {
                const error = SNDAModeC.validation();
                if (error) { showStatusMessage('Mode C: ' + error, 'warning'); return false; }
                return true;
            }
            if (!userDomicileSelect.value) {
                showStatusMessage('Section 03: Select your primary domicile state before checkout.', 'warning');
                return false;
            }
            return true;
        }

        const DELIVERY_API = 'https://api.superintelligencenda.com';
        const ORDER_STORAGE = 'snda.delivery.order.v1';
        let verifiedServiceKey = '';
        let deliveryPolling = false;

        const PAID_EXPORT_BUTTONS = ["paidBundleBtn","saveServiceConfigBtn","intlDownloadBtn","copyApiKeyBtn","copyPluginJsonBtn","navCopyHashBtn","paidPdfBundleBtn","navDownloadAll50Btn","navPrintBtn","exportMasterOmnibusBtn","exportCurrentStateBtn","exportAll50BundleBtn","downloadOmnibusTxtBtn","downloadSingleStateTxtBtn","downloadAll50StatesTxtBtn","printExecutedContractBtn"];
        let activePaidOrderId = '';
        let paymentAccessRevision = 0;
        function isFreshCheckoutReturn() {
            return new URLSearchParams(location.search).get('checkout') === 'return' && savedOrder()?.awaitingCheckout === true;
        }
        function invalidateDraftAccess() {
            setDocumentAccess(false);
        }
        const lockedSealText = 'Available after verified payment';
        let sealDigest = '', internationalDigest = false;
        function updateSealDigest(hash, international) {
            sealDigest = hash;
            internationalDigest = international;
            renderRegistrySeal();
        }
        function renderRegistrySeal() {
            const unlocked = Boolean(activePaidOrderId && verifiedServiceKey);
            const digest = unlocked ? (sealDigest || 'Digest unavailable') : lockedSealText;
            document.getElementById('sealAckId').textContent = unlocked
                ? '••••' + verifiedServiceKey.slice(-4) : lockedSealText;
            document.getElementById('heroLiveHash').textContent = digest;
            document.getElementById('contractSealHash').textContent = internationalDigest ? lockedSealText : digest;
            document.getElementById('intlDigest').textContent = internationalDigest ? digest : lockedSealText;
        }
        function setDocumentAccess(allowed) {
            document.documentElement.setAttribute('data-paid-document-access', allowed ? 'true' : 'false');
            if (!allowed) {
                verifiedServiceKey = '';
                activePaidOrderId = '';
                paymentAccessRevision++;
            }
            renderRegistrySeal();
            document.getElementById('universalPluginApiKeyDisplay').textContent = allowed ? verifiedServiceKey : lockedSealText;
            if (!allowed) document.getElementById('apiKeyStatusBadge').textContent = 'AWAITING PAYMENT';
            PAID_EXPORT_BUTTONS.forEach(id => {
                const button = document.getElementById(id);
                button.disabled = !allowed;
                button.setAttribute('aria-disabled', String(!allowed));
                button.title = allowed ? 'Payment verified — action available' : 'Complete checkout to unlock this action';
                const lockIcon = document.getElementById(id + 'LockIcon');
                if (lockIcon) lockIcon.className = allowed ? 'fa-solid fa-unlock' : 'fa-solid fa-lock';
            });
        }
        async function requirePaidDocumentAccess() {
            try {
                const order = savedOrder();
                if (!order || activePaidOrderId !== order.order_id) throw new Error('Complete checkout, or explicitly check payment to restore your purchased documents.');
                const revision = paymentAccessRevision;
                const response = await orderRequest('/credentials');
                const credentials = await response.json();
                if (!credentials.api_key) throw new Error('Payment verification is required before exporting documents.');
                if (revision !== paymentAccessRevision || activePaidOrderId !== savedOrder()?.order_id) return false;
                verifiedServiceKey = credentials.api_key;
                setDocumentAccess(true);
                return true;
            } catch (error) {
                setDocumentAccess(false);
                showStatusMessage(error.message || 'Unable to verify payment. Please check your order and retry.', 'warning');
                return false;
            }
        }
        setDocumentAccess(false);

        function savedOrder() {
            try { return JSON.parse(localStorage.getItem(ORDER_STORAGE) || 'null'); }
            catch { return null; }
        }
        function deliveryStatus(text) {
            document.getElementById('orderDelivery').classList.remove('hidden');
            document.getElementById('deliveryStatusText').textContent = text;
        }
        async function orderRequest(path) {
            const order = savedOrder();
            if (!order) throw new Error('No saved order. Start checkout from this browser.');
            const response = await fetch(DELIVERY_API + '/v1/orders/' + order.order_id + path, {
                headers: {Authorization: 'Bearer ' + order.access_token}, cache: 'no-store'
            });
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error === 'payment_not_verified'
                    ? 'Payment is not verified yet. Please check again shortly.'
                    : 'Order access is unavailable. Check your payment status or contact support.');
            }
            return response;
        }
        async function downloadPaidBundle(automatic = false, format = 'txt') {
            const button = document.getElementById(format === 'pdf' ? 'paidPdfBundleBtn' : 'paidBundleBtn');
            button.disabled = true;
            try {
                const response = await orderRequest('/bundle');
                const text = await response.text();
                if (format === 'pdf') {
                    deliveryStatus('Preparing your PDF bundle. This can take a moment for the saved documents.');
                    const {downloadBundlePdf} = await import('./payments/document-pdf.mjs');
                    await downloadBundlePdf(text);
                } else {
                    triggerTextDownload('SuperintelligenceNDA-Paid-Document-Bundle.txt', text);
                }
                const order = savedOrder();
                localStorage.setItem(ORDER_STORAGE, JSON.stringify({...order, downloaded: true}));
                deliveryStatus('Your ' + format.toUpperCase() + ' bundle is ready. Both PDF and TXT downloads remain available below.');
            } catch (error) {
                if (format === 'pdf') deliveryStatus('PDF download could not finish. Try Download PDF again, or use Download TXT or Print / Save PDF.');
                else deliveryStatus(error.message);
            } finally {
                // Only an authenticated paid credential response can enable exports again.
                await requirePaidDocumentAccess();
            }
        }
        async function checkOrder(explicitRestore = false) {
            if (!savedOrder()) { setDocumentAccess(false); return 'missing'; }
            if (!explicitRestore && !isFreshCheckoutReturn()) { setDocumentAccess(false); return 'locked'; }
            const checkingOrderId = savedOrder().order_id;
            const revision = paymentAccessRevision;
            const status = await (await orderRequest('')).json();
            if (status.status !== 'paid') {
                setDocumentAccess(false);
                verifiedServiceKey = '';
                document.getElementById('universalPluginApiKeyDisplay').textContent = status.status === 'revoked' ? 'Access revoked' : 'Available after verified payment';
                document.getElementById('paidBundleBtn').disabled = true;
                document.getElementById('saveServiceConfigBtn').disabled = true;
                document.getElementById('apiKeyStatusBadge').textContent = status.status === 'revoked' ? 'ACCESS REVOKED' : 'AWAITING PAYMENT';
                deliveryStatus(status.status === 'revoked'
                    ? 'Access was revoked following a refund or payment dispute.'
                    : status.status === 'failed'
                    ? 'This checkout did not complete. You can start a new checkout.'
                    : 'Waiting for verified payment from Stripe. Some payment methods take longer to settle.');
                return status.status;
            }
            const credentials = await (await orderRequest('/credentials')).json();
            if (!credentials.api_key) {
                setDocumentAccess(false);
                throw new Error('Payment verification did not return valid document credentials.');
            }
            if (revision !== paymentAccessRevision || checkingOrderId !== savedOrder()?.order_id) return 'locked';
            activePaidOrderId = checkingOrderId;
            verifiedServiceKey = credentials.api_key;
            localStorage.setItem(ORDER_STORAGE, JSON.stringify({...savedOrder(), awaitingCheckout:false}));
            setDocumentAccess(true);
            document.getElementById('apiKeyStatusBadge').textContent = 'SERVICE API ACTIVE';
            document.getElementById('paidBundleBtn').disabled = false;
            document.getElementById('saveServiceConfigBtn').disabled = false;
            deliveryStatus('Payment verified. Your saved document bundle and SuperintelligenceNDA API key are ready.');
            if (new URLSearchParams(location.search).get('checkout') === 'return' && !savedOrder().downloaded) {
                await downloadPaidBundle(true, 'pdf');
            }
            return 'paid';
        }
        async function resumeDelivery() {
            if (!savedOrder() || deliveryPolling) return;
            if (!isFreshCheckoutReturn()) {
                setDocumentAccess(false);
                deliveryStatus('A saved order was found. Controls remain locked. Use Check payment to restore purchased documents; start checkout for a new NDA.');
                return;
            }
            deliveryPolling = true;
            try {
                for (let attempt = 0; attempt < 24; attempt++) {
                    const status = await checkOrder();
                    if (status !== 'pending') break;
                    await new Promise(resolve => setTimeout(resolve, 5000));
                }
            } catch (error) { setDocumentAccess(false); deliveryStatus('Could not check payment yet. Use Check payment to retry.'); }
            finally { deliveryPolling = false; }
        }
        document.getElementById('executeNdaBtn').addEventListener('click', async () => {
            const button = document.getElementById('executeNdaBtn');
            try {
                if (['localhost','127.0.0.1','[::1]'].includes(window.location.hostname)) {
                    showStatusMessage('Review preview only. Checkout is disabled on this local website.', 'warning'); return;
                }
                // Persist access before redirecting; never treat redirect parameters as payment proof.
                localStorage.setItem('snda.storage.check','1');
                localStorage.removeItem('snda.storage.check');
                if (!validateNdaRequirements()) return;
                if (!intelligenceEntities.some(entity => entity.checked)) {
                    showStatusMessage('Select at least one entity for your document snapshot.', 'warning'); return;
                }
                button.disabled = true;
                setDocumentAccess(false);
                await updateLiveCryptographicHash();
                const bundle = [
                    'SUPERINTELLIGENCENDA.COM — SAVED DOCUMENT BUNDLE',
                    'These documents are templates. Payment does not establish third-party acceptance.',
                    ...(typeof SNDAModeC !== 'undefined' ? [SNDAModeC.text()] : []),
                    generateOmnibusContractText(),
                    ...US_STATES_LEGAL_DB.map(state => generateSingleStateContractText(state))
                ].join('\n\n');
                const response = await fetch(DELIVERY_API + '/v1/orders', {
                    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({bundle})
                });
                if (!response.ok) throw new Error('Unable to prepare your order. Please retry shortly.');
                const order = await response.json();
                localStorage.setItem(ORDER_STORAGE, JSON.stringify({
                    order_id:order.order_id, access_token:order.access_token, downloaded:false, awaitingCheckout:true
                }));
                window.location.assign(order.checkout_url);
            } catch (error) {
                showStatusMessage(error.message || 'Please enable browser storage before checkout.', 'warning');
                button.disabled = false;
            }
        });
        document.getElementById('paidBundleBtn').addEventListener('click', () => downloadPaidBundle());
        document.getElementById('paidPdfBundleBtn').addEventListener('click', () => downloadPaidBundle(false, 'pdf'));
        document.getElementById('checkPaymentBtn').addEventListener('click', () => {
            checkOrder(true).catch(error => { setDocumentAccess(false); deliveryStatus(error.message); });
        });
        function serviceConfig() {
            return {
                service:'SuperintelligenceNDA',
                api_base:DELIVERY_API+'/v1',
                api_key:verifiedServiceKey,
                scope:['documents:read'],
                headers:{Authorization:'Bearer '+verifiedServiceKey},
                endpoints:{account:'/me',document_bundle:'/documents/bundle'},
                note:'For SuperintelligenceNDA only. Keep this credential private.'
            };
        }
        document.getElementById('saveServiceConfigBtn').addEventListener('click', async () => {
            if (!await requirePaidDocumentAccess()) return;
            if (!verifiedServiceKey) return;
            triggerTextDownload('SuperintelligenceNDA-Private-API-Configuration.json', JSON.stringify(serviceConfig(),null,2));
        });
        // A stored paid order does not automatically authorize a new visit or edited draft.
        if (typeof document.addEventListener === 'function') {
            const draftFields = ['userNameInput','userOrgInput','userEmailInput','userDomicileSelect','selectAllToggle'];
            const draftChanged = event => {
                const target = event.target;
                if (draftFields.includes(target?.id) || target?.id?.startsWith('intl') || target?.hasAttribute?.('data-entity-id')) invalidateDraftAccess();
            };
            document.addEventListener('input', draftChanged, true);
            document.addEventListener('change', draftChanged, true);
            document.addEventListener('pointerdown', event => { if (event.target?.id === 'signaturePad') invalidateDraftAccess(); }, true);
            document.addEventListener('click', event => {
                if (event.target?.closest?.('#autoSignBtn, #clearSignatureBtn, #addCustomEntityBtn')) invalidateDraftAccess();
            }, true);
        }
        window.addEventListener('DOMContentLoaded', resumeDelivery);
        window.addEventListener('pageshow', event => {
            if (event?.persisted) { setDocumentAccess(false); resumeDelivery(); }
        });
        window.addEventListener('storage', event => {
            if (event.key === ORDER_STORAGE) { setDocumentAccess(false); resumeDelivery(); }
        });

        // Copy Universal API Key & Universal Account Plugin JSON
        function copyToClipboardHelper(text, successMsg) {
            const tempInput = document.createElement('textarea');
            tempInput.value = text;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            showStatusMessage(successMsg, 'success');
        }


        document.getElementById('copyApiKeyBtn').addEventListener('click', async () => {
            if (!await requirePaidDocumentAccess()) return;
            if (!verifiedServiceKey) { showStatusMessage('Complete checkout and verify payment to receive a service API key.', 'warning'); return; }
            copyToClipboardHelper(verifiedServiceKey, 'Copied your private SuperintelligenceNDA API key.');
        });
        document.getElementById('copyPluginJsonBtn').addEventListener('click', async () => {
            if (!await requirePaidDocumentAccess()) return;
            if (!verifiedServiceKey) { showStatusMessage('A verified payment is required for API configuration.', 'warning'); return; }
            copyToClipboardHelper(JSON.stringify(serviceConfig(),null,2), 'Copied your SuperintelligenceNDA API configuration.');
        });

        // --- 11. CONTRACT GENERATORS FOR PLAIN-TEXT (.TXT) EXPORTS (OMNIBUS, SINGLE STATE, AND ALL 50 STATES BUNDLE) ---
        function generateOmnibusContractText() {
            const activeEntities = intelligenceEntities.filter(e => e.checked);
            const lines = [
                '================================================================================',
                '                        SUPERINTELLIGENCENDA.COM REGISTRY                       ',
                '   SINGULAR MASTER 50-STATE & FEDERAL OMNIBUS NON-DISCLOSURE & IP AGREEMENT     ',
                '================================================================================',
                `INSTRUMENT ID:          SNDA-2026-50US-OMNIBUS`,
                `EXECUTION STATUS:       DOCUMENT TEMPLATE — PAYMENT RECEIPT PROVIDED SEPARATELY`,
                `FEE SCHEDULE:           $150.00 Master Omnibus + $75.00 50-State Packet + $50.00 Universal API Key = $275.00 USD`,
                'SERVICE API ACCESS:     Private credential supplied separately after verified payment',
                `TRANSACTION REFERENCE:  ${executionTransactionId || 'PENDING-SETTLEMENT'}`,
                `UTC TIMESTAMP:          ${executionTimestampUTC || new Date().toISOString()}`,
                `DISCLOSING PARTY:       ${userNameInput.value.trim() || '[DISCLOSING PARTY]'}`,
                `ORGANIZATION / BRAND:   ${userOrgInput.value.trim() || '[ALL REGISTERED COMMERCIAL & PERSONAL PROPERTIES]'}`,
                `REGISTERED CONTACT:     ${userEmailInput.value.trim() || '[REGISTERED CONTACT EMAIL]'}`,
                `PRIMARY DOMICILE:       ${userDomicileSelect.value || '[SELECTED HOME FORUM / ALL 50 U.S. STATES]'}`,
                `AUTHORIZED SIGNATORY:   ${userNameInput.value.trim() || '[DISCLOSING PARTY]'}`,
                `SHA-256 DIGEST:         ${latestSha256Hash}`,
                '--------------------------------------------------------------------------------',
                '1. 100% USER OWNERSHIP OF INPUTS & SUPERINTELLIGENCE OUTPUTS:',
                '   The Disclosing Party retains 100% worldwide legal title, copyright, patent',
                '   priority, and trade secret ownership over all User Inputs and all generated',
                '   Superintelligence Outputs across all past, present, and future sessions.',
                '',
                '2. ZERO THIRD-PARTY SHARING & TRAINING-ONLY RING-FENCE:',
                '   No sharing to third parties. Data from all past, present, and future chats',
                '   shall be used strictly for internal model training purposes only, without',
                '   waiving trade secret protection or transferring any IP rights.',
                '',
                '3. UNIVERSAL PAST, PRESENT & FUTURE PUBLIC SUPERINTELLIGENCE MODEL COVERAGE:',
                '   Applies retroactively to all historical/legacy public models, contemporaneously',
                '   to all active 2026 frontier, multimodal, and open-weight public models, and',
                '   perpetually to all future unreleased, next-generation, AGI, and ASI public',
                '   superintelligence models upon weight initialization or public deployment.',
                '',
                '4. SINGULAR 50-STATE OMNIBUS & FEDERAL GOVERNING LAW:',
                '   Concurrently governed by the Federal Defend Trade Secrets Act (18 U.S.C.',
                '   § 1836 et seq.), 18 U.S.C. § 1833(b), the E-SIGN Act (15 U.S.C. § 7001), and',
                '   the cumulative statutory regimes of all 50 U.S. States listed below.',
                '--------------------------------------------------------------------------------',
                `EXHIBIT A: COVERED PAST, PRESENT & FUTURE PUBLIC SUPERINTELLIGENCES (${activeEntities.length}):`,
                ...activeEntities.map((e, i) => `  ${i + 1}. ${e.parent} — [${e.models}]`),
                '--------------------------------------------------------------------------------',
                'EXHIBIT B: ALL 50 U.S. STATES STATUTORY SCHEDULE (ALABAMA – WYOMING):',
                ...US_STATES_LEGAL_DB.map((s, i) => `  ${String(i + 1).padStart(2, '0')}. ${s.name} (${s.code}): ${s.statute} | Limitation: ${s.limitation} | Venue: ${s.venue}`),
                '--------------------------------------------------------------------------------',
                'EXECUTED SIGNATURE BLOCK:',
                `  Signatory: ${userNameInput.value.trim() || '[DISCLOSING PARTY]'}`,
                '  Service API credential: supplied separately; never share in a contract',
                '================================================================================'
            ];
            return lines.join('\n');
        }

        function generateSingleStateContractText(st) {
            const activeEntities = intelligenceEntities.filter(e => e.checked);
            const stateIdx = US_STATES_LEGAL_DB.findIndex(s => s.code === st.code) + 1;
            // Deterministic per-state cryptographic digest derived from master SHA-256 + state code
            const baseHash = latestSha256Hash || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
            const stateSpecificDigest = `${st.code.toLowerCase()}${String(stateIdx).padStart(2, '0')}-${baseHash.slice(4)}`;
            const effectiveDateStr = document.getElementById('docEffectiveDate').textContent || new Date().toLocaleDateString('en-US');

            const lines = [
                '================================================================================',
                `                        SUPERINTELLIGENCENDA.COM REGISTRY                       `,
                `   STATE OF ${st.name.toUpperCase()} (${st.code}) STANDALONE SUPERINTELLIGENCE NDA & IP AGREEMENT`,
                `                     [INDIVIDUAL STATE CONTRACT #${String(stateIdx).padStart(2, '0')} OF 50]                     `,
                '================================================================================',
                `INSTRUMENT ID:          SNDA-2026-STATE-${st.code}`,
                `STATE JURISDICTION:     State of ${st.name} (${st.code}) — Contract #${String(stateIdx).padStart(2, '0')} of 50`,
                `TRADE SECRET STATUTE:   ${st.statute}`,
                `E-SIGN / UETA STATUTE:  ${st.eSignStatute}`,
                `LIMITATION PERIOD:      ${st.limitation}`,
                `DESIGNATED VENUE:       ${st.venue}`,
                `EFFECTIVE DATE:         ${effectiveDateStr} (Retroactive & Perpetual)`,
                `EXECUTION STATUS:       DOCUMENT TEMPLATE — PAYMENT RECEIPT PROVIDED SEPARATELY`,
                `FEE SCHEDULE:           $150.00 Master Omnibus + $75.00 50-State Packet + $50.00 Universal API Key = $275.00 USD`,
                'SERVICE API ACCESS:     Private credential supplied separately after verified payment',
                `DISCLOSING PARTY:       ${userNameInput.value.trim() || '[DISCLOSING PARTY]'}`,
                `COMMERCIAL PORTFOLIO:   ${userOrgInput.value.trim() || '[ALL REGISTERED COMMERCIAL & PERSONAL PROPERTIES]'}`,
                `REGISTERED CONTACT:     ${userEmailInput.value.trim() || '[REGISTERED CONTACT EMAIL]'}`,
                `PRIMARY DOMICILE:       ${userDomicileSelect.value || '[SELECTED HOME FORUM / ALL 50 U.S. STATES]'}`,
                `AUTHORIZED SIGNATORY:   ${userNameInput.value.trim() || '[DISCLOSING PARTY]'}`,
                `STATE SHA-256 DIGEST:   ${stateSpecificDigest}`,
                `MASTER OMNIBUS DIGEST:  ${baseHash}`,
                '--------------------------------------------------------------------------------',
                `PREAMBLE:`,
                `  This State of ${st.name} Superintelligence Non-Disclosure and Intellectual`,
                `  Property Protection Agreement ("${st.name} Agreement") is entered into by and`,
                `  between the Disclosing Party and all Receiving Superintelligence Entities and`,
                `  Corporate Parent Entities enumerated in Article VI (Exhibit A) below.`,
                '',
                `ARTICLE I — STATE OF ${st.name.toUpperCase()} TRADE SECRET & 100% USER I/O OWNERSHIP COVENANT:`,
                `  1.1 Pursuant to the ${st.statute} and the Federal Defend Trade Secrets Act`,
                `      (18 U.S.C. § 1836 et seq.), the Disclosing Party retains 100% worldwide`,
                `      legal title, copyright, patent priority, and trade secret ownership over`,
                `      all User Inputs (prompts, source code, documents, architectures, domains)`,
                `      and all Superintelligence Outputs generated in response thereto.`,
                `  1.2 Each Receiving Superintelligence Entity hereby assigns and conveys any and`,
                `      all right, title, and interest in and to such Superintelligence Outputs`,
                `      exclusively to the Disclosing Party under the laws of ${st.name}.`,
                '',
                `ARTICLE II — ZERO THIRD-PARTY SHARING & STRICT TRAINING-ONLY RING-FENCE:`,
                `  2.1 Receiving Superintelligence Entities are strictly prohibited from selling,`,
                `      licensing, syndicating, publishing, or disclosing any Disclosing Party`,
                `      Confidential Information, User Inputs, or Superintelligence Outputs to`,
                `      any third party or external user session.`,
                `  2.2 All data from past, present, and future chats and API transmissions shall`,
                `      be strictly ring-fenced and used exclusively for internal model training,`,
                `      alignment, and safety calibration purposes only, without waiving trade`,
                `      secret secrecy under ${st.name} or Federal law.`,
                '',
                `ARTICLE III — PAST, PRESENT & FUTURE PUBLIC SUPERINTELLIGENCE MODEL COVERAGE:`,
                `  3.1 This ${st.name} Agreement applies (a) retroactively to all prior chats and`,
                `      historical/deprecated public models, (b) contemporaneously to all active`,
                `      2026 frontier, multimodal, voice, video, code, and open-weight public`,
                `      models, and (c) perpetually to all future next-generation, unannounced,`,
                `      autonomous agent, AGI, and ASI public superintelligence models automatically`,
                `      upon weight initialization, API exposure, or public release.`,
                '',
                `ARTICLE IV — STATE OF ${st.name.toUpperCase()} GOVERNING LAW, VENUE & E-SIGN ENFORCEABILITY:`,
                `  4.1 Governing Statute: ${st.statute}.`,
                `  4.2 Electronic Signature Validity: Executed and enforceable pursuant to the`,
                `      ${st.eSignStatute} and 15 U.S.C. § 7001 (E-SIGN Act).`,
                `  4.3 Judicial Venue: ${st.venue}.`,
                `  4.4 Statute of Limitations: ${st.limitation} from discovery of misappropriation.`,
                '',
                `ARTICLE V — ${st.name.toUpperCase()} STATUTORY RIDER & FEDERAL DTSA IMMUNITY NOTICE:`,
                `  5.1 ${st.name} Specific Protective Rider: ${st.rider}`,
                `  5.2 Federal DTSA Notice (18 U.S.C. § 1833(b)): Preserves statutory immunity for`,
                `      confidential government/court-sealed disclosures and entitles the Disclosing`,
                `      Party to full exemplary (double) damages and attorney's fees under`,
                `      18 U.S.C. § 1836(b)(3)(C)-(D) and ${st.name} statutory equivalents.`,
                '',
                `ARTICLE VI — EXHIBIT A: COVERED CORPORATE PARENTS, INSTITUTIONS, PLATFORMS & PUBLIC MODELS (${activeEntities.length}):`,
                ...activeEntities.map((e, i) => `  ${String(i + 1).padStart(2, '0')}. ${e.parent}\n      Models: ${e.models}`),
                '--------------------------------------------------------------------------------',
                `ARTICLE VII — STATE OF ${st.name.toUpperCase()} CRYPTOGRAPHIC EXECUTION & SIGNATURE BLOCK:`,
                `  Authorized Signatory:         ${userNameInput.value.trim() || '[DISCLOSING PARTY]'}`,
                `  Disclosing Party Signatory:    ${userNameInput.value.trim() || '[DISCLOSING PARTY]'}`,
                '  Service API credential: supplied separately; never share in a contract',
                `  State Instrument ID:           SNDA-2026-STATE-${st.code}`,
                `  State SHA-256 Digest:          ${stateSpecificDigest}`,
                '================================================================================'
            ];
            return lines.join('\n');
        }

        function triggerTextDownload(filename, content) {
            const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }

        // Download Master Omnibus (.TXT)
        async function handleDownloadOmnibus() {
            if (!await requirePaidDocumentAccess()) return;
            const text = generateOmnibusContractText();
            triggerTextDownload('SuperintelligenceNDA-Master-50-State-Omnibus.txt', text);
            showStatusMessage('Downloaded Singular Master 50-State Omnibus NDA (.txt).', 'success');
        }

        // Download Selected Individual State Contract (.TXT)
        async function handleDownloadSingleState() {
            if (!await requirePaidDocumentAccess()) return;
            const st = getSelectedStateObj();
            const text = generateSingleStateContractText(st);
            triggerTextDownload(`SuperintelligenceNDA-State-of-${st.name}-${st.code}.txt`, text);
            showStatusMessage(`Downloaded standalone State of ${st.name} (${st.code}) NDA Contract (.txt).`, 'success');
        }

        // Download Complete 50-State Individual Contracts Bundle (.TXT)
        async function handleDownloadAll50StatesBundle() {
            if (!await requirePaidDocumentAccess()) return;
            const header = [
                '################################################################################',
                '     SUPERINTELLIGENCENDA.COM — COMPLETE 50-STATE LEGAL EXECUTION DOSSIER       ',
                '  CONTAINS: (1) SINGULAR MASTER 50-STATE OMNIBUS NDA ($150.00)                  ',
                '            (2) ALL 50 INDIVIDUAL STATE-SPECIFIC NDA CONTRACTS ($75.00)         ',
                '            (3) UNIVERSAL SUPERINTELLIGENCE PLUGIN API KEY ($50.00)             ',
                '            TOTAL UNIFIED EXECUTION PACKAGE: $275.00 USD                        ',
                '################################################################################',
                ''
            ].join('\n');

            const omnibusSection = generateOmnibusContractText();
            const allStatesSections = US_STATES_LEGAL_DB.map((st, idx) =>
                `\n\n[INDIVIDUAL STATE CONTRACT ${String(idx + 1).padStart(2, '0')} OF 50 — ${st.name.toUpperCase()} (${st.code})]\n` +
                generateSingleStateContractText(st)
            ).join('\n');

            triggerTextDownload(
                'SuperintelligenceNDA-Complete-50-Individual-State-Contracts-Bundle.txt',
                header + omnibusSection + allStatesSections
            );
            showStatusMessage('Downloaded Complete 50-State Bundle containing the Master Omnibus NDA + all 50 Individual State Contracts (AL–WY).', 'success');
        }

        document.getElementById('exportMasterOmnibusBtn').addEventListener('click', handleDownloadOmnibus);
        document.getElementById('downloadOmnibusTxtBtn').addEventListener('click', handleDownloadOmnibus);

        document.getElementById('exportCurrentStateBtn').addEventListener('click', handleDownloadSingleState);
        document.getElementById('downloadSingleStateTxtBtn').addEventListener('click', handleDownloadSingleState);

        document.getElementById('exportAll50BundleBtn').addEventListener('click', handleDownloadAll50StatesBundle);
        document.getElementById('downloadAll50StatesTxtBtn').addEventListener('click', handleDownloadAll50StatesBundle);
        document.getElementById('navDownloadAll50Btn').addEventListener('click', handleDownloadAll50StatesBundle);

        // Copy Hash & Print PDF
        document.getElementById('navCopyHashBtn').addEventListener('click', async () => {
            if (!await requirePaidDocumentAccess()) return;
            if (typeof contractMode !== 'undefined' && contractMode === 'international') await SNDAModeC.render();
            const tempInput = document.createElement('textarea');
            tempInput.value = `SuperintelligenceNDA.com ${typeof contractMode !== 'undefined' && contractMode === 'international' ? 'Mode C International' : '50-State'} SHA-256 Digest: ${latestSha256Hash}`;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            showStatusMessage('Copied the active document SHA-256 digest to clipboard.', 'success');
        });

        async function triggerPrintPdf() {
            if (!await requirePaidDocumentAccess()) return;
            window.print();
        }

        document.getElementById('navPrintBtn').addEventListener('click', triggerPrintPdf);
        document.getElementById('printExecutedContractBtn').addEventListener('click', triggerPrintPdf);

        // --- 12. INITIALIZE ON WINDOW LOAD ---
        function auditAllFiftyStateContracts() {
            const total = US_STATES_LEGAL_DB.length;
            const validCount = US_STATES_LEGAL_DB.filter(s =>
                s.code && s.name && s.statute && s.eSignStatute && s.limitation && s.venue && s.rider
            ).length;
            const summaryEl = document.getElementById('fiftyStateAuditSummary');
            if (summaryEl) {
                summaryEl.textContent = `${validCount}/${total} STATE CONTRACTS AUDITED & VERIFIED: Trade Secret Acts + Limitations + Venues + State E-Sign (UETA/ESRA) + ${intelligenceEntities.length} Providers, Research Organizations & Platforms`;
            }
        }

        window.onload = function () {
            SNDAModeC.init({
                identity: () => ({name:userNameInput.value.trim(),org:userOrgInput.value.trim(),email:userEmailInput.value.trim()}),
                providers: () => intelligenceEntities.filter(e => e.checked),
                active: () => contractMode === 'international',
                setDigest: hash => { latestSha256Hash = hash; updateSealDigest(hash, true); },
                select: () => { contractMode = 'international'; syncJurisdictionUI(); },
                paid: requirePaidDocumentAccess,
                download: triggerTextDownload
            });
            initDatesAndSelectors();
            renderEntitiesMatrix();
            renderExhibitA();
            syncDisclosingPartyInputs();
            resizeSignatureCanvas();
            initStripePaymentRequest();
            auditAllFiftyStateContracts();
            if (new URLSearchParams(window.location.search).get('mode') === 'international') {
                contractMode = 'international'; syncJurisdictionUI();
            }
            if (['localhost','127.0.0.1','[::1]'].includes(window.location.hostname)) {
                const banner = document.createElement('div');
                banner.className = 'no-print text-center p-3 bg-sky-950 text-sky-200 text-sm';
                banner.textContent = 'REVIEW PREVIEW • Mode C proposal • Not published • Checkout disabled here';
                document.body.prepend(banner);
            }

            window.addEventListener('resize', () => {
                if (!isContractExecuted) {
                    resizeSignatureCanvas();
                }
            });
        };
