const topics = [
  {
    id: "foundations", title: "Foundations of Medicine", icon: "✚", stage: "Year 1", category: "Foundations",
    description: "The language, methods, and core ideas that connect the basic and clinical sciences",
    terms: [["Homeostasis", "Maintenance of a stable internal environment despite external change."], ["Sensitivity & specificity", "Measures of a test's performance among people with and without a condition."], ["Evidence-based medicine", "Using best available evidence alongside clinical expertise and patient values."]],
    purpose: "Build a reliable framework for clinical reasoning, medical terminology, research literacy, and patient-centered care.",
    know: ["Distinguish screening from diagnostic testing and interpret pre-test probability.", "Use sensitivity, specificity, and predictive values in context; predictive values change with prevalence.", "Frame a focused clinical question and identify study designs suited to it.", "Use SI units and common medical prefixes consistently."],
    fact: "The word 'doctor' comes from the Latin docere, meaning 'to teach'—a role that still matters in every patient encounter.",
    visual: ["Observe", "Ask", "Hypothesize", "Test", "Reflect"], visualNote: "A simple loop for clinical reasoning",
    quiz: [
      {level:"Easy",q:"Which term describes maintaining a relatively stable internal environment?",opts:["Homeostasis","Apoptosis","Metaplasia","Osmosis"],a:0,why:"Homeostasis is the regulation of internal conditions within a range compatible with normal function."},
      {level:"Med",q:"A screening test has high sensitivity. What is its main strength?",opts:["A negative result helps rule out disease","A positive result confirms disease","It is unaffected by prevalence","It has no false positives"],a:0,why:"Sensitive tests have few false negatives; a negative result can help rule out disease (SnNout), interpreted in context."},
      {level:"Hard",q:"A positive test is more likely to represent true disease when which factor increases?",opts:["Prevalence in the tested population","False-positive rate","Number of healthy people tested","Test cost"],a:0,why:"Positive predictive value generally rises as disease prevalence (pre-test probability) increases."},
      {level:"Hell",q:"A test has 90% sensitivity and 90% specificity. Disease prevalence is 1%. Approximately what is the PPV?",opts:["About 8%","About 50%","About 90%","About 99%"],a:0,why:"Among 10,000 people, about 90 true positives and 990 false positives are expected: PPV ≈ 90/1080, or 8.3%."}
    ]
  },
  {
    id:"anatomy", title:"Anatomy & Histology", icon:"◉", stage:"Year 1", category:"Basic sciences",
    description:"Structure from cells and tissues to organs, regions, and clinical relationships.",
    terms:[["Epithelium","Tissue that covers surfaces, lines cavities, and forms glands."],["Fascia","Connective tissue layers that surround, support, and separate structures."],["Dermatome","Skin area supplied predominantly by sensory fibers from one spinal nerve root."]],
    purpose:"Understand normal structure and spatial relationships to recognize injury, disease, and findings on examination or imaging.",
    know:["Relate a nerve lesion to motor, sensory, and reflex findings.", "Know the major tissue types and how epithelial structure reflects function.", "Use anatomical planes, directional terms, and surface landmarks precisely.", "Connect blood supply and lymphatic drainage to common clinical presentations."],
    fact:"The recurrent laryngeal nerves loop beneath major arteries; the left loops under the aortic arch, giving it a longer course through the chest.",
    visual:["Cell","Tissue","Organ","System","Organism"],visualNote:"How structure is organized",
    quiz:[
      {level:"Easy",q:"Which tissue type lines many body surfaces and cavities?",opts:["Epithelial tissue","Nervous tissue","Skeletal muscle","Cartilage"],a:0,why:"Epithelia cover surfaces, line cavities, and form glands."},
      {level:"Med",q:"A lesion affecting the radial nerve in the spiral groove most directly weakens which action?",opts:["Wrist extension","Thumb opposition","Elbow flexion","Finger abduction"],a:0,why:"The radial nerve supplies wrist and finger extensors; lesion findings depend on the exact level."},
      {level:"Hard",q:"A patient has loss of pinprick sensation over the lateral forearm. Which root is most associated with this dermatome?",opts:["C6","C8","T4","L5"],a:0,why:"The lateral forearm is commonly associated with the C6 dermatome; dermatomal maps have some overlap."},
      {level:"Hell",q:"A penetrating injury just inferior to the inguinal ligament enters the femoral triangle. Which structure is most lateral?",opts:["Femoral nerve","Femoral artery","Femoral vein","Femoral canal"],a:0,why:"From lateral to medial, the classic arrangement is nerve, artery, vein, and lymphatics/canal (NAVEL)."}
    ]
  },
  {
    id:"physiology",title:"Physiology",icon:"⌁",stage:"Year 1–2",category:"Basic sciences",
    description:"The mechanisms that keep cells, organs, and whole-body systems functioning.",
    terms:[["Negative feedback","A response that opposes a change and moves a regulated variable toward its set range."],["Action potential","A rapid, transient change in membrane potential that propagates along excitable cells."],["Starling forces","Hydrostatic and oncotic pressures that influence fluid movement across capillaries."]],
    purpose:"Explain how normal systems work and predict how they adapt—or fail—in illness.",
    know:["Trace cardiac output, blood pressure, and vascular resistance relationships.", "Explain ventilation-perfusion matching and oxygen transport.", "Understand renal filtration, tubular handling, and acid-base regulation.", "Use feedback loops to predict endocrine responses."],
    fact:"At rest, the kidneys receive roughly one fifth of cardiac output, despite making up only a small fraction of body mass.",
    visual:["Stimulus","Sensor","Control center","Response"],visualNote:"Negative feedback brings a variable back toward its range",
    quiz:[
      {level:"Easy",q:"Negative feedback generally acts to do what?",opts:["Oppose the initial change","Amplify the initial change","Stop all cell signaling","Increase every variable"],a:0,why:"Negative feedback counteracts a deviation and helps stabilize a regulated variable."},
      {level:"Med",q:"If heart rate is 70/min and stroke volume is 70 mL/beat, cardiac output is approximately:",opts:["4.9 L/min","0.1 L/min","49 L/min","140 L/min"],a:0,why:"Cardiac output = heart rate × stroke volume = 4,900 mL/min, or 4.9 L/min."},
      {level:"Hard",q:"In a healthy person, an acute rise in arterial CO₂ most directly stimulates which response?",opts:["Increased ventilation","Decreased ventilation","Reduced hydrogen ion production","Complete suppression of chemoreceptors"],a:0,why:"Increased CO₂ and the associated rise in hydrogen ions stimulate ventilation through central and peripheral chemoreceptor pathways."},
      {level:"Hell",q:"If the radius of a rigid tube is halved, Poiseuille's law predicts resistance will change by approximately:",opts:["Increase 16-fold","Increase 2-fold","Decrease 4-fold","Remain unchanged"],a:0,why:"For laminar flow in an ideal tube, resistance is inversely proportional to the fourth power of radius: 2⁴ = 16. Real vessels also actively change tone."}
    ]
  },
  {
    id:"biochem",title:"Biochemistry & Genetics",icon:"⌬",stage:"Year 1–2",category:"Basic sciences",
    description:"Molecular pathways, metabolism, inheritance, and the logic of cellular life.",
    terms:[["Allosteric regulation","Modulation of a protein's activity by binding at a site other than its active site."],["Penetrance","Proportion of people with a genotype who express the associated phenotype."],["Rate-limiting step","A regulated, relatively slow step that controls pathway flux."]],
    purpose:"Connect genes and molecules to physiology, inherited disease, nutrition, and therapeutics.",
    know:["Recognize key steps in glycolysis, gluconeogenesis, and oxidative phosphorylation.", "Use inheritance patterns and pedigrees to reason about genetic risk.", "Relate enzyme defects to substrate accumulation and product deficiency.", "Interpret common laboratory methods and variants carefully."],
    fact:"Mitochondrial DNA is usually inherited from the mother, but mitochondrial disorders can affect people of any sex.",
    visual:["Nutrients","Acetyl-CoA","TCA cycle","ETC","ATP"],visualNote:"A simplified route from fuel to usable energy",
    quiz:[
      {level:"Easy",q:"Where does glycolysis take place?",opts:["Cytosol","Mitochondrial matrix only","Nucleus","Lysosome"],a:0,why:"Glycolysis takes place in the cytosol."},
      {level:"Med",q:"Two unaffected parents have a child with an autosomal recessive condition. What is the usual genotype of each parent?",opts:["Heterozygous carrier","Homozygous affected","Hemizygous","Both have a dominant pathogenic variant"],a:0,why:"For a typical autosomal recessive condition, each unaffected parent is a heterozygous carrier."},
      {level:"Hard",q:"A defect in the electron transport chain most directly impairs which process?",opts:["Oxidative phosphorylation","DNA transcription","Glycogen breakdown in cytosol","Peptide bond formation"],a:0,why:"The electron transport chain establishes the proton gradient used by ATP synthase for oxidative phosphorylation."},
      {level:"Hell",q:"A variant has 80% penetrance. Among 100 people carrying it, approximately how many are expected to show the associated phenotype?",opts:["80","20","50","100"],a:0,why:"Penetrance is the proportion of genotype carriers who express the phenotype; 80% of 100 is about 80."}
    ]
  },
  {
    id:"micro",title:"Microbiology & Immunology",icon:"❋",stage:"Year 2",category:"Basic sciences",
    description:"Pathogens, host defenses, vaccines, and the principles of infection control.",
    terms:[["Innate immunity","Rapid, broadly targeted defense using barriers, cells, and soluble mediators."],["Antigen presentation","Display of peptide fragments on MHC molecules for T-cell recognition."],["Opportunistic infection","Infection that occurs more readily when host defenses are impaired or disrupted."]],
    purpose:"Identify likely pathogens, understand host responses, and apply prevention and antimicrobial principles.",
    know:["Compare bacterial, viral, fungal, and parasitic structures and replication.", "Relate MHC I and II presentation to CD8+ and CD4+ T-cell responses.", "Use exposure, host factors, and syndrome to guide a differential—not a single clue alone.", "Apply vaccination, isolation, and antimicrobial stewardship principles."],
    fact:"The human microbiome includes communities of microbes that can support functions such as digestion and colonization resistance.",
    visual:["Barrier","Innate sensing","Antigen display","Adaptive response"],visualNote:"A simplified host-defense sequence",
    quiz:[
      {level:"Easy",q:"Which cells are central to antibody production?",opts:["B lymphocytes / plasma cells","Neutrophils only","Erythrocytes","Platelets"],a:0,why:"Activated B cells can differentiate into plasma cells that secrete antibodies."},
      {level:"Med",q:"MHC class I most commonly presents intracellular peptides to:",opts:["CD8+ T cells","CD4+ T cells","B cells only","Eosinophils"],a:0,why:"MHC I presents endogenous peptides to CD8+ cytotoxic T cells."},
      {level:"Hard",q:"Which is an important principle of antimicrobial stewardship?",opts:["Use the narrowest effective agent when appropriate","Treat every viral infection with antibiotics","Continue antibiotics indefinitely","Ignore local resistance patterns"],a:0,why:"Stewardship promotes appropriate selection, dose, and duration, including narrowing therapy when supported."},
      {level:"Hell",q:"A patient with advanced T-cell immunodeficiency develops an opportunistic infection. Which immune function is most directly compromised?",opts:["Cell-mediated immune coordination and effector responses","Hemoglobin synthesis","Platelet adhesion","Complement-independent clot formation"],a:0,why:"T cells coordinate adaptive cellular immunity and help activate other immune effectors; the exact infection risk depends on the defect."}
    ]
  },
  {
    id:"pathology",title:"Pathology",icon:"◌",stage:"Year 2",category:"Basic sciences",
    description:"The mechanisms and manifestations of disease, from cellular injury to organ failure.",
    terms:[["Necrosis","Cell death associated with membrane damage and often inflammation."],["Metaplasia","Reversible replacement of one differentiated cell type by another better suited to stress."],["Dysplasia","Disordered cellular growth and maturation; significance depends on tissue and context."]],
    purpose:"Translate mechanisms of injury and disease into patterns seen in specimens, labs, and patients.",
    know:["Distinguish reversible injury, apoptosis, and necrosis.", "Understand acute and chronic inflammation, repair, and fibrosis.", "Relate tumor behavior to differentiation, invasion, and metastasis.", "Interpret pathology in clinical context and avoid treating a pattern as a diagnosis by itself."],
    fact:"A granuloma is an organized collection of activated macrophages; it is a pattern of inflammation, not a diagnosis unique to one disease.",
    visual:["Cell stress","Adaptation","Injury","Cell death / repair"],visualNote:"A broad overview of cellular responses to stress",
    quiz:[
      {level:"Easy",q:"Which describes metaplasia?",opts:["One mature cell type is replaced by another","Cells become malignant by definition","All cells undergo apoptosis","A tumor spreads to a distant organ"],a:0,why:"Metaplasia is a change from one differentiated cell type to another, often in response to chronic stress."},
      {level:"Med",q:"Which finding is most characteristic of acute inflammation?",opts:["Neutrophil predominance","Fibrosis only","No vascular change","Long-standing lymphocyte-only infiltrate"],a:0,why:"Neutrophils are typical early responders in many forms of acute inflammation."},
      {level:"Hard",q:"Which feature distinguishes carcinoma in situ from invasive carcinoma?",opts:["Basement membrane remains intact in situ","In situ disease has distant metastases","In situ lesions are always benign","Invasive carcinoma remains inside the epithelium"],a:0,why:"Carcinoma in situ has malignant cytologic features without invasion through the basement membrane."},
      {level:"Hell",q:"Which pairing best describes a classic feature of apoptosis?",opts:["Caspase activation with relatively preserved membrane integrity early on","Cell swelling with widespread membrane rupture as the defining feature","Always accompanied by intense neutrophilic inflammation","Unregulated ATP-independent digestion only"],a:0,why:"Apoptosis is a regulated, caspase-mediated process; membrane integrity is relatively preserved early, limiting inflammation."}
    ]
  },
  {
    id:"pharm",title:"Pharmacology",icon:"⬡",stage:"Year 2–3",category:"Clinical sciences",
    description:"How medicines work, how the body handles them, and how to use them safely.",
    terms:[["Agonist","Ligand that binds and activates a receptor."],["Therapeutic index","A comparison of toxic and effective dose ranges; interpretation varies by context."],["First-pass effect","Presystemic metabolism that reduces the amount of an oral drug reaching circulation."]],
    purpose:"Choose and use therapies thoughtfully by connecting mechanism, benefit, risk, and patient context.",
    know:["Distinguish pharmacokinetics (what the body does to a drug) from pharmacodynamics (what a drug does to the body).", "Understand half-life, steady state, clearance, and loading versus maintenance dosing.", "Review interactions, contraindications, monitoring, and adverse effects before prescribing.", "Use generic names and patient-specific factors such as renal function and pregnancy status."],
    fact:"A drug's half-life helps estimate the time to steady state; with constant dosing, this is commonly about four to five half-lives.",
    visual:["Absorption","Distribution","Metabolism","Excretion"],visualNote:"ADME: a useful pharmacokinetics framework",
    quiz:[
      {level:"Easy",q:"What does pharmacokinetics describe?",opts:["What the body does to a drug","What a drug does to the body","Only drug allergies","How a diagnosis is made"],a:0,why:"Pharmacokinetics covers absorption, distribution, metabolism, and excretion."},
      {level:"Med",q:"A competitive antagonist is added to a reversible agonist. In a simple receptor model, what usually happens to the agonist dose-response curve?",opts:["Rightward shift that can be overcome by more agonist","Irreversible loss of all receptors","Leftward shift with greater potency","No possible change"],a:0,why:"A reversible competitive antagonist typically increases the agonist concentration needed for a given effect; maximal response can often be reached with more agonist."},
      {level:"Hard",q:"With first-order elimination, a constant fraction of a drug is eliminated per unit time. What happens to its half-life as concentration changes?",opts:["It remains approximately constant","It doubles with every dose","It becomes zero at steady state","It depends only on absorption"],a:0,why:"In first-order kinetics, the fraction eliminated per unit time is constant, so half-life is generally concentration-independent."},
      {level:"Hell",q:"A renally cleared drug has a narrow therapeutic window. A substantial fall in renal function should prompt which general consideration?",opts:["Reassess dose or interval and monitor for toxicity","Automatically double the dose","Ignore renal function if the dose is oral","Stop monitoring because clearance is predictable"],a:0,why:"Reduced renal clearance can increase exposure. Dose adjustment and monitoring should follow drug-specific guidance and clinical context."}
    ]
  },
  {
    id:"medicine",title:"Internal Medicine",icon:"♡",stage:"Clinical years",category:"Clinical sciences",
    description:"A system-based clinical approach to common and complex adult disease.",
    terms:[["Differential diagnosis","A prioritized set of plausible explanations for a patient's findings."],["Sensitivity","Proportion of people with a condition who test positive."],["Acute kidney injury","A clinical syndrome of abrupt reduction in kidney function, assessed using accepted criteria."]],
    purpose:"Bring foundational science, history, examination, and investigations together for safe adult medical care.",
    know:["Build problem representations and prioritize dangerous, likely, and treatable causes.", "Recognize common presentations in cardiology, respiratory, renal, GI, endocrine, and hematology.", "Interpret ECGs and common laboratory patterns systematically.", "Escalate urgent illness and use current local guidelines for management."],
    fact:"A good one-sentence problem representation can make a long history easier to reason through by highlighting only discriminating features.",
    visual:["Chief concern","Problem representation","Ranked differential","Targeted tests"],visualNote:"A practical diagnostic reasoning path",
    quiz:[
      {level:"Easy",q:"What is the first step in a focused clinical assessment?",opts:["Clarify the presenting concern and assess immediate stability","Order every available test","Choose a final diagnosis immediately","Begin treatment without examining the patient"],a:0,why:"Start by understanding the concern and recognizing instability that requires immediate action."},
      {level:"Med",q:"Which finding is most concerning for possible acute coronary syndrome and warrants urgent assessment?",opts:["New chest pressure with diaphoresis","A stable chronic mole","Mild seasonal sneezing","A healed ankle sprain"],a:0,why:"New chest pressure with diaphoresis can signal a time-sensitive cardiac emergency; local emergency pathways should be followed."},
      {level:"Hard",q:"In acid-base interpretation, a primary metabolic acidosis is characterized by which initial pattern?",opts:["Low bicarbonate with reduced pH","High bicarbonate with reduced pH","Low CO₂ with increased pH","High CO₂ with increased pH"],a:0,why:"A primary metabolic acidosis lowers bicarbonate and, when uncompensated, lowers pH."},
      {level:"Hell",q:"A patient has hypotension, altered mentation, and signs of poor perfusion. What is the best general priority?",opts:["Immediate stabilization and urgent evaluation of cause","Wait for a complete outpatient workup","Focus only on long-term risk counseling","Delay escalation until all tests return"],a:0,why:"This may represent shock or another emergency. Immediate stabilization and urgent cause-directed assessment take priority; follow local protocols."}
    ]
  },
  {
    id:"surgery",title:"Surgery & Emergency Care",icon:"＋",stage:"Clinical years",category:"Clinical sciences",
    description:"Perioperative principles, surgical presentations, trauma, and urgent stabilization.",
    terms:[["Asepsis","Practices that prevent contamination by pathogenic microorganisms."],["Triage","Prioritization of patients according to urgency and available resources."],["Informed consent","A voluntary decision made with adequate understanding of material options, risks, and benefits."]],
    purpose:"Recognize urgent surgical disease, understand perioperative care, and communicate safely across teams.",
    know:["Prioritize airway, breathing, circulation, disability, and exposure in initial trauma assessment.", "Recognize acute abdomen, obstruction, bleeding, sepsis, and post-operative complications.", "Understand wound healing, fluid principles, and basic perioperative risk.", "Use local protocols and call for senior or emergency help early when needed."],
    fact:"The surgical safety checklist is designed to improve team communication at critical moments—not to replace clinical judgment.",
    visual:["Recognize","Stabilize","Investigate","Treat / refer"],visualNote:"A high-level emergency-care sequence",
    quiz:[
      {level:"Easy",q:"In the primary trauma survey, what does the 'A' in ABCDE represent?",opts:["Airway with cervical spine considerations","Analgesia","Antibiotics","Abdomen"],a:0,why:"The primary survey begins with airway assessment while protecting the cervical spine when indicated."},
      {level:"Med",q:"Which finding after surgery should raise concern for possible wound infection?",opts:["Increasing erythema, pain, and purulent drainage","A clean, dry incision with improving pain","A mature, closed scar","Mild bruising that is resolving"],a:0,why:"Increasing redness, pain, warmth, or purulent drainage can indicate infection and merits clinical assessment."},
      {level:"Hard",q:"A patient with suspected bowel obstruction develops peritonism and hemodynamic instability. What is the safest next general action?",opts:["Urgent resuscitation and surgical evaluation","Routine outpatient follow-up","Oral laxatives and discharge","Delay escalation for elective imaging"],a:0,why:"Peritonism and instability are red flags for a surgical emergency; urgent stabilization and surgical involvement are appropriate."},
      {level:"Hell",q:"Which statement about informed consent is most accurate?",opts:["It is an ongoing communication process supporting a voluntary, informed decision","A signed form alone guarantees valid consent","It can be obtained from any nearby person","It is unnecessary when a patient has questions"],a:0,why:"Consent is a communication process involving capacity, relevant information, understanding, and voluntariness; documentation supports but does not replace it."}
    ]
  },
  {
    id:"obpeds",title:"Obstetrics, Gynecology & Pediatrics",icon:"♧",stage:"Clinical years",category:"Clinical sciences",
    description:"Health across pregnancy, reproductive life, infancy, childhood, and adolescence.",
    terms:[["Gestational age","Duration of pregnancy measured from the first day of the last menstrual period by convention."],["Growth chart","A tool to track a child's growth relative to a reference population over time."],["Apgar score","A structured description of a newborn's condition at defined times after birth."]],
    purpose:"Apply age- and stage-aware clinical reasoning to reproductive, pregnancy, newborn, and child health.",
    know:["Review normal pregnancy physiology and recognize urgent maternal warning signs.", "Use age-appropriate pediatric vitals, development, and medication safety.", "Assess growth as a trajectory rather than a single measurement.", "Practice respectful, confidential, trauma-informed reproductive and adolescent care."],
    fact:"A child's growth pattern over time is often more informative than any single point on a growth chart.",
    visual:["Preconception","Pregnancy","Birth","Newborn","Childhood"],visualNote:"A life-course view of care",
    quiz:[
      {level:"Easy",q:"What is the best general way to interpret a child's growth chart?",opts:["Look at the pattern over time and the clinical context","Use one percentile as a diagnosis","Ignore prior measurements","Compare only with adult values"],a:0,why:"Growth is interpreted as a trajectory alongside family, developmental, and clinical context."},
      {level:"Med",q:"Which is a general warning sign in pregnancy that merits prompt clinical assessment?",opts:["Severe headache with visual symptoms","Mild hunger before lunch","A resolved minor bruise","An unchanged shoe size"],a:0,why:"Severe headache and visual symptoms can signal a serious pregnancy complication and require prompt assessment."},
      {level:"Hard",q:"The Apgar score is primarily used to:",opts:["Describe a newborn's status at specified times after birth","Predict every long-term developmental outcome","Replace immediate newborn assessment","Determine gestational age"],a:0,why:"Apgar describes selected signs at defined times after birth; it is not a stand-alone predictor of an individual child's long-term outcome."},
      {level:"Hell",q:"Which principle is most important when considering medication dosing in a child?",opts:["Use an appropriate weight-based or age-specific reference and verify maximum doses","Assume half the adult dose is always correct","Use the same dose for every child","Ignore formulation concentration"],a:0,why:"Pediatric dosing depends on the medicine, weight or age, formulation, organ function, and maximum dose; calculations should be independently checked."}
    ]
  },
  {
    id:"neuropsych",title:"Neurology & Psychiatry",icon:"☼",stage:"Clinical years",category:"Clinical sciences",
    description:"Nervous system localization, cognition, behavior, and mental health care.",
    terms:[["Localization","Using the pattern of neurologic findings to identify the likely level of a lesion."],["Delirium","An acute, fluctuating disturbance in attention and awareness with an underlying cause to evaluate."],["Affect","Observable expression of emotion during an encounter."]],
    purpose:"Recognize neurologic emergencies, localize lesions, and assess mental health with compassion and rigor.",
    know:["Localize neurologic deficits before narrowing etiology.", "Recognize stroke, seizure, meningitis, spinal cord compression, and other emergencies.", "Screen for safety, substance use, mood, cognition, and relevant medical causes.", "Use non-stigmatizing language and shared decisions in mental health care."],
    fact:"Delirium often fluctuates over hours; collateral history can be essential for identifying the change from baseline.",
    visual:["Symptoms","Examination","Localize","Likely causes"],visualNote:"A structured neurologic reasoning approach",
    quiz:[
      {level:"Easy",q:"Which feature is central to delirium?",opts:["Acute disturbance in attention and awareness","A stable lifelong trait","Isolated chronic joint pain","A fixed skin lesion"],a:0,why:"Delirium is an acute, often fluctuating disturbance in attention and awareness; causes should be sought."},
      {level:"Med",q:"Sudden facial droop and unilateral arm weakness should prompt concern for:",opts:["Stroke","Seasonal allergy","Chronic tendinopathy","Simple myopia"],a:0,why:"Sudden focal neurologic deficits are a stroke emergency; activate local emergency pathways."},
      {level:"Hard",q:"A lesion of the dominant inferior frontal gyrus classically impairs:",opts:["Speech production","Primary vision in both eyes","Hearing in one ear only","Pupillary constriction"],a:0,why:"The dominant inferior frontal region is associated with expressive language; real presentations vary by lesion extent."},
      {level:"Hell",q:"Which approach is most appropriate when assessing possible suicide risk?",opts:["Ask directly, assess intent, plan, means, protective factors, and immediate safety","Avoid asking because it introduces the idea","Use a screening score as the only assessment","Assume risk is absent if the patient smiles"],a:0,why:"Direct, compassionate assessment and immediate safety planning are important; use local protocols and urgent support when risk is imminent."}
    ]
  },
  {
    id:"publichealth",title:"Public Health, Ethics & Research",icon:"◎",stage:"Year 1–Review",category:"Foundations",
    description:"Prevention, population health, clinical ethics, and evidence appraisal.",
    terms:[["Incidence","Number of new cases in a population at risk over a defined period."],["Prevalence","Proportion of a population with a condition at a particular time or over a period."],["Confounding","Mixing of effects when a third factor is associated with both exposure and outcome."]],
    purpose:"Improve care beyond the individual encounter through prevention, ethical practice, and evidence-informed decisions.",
    know:["Distinguish incidence from prevalence and relative from absolute risk.", "Recognize bias, confounding, and limits of observational studies.", "Apply respect for autonomy, beneficence, nonmaleficence, and justice with context.", "Consider social determinants, prevention, screening benefits, and potential harms."],
    fact:"A relative risk reduction can sound large while the absolute benefit is small; both are needed for informed decisions.",
    visual:["Population","Exposure","Outcome","Measure","Action"],visualNote:"A simplified public-health inquiry",
    quiz:[
      {level:"Easy",q:"Incidence measures:",opts:["New cases over a defined period","All existing cases at one moment only","Severity in one patient","Test specificity"],a:0,why:"Incidence counts new cases among a population at risk over a specified period."},
      {level:"Med",q:"Which ethical principle is most directly related to respecting a capable patient's informed choice?",opts:["Autonomy","Beneficence","Justice","Fidelity only"],a:0,why:"Respect for autonomy includes supporting informed, voluntary choices by patients with decision-making capacity."},
      {level:"Hard",q:"A confounder is generally associated with:",opts:["Both the exposure and outcome, distorting their apparent relationship","Neither exposure nor outcome","Only the study title","Random measurement error only"],a:0,why:"Confounding can distort an exposure-outcome association when a third factor relates to both and is not appropriately addressed."},
      {level:"Hell",q:"A treatment changes an outcome from 10% to 8%. What is the absolute risk reduction?",opts:["2 percentage points","20 percentage points","2% relative reduction","10 percentage points"],a:0,why:"Absolute risk reduction is 10% − 8% = 2 percentage points. The relative risk reduction is 20%."}
    ]
  }
];
const additionalTopics = [
  {
    id:"cardiology",title:"Cardiovascular Medicine",icon:"♥",stage:"Clinical years",category:"Clinical sciences",
    description:"Cardiac structure, hemodynamics, ECG reasoning, and common cardiovascular disease.",
    terms:[["Preload","Ventricular wall stress at end-diastole, related to filling and chamber conditions."],["Afterload","Resistance or wall stress against which a ventricle ejects."],["Ejection fraction","Fraction of end-diastolic ventricular volume ejected per beat; it does not alone describe all cardiac function."]],
    purpose:"Connect cardiovascular physiology to symptoms, examination, ECGs, imaging, and safe clinical assessment.",
    know:["Approach chest pain, dyspnea, syncope, palpitations, and edema with urgent causes in mind.", "Interpret ECGs systematically: rate, rhythm, axis, intervals, and morphology.", "Relate murmurs to timing, location, radiation, and hemodynamic changes.", "Review ischemic heart disease, heart failure, arrhythmias, valve disease, and hypertension using current guidance."],
    fact:"The first heart sound is associated mainly with closure of the mitral and tricuspid valves; the second with closure of the aortic and pulmonic valves.",
    visual:["Electrical activation","Contraction","Forward flow","Tissue perfusion"],visualNote:"Electrical activity coordinates the cardiac cycle",
    modules:[{title:"Ischemia & acute chest pain",points:["Compare stable symptoms with possible acute coronary syndrome; use history, ECG, biomarkers, and risk context.","Recognize that a normal initial ECG does not by itself exclude an evolving emergency.","Review prevention, risk factors, and the difference between relative and absolute risk."]},{title:"Heart failure & hemodynamics",points:["Distinguish reduced and preserved ejection fraction while assessing congestion and perfusion.","Connect preload, afterload, contractility, and heart rate to cardiac output.","Review causes of edema and dyspnea across cardiac, renal, hepatic, and pulmonary systems."]},{title:"Rhythm, valves & vascular disease",points:["Use a consistent rhythm and ECG interpretation sequence; assess instability first.","Relate murmur timing and radiation to likely valve lesions and confirm with appropriate imaging.","Review hypertension, peripheral vascular disease, and stroke-risk assessment in clinical context."]}],
    quiz:[
      {level:"Easy",q:"Which valves are primarily associated with the first heart sound (S1)?",opts:["Mitral and tricuspid","Aortic and pulmonic","Aortic and mitral","Tricuspid and pulmonic"],a:0,why:"S1 is mainly associated with closure of the atrioventricular valves, mitral and tricuspid."},
      {level:"Med",q:"Which ECG component represents ventricular depolarization?",opts:["QRS complex","P wave","T wave","PR segment"],a:0,why:"The QRS complex represents ventricular depolarization."},
      {level:"Hard",q:"A patient with acute chest discomfort has a nondiagnostic first ECG. What is the safest principle?",opts:["Continue time-sensitive assessment and repeat testing as indicated","Exclude acute coronary syndrome from one ECG","Wait several weeks before reassessment","Use ejection fraction as the only diagnostic test"],a:0,why:"A single ECG may be nondiagnostic early; clinical assessment, serial ECGs/biomarkers, and local emergency pathways may be needed."},
      {level:"Hell",q:"A patient has hypotension, cool extremities, and pulmonary crackles. Which broad hemodynamic state is most concerning?",opts:["Poor perfusion with possible cardiogenic shock","Isolated chronic hypertension","Uncomplicated stable angina","Asymptomatic valve disease"],a:0,why:"Hypotension and signs of poor perfusion with pulmonary congestion raise concern for cardiogenic shock and require urgent escalation."}
    ]
  },
  {
    id:"respiratory",title:"Pulmonary & Respiratory Medicine",icon:"◖",stage:"Clinical years",category:"Clinical sciences",
    description:"Ventilation, gas exchange, lung function testing, and common respiratory illness.",
    terms:[["Dead space","Ventilation that does not participate effectively in gas exchange."],["Shunt","Perfusion of areas with absent or markedly reduced ventilation."],["FEV₁/FVC","Spirometric ratio used to assess airflow obstruction in the right clinical context."]],
    purpose:"Understand respiratory symptoms and interpret core physiology, bedside findings, and pulmonary tests.",
    know:["Distinguish obstructive from restrictive patterns and interpret spirometry with reference limits.", "Relate ventilation-perfusion mismatch, shunt, and diffusion limitation to hypoxemia.", "Assess acute dyspnea for immediate threats before a broad differential.", "Review asthma, COPD, pneumonia, pulmonary embolism, interstitial disease, and sleep-related breathing disorders."],
    fact:"The right main bronchus is generally wider and more vertical than the left, which influences the pattern of aspirated foreign bodies.",
    visual:["Ventilation","Alveolar exchange","Perfusion","Oxygen delivery"],visualNote:"Gas exchange requires both ventilation and perfusion",
    modules:[{title:"Airflow & lung function",points:["Use FEV₁, FVC, and their ratio to identify patterns; interpret against appropriate predicted values and quality criteria.","Obstruction and restriction require clinical context; a low FVC alone does not confirm restriction.","Relate airway resistance, lung compliance, and work of breathing to symptoms."]},{title:"Gas exchange & blood gases",points:["Work through pH, PaCO₂, and bicarbonate before assessing compensation and oxygenation.","Consider V/Q mismatch, shunt, diffusion limitation, and hypoventilation as mechanisms of hypoxemia.","Interpret oxygen saturation and arterial blood gases within the clinical picture."]},{title:"Common syndromes",points:["Compare asthma and COPD patterns, triggers, reversibility, and long-term management principles.","For pneumonia, consider severity, host risk, likely pathogens, and local antimicrobial guidance.","Pulmonary embolism assessment depends on pre-test probability and validated local pathways."]}],
    quiz:[
      {level:"Easy",q:"Which spirometry measure is commonly used with FVC to assess airflow obstruction?",opts:["FEV₁","Tidal volume only","Residual volume only","Inspiratory reserve volume"],a:0,why:"The FEV₁/FVC ratio is commonly used to assess airflow obstruction with appropriate reference criteria."},
      {level:"Med",q:"A pulmonary shunt is best described as:",opts:["Perfusion of poorly or non-ventilated alveoli","Ventilation without any blood flow","Normal diffusion across all alveoli","Increased oxygen content from hemoglobin"],a:0,why:"A shunt occurs when perfused regions are not adequately ventilated."},
      {level:"Hard",q:"A low FEV₁/FVC ratio most strongly suggests which pattern?",opts:["Airflow obstruction","Purely normal spirometry","Isolated anemia","A diagnosis of pulmonary fibrosis by itself"],a:0,why:"A reduced FEV₁/FVC supports airflow obstruction; full interpretation requires quality, reference limits, and clinical context."},
      {level:"Hell",q:"Hypoxemia responds poorly to supplemental oxygen in a large true shunt mainly because:",opts:["Blood bypasses ventilated alveoli","Alveolar ventilation is uniformly increased","Hemoglobin cannot bind oxygen at any concentration","Cardiac output always stops"],a:0,why:"Shunted blood does not contact ventilated alveoli, so raising inspired oxygen may have limited effect depending on shunt size."}
    ]
  },
  {
    id:"nephrology",title:"Renal & Electrolyte Medicine",icon:"⌁",stage:"Clinical years",category:"Clinical sciences",
    description:"Glomerular filtration, tubular function, electrolyte balance, and acid-base disorders.",
    terms:[["GFR","Rate at which plasma is filtered through glomeruli; estimates have important limitations."],["Fractional excretion","Fraction of a filtered substance excreted in urine, interpreted with clinical context."],["Anion gap","Calculated estimate of unmeasured ions, useful in evaluating selected acid-base disorders."]],
    purpose:"Reason through kidney function, urine findings, fluid balance, electrolytes, and acid-base physiology.",
    know:["Distinguish acute kidney injury from chronic kidney disease using timing, baseline, and accepted criteria.", "Interpret urinalysis and sediment alongside volume status and medication history.", "Work through sodium, potassium, calcium, and acid-base disorders systematically.", "Review glomerular, tubular, interstitial, vascular, and obstructive causes of kidney disease."],
    fact:"The kidneys filter large volumes of plasma each day and then reabsorb most filtered water and solutes.",
    visual:["Glomerular filtration","Tubular reabsorption","Tubular secretion","Urinary excretion"],visualNote:"A simplified nephron handling pathway",
    modules:[{title:"Acute & chronic kidney disease",points:["Compare creatinine to baseline and assess urine output, time course, volume status, obstruction, and nephrotoxic exposures.","Use eGFR as an estimate; consider limitations in acute changes and unusual body composition.","Review albuminuria and other markers of kidney damage when classifying chronic disease."]},{title:"Electrolytes & acid-base",points:["For dysnatremia, assess tonicity, symptoms, chronicity, and cause before applying correction strategies.","For potassium disorders, assess ECG changes and urgency; follow current local treatment protocols.","Interpret acid-base status using pH, PaCO₂, bicarbonate, anion gap, and compensation."]},{title:"Urine & renal syndromes",points:["Nephritic patterns often include glomerular hematuria; nephrotic patterns include marked protein loss and edema.","Urine microscopy can provide clues but should be interpreted with sampling and clinical context.","Consider prerenal, intrinsic renal, and postrenal mechanisms without treating a single index as definitive."]}],
    quiz:[
      {level:"Easy",q:"Which organ is primarily responsible for regulating renal excretion of many electrolytes and water?",opts:["Kidney","Spleen","Thyroid only","Pancreas only"],a:0,why:"The kidneys regulate water and electrolyte excretion through filtration and tubular handling."},
      {level:"Med",q:"A primary metabolic acidosis usually includes:",opts:["Low bicarbonate and low pH","High bicarbonate and low pH","Low CO₂ and high pH","High CO₂ and high pH"],a:0,why:"Primary metabolic acidosis is characterized by reduced bicarbonate with acidemia unless another process alters the pH."},
      {level:"Hard",q:"Which urine finding most strongly supports glomerular bleeding?",opts:["Dysmorphic red cells or red-cell casts","Isolated glucose with normal serum glucose","Crystals alone","High urine volume alone"],a:0,why:"Dysmorphic red cells and red-cell casts support a glomerular source, though interpretation depends on specimen and context."},
      {level:"Hell",q:"A patient with acute kidney injury has severe hyperkalemia and ECG changes. What is the priority?",opts:["Urgent emergency management per protocol","Wait for routine outpatient follow-up","Give potassium supplementation","Focus only on estimating chronic GFR"],a:0,why:"Hyperkalemia with ECG changes is an emergency requiring immediate protocol-based treatment and escalation."}
    ]
  },
  {
    id:"gastro",title:"Gastroenterology & Hepatology",icon:"◍",stage:"Clinical years",category:"Clinical sciences",
    description:"Digestive physiology, liver tests, nutrition, and common GI presentations.",
    terms:[["Cholestasis","Impaired bile formation or flow, often associated with a cholestatic biochemical pattern."],["Portal hypertension","Elevated pressure in the portal venous system, often due to increased resistance to flow."],["Malabsorption","Impaired digestion or absorption of nutrients in the gastrointestinal tract."]],
    purpose:"Connect GI symptoms and laboratory patterns to anatomy, pathophysiology, and safe diagnostic reasoning.",
    know:["Classify abdominal pain by location, timing, associated features, and red flags.", "Interpret hepatocellular and cholestatic liver-test patterns and assess synthetic function separately.", "Review GI bleeding, jaundice, diarrhea, constipation, dysphagia, and weight loss.", "Understand nutrition, malabsorption, pancreatitis, inflammatory bowel disease, and liver complications."],
    fact:"The liver has a dual blood supply, receiving blood from both the portal vein and hepatic artery.",
    visual:["Ingestion","Digestion","Absorption","Metabolism","Excretion"],visualNote:"A simplified digestive and hepatic pathway",
    modules:[{title:"Abdominal symptoms & bleeding",points:["Assess peritonism, instability, pregnancy possibility, obstruction, and vascular emergencies early.","Distinguish upper and lower GI bleeding patterns while recognizing that presentation can overlap.","Dysphagia, persistent vomiting, anemia, and unexplained weight loss warrant careful evaluation."]},{title:"Liver & biliary disease",points:["Separate hepatocellular enzyme elevation from a cholestatic pattern; bilirubin and synthetic markers answer different questions.","Review portal hypertension, ascites, encephalopathy, and variceal bleeding as complications of advanced liver disease.","Use imaging and serology guided by the presentation; avoid diagnosing from a single enzyme result."]},{title:"Pancreas, bowel & nutrition",points:["Understand acute pancreatitis diagnosis and severity assessment using accepted criteria and local pathways.","Compare inflammatory bowel disease, functional disorders, infection, and malabsorption using history and testing.","Review nutrient deficiencies, enteral nutrition principles, and refeeding risk in vulnerable patients."]}],
    quiz:[
      {level:"Easy",q:"Which two vessels provide the liver's major blood supply?",opts:["Portal vein and hepatic artery","Aorta and pulmonary artery","Renal artery and vena cava","Splenic artery and coronary artery"],a:0,why:"The liver receives dual inflow from the portal vein and hepatic artery."},
      {level:"Med",q:"A cholestatic liver-test pattern is generally characterized by disproportionate elevation of:",opts:["Alkaline phosphatase relative to aminotransferases","Troponin relative to creatinine","Hemoglobin relative to platelets","Amylase relative to lipase only"],a:0,why:"A cholestatic pattern often features alkaline phosphatase elevation out of proportion to aminotransferases; context and confirmatory evaluation matter."},
      {level:"Hard",q:"Which is a concerning feature in a patient with abdominal pain?",opts:["Hemodynamic instability or peritoneal signs","A brief mild symptom after a large meal only","A stable appetite","A remote resolved headache"],a:0,why:"Instability and peritoneal signs raise concern for serious intra-abdominal disease and warrant urgent assessment."},
      {level:"Hell",q:"A patient with cirrhosis develops confusion and asterixis. Which complication is most likely?",opts:["Hepatic encephalopathy","Uncomplicated reflux","Isolated gallstones","Acute otitis media"],a:0,why:"Confusion and asterixis in advanced liver disease are compatible with hepatic encephalopathy; precipitants and alternative causes must also be assessed."}
    ]
  },
  {
    id:"endocrine",title:"Endocrinology & Metabolism",icon:"◉",stage:"Clinical years",category:"Clinical sciences",
    description:"Hormone signaling, endocrine feedback, diabetes, and metabolic disease.",
    terms:[["Negative feedback","Hormone-mediated response that reduces the initiating signal within a regulatory axis."],["Insulin resistance","Reduced biological response to insulin in target tissues."],["Thyrotoxicosis","Clinical state of excess thyroid hormone action, regardless of its cause."]],
    purpose:"Interpret hormone axes and metabolic presentations by integrating symptoms, labs, feedback, and physiology.",
    know:["Distinguish primary from central endocrine disorders by analyzing hormone pairs.", "Review diabetes diagnosis, complications, hypoglycemia, and long-term risk reduction.", "Understand thyroid, adrenal, pituitary, calcium, and bone disorders.", "Interpret endocrine testing with timing, medications, assay limitations, and acute illness in mind."],
    fact:"A hormone concentration is often most useful when interpreted together with the hormone that normally regulates it.",
    visual:["Signal","Endocrine gland","Target tissue","Feedback"],visualNote:"Hormone axes use feedback to regulate output",
    modules:[{title:"Diabetes & metabolic health",points:["Understand diagnostic tests and thresholds using current accepted criteria and appropriate confirmation.","Review hypoglycemia recognition, sick-day principles, and acute hyperglycemic emergencies.","Assess cardiovascular, renal, retinal, neurologic, and foot complications as part of longitudinal care."]},{title:"Thyroid & calcium",points:["Interpret TSH with free thyroid hormone in the context of suspected primary or central disease.","Differentiate causes of thyrotoxicosis; hormone excess is not synonymous with increased hormone synthesis.","Relate calcium, phosphate, PTH, vitamin D, and renal function to bone-mineral physiology."]},{title:"Adrenal & pituitary",points:["Recognize possible adrenal crisis and seek urgent care per local protocols.","Use paired pituitary and target-gland hormones to localize axis dysfunction.","Consider assay interference, medication exposure, circadian variation, and acute illness when interpreting results."]}],
    quiz:[
      {level:"Easy",q:"Which hormone generally lowers blood glucose by promoting cellular uptake and storage?",opts:["Insulin","Glucagon","Cortisol","Aldosterone"],a:0,why:"Insulin lowers blood glucose through effects on uptake, storage, and metabolism."},
      {level:"Med",q:"In primary hypothyroidism, the usual screening pattern is:",opts:["High TSH with low free T4","Low TSH with high free T4","High TSH with high cortisol","Normal TSH with no possible disease"],a:0,why:"Primary thyroid failure typically reduces free T4 and increases pituitary TSH through feedback, though interpretation is context-dependent."},
      {level:"Hard",q:"A high target-gland hormone with a suppressed pituitary trophic hormone most often suggests:",opts:["Primary excess of the target-gland hormone","Primary failure of the target gland","A normal feedback response to low target hormone","An isolated electrolyte disorder"],a:0,why:"Excess target hormone commonly suppresses its trophic signal via negative feedback; localization and causes require clinical interpretation."},
      {level:"Hell",q:"A patient with diabetes is confused, diaphoretic, and has a very low measured glucose. What is the immediate concern?",opts:["Symptomatic hypoglycemia requiring urgent protocol-based treatment","Chronic stable hyperglycemia only","A routine screening result","A thyroid nodule"],a:0,why:"Symptomatic hypoglycemia can be immediately dangerous and requires prompt treatment and reassessment according to local protocol."}
    ]
  },
  {
    id:"hematology",title:"Hematology & Transfusion",icon:"◉",stage:"Clinical years",category:"Clinical sciences",
    description:"Blood cell production, anemia patterns, hemostasis, thrombosis, and transfusion principles.",
    terms:[["Reticulocyte count","Measure of young red cells that helps assess marrow response to anemia."],["Hemolysis","Premature red-cell destruction, often with characteristic laboratory changes."],["Hemostasis","Coordinated processes that stop bleeding while maintaining blood flow."]],
    purpose:"Classify blood disorders using cell counts, morphology, production, destruction, and coagulation pathways.",
    know:["Classify anemia by MCV, reticulocyte response, smear, and relevant iron/B12/folate studies.", "Recognize thrombocytopenia, neutropenia, hemolysis, and coagulation abnormalities.", "Review venous thrombosis and bleeding risk using patient context and validated tools.", "Understand transfusion indications, compatibility, reactions, and local blood-bank protocols."],
    fact:"A reticulocyte count is a clue to whether marrow production is responding appropriately; it does not identify the cause by itself.",
    visual:["Stem cell","Lineage maturation","Circulating cells","Removal / replacement"],visualNote:"Blood cell production and turnover",
    modules:[{title:"Anemia & red-cell disorders",points:["Start with MCV and reticulocyte response, then integrate smear, iron studies, B12/folate, renal function, and bleeding history.","Consider hemolysis when reticulocytes rise with supporting bilirubin, LDH, haptoglobin, and smear findings.","Microcytosis and macrocytosis each have broad differentials; avoid relying on one index alone."]},{title:"White cells & malignancy",points:["Interpret white-cell differentials and trends with symptoms, medications, and infection risk.","Recognize blasts or severe cytopenias as findings that merit prompt expert evaluation.","Review marrow production, peripheral destruction, sequestration, and infiltration as mechanisms."]},{title:"Coagulation & transfusion",points:["Distinguish platelet-related primary hemostasis from coagulation-factor pathways conceptually.","Assess thrombosis and bleeding risks together; tests do not replace clinical assessment.","Transfusion decisions depend on symptoms, context, thresholds, product, and local policy; identify and escalate suspected reactions."]}],
    quiz:[
      {level:"Easy",q:"Which blood test provides a clue about the bone marrow's response to anemia?",opts:["Reticulocyte count","Serum sodium","Troponin","Lipase"],a:0,why:"Reticulocytes are immature red cells; their count helps assess marrow response."},
      {level:"Med",q:"A low MCV describes red blood cells that are:",opts:["Microcytic","Macrocytic","Always hemolyzed","Always nucleated"],a:0,why:"A low mean corpuscular volume indicates microcytosis."},
      {level:"Hard",q:"Anemia with a low reticulocyte response most directly suggests:",opts:["Inadequate production relative to the degree of anemia","A robust marrow response to hemolysis","A diagnosis of iron overload in every case","Normal erythropoiesis by definition"],a:0,why:"A low or inappropriately normal reticulocyte response suggests underproduction, though the cause needs further evaluation."},
      {level:"Hell",q:"During a transfusion, a patient develops fever, dyspnea, and hypotension. What is the immediate general response?",opts:["Stop the transfusion and activate the local reaction protocol","Increase the transfusion rate","Ignore the symptoms until completion","Discard the record and restart later"],a:0,why:"Stop the transfusion, assess and stabilize the patient, and notify the responsible clinical and transfusion teams per local protocol."}
    ]
  },
  {
    id:"rheumatology",title:"Rheumatology & Musculoskeletal Medicine",icon:"⌘",stage:"Clinical years",category:"Clinical sciences",
    description:"Joint and connective-tissue disease, inflammation, autoimmunity, and musculoskeletal assessment.",
    terms:[["Synovitis","Inflammation of synovial tissue, often producing joint swelling and tenderness."],["Enthesitis","Inflammation at a tendon, ligament, or capsule attachment to bone."],["Raynaud phenomenon","Episodic digital color change associated with vasospasm, triggered by cold or stress."]],
    purpose:"Differentiate inflammatory, degenerative, crystal, infectious, and systemic causes of musculoskeletal symptoms.",
    know:["Distinguish inflammatory from mechanical pain using history, examination, and duration of morning stiffness.", "Assess an acutely hot swollen joint urgently for infection and crystal disease.", "Interpret autoantibodies as supportive tests, not stand-alone diagnoses.", "Review connective-tissue disease, vasculitis, spondyloarthritis, and safe use of immunomodulating therapies."],
    fact:"A normal inflammatory marker does not exclude every inflammatory rheumatic disease, particularly at a single time point.",
    visual:["Joint symptoms","Pattern & exam","Targeted tests","Working diagnosis"],visualNote:"Pattern recognition guides the work-up",
    modules:[{title:"Joint pain patterns",points:["Assess number of joints, symmetry, time course, inflammation, function, extra-articular signs, and exposures.","Mechanical pain and inflammatory arthritis have different patterns, but overlap and atypical presentations occur.","A hot swollen joint with fever or systemic illness requires urgent assessment for septic arthritis."]},{title:"Autoimmunity & connective tissue",points:["Relate organ involvement to the differential: skin, kidneys, lungs, blood, nerves, and joints.","ANA and other autoantibodies have false positives; pre-test probability and phenotype matter.","Recognize vasculitis red flags such as organ ischemia, pulmonary-renal features, or new neuropathy."]},{title:"Treatment safety",points:["Understand broad roles of NSAIDs, glucocorticoids, conventional DMARDs, and biologics; verify patient-specific safety.","Screen and monitor according to current drug guidance, infection risk, pregnancy considerations, and local protocols.","Use rehabilitation, function goals, vaccination review, and shared decisions alongside medications."]}],
    quiz:[
      {level:"Easy",q:"Synovitis refers to inflammation of:",opts:["Synovial tissue","Bone marrow only","The retina","The thyroid"],a:0,why:"Synovitis is inflammation of the synovial lining of a joint."},
      {level:"Med",q:"A hot, swollen, acutely painful joint with systemic symptoms should prompt urgent evaluation for:",opts:["Septic arthritis","Stable osteoarthritis only","A healed sprain","Uncomplicated dandruff"],a:0,why:"Septic arthritis can rapidly damage a joint and requires urgent assessment."},
      {level:"Hard",q:"How should a positive autoantibody generally be interpreted?",opts:["In the context of symptoms, exam, and pre-test probability","As definitive proof of a specific disease in every patient","As a reason to ignore the clinical history","As equivalent to a biopsy"],a:0,why:"Autoantibodies can occur without the associated disease; interpretation requires phenotype and pre-test probability."},
      {level:"Hell",q:"A patient taking immunosuppressive therapy develops fever and new respiratory symptoms. What is the safest principle?",opts:["Promptly assess for serious infection and follow the treatment-specific escalation plan","Assume it is a medication benefit","Double immunosuppression without assessment","Wait until the next routine annual visit"],a:0,why:"Immunosuppression can alter infection risk and presentation; prompt, treatment-aware clinical assessment is important."}
    ]
  },
  {
    id:"dermatology",title:"Dermatology",icon:"◉",stage:"Clinical years",category:"Clinical sciences",
    description:"Skin morphology, inflammatory dermatoses, infections, and recognition of concerning lesions.",
    terms:[["Macule","Flat, circumscribed color change in the skin."],["Papule","Small, raised, solid lesion."],["Acral","Relating to distal body parts such as hands, feet, or ears."]],
    purpose:"Describe skin findings precisely and recognize common patterns, infections, and lesions needing timely evaluation.",
    know:["Describe primary lesions, distribution, morphology, color, and secondary changes.", "Review eczema, psoriasis, acne, drug eruptions, and common skin infections.", "Assess changing pigmented lesions and non-healing lesions with appropriate referral pathways.", "Recognize severe cutaneous adverse reactions and skin findings linked to systemic disease."],
    fact:"Good dermatologic descriptions use a small vocabulary of primary lesions and distribution patterns rather than relying only on color.",
    visual:["Primary lesion","Distribution","Evolution","Context"],visualNote:"Describe morphology before naming a diagnosis",
    modules:[{title:"Morphology & examination",points:["Record primary lesion, arrangement, distribution, scale, border, surface, and mucosal involvement.","Examine nails, scalp, palms, soles, and relevant lymph nodes when indicated.","Photographs can support comparison over time when consent, privacy, and local policy allow."]},{title:"Inflammatory & infectious disease",points:["Compare eczematous, psoriatic, acneiform, vesicular, and urticarial patterns.","Consider bacterial, viral, fungal, and parasitic causes based on morphology, exposure, and host status.","Drug eruption severity ranges widely; mucosal involvement, blistering, facial edema, or systemic illness are red flags."]},{title:"Skin lesions & urgent patterns",points:["Use a structured approach to asymmetry, border, color, diameter, and evolution for pigmented lesions.","Assess non-healing or rapidly changing lesions using local referral guidance.","Painful skin findings with fever, necrosis, purpura, or mucosal disease may represent urgent systemic illness."]}],
    quiz:[
      {level:"Easy",q:"A flat, circumscribed area of altered skin color is a:",opts:["Macule","Papule","Nodule","Wheal"],a:0,why:"A macule is a flat, circumscribed color change."},
      {level:"Med",q:"Which change in a pigmented lesion is most concerning?",opts:["Evolution in size, shape, or color","A stable lesion unchanged for years","A symmetric uniform pattern only","A lesion that has fully resolved"],a:0,why:"Evolution is a key warning feature and merits assessment using appropriate clinical pathways."},
      {level:"Hard",q:"A widespread rash with blistering and mucosal involvement after starting a medication is:",opts:["A potentially severe drug reaction requiring urgent evaluation","Always uncomplicated dry skin","Proof of a fungal infection","A normal expected effect of every medication"],a:0,why:"Blistering and mucosal involvement can indicate a severe cutaneous adverse reaction and require urgent care."},
      {level:"Hell",q:"Before naming a rash, which description is most useful to record?",opts:["Primary lesion, distribution, morphology, and evolution","Only the patient's age","Only the color","An assumed diagnosis without examination"],a:0,why:"A precise morphology and distribution description improves differential diagnosis and communication."}
    ]
  },
  {
    id:"oncology",title:"Oncology & Palliative Care",icon:"✳",stage:"Clinical years–Review",category:"Clinical sciences",
    description:"Cancer biology, screening principles, treatment modalities, symptom relief, and communication.",
    terms:[["Staging","Description of anatomic extent of cancer, often including tumor, nodes, and metastases."],["Grade","Microscopic description of differentiation and biologic appearance."],["Palliative care","Interdisciplinary care focused on quality of life and relief of suffering at any illness stage."]],
    purpose:"Understand cancer evaluation and treatment while centering communication, symptom control, and patient goals.",
    know:["Distinguish screening from diagnosis and discuss benefits, harms, and eligibility.", "Understand biopsy, histology, grade, stage, biomarkers, and multidisciplinary planning.", "Review chemotherapy, targeted therapy, immunotherapy, radiation, and surgery at a principles level.", "Use palliative care early when helpful; it can accompany disease-directed treatment."],
    fact:"Palliative care is not limited to end-of-life care; it can support symptom relief and decision-making alongside active treatment.",
    visual:["Presentation","Tissue diagnosis","Stage & biomarkers","Shared treatment plan"],visualNote:"Cancer care is multidisciplinary and preference-sensitive",
    modules:[{title:"Cancer evaluation",points:["A new mass or concerning symptom requires a focused history, examination, and appropriate diagnostic pathway.","Tissue diagnosis, tumor classification, biomarkers, and stage can each change treatment planning.","Screening tests target people without symptoms; diagnostic testing evaluates a clinical concern."]},{title:"Treatment principles",points:["Compare surgery, radiation, systemic therapy, targeted therapy, and immunotherapy by purpose and mechanism.","Treatment depends on cancer type, stage, biomarkers, fitness, goals, evidence, and patient preference.","Anticipate toxicity, interactions, fertility implications, and urgent oncologic complications."]},{title:"Supportive & palliative care",points:["Assess pain, nausea, breathlessness, fatigue, nutrition, mood, and practical support regularly.","Palliative care may be integrated at any stage and can coexist with disease-directed treatment.","Use clear, compassionate communication and revisit goals as the clinical situation changes."]}],
    quiz:[
      {level:"Easy",q:"Cancer staging primarily describes:",opts:["Anatomic extent of disease","The patient's personality","Only the tumor's microscopic appearance","Medication adherence"],a:0,why:"Staging describes anatomic extent, often considering primary tumor, regional nodes, and distant spread."},
      {level:"Med",q:"Palliative care is best understood as:",opts:["Support for quality of life and symptoms at any illness stage","Care only after all treatment stops","A synonym for hospice in every setting","A treatment that excludes cancer therapy"],a:0,why:"Palliative care can be provided alongside disease-directed treatment and is focused on quality of life and relief of suffering."},
      {level:"Hard",q:"Why can tumor biomarkers matter in cancer care?",opts:["They may inform prognosis or selection of targeted treatment","They replace all tissue diagnosis","They guarantee a cure","They are unrelated to treatment"],a:0,why:"Biomarkers can inform classification, prognosis, and treatment selection, depending on tumor type and evidence."},
      {level:"Hell",q:"A patient with cancer has new severe back pain, leg weakness, and bladder symptoms. What is the general concern?",opts:["Possible spinal cord or cauda equina compression requiring urgent assessment","Routine muscle soreness only","A predictable finding needing no review","An isolated skin disorder"],a:0,why:"New neurologic deficits and bladder symptoms can signal a time-sensitive compressive emergency and require urgent escalation."}
    ]
  },
  {
    id:"critical-care",title:"Critical Care & Acute Medicine",icon:"⚕",stage:"Clinical years–Review",category:"Clinical sciences",
    description:"Recognition of deterioration, resuscitation principles, shock, and organ support.",
    terms:[["Shock","Life-threatening circulatory failure causing inadequate tissue perfusion."],["Lactate","A biomarker that may rise with altered production or clearance; interpret in context."],["Triage","Prioritization according to clinical urgency and available resources."]],
    purpose:"Recognize time-critical illness, stabilize immediate threats, and communicate clearly during escalation.",
    know:["Identify airway compromise, respiratory failure, shock, altered consciousness, and severe infection early.", "Use structured assessment, repeated reassessment, and local emergency response protocols.", "Understand broad shock categories: distributive, hypovolemic, cardiogenic, and obstructive.", "Interpret vital signs and biomarkers as trends within the clinical picture, not isolated thresholds."],
    fact:"A trend in vital signs can reveal deterioration before a single value crosses a threshold; repeat assessment matters.",
    visual:["Recognize deterioration","Call for help","Stabilize ABCs","Treat cause","Reassess"],visualNote:"A repeatable approach to acute instability",
    modules:[{title:"Initial assessment & escalation",points:["Assess immediate threats using a structured approach and call for help early when a patient is unstable.","Repeat vital signs and examine response to interventions; deterioration is dynamic.","Use concise handover with situation, background, assessment, recommendation, and contingency."]},{title:"Shock & perfusion",points:["Consider distributive, hypovolemic, cardiogenic, and obstructive mechanisms; mixed shock is possible.","Assess mental status, skin, pulse, urine output, and hemodynamics rather than relying on one marker.","Lactate can support assessment of illness severity but is neither specific nor a direct measure of oxygen delivery alone."]},{title:"Respiratory & sepsis emergencies",points:["Recognize increased work of breathing, hypoxemia, hypercapnia, and fatigue as potential respiratory failure.","Suspected sepsis needs prompt assessment, source evaluation, and locally recommended treatment pathways.","Reassess after oxygen, fluids, medication, or airway interventions and escalate if response is inadequate."]}],
    quiz:[
      {level:"Easy",q:"Which is a key principle when a patient is unstable?",opts:["Call for help and assess immediate threats","Wait for every investigation before acting","Avoid repeating vital signs","Send the patient home without reassessment"],a:0,why:"Early escalation, immediate assessment, and repeated reassessment are core safety principles."},
      {level:"Med",q:"Which is one of the broad categories of shock?",opts:["Obstructive","Dermatologic","Isolated endocrine nodule","Uncomplicated refractive error"],a:0,why:"Obstructive shock is one of the major shock categories, alongside distributive, hypovolemic, and cardiogenic."},
      {level:"Hard",q:"How should a lactate result generally be used?",opts:["Interpreted with the clinical picture and trend","Treated as a diagnosis by itself","Used to rule out all shock when normal","Ignored in every acute illness"],a:0,why:"Lactate is nonspecific and should be interpreted with perfusion, illness context, clearance, and trends."},
      {level:"Hell",q:"A patient remains hypotensive after initial stabilization and has worsening mentation. What is the safest next general step?",opts:["Urgent senior/critical-care escalation and ongoing cause-directed resuscitation","Stop monitoring","Delay escalation until tomorrow","Focus only on a discharge summary"],a:0,why:"Persistent instability and worsening mentation require urgent escalation, ongoing monitoring, and cause-directed treatment per local protocol."}
    ]
  },
  {
    id:"infectious-disease",title:"Infectious Disease & Antimicrobial Use",icon:"❋",stage:"Clinical years–Review",category:"Clinical sciences",
    description:"Clinical infection syndromes, diagnostic testing, resistance, and antimicrobial stewardship.",
    terms:[["Colonization","Presence of microorganisms without tissue invasion or attributable clinical disease."],["Empiric therapy","Treatment started before the causative organism is known, guided by syndrome and risk."],["De-escalation","Narrowing or stopping antimicrobial treatment as evidence clarifies the diagnosis."]],
    purpose:"Reason from syndrome, host, exposure, and severity to appropriate testing, prevention, and treatment.",
    know:["Separate colonization, contamination, and infection using symptoms, examination, and specimen quality.", "Choose cultures and diagnostic tests thoughtfully, ideally before antimicrobials when safe and feasible.", "Consider local resistance, allergies, organ function, interactions, and source control.", "Reassess empiric therapy and duration as results and clinical response become available."],
    fact:"Antimicrobial stewardship includes not starting antibiotics when they are unlikely to help, as well as choosing the right agent when they are needed.",
    visual:["Syndrome & severity","Host / exposure","Targeted tests","Treat & reassess"],visualNote:"Context guides diagnostic and antimicrobial choices",
    modules:[{title:"Approach to infection",points:["Assess severity and stability, likely source, host defenses, recent health care, exposures, and travel.","Use specimen quality and pre-test probability to interpret cultures and molecular tests.","A positive test may reflect colonization or contamination rather than causal infection."]},{title:"Antimicrobials & resistance",points:["Choose empiric coverage based on syndrome, severity, allergies, organ function, and local susceptibility data.","Review spectrum, route, dose, interactions, monitoring, and intended duration.","Narrow, stop, or revise treatment when microbiology and clinical response clarify the diagnosis."]},{title:"Prevention & special populations",points:["Apply vaccination, hand hygiene, isolation, and exposure prevention principles.","In immunocompromised patients, consider atypical presentations and infection risks specific to the immune defect.","Pregnancy, age, renal/hepatic function, and drug interactions can materially change treatment choices."]}],
    quiz:[
      {level:"Easy",q:"Colonization means microorganisms are present but:",opts:["There is no attributable clinical disease","Sepsis is always present","Antibiotics are always required","The specimen must be sterile"],a:0,why:"Colonization is microbial presence without attributable disease; context determines significance."},
      {level:"Med",q:"When it is safe and feasible, cultures in a suspected serious infection are generally obtained:",opts:["Before antimicrobial therapy","Only after several weeks of therapy","Never","Only after symptoms resolve"],a:0,why:"Cultures before therapy can improve diagnostic yield, but treatment of an unstable patient should not be dangerously delayed."},
      {level:"Hard",q:"A culture grows bacteria from a nonsterile site in a patient without compatible symptoms. What should be considered?",opts:["Colonization or contamination as well as infection","Infection is certain","The culture should always be ignored","Antibiotics are mandatory"],a:0,why:"Site, symptoms, specimen quality, and host context determine whether a result indicates infection."},
      {level:"Hell",q:"An empiric broad-spectrum regimen is started for a severe infection. Cultures later identify a susceptible organism and the patient improves. What stewardship step is generally appropriate to consider?",opts:["Narrowing therapy based on results and current guidance","Adding every available antibiotic","Continuing broad coverage indefinitely without review","Ignoring source control"],a:0,why:"Reassess and de-escalate when evidence supports narrower therapy, while following syndrome-specific guidance and clinical response."}
    ]
  },
  {
    id:"imaging",title:"Diagnostic Imaging & Clinical Skills",icon:"▧",stage:"Clinical years–Review",category:"Clinical sciences",
    description:"Choosing imaging thoughtfully and integrating findings with history and examination.",
    terms:[["Sensitivity","Proportion of people with the condition who have a positive test."],["Incidental finding","An unexpected observation not necessarily related to the clinical question."],["Pre-test probability","Estimated likelihood of disease before a diagnostic test is performed."]],
    purpose:"Select and interpret investigations with a clear clinical question, awareness of limits, and attention to patient safety.",
    know:["Choose a test that can answer the clinical question and change management.", "Balance diagnostic yield with radiation, contrast, cost, access, and patient factors.", "Interpret imaging in the context of pre-test probability and the full clinical picture.", "Communicate urgent or unexpected findings through appropriate pathways."],
    fact:"More testing is not always better; incidental findings can lead to additional tests and anxiety without improving outcomes.",
    visual:["Clinical question","Pre-test probability","Test choice","Result in context"],visualNote:"The value of a test depends on the question and context",
    modules:[{title:"Test selection",points:["State the diagnostic question before ordering an investigation.","Compare expected yield, harms, availability, cost, radiation, contrast, and whether the result changes care.","Use validated pathways for common urgent presentations when available."]},{title:"Interpreting results",points:["A negative test may not rule out disease when pre-test probability is high or the test is insensitive.","A positive result may be false positive or incidental, especially in low-prevalence settings.","Consider technical quality, timing, reference standards, and clinical evolution."]},{title:"Safety & communication",points:["Check allergies, renal function where relevant, pregnancy status, and contrast-specific considerations according to local policy.","Use radiation justification and optimization; choose non-ionizing alternatives when appropriate and diagnostically suitable.","Escalate critical results and ensure the responsible clinician receives and acts on them."]}],
    quiz:[
      {level:"Easy",q:"What should be clear before ordering a diagnostic test?",opts:["The clinical question it is intended to answer","The patient's favorite color","A final diagnosis regardless of evidence","That the test is the most expensive option"],a:0,why:"A clear clinical question helps select an appropriate test and interpret its result."},
      {level:"Med",q:"What does pre-test probability describe?",opts:["Likelihood of disease before testing","The test's cost","The patient's age alone","The probability that a test is available"],a:0,why:"Pre-test probability is the estimated likelihood of disease before the test result is known."},
      {level:"Hard",q:"A positive result from a test used in a very low-prevalence population may have:",opts:["A lower positive predictive value","A guaranteed 100% positive predictive value","No false positives","No relationship to prevalence"],a:0,why:"When prevalence is low, false positives can make up a larger share of positive results, lowering PPV."},
      {level:"Hell",q:"An imaging study shows an unexpected incidental finding. What is the best general approach?",opts:["Assess relevance and follow evidence-based guidance in clinical context","Assume it explains every symptom","Ignore it without review","Order repeated scans automatically"],a:0,why:"Incidental findings need proportionate interpretation and follow-up based on risk, characteristics, patient context, and current guidance."}
    ]
  }
];
topics.push(...additionalTopics);
const additionalGlossaryTerms = {
  foundations:[["Pre-test probability","Estimated chance of disease before a diagnostic test, based on the patient and setting."],["Positive predictive value","Probability that a person with a positive result truly has the condition."],["Negative predictive value","Probability that a person with a negative result truly does not have the condition."],["Incidence","Number or rate of new cases in a population at risk during a defined period."],["Prevalence","Proportion of a population with a condition at a specified time or over a period."],["Confounding","Distortion of an exposure-outcome association by a factor related to both."],["Problem representation","Concise case summary that highlights decisive patient features."],["Differential diagnosis","Ranked plausible explanations for a patient's findings."],["Relative risk","Risk in an exposed group divided by risk in a comparison group."],["Autonomy","Respect for a capable person's informed, voluntary health-care choices."],["Decision-making capacity","Ability to understand, appreciate, reason about, and communicate a specific decision."],["Informed consent","Voluntary agreement made with adequate information and decision-making capacity."]],
  anatomy:[["Anatomical position","Standard reference posture: upright, facing forward, arms at sides, palms forward."],["Sagittal plane","Vertical plane dividing the body into right and left portions."],["Coronal plane","Vertical plane dividing the body into anterior and posterior portions."],["Transverse plane","Horizontal plane dividing the body into superior and inferior portions."],["Myotome","Group of muscles primarily supplied by motor fibers from one spinal nerve root."],["Lymphatic drainage","Pathway by which lymph from tissues flows toward lymph nodes and venous circulation."]],
  physiology:[["Cardiac output","Volume of blood pumped by one ventricle per minute; heart rate multiplied by stroke volume."],["Preload","Myocardial stretch before contraction, influenced by ventricular filling and compliance."],["Afterload","Load or wall stress the ventricle must overcome to eject blood."],["Compliance","Change in volume per change in pressure; describes distensibility."],["Ventilation-perfusion ratio","Relationship between alveolar ventilation and pulmonary blood flow."],["Renal clearance","Volume of plasma cleared of a substance by the kidneys per unit time."]],
  biochem:[["Glycolysis","Cytosolic pathway that converts glucose to pyruvate or lactate while generating ATP and NADH."],["Gluconeogenesis","Formation of glucose from non-carbohydrate precursors, mainly in liver and kidney."],["Oxidative phosphorylation","Mitochondrial ATP production driven by the electron-transport-chain proton gradient."],["Missense variant","DNA sequence change that substitutes one amino acid for another in a protein."],["Penetrance","Proportion of people with a particular genotype who show its associated phenotype."],["Expressivity","Degree or pattern of phenotype among people who have the associated genotype."]],
  micro:[["MHC class I","Molecule that presents intracellular peptides, typically to CD8+ T cells."],["MHC class II","Molecule that presents extracellularly derived peptides, typically to CD4+ T cells."],["Seroconversion","Development of detectable specific antibodies in blood after an immune response."],["Virulence","Relative capacity of a microorganism to cause disease or host damage."],["Antimicrobial resistance","Ability of a microorganism to survive or grow despite an antimicrobial that would normally inhibit it."],["Vaccine efficacy","Reduction in disease among vaccinated people under controlled study conditions."]],
  pathology:[["Apoptosis","Regulated, caspase-mediated cell death that usually limits inflammation."],["Hypertrophy","Increase in the size of individual cells, causing tissue or organ enlargement."],["Hyperplasia","Increase in the number of cells in a tissue or organ."],["Atrophy","Reduction in cell size and often tissue mass after loss of use, innervation, or trophic support."],["Granuloma","Organized collection of activated macrophages, sometimes with multinucleated giant cells."],["Metastasis","Spread of malignant cells to a site discontinuous from the primary tumor."]],
  pharm:[["Pharmacokinetics","What the body does to a drug: absorption, distribution, metabolism, and excretion."],["Pharmacodynamics","How a drug affects the body, including mechanisms and concentration-effect relationships."],["Bioavailability","Fraction of an administered dose that reaches systemic circulation unchanged."],["Clearance","Volume of plasma from which drug is removed per unit time."],["Half-life","Time required for drug concentration or amount in the body to decrease by half under specified kinetics."],["Steady state","Condition in which average drug input and elimination rates are approximately balanced during repeated dosing."]],
  medicine:[["Problem representation","Concise summary of a case highlighting key demographic, time-course, and discriminating clinical features."],["Sensitivity","Proportion of people with disease who test positive."],["Specificity","Proportion of people without disease who test negative."],["Acute kidney injury","Abrupt decline in kidney function defined using changes in creatinine and/or urine output criteria."],["Shock","Circulatory failure causing inadequate tissue perfusion and potential organ dysfunction."],["Safety-netting","Clear advice on expected course, warning signs, and when or where to seek further care."]],
  surgery:[["Aseptic technique","Practices used to reduce introduction or spread of microorganisms during care or procedures."],["Hemostasis","Physiologic process that limits bleeding while maintaining blood flow."],["Primary survey","Rapid structured assessment and treatment of immediate life threats, commonly using ABCDE."],["Wound dehiscence","Partial or complete separation of previously closed wound edges."],["Peritonitis","Inflammation of the peritoneum, often presenting with abdominal pain and guarding."],["Surgical site infection","Infection involving an incision or operated organ/space after a procedure."]],
  obpeds:[["Gravidity","Number of times a person has been pregnant, regardless of pregnancy outcome."],["Parity","Number of pregnancies reaching the locally defined gestational threshold for viability; definitions vary by system."],["Estimated due date","Approximate date of delivery, commonly estimated from last menstrual period or early ultrasound."],["Preeclampsia","Pregnancy-associated hypertensive disorder with new hypertension and proteinuria and/or maternal organ involvement after 20 weeks."],["Gestational age","Pregnancy duration conventionally counted from the first day of the last menstrual period."],["Developmental milestone","Skill or behavior commonly achieved within an age range; variation and context matter."]],
  neuropsych:[["Aphasia","Acquired impairment of language production, comprehension, reading, or writing."],["Dysarthria","Motor speech disorder caused by impaired control of speech muscles."],["Upper motor neuron sign","Finding associated with corticospinal pathway dysfunction, such as spasticity or an extensor plantar response."],["Delirium","Acute, fluctuating disturbance in attention and awareness that warrants evaluation for an underlying cause."],["Psychosis","Impaired reality testing that may include delusions, hallucinations, or disorganized thought."],["Capacity","Decision-specific ability to understand, appreciate, reason about, and communicate a choice."]],
  publichealth:[["Relative risk","Risk in an exposed group divided by risk in an unexposed or comparison group."],["Absolute risk reduction","Difference in event risk between comparison groups over a specified period."],["Number needed to treat","Number of people who must receive an intervention to prevent one additional outcome over a defined period."],["Bias","Systematic error that can distort a study's estimate or interpretation."],["Randomization","Assignment by chance intended to balance known and unknown confounders between study groups."],["Informed consent","Voluntary agreement made with adequate information and decision-making capacity."]],
  cardiology:[["Ejection fraction","Fraction of end-diastolic ventricular volume ejected with each beat; does not capture all aspects of cardiac function."],["Preload","Ventricular myocardial stretch before contraction, influenced by filling conditions."],["Afterload","Resistance or wall stress the ventricle must overcome to eject blood."],["Ischemia","Insufficient blood flow and oxygen delivery to meet tissue metabolic needs."],["Arrhythmia","Abnormality of heart rate, rhythm, impulse formation, or conduction."],["Syncope","Brief loss of consciousness from transient global cerebral hypoperfusion, with spontaneous recovery."]],
  respiratory:[["Tidal volume","Volume of air inhaled or exhaled during a normal breath."],["Residual volume","Air remaining in the lungs after maximal expiration."],["Dead space","Ventilated lung volume that does not effectively participate in gas exchange."],["Shunt","Perfusion of lung regions with absent or markedly reduced ventilation."],["Hypoxemia","Abnormally low oxygen level in arterial blood."],["Hypercapnia","Elevated carbon dioxide level in arterial blood."]],
  nephrology:[["Glomerular filtration rate","Rate of plasma ultrafiltration through glomeruli; estimated values have limitations."],["Creatinine clearance","Estimated volume of plasma cleared of creatinine per unit time; may differ from true GFR."],["Fractional excretion of sodium","Fraction of filtered sodium excreted in urine, interpreted with volume status and clinical context."],["Anion gap","Calculated difference between measured cations and anions, used to classify selected metabolic acidoses."],["Prerenal azotemia","Reduced kidney perfusion causing impaired filtration without primary parenchymal injury initially."],["Osmolality","Concentration of osmotically active particles per kilogram of solvent."]],
  gastro:[["Hepatocellular pattern","Liver-test pattern in which aminotransferase elevations predominate relative to alkaline phosphatase."],["Cholestatic pattern","Liver-test pattern with alkaline phosphatase elevation predominating over aminotransferases."],["Portal hypertension","Pathologically increased pressure in the portal venous system."],["Ascites","Abnormal accumulation of fluid in the peritoneal cavity."],["Hematochezia","Passage of visible red or maroon blood per rectum; source depends on context."],["Malabsorption","Impaired digestion or intestinal absorption of nutrients."]],
  endocrine:[["Negative feedback","Regulatory response in which downstream hormone levels suppress upstream signaling."],["Insulin resistance","Reduced biological response to insulin in target tissues."],["Diabetic ketoacidosis","Acute diabetes complication involving hyperglycemia, ketone production, and metabolic acidosis."],["Thyrotoxicosis","Clinical state of excess thyroid hormone action, regardless of cause."],["Primary endocrine disorder","Disorder arising in the target endocrine gland, often altering its hormone and pituitary regulator in opposite directions."],["Adrenal insufficiency","Inadequate glucocorticoid production, sometimes with mineralocorticoid deficiency depending on cause."]],
  hematology:[["Mean corpuscular volume","Average red-cell volume used to classify anemia as microcytic, normocytic, or macrocytic."],["Reticulocyte count","Measure of immature circulating red cells that helps assess marrow response."],["Hemolysis","Premature red-cell destruction, assessed using clinical and laboratory evidence."],["Thrombocytopenia","Platelet count below the applicable reference threshold."],["International normalized ratio","Standardized measure derived from prothrombin time, commonly used to monitor vitamin K antagonist therapy."],["Transfusion reaction","Adverse event occurring in temporal association with transfusion that requires prompt assessment and protocol-based response."]],
  rheumatology:[["Synovitis","Inflammation of joint synovial tissue, often causing swelling and tenderness."],["Enthesitis","Inflammation at the attachment of tendon, ligament, or capsule to bone."],["Arthralgia","Joint pain without necessarily implying objective inflammation."],["Autoantibody","Antibody directed against self-antigens; significance depends on clinical context and test characteristics."],["Vasculitis","Inflammation of blood-vessel walls that may impair tissue perfusion."],["Septic arthritis","Infection within a joint, a time-sensitive condition requiring urgent evaluation."]],
  dermatology:[["Macule","Flat, circumscribed area of altered skin color."],["Papule","Small, raised, solid skin lesion."],["Plaque","Raised, flat-topped lesion, often formed by coalescing papules."],["Vesicle","Small, fluid-filled blister."],["Scale","Visible flakes of stratum corneum on the skin surface."],["Acral distribution","Pattern involving distal areas such as hands, feet, or ears."]],
  oncology:[["Biopsy","Removal of tissue or cells for pathologic examination."],["Tumor grade","Microscopic assessment of differentiation and biologic appearance."],["Tumor stage","Description of anatomic extent of malignancy, often including primary tumor, nodes, and metastases."],["Metastasis","Spread of malignant cells from a primary site to a distant or discontinuous site."],["Palliative care","Interdisciplinary care focused on quality of life and relief of suffering at any illness stage."],["Performance status","Structured description of a patient's functional ability, used to inform care planning."]],
  "critical-care":[["Perfusion","Delivery of blood flow and oxygen to tissues sufficient to support cellular needs."],["Shock","Life-threatening circulatory failure causing inadequate tissue perfusion."],["Lactate","Metabolite that can rise with altered production or clearance and must be interpreted in context."],["Hypoxemia","Low arterial oxygen level."],["Sepsis","Life-threatening organ dysfunction caused by a dysregulated host response to infection."],["Mean arterial pressure","Time-averaged arterial pressure over a cardiac cycle; an imperfect surrogate for organ perfusion."]],
  "infectious-disease":[["Colonization","Presence of microorganisms without attributable clinical infection."],["Contamination","Introduction of organisms into a specimen during collection or processing, potentially misleading results."],["Empiric therapy","Treatment started before the cause is confirmed, guided by syndrome, severity, and risk."],["De-escalation","Narrowing or stopping antimicrobial treatment as evidence clarifies the diagnosis."],["Source control","Intervention to eliminate or contain an infectious focus, such as drainage or removal of infected material."],["Incubation period","Time between acquisition of an infection and onset of symptoms."]],
  imaging:[["Sensitivity","Proportion of people with a condition who have a positive test."],["Specificity","Proportion of people without a condition who have a negative test."],["Positive predictive value","Probability that a positive result represents the condition in the tested population."],["Pre-test probability","Estimated likelihood of disease before a diagnostic test is performed."],["Incidental finding","Unexpected result not necessarily related to the clinical question."],["Radiation justification","Principle that an ionizing-radiation study should be used when expected benefit outweighs potential harm."]]
};
topics.forEach(topic => {
  const uniqueTerms = new Map();
  [...topic.terms,...additionalGlossaryTerms[topic.id]].forEach(([term,meaning])=>{
    if(!uniqueTerms.has(term.toLowerCase()))uniqueTerms.set(term,meaning);
  });
  topic.terms=[...uniqueTerms.entries()];
});
const lessonTermOverrides = {
  foundations:[
    ["Problem representation","Differential diagnosis","Pre-test probability"],
    ["Incidence","Relative risk","Confounding"],
    ["Autonomy","Decision-making capacity","Informed consent"]
  ]
};
const originalTopicModules = {
  foundations:[{title:"Clinical reasoning & communication",points:["Build a concise problem representation with discriminating positives and negatives.","Use open questions, active listening, teach-back, and shared decisions.","Separate observation, interpretation, and uncertainty in clinical notes."]},{title:"Biostatistics & evidence",points:["Interpret confidence intervals, p-values, absolute effects, and number needed to treat carefully.","Distinguish randomized trials, cohort, case-control, and cross-sectional designs.","Assess bias, confounding, applicability, and conflicts of interest."]},{title:"Ethics & patient safety",points:["Apply autonomy, beneficence, nonmaleficence, and justice to specific contexts.","Use systems thinking, handover, and incident learning to reduce preventable harm.","Protect privacy and obtain informed consent for learning and clinical procedures."]}],
  anatomy:[{title:"Regional anatomy",points:["Map major vessels, nerves, spaces, and organ relations by region.","Connect surface landmarks to examination and common procedures.","Use cross-sectional planes to orient CT and MRI anatomy."]},{title:"Neuroanatomy & special senses",points:["Localize lesions using long tracts, cranial nerves, and vascular territories.","Review visual pathways, auditory pathways, and pupillary reflexes.","Link spinal roots and peripheral nerves to patterns of weakness and sensory change."]},{title:"Histology & development",points:["Identify epithelial, connective, muscle, and nervous tissue features.","Relate tissue architecture to organ function and common pathology.","Review basic embryologic origins relevant to congenital anomalies."]}],
  physiology:[{title:"Cardiovascular & respiratory",points:["Relate pressure, flow, resistance, compliance, and cardiac output.","Understand oxygen carriage, gas exchange, and ventilation-perfusion relationships.","Predict compensatory responses to changes in volume, pressure, and oxygen demand."]},{title:"Renal & acid-base",points:["Trace filtration, reabsorption, secretion, and concentration of urine.","Use pH, PaCO₂, bicarbonate, and compensation to organize acid-base analysis.","Understand renal roles in potassium, sodium, water, and bicarbonate balance."]},{title:"Endocrine, neural & GI",points:["Follow hypothalamic-pituitary-target gland feedback loops.","Relate action potentials and synaptic transmission to neural function.","Review digestion, absorption, and hormonal regulation of metabolism."]}],
  biochem:[{title:"Metabolism & bioenergetics",points:["Compare fed and fasting states and major hormonal controls.","Connect glycolysis, gluconeogenesis, glycogen metabolism, and lipid oxidation.","Understand the TCA cycle, electron transport, oxidative phosphorylation, and redox balance."]},{title:"Molecular genetics",points:["Review DNA replication, transcription, translation, and gene regulation.","Compare autosomal dominant, recessive, X-linked, mitochondrial, and multifactorial inheritance.","Interpret variant terminology, penetrance, expressivity, and genetic counseling principles."]},{title:"Clinical biochemistry",points:["Relate enzyme defects to metabolites, pathway blocks, and clinical phenotypes.","Review vitamins, cofactors, nutrition, and common deficiency patterns.","Interpret laboratory assays with attention to units, reference ranges, and pre-analytic factors."]}],
  micro:[{title:"Bacteria, viruses, fungi & parasites",points:["Compare cellular structure, replication, transmission, and typical clinical syndromes.","Use exposure, geography, host status, and morphology to guide—not replace—diagnostic testing.","Understand specimen collection and the limitations of culture, antigen, and molecular tests."]},{title:"Host response & immunodeficiency",points:["Review innate sensors, complement, phagocytes, antibodies, and T-cell functions.","Connect immune defects to characteristic infection patterns while allowing for overlap.","Understand hypersensitivity, autoimmunity, and immune-mediated tissue injury."]},{title:"Vaccines & infection control",points:["Compare vaccine platforms and the principles of active and passive immunity.","Use standard and transmission-based precautions according to local guidance.","Apply antimicrobial stewardship and resistance prevention principles."]}],
  pathology:[{title:"Cell injury, adaptation & inflammation",points:["Compare reversible injury, apoptosis, necrosis, and cellular adaptations.","Review acute inflammation, chronic inflammation, wound repair, and fibrosis.","Connect vascular changes and inflammatory mediators to clinical findings."]},{title:"Neoplasia",points:["Compare benign and malignant behavior, invasion, and metastasis.","Understand oncogenes, tumor suppressors, DNA repair, and clonal evolution.","Distinguish grade, stage, screening, and tissue diagnosis."]},{title:"Organ pathology & laboratory patterns",points:["Relate gross and microscopic patterns to mechanisms and clinical syndromes.","Interpret pathology with specimen quality and sampling limitations in mind.","Use morphologic patterns as evidence, not as a substitute for clinical context."]}],
  pharm:[{title:"Pharmacokinetics & dosing",points:["Use bioavailability, volume of distribution, clearance, and half-life conceptually.","Compare loading and maintenance doses and understand accumulation at steady state.","Adjust monitoring and dosing to renal/hepatic function and drug-specific guidance."]},{title:"Receptors & response",points:["Compare potency, efficacy, partial agonism, antagonism, and dose-response curves.","Understand desensitization, tolerance, therapeutic window, and pharmacogenomics.","Separate pharmacodynamic effects from pharmacokinetic interactions."]},{title:"Prescribing safety",points:["Check indication, allergies, interactions, contraindications, and monitoring.","Consider age, pregnancy, comorbidities, organ function, and patient preferences.","Use medication reconciliation and clear instructions to reduce errors."]}],
  medicine:[{title:"Diagnostic approach",points:["Build a prioritized differential that includes can’t-miss and treatable conditions.","Interpret common blood tests, urinalysis, ECG, and imaging as patterns over time.","Reassess the working diagnosis when new evidence does not fit."]},{title:"Systems integration",points:["Cardiology and respiratory: chest pain, dyspnea, heart failure, infection, and vascular disease.","Renal, endocrine, and metabolic: AKI, electrolyte disorders, diabetes, and acid-base problems.","GI, hematology, and infection: bleeding, anemia, liver disease, fever, and sepsis."]},{title:"Longitudinal care",points:["Integrate prevention, multimorbidity, medication review, function, and patient goals.","Use evidence-based guidelines while adapting to local resources and individual context.","Plan follow-up, safety-net advice, and coordination across care settings."]}],
  surgery:[{title:"Perioperative assessment",points:["Review indication, urgency, comorbidities, medications, allergies, and functional status.","Understand fasting, venous thromboembolism prevention, infection prevention, and recovery planning.","Communicate procedural risks, alternatives, and patient goals during consent."]},{title:"Acute abdomen & trauma",points:["Recognize hemorrhage, obstruction, perforation, ischemia, and peritonitis red flags.","Use a structured trauma survey and repeat assessment after each intervention.","Coordinate early imaging, senior review, and surgical consultation when indicated."]},{title:"Wounds & postoperative care",points:["Review wound healing phases, closure principles, and risk factors for complications.","Assess fever, pain, bleeding, ileus, thromboembolism, and wound changes after surgery.","Escalate unexpected deterioration and follow local postoperative protocols."]}],
  obpeds:[{title:"Pregnancy & reproductive health",points:["Review normal physiologic changes, antenatal screening, and respectful counseling.","Recognize urgent symptoms such as heavy bleeding, severe headache, or reduced fetal movement.","Use confidential, trauma-informed, and nonjudgmental reproductive care."]},{title:"Newborn & child health",points:["Assess age-specific vital signs, feeding, hydration, growth, and development.","Recognize neonatal and pediatric emergencies, including respiratory distress and dehydration.","Use weight- and formulation-appropriate medication references and check maximum doses."]},{title:"Adolescent & preventive care",points:["Discuss confidentiality and its limits clearly and sensitively.","Review immunization, injury prevention, nutrition, mental health, and sexual health.","Partner with caregivers while respecting the young person's developmental autonomy."]}],
  neuropsych:[{title:"Neurologic localization",points:["Use mental status, cranial nerves, motor, sensory, coordination, gait, and reflex findings.","Localize to cortex, brainstem, spinal cord, root, peripheral nerve, neuromuscular junction, or muscle.","Recognize stroke, cord compression, seizure emergencies, and CNS infection red flags."]},{title:"Cognition & behavior",points:["Distinguish acute fluctuating delirium from chronic cognitive decline and mood symptoms.","Seek collateral history and assess medication, metabolic, infectious, and substance causes.","Use validated tools as aids, not substitutes for clinical assessment."]},{title:"Mental health & safety",points:["Assess mood, anxiety, psychosis, trauma, substance use, function, and patient priorities.","Ask directly about self-harm when indicated and make a collaborative safety plan.","Use non-stigmatizing language and urgent supports when immediate risk is present."]}],
  publichealth:[{title:"Epidemiology & study design",points:["Calculate and distinguish incidence, prevalence, risk, rate, and odds.","Assess selection bias, information bias, confounding, and effect modification.","Interpret confidence intervals and clinical significance alongside statistical significance."]},{title:"Screening & prevention",points:["Assess prevalence, test performance, lead time, overdiagnosis, and downstream harms.","Compare primary, secondary, and tertiary prevention strategies.","Use shared decisions and local screening eligibility recommendations."]},{title:"Ethics, systems & population health",points:["Consider consent, capacity, confidentiality, justice, and resource allocation.","Understand social determinants and structural influences on health outcomes.","Use quality improvement and public-health surveillance principles responsibly."]}]
};
const curriculumYears = [
  {id:"year-1",title:"YEAR 1 – FOUNDATIONAL MEDICAL SCIENCES",subjects:[
    ["Anatomy","anatomy"],["Histology","anatomy"],["Embryology","anatomy"],["Physiology","physiology"],["Biochemistry","biochem"],
    ["Pathology","pathology"],["Pharmacology","pharm"],["Microbiology","micro"],["Parasitology","infectious-disease"],
    ["Immunology","micro"],["Community Medicine","publichealth"],["Medical Ethics","foundations"],
    ["Introduction to Medicine","foundations"],["Physician-Patient Relationship","foundations"],["Research Methodology","publichealth"]
  ]},
  {id:"year-2",title:"YEAR 2 – ORGAN SYSTEMS AND DISEASES",subjects:[
    ["Cardiovascular System","cardiology"],["Respiratory System","respiratory"],["Gastrointestinal System","gastro"],
    ["Renal and Urinary System","nephrology"],["Endocrine System","endocrine"],["Nervous System","neuropsych"],
    ["Musculoskeletal System","rheumatology"],["Hematologic System","hematology"],["Immunologic System","micro"],
    ["Integumentary System (Dermatology)","dermatology"],["Reproductive System","obpeds"],["Obstetrics and Gynecology","obpeds"],
    ["Pediatrics","obpeds"],["Psychiatry","neuropsych"],["Ophthalmology","anatomy"],["Otorhinolaryngology (ENT)","anatomy"],
    ["Oncology","oncology"],["Nutrition","biochem"],["Infectious Diseases","infectious-disease"],["Community Medicine","publichealth"]
  ]},
  {id:"year-3",title:"YEAR 3 – CLINICAL MEDICINE",subjects:[
    ["Internal Medicine","medicine"],["General Surgery","surgery"],["Pediatrics","obpeds"],["Obstetrics and Gynecology","obpeds"],
    ["Orthopedics","rheumatology"],["Dermatology","dermatology"],["Psychiatry","neuropsych"],["Ophthalmology","anatomy"],
    ["Otorhinolaryngology (ENT)","anatomy"],["Radiology","imaging"],["Laboratory Medicine","hematology"],
    ["Emergency Medicine","critical-care"],["Clinical Pathology","pathology"],["Clinical Pharmacology","pharm"],
    ["Preventive Medicine","publichealth"]
  ]},
  {id:"year-4",title:"YEAR 4 – COMMUNITY MEDICINE AND RESEARCH",subjects:[
    ["Community Medicine","publichealth"],["Public Health","publichealth"],["Epidemiology","publichealth"],
    ["Biostatistics","foundations"],["Health Policy","publichealth"],["Research Methodology","publichealth"],
    ["Community Health Assessment","publichealth"],["Health Program Implementation","publichealth"],
    ["Preventive Medicine","publichealth"],["Environmental Health","publichealth"],["Occupational Health","publichealth"],
    ["Family Medicine","medicine"]
  ]},
  {id:"year-5",title:"YEAR 5 – CLINICAL INTERNSHIP",subjects:[
    ["Internal Medicine","medicine"],["General Surgery","surgery"],["Pediatrics","obpeds"],
    ["Obstetrics and Gynecology","obpeds"],["Emergency Medicine","critical-care"],["Community Medicine","publichealth"],
    ["Family Medicine","medicine"],["Preventive Medicine","publichealth"],["Clinical Rotations","medicine"],
    ["Elective Rotations","foundations"]
  ]}
];
const curriculumEntries=curriculumYears.flatMap((year,yearIndex)=>year.subjects.map(([title,sourceId],subjectIndex)=>({
  id:`${year.id}-subject-${subjectIndex+1}`,yearId:year.id,yearNumber:yearIndex+1,yearTitle:year.title,title,sourceId
})));

const AI_TOOLS = [
  {name:"ChatGPT", url:"https://chatgpt.com/", detail:"Free plan · explain concepts"},
  {name:"Google Gemini", url:"https://gemini.google.com/", detail:"Free access · study questions"},
  {name:"Claude", url:"https://claude.ai/", detail:"Free plan · summarize notes"},
  {name:"Perplexity", url:"https://www.perplexity.ai/", detail:"Free access · source discovery"}
];
const boardAreas = [
  {name:"Internal medicine", focus:"Broad systems coverage", note:"Integrate diagnosis, mechanisms, and first-line management across adult medicine."},
  {name:"Pathology & mechanisms", focus:"Cross-system foundation", note:"Cell injury, inflammation, neoplasia, and disease mechanisms support clinical vignettes."},
  {name:"Pharmacology", focus:"Cross-system foundation", note:"Mechanisms, adverse effects, contraindications, interactions, and safe prescribing."},
  {name:"Microbiology & infection", focus:"Common clinical theme", note:"Organism clues, host factors, infection control, and antimicrobial principles."},
  {name:"Obstetrics & pediatrics", focus:"Core clinical theme", note:"Time-sensitive complications, prevention, growth, and age-specific care."},
  {name:"Anatomy & physiology", focus:"Foundational sciences", note:"Structural relationships and mechanisms support localization and clinical reasoning."},
  {name:"Public health & ethics", focus:"Professional foundations", note:"Prevention, epidemiology, communication, and professional responsibilities."}
];
const plePracticeQuestions = [
  {year:"2010",subject:"Physiology",q:"A 70 kg adult has a heart rate of 80/min and a stroke volume of 70 mL/beat. The approximate cardiac output is:",opts:["3.5 L/min","5.6 L/min","7.0 L/min","14 L/min"],a:1,why:"Cardiac output = heart rate x stroke volume: 80 x 70 mL = 5,600 mL/min, or 5.6 L/min."},
  {year:"2011",subject:"Microbiology",q:"Which immune component is most directly responsible for presenting intracellular viral peptides to CD8+ T cells?",opts:["MHC class I","MHC class II","IgA","Complement C3"],a:0,why:"MHC class I presents intracellular peptides to CD8+ cytotoxic T cells."},
  {year:"2012",subject:"Pathology",q:"Which response is a programmed form of cell death that minimizes inflammation early in the process?",opts:["Necrosis","Apoptosis","Metaplasia","Hyperplasia"],a:1,why:"Apoptosis is caspase-mediated, regulated cell death with relatively preserved membranes early and limited inflammation."},
  {year:"2013",subject:"Pharmacology",q:"Which description distinguishes pharmacokinetics from pharmacodynamics?",opts:["Dose from benefit","What the body does to a drug versus what the drug does to the body","Mechanism from diagnosis","Absorption from adverse effects"],a:1,why:"Pharmacokinetics covers ADME; pharmacodynamics covers receptor, cellular, and clinical effects."},
  {year:"2014",subject:"Internal Medicine",q:"A patient has sudden unilateral weakness and facial droop within the last hour. What is the priority?",opts:["Urgent stroke pathway assessment","Outpatient follow-up","Routine ECG at the end of the week","Observation only"],a:0,why:"Sudden focal neurologic deficits require rapid emergency assessment and time-sensitive imaging/treatment pathways."},
  {year:"2015",subject:"Surgery",q:"The primary trauma survey's first priority is:",opts:["Definitive repair","Airway with cervical spine protection when indicated","Detailed family history","A full medication inventory"],a:1,why:"The primary survey follows the ABCDE sequence and addresses immediate threats to life."},
  {year:"2016",subject:"Pediatrics",q:"For interpreting a child's growth, the most informative approach is to:",opts:["Use one percentile as a diagnosis","Compare trend over time with clinical context","Ignore age and prior measurements","Compare directly with adult ranges"],a:1,why:"Serial measurements, velocity, family context, and development are more useful than a single percentile."},
  {year:"2017",subject:"Obstetrics",q:"Severe headache with visual symptoms in pregnancy most appropriately requires:",opts:["Prompt clinical assessment","No action if the patient feels hungry","Routine dental review","Waiting until the next scheduled visit"],a:0,why:"These features can indicate a serious hypertensive or neurologic pregnancy complication."},
  {year:"2018",subject:"Neurology",q:"Sudden onset of acute confusion with fluctuating attention most strongly suggests:",opts:["Delirium","Stable personality trait","Chronic hyperopia","A healed fracture"],a:0,why:"Delirium is an acute, fluctuating disturbance of attention and awareness requiring investigation for an underlying cause."},
  {year:"2019",subject:"Cardiology",q:"Which ECG component represents ventricular depolarization?",opts:["P wave","PR segment","QRS complex","T wave"],a:2,why:"The QRS complex represents ventricular depolarization; the T wave represents ventricular repolarization."},
  {year:"2020",subject:"Pulmonary",q:"A low FEV1/FVC ratio is most useful for identifying:",opts:["Airflow obstruction","Microcytic anemia","Kidney injury","Liver failure"],a:0,why:"A reduced FEV1/FVC ratio indicates airflow obstruction when interpreted with reference limits and clinical context."},
  {year:"2021",subject:"Nephrology",q:"In acid-base interpretation, metabolic acidosis initially lowers:",opts:["Bicarbonate","PaO2","Hemoglobin","Serum albumin"],a:0,why:"Primary metabolic acidosis produces a low bicarbonate and low pH, with compensatory decrease in PaCO2."},
  {year:"2022",subject:"Endocrinology",q:"Primary hypothyroidism most classically produces:",opts:["High TSH and low free T4","Low TSH and low free T4","High TSH and high free T4","Normal TSH and normal free T4"],a:0,why:"Thyroid failure lowers circulating thyroid hormone, reducing feedback and increasing TSH."},
  {year:"2023",subject:"Hematology",q:"A reticulocyte count mainly helps determine:",opts:["Whether marrow production is responding to anemia","A patient's exact diagnosis","The size of the spleen","Whether transfusion is always needed"],a:0,why:"Reticulocytes indicate whether marrow production is increased or inadequate relative to the degree of anemia."},
  {year:"2024",subject:"Public Health",q:"Incidence measures:",opts:["New cases over a defined period","Existing cases at one instant","Test specificity","Disease severity"],a:0,why:"Incidence describes new cases among a population at risk during a specified time period."},
  {year:"2025",subject:"Ethics",q:"Respect for a capable adult's informed refusal is principally an application of:",opts:["Autonomy","Beneficence alone","Justice alone","Nonmaleficence only"],a:0,why:"Autonomy supports informed, voluntary choices, including refusal, when decision-making capacity and information are adequate."}
];
const state = {
  view:"overview", topicId:null, quizTopic:"foundations", level:"Easy", questionIndex:0,
  answered:false, score:0, flashIndex:0, flashRevealed:false, selectedMatch:null, matched:[], matchCards:[],
  pleYear:"All", pleAnswers:{}
};
const content = document.getElementById("app-content");
const toast = document.getElementById("toast");
const progress = JSON.parse(localStorage.getItem("medora-progress") || "{}");
const $ = (selector, root=document) => root.querySelector(selector);
const escapeHtml = text => String(text).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2300);
}
function setView(view) {
  state.view = view;
  state.topicId = null;
  document.querySelectorAll(".nav-link[data-view]").forEach(link => link.classList.toggle("active", link.dataset.view === view));
  const names = {overview:"Overview",topics:"Topic library",quizzes:"Quiz room",ple:"PLE review",trends:"Board focus",games:"Study games",tutor:"AI study buddy"};
  $("#crumb-current").textContent = names[view] || "Overview";
  render();
}
function openTopic(id) {
  state.topicId = id;
  state.view = "topics";
  document.querySelectorAll(".nav-link[data-view]").forEach(link => link.classList.toggle("active", link.dataset.view === "topics"));
  $("#crumb-current").textContent = curriculumEntries.find(topic => topic.id === id)?.title || topics.find(topic => topic.id === id)?.title || "Topic";
  render();
  window.scrollTo({top:0,behavior:"smooth"});
}
function render() {
  const views = {overview:renderOverview,topics:renderTopics,quizzes:renderQuiz,ple:renderPLE,trends:renderTrends,games:renderGames,tutor:renderTutor};
  (views[state.view] || renderOverview)();
}
function topicRows(items) {
  return items.map(topic => `<button class="topic-row" data-topic="${topic.id}">
    <span class="topic-icon">${topic.icon}</span><span class="topic-info"><strong>${topic.title}</strong><span>${topic.category} · ${topic.stage}</span></span>
    <span class="progress-wrap"><span class="progress-label">${progress[topic.id] || progress[topic.sourceId] || 0}% reviewed</span><span class="progress-track"><span class="progress-fill" style="width:${progress[topic.id] || progress[topic.sourceId] || 0}%"></span></span></span></button>`).join("");
}
function renderOverview() {
  const reviewed = Object.values(progress).filter(value => value > 0).length;
  const today = new Intl.DateTimeFormat("en-US",{weekday:"long",month:"long",day:"numeric"}).format(new Date()).toUpperCase();
  const topicCount = curriculumEntries.length;
  const starterTopics=curriculumEntries.slice(0,4).map(entry=>({
    ...topics.find(topic=>topic.id===entry.sourceId),id:entry.id,sourceId:entry.sourceId,title:entry.title,stage:`Year ${entry.yearNumber}`
  }));
  content.innerHTML = `<div class="welcome-row"><div><p class="eyebrow">${today}</p><h1>A little progress, every day.</h1><p class="welcome-copy">Your study space for building knowledge that stays with you.</p></div><div class="date-pill">▦ &nbsp; Study dashboard</div></div>
    <section class="hero"><div class="hero-copy"><p class="eyebrow">YOUR NEXT STEP</p><h2>Strong foundations. Confident clinical thinking.</h2><p>Explore a topic, test what you know, and make your next review session count.</p><button class="primary-btn" data-action="continue">Continue studying <span>→</span></button></div><div class="hero-art" aria-hidden="true"><div class="hero-orbit"></div><div class="hero-cross">+</div><div class="hero-book">✚</div></div></section>
    <div class="stats-grid">
      <div class="stat-card"><div class="stat-top"><span>Topics in your library</span><span class="stat-icon">▤</span></div><div class="stat-number">${topicCount}</div><div class="stat-note">Subjects across the five-year PLE study map</div></div>
      <div class="stat-card"><div class="stat-top"><span>Topics you've started</span><span class="stat-icon">◉</span></div><div class="stat-number">${reviewed}<span style="font-size:12px;color:#98a3b2"> / ${topicCount}</span></div><div class="stat-note">Your progress is saved on this device</div></div>
      <div class="stat-card"><div class="stat-top"><span>Quiz levels</span><span class="stat-icon">✓</span></div><div class="stat-number">4</div><div class="stat-note">Easy · Med · Hard · Hell</div></div>
      <div class="stat-card"><div class="stat-top"><span>Study at your pace</span><span class="stat-icon">♡</span></div><div class="stat-number">∞</div><div class="stat-note">No streaks, no pressure—just learning</div></div>
    </div>
    <div class="dashboard-grid"><section class="panel"><div class="panel-heading"><h3>Pick up where you left off</h3><button class="text-link" data-view="topics">All topics →</button></div><div class="topic-list">${topicRows(starterTopics)}</div></section>
    <div class="right-column"><section class="focus-card"><div class="focus-top"><strong>PLE review, made thoughtful</strong><span class="focus-chip">2010–2025</span></div><h3>Study patterns without relying on leaks.</h3><p>Practice PLE-style questions, review core topics, and verify the scope through official PRC sources.</p><button class="primary-btn" data-view="ple">Open PLE review →</button></section>
    <div class="quick-links"><button class="quick-link" data-view="quizzes"><span>✓</span> Start a quiz</button><button class="quick-link" data-view="games"><span>✳</span> Play & review</button></div></div></div>`;
  bindCommon();
}
function renderTopics(query="") {
  if(state.topicId) return renderTopicDetail();
  const normalized = query.trim().toLowerCase();
  const filtered = curriculumEntries.filter(entry => {
    const topic=topics.find(item=>item.id===entry.sourceId);
    const modules=topic.modules||originalTopicModules[topic.id]||[];
    const searchable=`${entry.title} ${entry.yearTitle} ${topic.category} ${topic.description} ${topic.terms.flat().join(" ")} ${topic.know.join(" ")} ${modules.map(module=>`${module.title} ${module.points.join(" ")}`).join(" ")}`;
    return searchable.toLowerCase().includes(normalized);
  });
  const yearSections=curriculumYears.map(year=>{
    const entries=filtered.filter(entry=>entry.yearId===year.id);
    if(!entries.length)return "";
    return `<section class="curriculum-year"><div class="curriculum-year-heading"><h2>${year.title}</h2><span>${entries.length} subjects</span></div><div class="topic-grid">${entries.map(entry=>{
      const topic=topics.find(item=>item.id===entry.sourceId);
      return `<button class="topic-card" data-topic="${entry.id}"><div class="topic-card-head"><span class="topic-icon">${topic.icon}</span><span class="topic-tag">Year ${entry.yearNumber}</span></div><h3>${entry.title}</h3><p>${topic.description}</p><div class="topic-card-bottom"><span>PLE subject</span><span>${progress[entry.id]||progress[entry.sourceId]||0}% reviewed &nbsp; →</span></div></button>`;
    }).join("")}</div></section>`;
  }).join("");
  content.innerHTML = `<div class="welcome-row"><div><p class="eyebrow">PLE TOPIC LIBRARY · ${filtered.length} SUBJECTS</p><h1>Review the PLE curriculum.</h1><p class="welcome-copy">Browse the five-year study map. Repeated subjects appear in each year as separate review entries.</p></div></div>
    ${filtered.length ? yearSections : `<div class="panel empty-state"><strong>No matching topics</strong>Try a system, subject, or year of study.</div>`}`;
  bindCommon();
}
function getLessonTerms(topic, module, moduleIndex) {
  const overrides=lessonTermOverrides[topic.id]?.[moduleIndex];
  if(overrides){
    return overrides.map(term=>topic.terms.find(([name])=>name===term)).filter(Boolean);
  }
  const lessonText = `${module.title} ${module.points.join(" ")}`.toLowerCase();
  const rankedTerms = topic.terms.map(([term,meaning],order) => {
    const words = term.toLowerCase().match(/[a-z0-9+]+/g) || [];
    const score = words.reduce((total,word) => total + (word.length > 3 && lessonText.includes(word) ? 1 : 0),0);
    return {term,meaning,score,order};
  }).sort((left,right) => right.score-left.score || left.order-right.order);
  const selected = rankedTerms.filter(item=>item.score>0).slice(0,3);
  const fallbackStart = (moduleIndex*3)%topic.terms.length;
  for(let offset=0;selected.length<3&&offset<topic.terms.length;offset++){
    const [term,meaning]=topic.terms[(fallbackStart+offset)%topic.terms.length];
    if(!selected.some(item=>item.term===term))selected.push({term,meaning});
  }
  return selected.map(({term,meaning})=>[term,meaning]);
}
function renderTopicDetail() {
  const curriculumEntry=curriculumEntries.find(entry=>entry.id===state.topicId);
  const topic = topics.find(item => item.id === (curriculumEntry?.sourceId||state.topicId));
  if(!topic) { state.topicId = null; renderTopics(); return; }
  const displayTitle=curriculumEntry?.title||topic.title;
  const flow = topic.visual.map((step,index) => `<div class="flow-step"><span>${step}</span><small>${index+1}</small></div>${index<topic.visual.length-1?'<span class="flow-arrow">→</span>':''}`).join("");
  const modules = topic.modules || originalTopicModules[topic.id] || [];
  content.innerHTML = `<button class="detail-back" data-action="back-topics">← &nbsp; All topics</button>
    <section class="detail-header"><span class="topic-icon">${topic.icon}</span><div><p class="eyebrow">PLE REVIEW${curriculumEntry?` · YEAR ${curriculumEntry.yearNumber}`:` · ${topic.category.toUpperCase()}`}</p><h1>${displayTitle}</h1><p>${topic.description}</p></div><div class="detail-actions"><button class="secondary-btn" data-action="topic-quiz" data-id="${topic.id}">Take PLE-style quiz →</button></div></section>
    <div class="detail-layout"><div class="detail-main">
      <section class="topic-section terms-section"><h3 class="study-section-heading">TERMS <span>= Meaning</span></h3><p class="terms-purpose"><strong>Purpose: </strong>${topic.purpose}</p><ul class="glossary-list">${topic.terms.map(([term,definition])=>`<li class="term-item"><strong>${term}</strong><span>${definition}</span></li>`).join("")}</ul></section>
      <section class="topic-section must-know-section"><h3 class="study-section-heading">MUST KNOW</h3><ul class="must-know-list">${topic.know.map(item=>`<li>${item}</li>`).join("")}</ul></section>
      <section class="topic-section"><h3>PLE lessons & key concepts</h3><p>Use each lesson to review core terminology, mechanisms, and exam-relevant clinical reasoning. Confirm detailed recommendations with current references and official guidance.</p><div class="review-module-grid">${modules.map((module,index)=>`<article class="review-module"><h4>Lesson ${index+1}: ${module.title}</h4><h5>TERMS = Meaning</h5><ul class="lesson-term-list">${getLessonTerms(topic,module,index).map(([term,meaning])=>`<li><strong>${term}:</strong> ${meaning}</li>`).join("")}</ul><h5>PLE must know</h5><ul class="lesson-points">${module.points.map(point=>`<li>${point}</li>`).join("")}</ul></article>`).join("")}</div></section>
      <section class="topic-section"><h3>See the big picture</h3><div class="flow-graphic">${flow}</div><p class="disclaimer">${topic.visualNote} · Schematic for learning, not a diagnostic tool.</p></section>
    </div><aside class="detail-aside"><div class="fun-fact"><strong>✦ &nbsp;A fun fact</strong>${topic.fact}</div>
      <section class="topic-section"><h3>Make it stick</h3><p>Try active recall: explain one key idea in your own words, then check what you missed.</p><button class="secondary-btn" data-action="topic-game" data-id="${topic.id}">Play a quick review game →</button></section>
      <section class="topic-section"><h3>Quiz difficulty</h3><p>Each topic includes four questions, from foundational recall to challenging application.</p><button class="primary-btn" data-action="topic-quiz" data-id="${topic.id}">Start Easy →</button></section></aside></div>`;
  bindCommon();
}
function chooseQuizTopic(id) { state.quizTopic=id; state.level="Easy"; state.questionIndex=0; state.answered=false; state.score=0; renderQuiz(); }
function renderQuiz() {
  const topic=topics.find(item=>item.id===state.quizTopic)||topics[0];
  const question=topic.quiz.find(item=>item.level===state.level);
  const levels=["Easy","Med","Hard","Hell"];
  content.innerHTML=`<div class="welcome-row"><div><p class="eyebrow">QUIZ ROOM</p><h1>Practice makes progress.</h1><p class="welcome-copy">Choose a topic and difficulty. Read the explanation, whether you get it right or not.</p></div></div>
    <div class="panel" style="margin-bottom:14px"><div class="panel-heading"><h3>Choose a topic</h3><span class="topic-tag">${topic.stage}</span></div><div class="quiz-controls">${topics.map(item=>`<button class="level-btn ${item.id===topic.id?'selected':''}" data-quiz-topic="${item.id}">${item.icon} ${item.title}</button>`).join("")}</div>
    <div class="panel-heading" style="margin:5px 0 10px"><h3>Choose your level</h3></div><div class="quiz-controls">${levels.map(level=>`<button class="level-btn ${state.level===level?'selected':''}" data-level="${level}">${level}</button>`).join("")}</div></div>
    <section class="quiz-card"><div class="quiz-meta"><span>${topic.title} · ${state.level}</span><span>${state.answered?1:0} / 1 answered &nbsp; · &nbsp; Score ${state.score}</span></div><h3>${question.q}</h3>
      <div class="answer-list">${question.opts.map((option,index)=>`<button class="answer-option ${state.answered&&index===question.a?'correct':''} ${state.answered&&state.selectedAnswer===index&&index!==question.a?'incorrect':''}" data-answer="${index}" ${state.answered?'disabled':''}>${String.fromCharCode(65+index)}. &nbsp; ${option}</button>`).join("")}</div>
      ${state.answered?`<div class="quiz-feedback"><strong>${state.selectedAnswer===question.a?"That's right!":"Good attempt."}</strong> ${question.why}</div>`:""}
      <div class="quiz-footer"><span class="disclaimer">For study only · Verify clinical decisions with trusted references.</span>${state.answered?'<button class="primary-btn" data-action="next-question">Next difficulty →</button>':''}</div></section>`;
  bindCommon();
}
function renderPLE() {
  const years=["All",...plePracticeQuestions.map(item=>item.year)];
  const filtered=state.pleYear==="All"?plePracticeQuestions:plePracticeQuestions.filter(item=>item.year===state.pleYear);
  content.innerHTML=`<div class="welcome-row"><div><p class="eyebrow">PHILIPPINE PHYSICIAN LICENSURE EXAMINATION</p><h1>PLE review · 2010–2025</h1><p class="welcome-copy">Original PLE-style practice questions with answers and explanations.</p></div></div>
    <div class="ple-actions">
      <label for="ple-year">Review year</label>
      <select id="ple-year" class="ple-year-select">${years.map(year=>`<option value="${year}" ${state.pleYear===year?"selected":""}>${year==="All"?"2010–2025: All years":year}</option>`).join("")}</select>
      <a class="secondary-btn" href="https://www.prc.gov.ph/" target="_blank" rel="noopener noreferrer">Official PRC website ↗</a>
    </div>
    <div class="ple-question-grid">${filtered.map((item,index)=>{
      const key=`${item.year}-${index}`;
      const selected=state.pleAnswers[key];
      return `<article class="ple-question-card">
        <div class="ple-question-meta"><span>${item.year}</span><span>${item.subject}</span></div>
        <h3>${item.q}</h3>
        <div class="answer-list">${item.opts.map((option,optIndex)=>{
          const isCorrect=optIndex===item.a;
          const isSelected=selected===optIndex;
          return `<button class="answer-option ${selected!==undefined&&isCorrect?"correct":""} ${selected!==undefined&&isSelected&&!isCorrect?"incorrect":""}" data-ple-answer="${key}" data-option="${optIndex}" ${selected!==undefined?"disabled":""}>${String.fromCharCode(65+optIndex)}. &nbsp; ${option}</button>`;
        }).join("")}</div>
        ${selected!==undefined?`<div class="quiz-feedback"><strong>${selected===item.a?"Correct.":"Review this one."}</strong> ${item.why}</div>`:""}
      </article>`;
    }).join("")}</div>`;
  bindCommon();
  $("#ple-year")?.addEventListener("change",event=>{state.pleYear=event.target.value;renderPLE();});
  content.querySelectorAll("[data-ple-answer]").forEach(button=>button.addEventListener("click",()=>{
    const key=button.dataset.pleAnswer;
    if(state.pleAnswers[key]!==undefined)return;
    state.pleAnswers[key]=Number(button.dataset.option);
    renderPLE();
  }));
}
function renderTrends() {
  content.innerHTML=`<div class="welcome-row"><div><p class="eyebrow">BOARD REVIEW · 2010–2025</p><h1>Focus on durable foundations.</h1><p class="welcome-copy">A practical map of commonly emphasized medical knowledge areas.</p></div></div>
    <div class="board-banner"><strong>Important context:</strong> No country or licensing board was specified, and past-question sets are not consistently public. The themes below are a qualitative study guide based on broadly taught medical curricula—not verified counts or year-by-year analysis of 2010–2025 exams. Board content and weighting vary by country and year. Use your regulator's official blueprint and released sample questions as the authority; no topic list predicts future questions.</div>
    <div class="trend-grid">${boardAreas.map(area=>`<article class="trend-card"><h3>${area.name}</h3><p>${area.note}</p><span class="study-lens">${area.focus}</span><div style="margin-top:12px"><button class="text-link" data-search-topic="${area.name}">Browse related topics →</button></div></article>`).join("")}</div>
    <p class="disclaimer">The quizzes in this app are original educational questions, not copied past-board questions. These themes are not official exam statistics or medical advice. Always consult current guidelines and local protocols.</p>`;
  bindCommon();
}
function prepareMatchCards() {
  const pairs=[["Homeostasis","Stable internal environment"],["ADME","Drug movement through the body"],["MHC I","Presents to CD8+ T cells"],["Incidence","New cases over time"]];
  state.matchCards=pairs.flatMap((pair,index)=>pair.map((text,side)=>({text,pair:index,side,key:`${index}-${side}`}))).sort(()=>Math.random()-.5);
  state.selectedMatch=null;state.matched=[];
}
function renderGames() {
  if(!state.matchCards.length)prepareMatchCards();
  const flash=topics.map(topic=>topic.terms[0]);
  const [front,back]=flash[state.flashIndex%flash.length];
  const cards=state.matchCards.map(card=>`<button class="match-card ${state.selectedMatch===card.key?'selected':''} ${state.matched.includes(card.pair)?'matched':''}" data-match="${card.key}" ${state.matched.includes(card.pair)?'disabled':''}>${card.text}</button>`).join("");
  content.innerHTML=`<div class="welcome-row"><div><p class="eyebrow">STUDY GAMES</p><h1>Review can be playful.</h1><p class="welcome-copy">Low-stakes activities to revisit the ideas you have been learning.</p></div></div>
    <div class="game-layout"><section class="game-card"><div class="panel-heading"><h3>Flashcard flip</h3><span class="topic-tag">Quick recall</span></div>
      <div class="flashcard" data-action="flip-card"><div><small>${state.flashRevealed?"Definition":"Term"} · tap to flip</small><strong>${state.flashRevealed?back:front}</strong><span>${state.flashRevealed?"Try to explain it without looking.":"Take a guess before revealing the answer."}</span></div></div>
      <div class="flash-actions"><button class="quiet-btn" data-action="prev-flash">← Previous</button><button class="secondary-btn" data-action="flip-card">${state.flashRevealed?"Show term":"Reveal answer"}</button><button class="quiet-btn" data-action="next-flash">Next →</button></div></section>
    <section class="game-card"><div class="panel-heading"><h3>Match the concept</h3><span class="topic-tag">Pairs ${state.matched.length}/4</span></div><p class="disclaimer" style="margin:0 0 12px">Tap a term, then its matching definition.</p><div class="match-grid">${cards}</div>${state.matched.length===4?'<p class="quiz-feedback"><strong>All matched!</strong> Nice work. Shuffle for another round.</p><button class="secondary-btn" data-action="shuffle-match">Play again</button>':''}</section></div>`;
  bindCommon();
}
function renderTutor() {
  content.innerHTML=`<div class="welcome-row"><div><p class="eyebrow">AI STUDY BUDDY</p><h1>Study smarter, with a second opinion.</h1><p class="welcome-copy">Free AI tools can help explain concepts. Always verify medical facts with trusted sources.</p></div></div>
    <div class="tutor-layout"><section class="tutor-card"><h3>Make a study prompt</h3><p>Choose what you are studying and generate a prompt to take to any AI assistant. Do not enter patient-identifying or confidential information.</p>
      <label for="prompt-topic" class="disclaimer">Topic or question</label><textarea class="prompt-box" id="prompt-topic" placeholder="e.g., Explain the renin–angiotensin–aldosterone system at a second-year medical student level."></textarea>
      <button class="primary-btn" data-action="copy-prompt">Copy study prompt</button><div class="fun-fact" style="margin-top:14px"><strong>Use AI responsibly</strong>AI can make confident mistakes, especially in medicine. Verify with your course materials, textbooks, official guidelines, and faculty. Never use generated output alone for patient care or urgent decisions.</div></section>
    <aside class="tutor-card"><h3>Free AI tools to explore</h3><p>Free access and features can change by region and over time. Check each provider's current terms and privacy settings.</p><div class="ai-links">${AI_TOOLS.map(tool=>`<a class="ai-link" href="${tool.url}" target="_blank" rel="noopener noreferrer">${tool.name}<span>${tool.detail} ↗</span></a>`).join("")}</div><p class="disclaimer">These are independent third-party services. Medora does not send your data to them automatically.</p></aside></div>`;
  bindCommon();
}
function bindCommon() {
  content.querySelectorAll("[data-view]").forEach(button=>button.addEventListener("click",()=>setView(button.dataset.view)));
  document.querySelectorAll("[data-topic]").forEach(button=>button.addEventListener("click",()=>openTopic(button.dataset.topic)));
  document.querySelectorAll("[data-level]").forEach(button=>button.addEventListener("click",()=>{state.level=button.dataset.level;state.answered=false;state.selectedAnswer=undefined;renderQuiz();}));
  document.querySelectorAll("[data-quiz-topic]").forEach(button=>button.addEventListener("click",()=>chooseQuizTopic(button.dataset.quizTopic)));
  document.querySelectorAll("[data-answer]").forEach(button=>button.addEventListener("click",()=>{
    if(state.answered)return;
    state.answered=true;state.selectedAnswer=Number(button.dataset.answer);
    if(state.selectedAnswer===topics.find(item=>item.id===state.quizTopic).quiz.find(item=>item.level===state.level).a)state.score++;
    const topic=topics.find(item=>item.id===state.quizTopic);
    progress[topic.id]=Math.min(100,(progress[topic.id]||0)+10);
    localStorage.setItem("medora-progress",JSON.stringify(progress));
    renderQuiz();
  }));
  document.querySelectorAll("[data-action]").forEach(button=>button.addEventListener("click",()=>handleAction(button.dataset.action,button.dataset.id)));
  document.querySelectorAll("[data-search-topic]").forEach(button=>button.addEventListener("click",()=>{
    const value=button.dataset.searchTopic.toLowerCase();
    const mapping={"internal medicine":"medicine","pathology & mechanisms":"pathology","pharmacology":"pharm","microbiology & infection":"micro","obstetrics & pediatrics":"obpeds","anatomy & physiology":"physiology","public health & ethics":"publichealth"};
    openTopic(mapping[value]||"foundations");
  }));
}
function handleAction(action,id) {
  if(action==="continue")openTopic("foundations");
  if(action==="back-topics"){state.topicId=null;setView("topics");}
  if(action==="topic-quiz"){chooseQuizTopic(id);setView("quizzes");}
  if(action==="topic-game")setView("games");
  if(action==="next-question"){
    const levels=["Easy","Med","Hard","Hell"];
    state.level=levels[(levels.indexOf(state.level)+1)%levels.length];
    state.answered=false;state.selectedAnswer=undefined;renderQuiz();
  }
  if(action==="flip-card"){state.flashRevealed=!state.flashRevealed;renderGames();}
  if(action==="next-flash"){state.flashIndex++;state.flashRevealed=false;renderGames();}
  if(action==="prev-flash"){state.flashIndex=(state.flashIndex+topics.length-1)%topics.length;state.flashRevealed=false;renderGames();}
  if(action==="shuffle-match"){prepareMatchCards();renderGames();}
  if(action==="copy-prompt"){
    const question=$("#prompt-topic")?.value.trim();
    if(!question){showToast("Add a topic or question first.");return;}
    const prompt=`Act as a careful medical study tutor. Explain this for a medical student: ${question}\nUse accurate, evidence-aware language. Separate established facts from uncertainty, explain the reasoning step by step, and suggest trusted references to verify. This is for education, not patient-specific medical advice.`;
    navigator.clipboard?.writeText(prompt).then(()=>showToast("Study prompt copied.")).catch(()=>showToast("Clipboard unavailable—please copy the text manually."));
    if(!navigator.clipboard)showToast("Clipboard unavailable—please copy the text manually.");
  }
}
document.querySelectorAll(".nav-link[data-view]").forEach(link=>link.addEventListener("click",()=>setView(link.dataset.view)));
$("#theme-toggle").addEventListener("click",()=>{
  document.body.classList.toggle("dark");
  const isDark=document.body.classList.contains("dark");
  localStorage.setItem("medora-theme",isDark?"dark":"light");
  $("#theme-icon").textContent=isDark?"☀":"☾";
});
if(localStorage.getItem("medora-theme")==="dark"){document.body.classList.add("dark");$("#theme-icon").textContent="☀";}
$("#global-search").addEventListener("input",event=>{
  if(state.view!=="topics"||state.topicId){state.view="topics";state.topicId=null;document.querySelectorAll(".nav-link[data-view]").forEach(link=>link.classList.toggle("active",link.dataset.view==="topics"));$("#crumb-current").textContent="Topic library";}
  renderTopics(event.target.value);
});
$("#global-search").addEventListener("keydown",event=>{if(event.key==="Escape"){event.target.value="";event.target.blur();renderTopics();}});
document.addEventListener("keydown",event=>{
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();$("#global-search").focus();}
});
document.addEventListener("click",event=>{
  const match=event.target.closest("[data-match]");
  if(!match||match.disabled)return;
  const card=state.matchCards.find(item=>item.key===match.dataset.match);
  if(!card)return;
  if(!state.selectedMatch){state.selectedMatch=card.key;renderGames();return;}
  const first=state.matchCards.find(item=>item.key===state.selectedMatch);
  if(first.key===card.key){state.selectedMatch=null;renderGames();return;}
  if(first.pair===card.pair&&first.side!==card.side){state.matched.push(card.pair);state.selectedMatch=null;showToast("That's a match!");}
  else{state.selectedMatch=null;showToast("Not quite—try another pair.");}
  renderGames();
});
document.querySelector(".nav-count").textContent=curriculumEntries.length;
render();
