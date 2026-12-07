// 🎯 CNT Prep Lecture — pink text = appeared on real exam (기출)
(function(){
const C="🎯 Prep Lecture 기출";
const T=[["True","참"],["False","거짓"]];
let n=0;
function Q(q,k,o,a,e,ek){n++;QUESTIONS.push({c:C,q:q,k:k,o:o,a:a,e:e,ek:ek,src:"Recall-Prep #"+n});}
Q("A patient faints during treatment. What should you do?","치료 중 환자가 실신했다. 올바른 조치는?",
[["Remove needles, lay patient flat with legs elevated","침 제거, 눕히고 다리 올리기"],["Sit the patient upright","환자를 똑바로 앉힌다"],["Leave needles in and give water","침 유지, 물 제공"],["Call 911 immediately and leave needles","즉시 911, 침 유지"]],0,
"Remove all needles, lay flat, elevate legs. First-time patients should be treated supine.","모든 침 제거 → 눕히고 다리 거상. 첫 내원 환자는 앙와위로 치료.");
Q("First-time acupuncture patients should preferably be treated lying down.","첫 치료 환자는 누운 자세로 치료하는 것이 좋다.",T,0,"Supine reduces fainting risk.","실신 예방 위해 누운 자세.");
Q("Which are signs of pneumothorax?","기흉의 증상은?",
[["Chest pain, cough, dyspnea, pallor","흉통, 기침, 호흡곤란, 창백"],["Fever and rash","발열, 발진"],["Bruising at needle site","자침부 멍"],["Itching","가려움"]],0,
"Chest pain, cough, dyspnea, pallor, possibly unconsciousness.","흉통·기침·호흡곤란·창백·의식소실.");
Q("Suspected pneumothorax: what is the correct action?","기흉 의심 시 올바른 조치는?",
[["Withdraw needles, call 911, keep patient lying comfortably","침 제거, 911 호출, 편안히 눕혀둠"],["Have patient walk it off","걷게 한다"],["Apply moxa to the chest","가슴에 뜸"],["Continue treatment","치료 계속"]],0,
"Withdraw needles, call 911, keep patient comfortable lying down.","침 제거 → 911 → 편안히 눕힘.");
Q("Which meridians have many arteries/major veins and bruise easily (pink item)?","동맥/큰 정맥이 많아 멍들기 쉬운 경락은? (강의 핑크)",
[["LU, ST, BL","폐경, 위경, 방광경"],["SJ, GB, LR","삼초, 담, 간경"],["HT, SI, KI","심, 소장, 신경"],["DU, REN only","독맥, 임맥만"]],0,
"Lecture listed LU, ST, BL (one more item uncertain in notes).","강의상 LU·ST·BL (나머지 1개 불확실 – 확인 필요).");
Q("Moxibustion requires good ventilation / air filtration.","뜸 시술 시 환기/공기 여과가 필요하다.",T,0,"Smoke — ventilate.","연기 → 환기 필수.");
Q("Before moxa or heat lamp, ask about neuropathy, especially in diabetic patients.","뜸·적외선 램프 전 신경병증(특히 당뇨) 여부를 물어야 한다.",T,0,"Reduced sensation → burn risk.","감각 저하 → 화상 위험.");
Q("First step for a moxa burn?","뜸 화상의 첫 조치는?",
[["Wash/cool with water","물로 씻기/식히기"],["Apply topical ointment first","연고 먼저 바르기"],["Pop the blister","물집 터뜨리기"],["Cover with tape","테이프로 덮기"]],0,
"Water first, then topical ointments.","먼저 물 → 그다음 연고.");
Q("Heat lamp caution is needed with which patients?","적외선 램프 사용 시 주의해야 할 환자는?",
[["Diabetes, chemotherapy, neuropathies","당뇨, 항암치료, 신경병증"],["Athletes","운동선수"],["Children only","어린이만"],["None","없음"]],0,"Diabetes, chemo, neuropathy.","당뇨·항암·신경병증.");
Q("Which area is contraindicated for electroacupuncture?","전침 금기 부위는?",
[["Anterior triangle of the neck (carotid sinus, vagus, laryngeal muscles)","목 전삼각 (경동맥동, 미주신경, 후두근)"],["Lower leg","하퇴"],["Forearm","전완"],["Scalp DU20-GB20","두피 DU20-GB20"]],0,
"Also posterior cervical area near brainstem.","후경부(뇌간 인접)도 금기.");
Q("Connecting electroacupuncture leads across the spine (e.g., bilateral BL15) is acceptable.","척추를 가로지르는 전침 연결(예: 양측 BL15)은 괜찮다.",T,1,"Do not cross the spine; across skull (DU20↔GB20) is OK.","척추 횡단 금지. 두개골(DU20↔GB20)은 가능.");
Q("Electroacupuncture connection across the skull (e.g., DU20 to GB20) is permitted.","두개골을 가로지르는 전침(DU20↔GB20)은 허용된다.",T,0,"Skull OK; spine and heart not.","두개 OK, 척추·심장 X.");
Q("Electroacupuncture is contraindicated in patients with:","전침 금기 환자는?",
[["Pacemaker or ICD","심박조율기/ICD"],["Knee pain","무릎 통증"],["Insomnia","불면"],["Headache","두통"]],0,"No pacemaker, ICD.","심박조율기·ICD 금기.");
Q("Which is a NORMAL response after cupping?","부항 후 정상 반응은?",
[["Petechiae, ecchymosis, swelling, hyperpigmentation","점상출혈, 반상출혈, 부종, 과색소"],["Blistering burns","화상 물집"],["Fever","발열"],["Infection","감염"]],0,"These are expected.","예상되는 정상 반응.");
Q("Chemotherapy patients: cupping should be avoided:","항암 환자 부항 금지 기간은?",
[["48 h before and 24 h after chemo","항암 48시간 전 ~ 24시간 후"],["1 week before","1주 전"],["Only on day of chemo","당일만"],["No restriction","제한 없음"]],0,"48h before / 24h after.","전 48h / 후 24h.");
Q("Wet cupping requires gloves and protective eyewear.","습부항 시 장갑과 보호안경이 필요하다.",T,0,"Blood splash risk.","혈액 튐 위험.");
Q("Which hand flora is reduced by handwashing?","손씻기로 감소하는 손 세균은?",
[["Transient flora","일시균"],["Resident flora","상주균"],["Both equally removed","둘 다 완전 제거"],["Neither","둘 다 아님"]],0,"Resident flora live deeper and are protective.","상주균은 깊은 표피층·보호적.");
Q("Before handwashing, which may stay on?","손씻기 전 착용해도 되는 것은?",
[["Plain wedding band","결혼반지(단순 밴드)"],["Artificial nails","인조손톱"],["Bracelet","팔찌"],["Watch","시계"]],0,"Remove accessories & fake nails; wedding band OK.","액세서리·인조손톱 제거, 결혼반지 OK.");
Q("Cups, dermarollers and gua sha tools must be:","부항컵·더마롤러·괄사 도구는?",
[["Disinfected","소독"],["Only clean","청결만"],["Always sterile single-use","항상 멸균 일회용"],["Rinsed in water","물 헹굼"]],0,"Disinfected items.","소독 대상.");
Q("'Sterile' means:","'멸균'의 의미는?",
[["No living material present","살아있는 미생물 전혀 없음"],["Transient pathogens absent","일시 병원체 없음"],["Visibly clean","눈에 보이게 깨끗"],["Wiped with alcohol","알코올로 닦음"]],0,"Clean = transient pathogens absent.","청결 = 일시 병원체 없음.");
Q("'Clean' means transient pathogens are not present.","'청결'은 일시적 병원체가 없는 상태다.",T,0,"Definition of clean.","청결의 정의.");
Q("Recommended skin prep alcohol concentration:","피부 소독 알코올 농도는?",
[["60–70%","60–70%"],["30%","30%"],["95–100%","95–100%"],["10%","10%"]],0,"60–70% alcohol.","60–70%.");
Q("Gloves are required when:","장갑 착용이 필요한 경우는?",
[["Blood exposure is expected","혈액 노출 예상 시"],["Always for every needle","모든 자침 시 항상"],["Never","불필요"],["Only for children","어린이만"]],0,"When blood expected.","혈액 예상 시.");
Q("Group acupuncture hand hygiene:","그룹 침 치료 시 손위생은?",
[["Soap & water first, sanitizer between patients, soap & water before next group","비누 시작, 환자 사이 손소독제, 다음 그룹 전 비누"],["Sanitizer only all day","하루 종일 소독제만"],["Wash only at end","끝에만 씻기"],["Gloves instead of washing","씻는 대신 장갑"]],0,"As stated.","위와 같음.");
Q("Standard practices are:","표준 지침(Standard practices)이란?",
[["Minimum required guidelines, often required by law","최소 요구 지침, 종종 법적 의무"],["Optional suggestions","선택적 권장"],["Maximum ideals","최고 이상"],["Only for hospitals","병원 전용"]],0,"Minimum, often legal.","최소 기준·법적.");
Q("Infection originating from within the patient's own body:","환자 자신의 몸에서 기원한 감염은?",
[["Autogenous","자가 감염"],["Cross infection","교차 감염"],["Nosocomial","병원 감염"],["Vector","매개체"]],0,"Cross = other person/environment; Nosocomial = healthcare setting.","교차=타인/환경, 병원감염=의료기관.");
Q("Infection acquired in a healthcare setting:","의료기관에서 획득한 감염은?",
[["Nosocomial","병원(원내) 감염"],["Autogenous","자가"],["Cross","교차"],["Congenital","선천"]],0,"Nosocomial.","원내 감염.");
Q("Most common chronic bloodborne infection in the US:","미국에서 가장 흔한 만성 혈액매개 감염은?",
[["Hepatitis C","C형 간염"],["HIV","HIV"],["Hepatitis A","A형 간염"],["Syphilis","매독"]],0,"HCV.","HCV.");
Q("Approximately what fraction of people carry Staph aureus?","황색포도상구균 보균자 비율은?",
[["1 in 3","3명 중 1명"],["1 in 100","100명 중 1명"],["All","전부"],["1 in 1000","1000명 중 1명"]],0,"1 in 3; pus + redness.","1/3, 고름+발적.");
Q("MRSA can survive on surfaces for about:","MRSA의 표면 생존 기간은?",
[["90 days","90일"],["1 hour","1시간"],["1 day","1일"],["Never survives","생존 불가"]],0,"Healthcare-acquired; 90 days.","90일.");
Q("TB treatment typically lasts about:","결핵 치료 기간은?",
[["9 months","9개월"],["2 weeks","2주"],["12 weeks","12주"],["5 years","5년"]],0,"Airborne; incubation ~12 weeks; treatment 9 months.","공기전파, 잠복 12주, 치료 9개월.");
Q("MOTT (non-TB mycobacteria) outbreaks linked to acupuncture occurred notably in:","침 관련 MOTT 대규모 발생 국가는?",
[["Canada and Korea","캐나다와 한국"],["Brazil and Peru","브라질, 페루"],["Australia","호주"],["Antarctica","남극"]],0,"Canada and Korea.","캐나다·한국.");
Q("C. difficile spores: which hand hygiene is required?","C. diff 포자에 필요한 손위생은?",
[["Soap and water","비누와 물"],["Alcohol sanitizer","알코올 소독제"],["Drying only","건조만"],["None","없음"]],0,"Spores resist alcohol and drying; survive months.","포자는 알코올·건조 저항.");
Q("COVID-19 infectious period:","코로나19 전염 기간은?",
[["2 days before symptoms to 10–14 days after onset","증상 2일 전 ~ 발병 후 10–14일"],["Only with fever","발열 시만"],["1 day after onset","발병 후 1일"],["30 days before symptoms","증상 30일 전"]],0,"As stated.","위와 같음.");
Q("A practitioner with HBV or HIV can never practice acupuncture.","HBV/HIV 감염 시술자는 절대 진료할 수 없다.",T,1,"Can return after board review and approval.","심의 승인 후 복귀 가능.");
Q("Practitioners should not treat patients when they have fever or productive cough.","발열이나 가래 기침이 있으면 진료하지 말아야 한다.",T,0,"Also yearly physical & TB test.","매년 건강검진·TB 검사.");
Q("Cups contaminated with blood (wet cupping) must be disinfected with:","혈액 오염 부항컵 소독은?",
[["High-level FDA-approved disinfectant","고수준 FDA 승인 소독제"],["Low-level disinfectant","저수준 소독제"],["Soap only","비누만"],["Water rinse","물 헹굼"]],0,"High-level (2–10 min) then air dry, autoclave, or discard in biohazard bag.","고수준 → 건조/고압멸균/폐기.");
Q("A cotton ball with a drop of blood goes in:","피 한 방울 묻은 솜은?",
[["Ordinary trash","일반 쓰레기"],["Sharps container","샤프스 용기"],["Red biohazard bag always","항상 적색 의료폐기물"],["Autoclave","고압멸균"]],0,"Unless blood can be squeezed out.","피를 짤 수 있을 정도가 아니면 일반 쓰레기.");
Q("A critical clinic requirement: a sink with hot and cold running water in or near treatment rooms.","필수: 치료실 안이나 근처에 냉온수 세면대.",T,0,"Critical requirement.","필수 요건.");
Q("General surfaces in the clinic should be cleaned:","일반 표면 청소 주기는?",
[["Daily","매일"],["Weekly","매주"],["Monthly","매월"],["Only when visibly dirty","눈에 띄게 더러울 때만"]],0,"Daily.","매일.");
Q("OSHA: who must pay for HBV vaccination of at-risk employees?","OSHA: 위험 직원의 B형간염 백신 비용 부담자는?",
[["Employer","고용주"],["Employee","직원"],["Insurance only","보험만"],["State","주정부"]],0,"Employer offers & pays.","고용주가 제공·부담.");
Q("OSHA training must occur before exposure and annually, with records kept.","OSHA 교육은 노출 전 및 매년 실시, 기록 보관.",T,0,"Written plan required.","서면 계획 필수.");
Q("Medical records of exposed employees must be kept for:","노출 직원 의료기록 보관 기간은?",
[["Duration of employment + 30 years","재직기간 + 30년"],["3 years","3년"],["5 years","5년"],["Until termination","퇴사 시까지"]],0,"Employment + 30 years.","재직 + 30년.");
Q("HIPAA 'TPO' stands for:","HIPAA 'TPO'의 의미는?",
[["Treatment, Payment, Operations","치료, 지불, 운영"],["Time, Place, Occasion","시간, 장소, 상황"],["Test, Prevent, Observe","검사, 예방, 관찰"],["Therapy, Privacy, Oversight","요법, 사생활, 감독"]],0,"TPO.","TPO.");
Q("Which is NOT one of the 5 required elements of informed consent?","사전동의 5요소가 아닌 것은?",
[["Practitioner's fee schedule","시술자 요금표"],["Diagnosis","진단"],["Probable risks","예상 위험"],["Prognosis without treatment","치료 안 할 때 예후"]],0,"5: diagnosis, nature/purpose, risks, alternatives, prognosis without treatment.","진단·목적·위험·대안·무치료 예후.");
})();
