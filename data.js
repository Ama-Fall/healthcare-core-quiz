/* Healthcare Core Facts — real content v1 (Dec 11, 2026).
   Source: ~/workspace/your_files/healthcare-core-facts.md (90 facts + 64-entry terminology guide, sourced).
   LIVING SITE: to add information later, append questions/flashcards/categories with NEW stable IDs;
   never renumber existing IDs. Saved progress, missed, and flashcard markings key on IDs. See README.md. */
window.QUIZ_DATA = {
 "version": 1,
 "categories": [
  {
   "id": "vitals",
   "title": "Vital signs and body numbers",
   "blurb": "Pulse, pressure, breathing, temperature, body mass index."
  },
  {
   "id": "systems",
   "title": "Organ systems",
   "blurb": "What each system does, one line at a time."
  },
  {
   "id": "organs",
   "title": "Major organs and flow",
   "blurb": "Heart flow, lungs, liver, kidneys, pancreas, brain."
  },
  {
   "id": "labs",
   "title": "Blood, acid-base, and labs",
   "blurb": "Common adult study ranges and what they point to."
  },
  {
   "id": "fluids",
   "title": "Fluids, electrolytes, kidneys",
   "blurb": "Water, sodium, potassium, urine output, edema."
  },
  {
   "id": "safety",
   "title": "Infection control and safety",
   "blurb": "Hand hygiene, precautions, patient identification."
  },
  {
   "id": "conversions",
   "title": "Units and conversions",
   "blurb": "Kilograms, milliliters, milligrams, temperatures."
  },
  {
   "id": "advanced",
   "title": "A few advanced ideas",
   "blurb": "Homeostasis, compensation, cardiac output, shock."
  },
  {
   "id": "redflags",
   "title": "Red flags",
   "blurb": "Findings worth escalating fast."
  },
  {
   "id": "terminology",
   "title": "Medical terminology",
   "blurb": "Decode words from their parts, plus common terms."
  }
 ],
 "questions": [
  {
   "id": "vitals-01",
   "category": "vitals",
   "level": "basics",
   "q": "What is the usual resting heart rate range for a healthy adult?",
   "choices": [
    "100 to 140 beats per minute",
    "40 to 60 beats per minute",
    "80 to 120 beats per minute",
    "60 to 100 beats per minute"
   ],
   "answer": 3,
   "why": "A healthy adult at rest is usually 60 to 100 beats per minute. Context and baseline still matter.",
   "wrong": [
    "Rates over 100 at rest are tachycardia, not the usual resting range.",
    "That range is below the usual adult range, though trained athletes may run low.",
    "The top of this range is already above the usual resting limit of 100.",
    null
   ]
  },
  {
   "id": "vitals-02",
   "category": "vitals",
   "level": "basics",
   "q": "An adult sitting quietly has a heart rate of 112 beats per minute. What term fits best?",
   "choices": [
    "Bradycardia, a slow rate",
    "A normal resting rate",
    "Apnea, a breathing pause",
    "Tachycardia, a fast rate"
   ],
   "answer": 3,
   "why": "Tachycardia is a heart rate over 100 beats per minute.",
   "wrong": [
    "Bradycardia is under 60 beats per minute, the opposite direction.",
    "The usual resting range ends at 100, so 112 is above it.",
    "Apnea means no breathing; it does not describe heart rate.",
    null
   ]
  },
  {
   "id": "vitals-03",
   "category": "vitals",
   "level": "basics",
   "q": "What is the usual resting respiratory rate for an adult in this study set?",
   "choices": [
    "6 to 10 breaths per minute",
    "12 to 18 breaths per minute",
    "30 to 40 breaths per minute",
    "20 to 28 breaths per minute"
   ],
   "answer": 1,
   "why": "Resting respiratory rate is usually 12 to 18 breaths per minute; some sources teach 12 to 20.",
   "wrong": [
    "That is slower than the usual resting adult range.",
    null,
    "That is far faster than normal resting breathing in adults.",
    "That starts above the usual resting range taught here."
   ]
  },
  {
   "id": "vitals-04",
   "category": "vitals",
   "level": "basics",
   "q": "Which statement about adult body temperature is most accurate?",
   "choices": [
    "Normal temperature is usually below 96 degrees Fahrenheit",
    "About 98.6 degrees Fahrenheit is average, and normal varies",
    "Everyone normal is exactly 98.6 degrees Fahrenheit",
    "Temperature does not vary by person or measurement site"
   ],
   "answer": 1,
   "why": "Average is about 98.6°F (37°C), with a normal range around 97.7 to 99.1°F depending on person and site.",
   "wrong": [
    "Below 96°F is below the normal range given in the study set.",
    null,
    "98.6°F is an average, not an exact value everyone must match.",
    "Both the person and where you measure can shift the reading."
   ]
  },
  {
   "id": "vitals-05",
   "category": "vitals",
   "level": "basics",
   "q": "A temperature is generally considered a fever at or above which value?",
   "choices": [
    "102.5 degrees Fahrenheit",
    "99.1 degrees Fahrenheit",
    "100.4 degrees Fahrenheit",
    "98.6 degrees Fahrenheit"
   ],
   "answer": 2,
   "why": "A fever is generally 100.4°F (38°C) or higher. Fever is a sign, not a diagnosis.",
   "wrong": [
    "Waiting until 102.5°F misses the standard fever threshold.",
    "99.1°F is near the top of the normal range, not the fever cutoff.",
    null,
    "98.6°F is the average body temperature, not a fever."
   ]
  },
  {
   "id": "vitals-06",
   "category": "vitals",
   "level": "basics",
   "q": "In a blood pressure reading of 118/76, what does the first number represent?",
   "choices": [
    "Systolic pressure when the heart squeezes",
    "Average pressure in the veins returning blood to the heart",
    "Diastolic pressure while the heart relaxes between beats",
    "Pressure inside the lungs during a normal breath in"
   ],
   "answer": 0,
   "why": "Blood pressure is systolic over diastolic: squeezing pressure over relaxing pressure.",
   "wrong": [
    null,
    "The reading is arterial pressure, not an average vein pressure.",
    "Relaxing pressure is diastolic, which is the second number, 76 here.",
    "Blood pressure does not measure pressure inside the lungs."
   ]
  },
  {
   "id": "vitals-07",
   "category": "vitals",
   "level": "basics",
   "q": "Normal adult blood pressure is under which value, in millimeters of mercury (mm Hg)?",
   "choices": [
    "Under 120/80 mm Hg",
    "Under 140/90 mm Hg",
    "Under 130/85 mm Hg",
    "Under 150/95 mm Hg"
   ],
   "answer": 0,
   "why": "Normal adult blood pressure is under 120/80 mm Hg.",
   "wrong": [
    null,
    "140/90 reaches stage 2 hypertension thresholds, not normal.",
    "130s systolic or 80s diastolic already reach stage 1 hypertension ranges.",
    "150/95 is well above the stage 2 hypertension cutoff."
   ]
  },
  {
   "id": "vitals-08",
   "category": "vitals",
   "level": "intermediate",
   "q": "An adult repeatedly measures 134/82 millimeters of mercury (mm Hg). Which category fits these study ranges?",
   "choices": [
    "Elevated blood pressure",
    "Stage 1 hypertension",
    "Stage 2 hypertension",
    "Normal blood pressure"
   ],
   "answer": 1,
   "why": "Stage 1 is 130 to 139 systolic or 80 to 89 diastolic, so both numbers fit stage 1.",
   "wrong": [
    "Elevated is 120 to 129 systolic with diastolic under 80.",
    null,
    "Stage 2 starts at 140 systolic or 90 diastolic.",
    "Normal is under 120/80 mm Hg, and both numbers are higher."
   ]
  },
  {
   "id": "vitals-09",
   "category": "vitals",
   "level": "intermediate",
   "q": "Why does a blood pressure higher than 180/120 millimeters of mercury (mm Hg) deserve prompt clinical attention?",
   "choices": [
    "It always proves the cuff was the wrong size for the arm",
    "It is severe, especially with symptoms like chest pain",
    "It is a normal response whenever an adult has been walking",
    "It only matters if the person also has a fever that day"
   ],
   "answer": 1,
   "why": "Above 180 systolic and/or 120 diastolic is severe, especially with chest pain, shortness of breath, weakness, vision change, or trouble speaking.",
   "wrong": [
    "Technique should be checked, but a severe reading cannot be assumed to be a cuff error.",
    null,
    "Walking does not make this level a normal adult reading.",
    "Fever is not required for a severe blood pressure to matter."
   ]
  },
  {
   "id": "vitals-10",
   "category": "vitals",
   "level": "intermediate",
   "q": "An adult reads 88/58 millimeters of mercury (mm Hg). What matters most alongside that number?",
   "choices": [
    "Whether the reading was taken before breakfast time",
    "Whether the person drank water earlier that morning",
    "Whether the pulse oximeter battery is fully charged",
    "Dizziness, fainting, confusion, or poor perfusion signs"
   ],
   "answer": 3,
   "why": "Low blood pressure is often under about 90/60, but symptoms and perfusion matter more than the number alone.",
   "wrong": [
    "Meal timing alone does not tell you whether tissues are being perfused.",
    "Recent water is context, but it does not replace checking symptoms.",
    "A device battery does not assess how the patient is doing.",
    null
   ]
  },
  {
   "id": "vitals-11",
   "category": "vitals",
   "level": "basics",
   "q": "What is the usual oxygen saturation (SpO2) for a healthy adult at sea level?",
   "choices": [
    "85% to 90% on a pulse oximeter",
    "88% to 94% on a pulse oximeter",
    "95% to 100% on a pulse oximeter",
    "100% to 105% on a pulse oximeter"
   ],
   "answer": 2,
   "why": "SpO2 is usually 95% to 100% in a healthy adult at sea level.",
   "wrong": [
    "85% to 90% is below the usual healthy sea-level range.",
    "That range sits mostly below the usual 95% lower end.",
    null,
    "Saturation is a percentage of capacity, so it cannot exceed 100%."
   ]
  },
  {
   "id": "vitals-12",
   "category": "vitals",
   "level": "intermediate",
   "q": "A pulse oximeter shows a surprising number on cold, moving hands. What is the best study takeaway?",
   "choices": [
    "Readings can be off, so recheck and look at the patient",
    "Only nail products can ever affect a saturation reading",
    "Trust the machine over the patient every single time",
    "Cold hands make pulse oximeters more accurate overall"
   ],
   "answer": 0,
   "why": "Cold hands, movement, poor circulation, nail products, and skin pigmentation can affect accuracy, so look at the patient too.",
   "wrong": [
    null,
    "Movement, circulation, cold, and pigmentation can also affect it.",
    "A number that does not match the patient should be rechecked, not blindly trusted.",
    "Cold hands can hurt the signal and reduce accuracy."
   ]
  },
  {
   "id": "vitals-13",
   "category": "vitals",
   "level": "basics",
   "q": "A patient rates pain 8 out of 10, but vital signs look calm. How should pain be understood?",
   "choices": [
    "Calm vital signs prove the pain cannot be severe",
    "Pain is only real when heart rate rises above 100",
    "A 0 to 10 scale measures pain the same in everyone",
    "Pain is subjective, and the patient report is the main source"
   ],
   "answer": 3,
   "why": "Pain is subjective; the patient's report is the main source, and vital signs do not prove or disprove pain.",
   "wrong": [
    "Vital signs do not disprove pain, even when they look calm.",
    "Pain can be severe without tachycardia or other vital sign changes.",
    "The scale is a self-report, so people use it differently.",
    null
   ]
  },
  {
   "id": "vitals-14",
   "category": "vitals",
   "level": "basics",
   "q": "For adults, body mass index (BMI) of 30 or higher falls in which screening category?",
   "choices": [
    "Underweight range",
    "Obesity",
    "Overweight range",
    "Healthy weight range"
   ],
   "answer": 1,
   "why": "Adults: under 18.5 underweight, 18.5 to under 25 healthy weight, 25 to under 30 overweight, 30 or higher obesity.",
   "wrong": [
    "Underweight is under 18.5, far below 30.",
    null,
    "Overweight is 25 to under 30, so 30 crosses into the next category.",
    "Healthy weight is 18.5 to under 25."
   ]
  },
  {
   "id": "vitals-15",
   "category": "vitals",
   "level": "intermediate",
   "q": "A very muscular athlete has a high body mass index (BMI). What limitation does this show?",
   "choices": [
    "BMI cannot be calculated for people who lift weights",
    "BMI is screening only, not a body-fat measurement",
    "BMI directly measures body fat in every adult body",
    "BMI uses age and waist size instead of height"
   ],
   "answer": 1,
   "why": "BMI is weight in kilograms divided by height in meters squared. A muscular person can score high without excess fat.",
   "wrong": [
    "It can be calculated; the issue is how the result is interpreted.",
    null,
    "BMI is not a direct body-fat measurement.",
    "BMI is built from weight and height, not age and waist."
   ]
  },
  {
   "id": "systems-01",
   "category": "systems",
   "level": "basics",
   "q": "Which system moves blood, oxygen, nutrients, hormones, and waste around the body?",
   "choices": [
    "Skeletal system, through the bones",
    "Integumentary system, through skin",
    "Digestive system, through the gut",
    "Cardiovascular system"
   ],
   "answer": 3,
   "why": "The cardiovascular system, heart and blood vessels, moves blood and what it carries.",
   "wrong": [
    "Bones support, protect, store minerals, and house marrow.",
    "Skin is a barrier and helps temperature and sensation, not circulation.",
    "The digestive system breaks down food and absorbs nutrients; it does not circulate blood.",
    null
   ]
  },
  {
   "id": "systems-02",
   "category": "systems",
   "level": "basics",
   "q": "What is the one-line job of the respiratory system?",
   "choices": [
    "Bring in oxygen and remove carbon dioxide",
    "Filter blood and control urine and electrolytes",
    "Release hormones for growth and blood sugar",
    "Drain extra fluid and defend against infection"
   ],
   "answer": 0,
   "why": "The lungs bring in oxygen and remove carbon dioxide.",
   "wrong": [
    null,
    "Filtering blood and making urine is the urinary system.",
    "Hormone control of growth and sugar is endocrine work.",
    "Draining fluid and immune defense is lymphatic and immune work."
   ]
  },
  {
   "id": "systems-03",
   "category": "systems",
   "level": "basics",
   "q": "A hand pulls back quickly from something hot. Which system senses, decides, and sends fast signals?",
   "choices": [
    "Digestive system",
    "Urinary system",
    "Nervous system",
    "Endocrine system"
   ],
   "answer": 2,
   "why": "The brain, spinal cord, and nerves sense, decide, and send fast signals.",
   "wrong": [
    "The digestive system processes food, not fast reflex signals.",
    "The urinary system filters blood and controls fluids.",
    null,
    "Endocrine control through hormones is slower, not split-second signaling."
   ]
  },
  {
   "id": "systems-04",
   "category": "systems",
   "level": "basics",
   "q": "How does endocrine control usually differ from nervous control?",
   "choices": [
    "It drains tissue fluid back toward the bloodstream",
    "It uses hormones for slower control",
    "It uses bones to store minerals for later use",
    "It moves air in and out of the lungs each minute"
   ],
   "answer": 1,
   "why": "Glands release hormones for slower control of growth, metabolism, stress, and blood sugar.",
   "wrong": [
    "Draining extra tissue fluid is lymphatic work.",
    null,
    "Mineral storage in bone is a skeletal job.",
    "Moving air is respiratory work."
   ]
  },
  {
   "id": "systems-05",
   "category": "systems",
   "level": "basics",
   "q": "Which set belongs to the digestive system?",
   "choices": [
    "Make blood cells, store minerals, protect organs",
    "Break down food, absorb nutrients, remove solid waste",
    "Produce gametes, make sex hormones, support pregnancy",
    "Sense the environment, decide, send fast signals"
   ],
   "answer": 1,
   "why": "The digestive system breaks food down, absorbs nutrients and water, and removes solid waste.",
   "wrong": [
    "That set describes the skeletal system.",
    null,
    "That set describes the reproductive system.",
    "Fast sensing and signaling is the nervous system."
   ]
  },
  {
   "id": "systems-06",
   "category": "systems",
   "level": "basics",
   "q": "Beyond making urine, what does the urinary system help control?",
   "choices": [
    "Water, electrolytes, and acid-base balance",
    "Oxygen intake and carbon dioxide removal",
    "Posture, body movement, and heat production",
    "Vitamin D, sensation, and skin barrier function"
   ],
   "answer": 0,
   "why": "Kidneys filter blood and control water, electrolytes, acid-base balance, and urine.",
   "wrong": [
    null,
    "Gas exchange is the respiratory system's job.",
    "Posture, movement, and heat are muscular jobs.",
    "Barrier, sensation, and vitamin D point to skin."
   ]
  },
  {
   "id": "systems-07",
   "category": "systems",
   "level": "basics",
   "q": "Where are blood cells made, and which system gets the credit?",
   "choices": [
    "In the lungs, as part of respiratory work",
    "In the skin, as part of integumentary work",
    "In bone marrow, within the skeletal system",
    "In the spleen, as part of digestive work"
   ],
   "answer": 2,
   "why": "Bones support and protect, store minerals, and make blood cells in marrow.",
   "wrong": [
    "Lungs exchange gases; they do not make blood cells.",
    "Skin is a barrier, not the blood-cell factory.",
    null,
    "The spleen filters blood and helps immunity; marrow makes the cells."
   ]
  },
  {
   "id": "systems-08",
   "category": "systems",
   "level": "basics",
   "q": "Shivering when cold highlights which muscular system job?",
   "choices": [
    "Filtering blood to control electrolytes",
    "Releasing hormones to control blood sugar",
    "Producing heat",
    "Absorbing nutrients and water from food"
   ],
   "answer": 2,
   "why": "Muscles move the body, maintain posture, and produce heat.",
   "wrong": [
    "Filtering blood is kidney work in the urinary system.",
    "Hormones and blood sugar control are endocrine themes.",
    null,
    "Absorbing nutrients is digestive work."
   ]
  },
  {
   "id": "systems-09",
   "category": "systems",
   "level": "basics",
   "q": "Which is an integumentary system role?",
   "choices": [
    "Barrier, temperature, sensation, and vitamin D",
    "Moving hormones and waste through blood vessels",
    "Deciding and sending fast nerve signals",
    "Filtering blood and controlling acid-base balance"
   ],
   "answer": 0,
   "why": "Skin is a barrier and helps with temperature, sensation, and vitamin D.",
   "wrong": [
    null,
    "Moving blood and hormones is cardiovascular work.",
    "Fast signals belong to the nervous system.",
    "Filtering and acid-base control belong to the kidneys."
   ]
  },
  {
   "id": "systems-10",
   "category": "systems",
   "level": "basics",
   "q": "Extra tissue fluid drainage plus defense against infection points to which system?",
   "choices": [
    "Respiratory system and lungs",
    "Lymphatic and immune system",
    "Muscular system of the body",
    "Endocrine glands and hormones"
   ],
   "answer": 1,
   "why": "The lymphatic and immune system drains extra fluid and defends against infection and abnormal cells.",
   "wrong": [
    "Lungs bring in oxygen and remove carbon dioxide.",
    null,
    "Muscles move the body, hold posture, and make heat.",
    "Endocrine glands give slower hormone control."
   ]
  },
  {
   "id": "systems-11",
   "category": "systems",
   "level": "basics",
   "q": "What does the reproductive system do in this study set?",
   "choices": [
    "Supports the body and stores minerals in bone",
    "Breaks food down and absorbs water and nutrients",
    "Filters blood and signals red cell production",
    "Produces gametes and sex hormones"
   ],
   "answer": 3,
   "why": "It produces gametes and sex hormones and supports pregnancy in females.",
   "wrong": [
    "Support and mineral storage are skeletal roles.",
    "Breaking down food is digestive work.",
    "Filtering blood and signaling red cells are kidney roles.",
    null
   ]
  },
  {
   "id": "organs-01",
   "category": "organs",
   "level": "basics",
   "q": "After blood returns through the vena cava, what is the correct right-side path?",
   "choices": [
    "Right ventricle, tricuspid valve, right atrium, lungs",
    "Right atrium, mitral valve, right ventricle, pulmonary veins",
    "Right atrium, tricuspid valve, right ventricle, pulmonary arteries",
    "Left atrium, mitral valve, left ventricle, aorta"
   ],
   "answer": 2,
   "why": "Body to vena cava to right atrium to tricuspid valve to right ventricle to pulmonary valve to pulmonary arteries to lungs.",
   "wrong": [
    "The atrium comes before the ventricle, and the tricuspid sits between them.",
    "The mitral valve is on the left, and pulmonary veins return from lungs.",
    null,
    "That is left-side flow toward the body, not returning blood."
   ]
  },
  {
   "id": "organs-02",
   "category": "organs",
   "level": "basics",
   "q": "Oxygen-rich blood leaving the lungs travels through which path to the body?",
   "choices": [
    "Pulmonary veins, left atrium, mitral valve, left ventricle, aortic valve, aorta",
    "Pulmonary arteries, right atrium, tricuspid valve, right ventricle",
    "Vena cava, left atrium, pulmonary valve, left ventricle, aorta",
    "Pulmonary veins, right atrium, mitral valve, right ventricle, aorta"
   ],
   "answer": 0,
   "why": "Lungs to pulmonary veins to left atrium to mitral valve to left ventricle to aortic valve to aorta to body.",
   "wrong": [
    null,
    "Pulmonary arteries carry blood to the lungs, and this is the right side.",
    "The vena cava returns body blood to the right atrium, not the left.",
    "Pulmonary veins enter the left atrium, not the right."
   ]
  },
  {
   "id": "organs-03",
   "category": "organs",
   "level": "basics",
   "q": "Which vessel rule is correct, including the pulmonary exception?",
   "choices": [
    "Arteries always carry oxygen-rich blood in every circuit",
    "Capillaries pump blood back toward the heart chambers",
    "Veins carry blood away from the heart to the tissues",
    "Arteries go away, veins return, capillaries exchange"
   ],
   "answer": 3,
   "why": "Arteries carry blood away, veins carry it back, capillaries exchange; pulmonary vessels are the oxygen exception.",
   "wrong": [
    "Pulmonary arteries carry lower-oxygen blood to the lungs.",
    "Capillaries are exchange sites, not pumps.",
    "Veins return blood to the heart; arteries carry it away.",
    null
   ]
  },
  {
   "id": "organs-04",
   "category": "organs",
   "level": "basics",
   "q": "Where does oxygen move into blood and carbon dioxide move out?",
   "choices": [
    "In the trachea, the main windpipe",
    "In the pleura around each lung",
    "In the bronchi entering the lungs",
    "In the alveoli, tiny air sacs"
   ],
   "answer": 3,
   "why": "Gas exchange happens in the alveoli, tiny air sacs wrapped in capillaries.",
   "wrong": [
    "The trachea conducts air; it is not the exchange surface.",
    "The pleura lines the chest and lungs, not the air sacs.",
    "Bronchi conduct air deeper; exchange waits for alveoli.",
    null
   ]
  },
  {
   "id": "organs-05",
   "category": "organs",
   "level": "basics",
   "q": "Why does the left ventricle have the thickest wall?",
   "choices": [
    "It stores most of the blood between heartbeats",
    "It pumps against the whole body's resistance",
    "It makes the electrical signal for every heartbeat",
    "It receives blood directly from the vena cava"
   ],
   "answer": 1,
   "why": "The left ventricle pumps against the whole body's resistance, so its wall is thickest.",
   "wrong": [
    "Chambers move blood onward rather than storing most of it.",
    null,
    "Wall thickness is about pumping work, not making the signal.",
    "The vena cava empties into the right atrium."
   ]
  },
  {
   "id": "organs-06",
   "category": "organs",
   "level": "intermediate",
   "q": "Which list best matches the liver?",
   "choices": [
    "Makes insulin and glucagon plus digestive enzymes",
    "Processes medicines, makes bile, stores glycogen",
    "Makes urine, activates vitamin D, signals red cells",
    "Sets metabolic speed and controls stress hormones"
   ],
   "answer": 1,
   "why": "The liver processes nutrients and medicines, makes bile and many blood proteins, stores glycogen, and detoxifies.",
   "wrong": [
    "Insulin, glucagon, and digestive enzymes point to the pancreas.",
    null,
    "Urine, vitamin D activation, and red-cell signaling are kidney roles.",
    "Metabolic speed is thyroid; stress hormones involve adrenals."
   ]
  },
  {
   "id": "organs-07",
   "category": "organs",
   "level": "intermediate",
   "q": "A kidney problem can affect more than urine because kidneys also do what?",
   "choices": [
    "Make bile and store glycogen for the body",
    "Produce gametes and most sex hormones",
    "Control pressure, activate vitamin D, signal red cells",
    "Exchange oxygen and carbon dioxide in alveoli"
   ],
   "answer": 2,
   "why": "Kidneys filter blood, make urine, control blood pressure and electrolytes, activate vitamin D, and signal red blood cell production.",
   "wrong": [
    "Bile and glycogen storage are liver jobs.",
    "Gametes and sex hormones are reproductive themes.",
    null,
    "Alveolar gas exchange happens in the lungs."
   ]
  },
  {
   "id": "organs-08",
   "category": "organs",
   "level": "basics",
   "q": "How do insulin and glucagon differ?",
   "choices": [
    "Insulin raises glucose; glucagon lowers it",
    "Both only digest fat inside the small intestine",
    "Insulin lowers glucose; glucagon raises it",
    "Both raise blood glucose after a large meal"
   ],
   "answer": 2,
   "why": "The pancreas makes digestive enzymes and hormones: insulin lowers blood glucose and glucagon raises it.",
   "wrong": [
    "That reverses the two hormones.",
    "These are hormones for glucose, not only fat digestion.",
    null,
    "They push glucose in opposite directions."
   ]
  },
  {
   "id": "organs-09",
   "category": "organs",
   "level": "intermediate",
   "q": "Why is new confusion an early warning sign in many emergencies?",
   "choices": [
    "Confusion only happens when blood pressure is high",
    "The brain needs constant oxygen and glucose",
    "The brain stores weeks of glucose for emergencies",
    "The brain is protected from low oxygen by bone"
   ],
   "answer": 1,
   "why": "The brain needs a constant supply of oxygen and glucose, so it often complains early.",
   "wrong": [
    "Confusion has many causes, not high blood pressure alone.",
    null,
    "The brain depends on steady supply, not weeks of storage.",
    "The skull does not protect the brain from low oxygen."
   ]
  },
  {
   "id": "organs-10",
   "category": "organs",
   "level": "basics",
   "q": "Which pairing is correct?",
   "choices": [
    "Marrow makes blood cells; spleen filters blood",
    "Spleen makes platelets; marrow filters old blood",
    "Marrow makes bile; spleen stores glycogen",
    "Spleen makes urine; marrow activates vitamin D"
   ],
   "answer": 0,
   "why": "Bone marrow makes red cells, white cells, and platelets; the spleen filters blood and helps immunity.",
   "wrong": [
    null,
    "That swaps the main roles of marrow and spleen.",
    "Bile and glycogen storage belong to the liver.",
    "Urine and vitamin D activation belong to the kidneys."
   ]
  },
  {
   "id": "organs-11",
   "category": "organs",
   "level": "intermediate",
   "q": "Which gland pairing is correct?",
   "choices": [
    "Thyroid stores glycogen; adrenals make bile",
    "Thyroid filters blood; adrenals make blood cells",
    "Thyroid makes urine; adrenals exchange gases",
    "Thyroid sets metabolic speed; adrenals help stress and salt"
   ],
   "answer": 3,
   "why": "The thyroid sets much of metabolic speed; adrenals help with stress, salt, water, and blood pressure.",
   "wrong": [
    "Glycogen and bile are liver themes.",
    "Filtering blood is kidney work; marrow makes blood cells.",
    "Urine is kidney work and gas exchange is lung work.",
    null
   ]
  },
  {
   "id": "labs-01",
   "category": "labs",
   "level": "intermediate",
   "q": "What is normal arterial blood pH, the measure of acidity, in this study set?",
   "choices": [
    "7.35 to 7.45",
    "6.35 to 6.45",
    "8.35 to 8.45",
    "7.55 to 7.65"
   ],
   "answer": 0,
   "why": "Normal arterial pH is 7.35 to 7.45. Below is acidemia, above is alkalemia, and small changes matter.",
   "wrong": [
    null,
    "That is a full point too acidic for arterial blood.",
    "That is far too alkaline for human arterial blood.",
    "That range is above normal, in alkalemia territory."
   ]
  },
  {
   "id": "labs-02",
   "category": "labs",
   "level": "intermediate",
   "q": "Partial pressure of carbon dioxide (PaCO2) is 58 millimeters of mercury (mm Hg). What does that suggest?",
   "choices": [
    "Exactly in the usual PaCO2 range here",
    "A kidney value with no link to the lungs",
    "Lower than the usual 35 to 45 mm Hg",
    "Higher than the usual 35 to 45 mm Hg"
   ],
   "answer": 3,
   "why": "PaCO2 is usually 35 to 45 mm Hg and is controlled mainly by the lungs, so 58 is high.",
   "wrong": [
    "58 falls outside 35 to 45 mm Hg.",
    "PaCO2 is controlled mainly by the lungs.",
    "58 is above 45, not below the range.",
    null
   ]
  },
  {
   "id": "labs-03",
   "category": "labs",
   "level": "intermediate",
   "q": "Bicarbonate (HCO3) on a blood gas is usually controlled mainly by which organs?",
   "choices": [
    "The lungs, by changing breathing rate",
    "The skin, by sweating out extra acid",
    "The kidneys",
    "The liver, by making bile each day"
   ],
   "answer": 2,
   "why": "Bicarbonate is usually 22 to 26 milliequivalents per liter (mEq/L) on a blood gas and is controlled mainly by the kidneys.",
   "wrong": [
    "Lungs mainly control carbon dioxide, the other side of the gas.",
    "Sweating is not the main way bicarbonate is regulated.",
    null,
    "Bile production is not the main bicarbonate control."
   ]
  },
  {
   "id": "labs-04",
   "category": "labs",
   "level": "intermediate",
   "q": "A nonpregnant adult fasting glucose is 112 milligrams per deciliter (mg/dL). Which study range is that?",
   "choices": [
    "Low glucose range",
    "Diabetes range",
    "Prediabetes range",
    "Normal fasting range"
   ],
   "answer": 2,
   "why": "Fasting under 100 mg/dL is normal, 100 to 125 is prediabetes range, and 126 or higher is diabetes range, usually needing confirmation.",
   "wrong": [
    "112 mg/dL is above normal, not low.",
    "Diabetes range starts at 126 mg/dL fasting.",
    null,
    "Normal fasting is under 100 mg/dL."
   ]
  },
  {
   "id": "labs-05",
   "category": "labs",
   "level": "intermediate",
   "q": "What does hemoglobin A1C reflect?",
   "choices": [
    "How much insulin the pancreas stored today",
    "Glucose in the last few hours only",
    "Red blood cell count on the day of the draw",
    "Average blood glucose over about 2 to 3 months"
   ],
   "answer": 3,
   "why": "A1C reflects average glucose over about 2 to 3 months: under 5.7% normal, 5.7% to 6.4% prediabetes, 6.5% or higher diabetes range.",
   "wrong": [
    "A1C is not a measure of stored insulin.",
    "A single glucose is the moment; A1C covers months.",
    "It is glycated hemoglobin, not a red cell count.",
    null
   ]
  },
  {
   "id": "labs-06",
   "category": "labs",
   "level": "intermediate",
   "q": "Sodium is 140 milliequivalents per liter (mEq/L). Which interpretation and memory hook fit?",
   "choices": [
    "Usual range; think clotting and platelets",
    "Very low; think bones and albumin levels",
    "Usual range; think water balance and brain",
    "Very high; think urine output and drains"
   ],
   "answer": 2,
   "why": "Sodium is usually 135 to 145 mEq/L. Think water balance and the brain.",
   "wrong": [
    "Clotting points more to platelets and calcium than sodium.",
    "140 is inside 135 to 145, not very low.",
    null,
    "140 is inside the usual range, not very high."
   ]
  },
  {
   "id": "labs-07",
   "category": "labs",
   "level": "intermediate",
   "q": "Why does potassium get so much respect even when the change looks small?",
   "choices": [
    "It is the main protein that carries oxygen",
    "It only matters for making bile in the liver",
    "It makes up most of the solid part of bone",
    "Think heart rhythm; usual is about 3.5 to 5.0"
   ],
   "answer": 3,
   "why": "Potassium is usually 3.5 to 5.0 milliequivalents per liter (mEq/L) in many references. Think heart rhythm.",
   "wrong": [
    "Hemoglobin carries oxygen, not potassium.",
    "Bile is a liver product, not potassium's key role.",
    "Bones point more to calcium in this study set.",
    null
   ]
  },
  {
   "id": "labs-08",
   "category": "labs",
   "level": "intermediate",
   "q": "Total calcium looks odd, but albumin is also low. Why mention albumin?",
   "choices": [
    "Albumin is another name for total calcium",
    "Calcium has no link to nerves or muscles",
    "Albumin only affects white blood cell counts",
    "Albumin affects the total calcium number"
   ],
   "answer": 3,
   "why": "Total calcium is often about 8.5 to 10.2 milligrams per deciliter (mg/dL), and albumin affects the total number.",
   "wrong": [
    "Albumin is a blood protein, not calcium itself.",
    "Calcium matters for bones, nerves, muscles, and clotting.",
    "Albumin is specifically tied to total calcium here.",
    null
   ]
  },
  {
   "id": "labs-09",
   "category": "labs",
   "level": "intermediate",
   "q": "Creatinine rises clearly from a patient's own baseline. Why does that matter?",
   "choices": [
    "Creatinine only reflects how much protein was eaten",
    "Muscle mass means creatinine can never be useful",
    "It is a key kidney marker, and baseline change matters",
    "A rise proves the lungs are retaining carbon dioxide"
   ],
   "answer": 2,
   "why": "Creatinine is often about 0.6 to 1.2 milligrams per deciliter (mg/dL). Muscle mass affects it, and a rise from baseline matters.",
   "wrong": [
    "Protein intake is a bigger confounder for blood urea nitrogen.",
    "Muscle affects it, but trends from baseline still help.",
    null,
    "Carbon dioxide retention is read from a blood gas, not creatinine."
   ]
  },
  {
   "id": "labs-10",
   "category": "labs",
   "level": "intermediate",
   "q": "Blood urea nitrogen (BUN) is high. Which explanation list is most honest?",
   "choices": [
    "Only slow breathing can raise this lab value",
    "Kidney problems, dehydration, protein, or gut bleeding",
    "Only kidney failure can ever raise this lab value",
    "Only a low platelet count can raise this lab value"
   ],
   "answer": 1,
   "why": "BUN is often about 7 to 20 milligrams per deciliter (mg/dL) and rises with kidney problems, dehydration, high protein intake, and gut bleeding.",
   "wrong": [
    "Slow breathing affects carbon dioxide, not BUN directly.",
    null,
    "Dehydration and other causes can raise BUN too.",
    "Platelets relate to clotting, not this pattern."
   ]
  },
  {
   "id": "labs-11",
   "category": "labs",
   "level": "intermediate",
   "q": "What is hemoglobin's main job, and roughly what is the female study range?",
   "choices": [
    "Filter blood; about 0.6 to 1.2 milligrams per deciliter",
    "Fight infection; 4,500 to 11,000 per microliter",
    "Carry oxygen; about 12 to 16 grams per deciliter",
    "Form clots; 150,000 to 400,000 per microliter"
   ],
   "answer": 2,
   "why": "Hemoglobin carries oxygen, roughly 13 to 18 grams per deciliter (g/dL) in males and 12 to 16 in females. Ranges vary by lab.",
   "wrong": [
    "That range describes creatinine, a kidney marker.",
    "That count describes white blood cells.",
    null,
    "That count and clotting job describe platelets."
   ]
  },
  {
   "id": "labs-12",
   "category": "labs",
   "level": "intermediate",
   "q": "Hematocrit is best defined as what?",
   "choices": [
    "The amount of glucose averaged over three months",
    "The percentage of blood made of white cells",
    "The percentage of blood made of red cells",
    "The pressure of carbon dioxide in arterial blood"
   ],
   "answer": 2,
   "why": "Hematocrit is the percentage of blood made of red cells, roughly 40% to 55% in males and 36% to 48% in females.",
   "wrong": [
    "Averaged glucose over months is hemoglobin A1C.",
    "It is red cells, not white cells, that make up hematocrit.",
    null,
    "Carbon dioxide pressure is PaCO2 on a blood gas."
   ]
  },
  {
   "id": "labs-13",
   "category": "labs",
   "level": "intermediate",
   "q": "White blood cells (WBC) are 13,500 per microliter. What is the careful takeaway?",
   "choices": [
    "High, but infection is not the only cause",
    "It proves a bacterial infection all by itself",
    "It is below the usual adult study range",
    "It means platelets must also be very low"
   ],
   "answer": 0,
   "why": "WBC are usually about 4,500 to 11,000 per microliter. Infection, inflammation, stress, or steroids can raise them.",
   "wrong": [
    null,
    "A high WBC does not prove infection by itself.",
    "13,500 is above about 11,000, not below range.",
    "White cells and platelets can move independently."
   ]
  },
  {
   "id": "labs-14",
   "category": "labs",
   "level": "intermediate",
   "q": "Platelets are very low. What risk rises most directly?",
   "choices": [
    "Bleeding risk",
    "Poor vision from eye pressure",
    "High blood glucose risk",
    "Slow metabolic speed risk"
   ],
   "answer": 0,
   "why": "Platelets are usually 150,000 to 400,000 per microliter. They help form clots, so very low platelets raise bleeding risk.",
   "wrong": [
    null,
    "Platelets are about clotting, not eye pressure.",
    "Glucose is tracked with glucose and hemoglobin A1C.",
    "Metabolic speed points to the thyroid."
   ]
  },
  {
   "id": "fluids-01",
   "category": "fluids",
   "level": "intermediate",
   "q": "Roughly how much of an adult body is water, and what lowers that share?",
   "choices": [
    "About 45%; more skin and longer limbs",
    "About 80%; more bone and taller height",
    "About 30%; more muscle and younger age",
    "About 60%; more body fat and older age"
   ],
   "answer": 3,
   "why": "An adult body is roughly 60% water, less with more body fat and older age.",
   "wrong": [
    "45% understates the roughly 60% study figure.",
    "80% is too high for a typical adult body.",
    "30% is too low, and muscle holds more water than fat.",
    null
   ]
  },
  {
   "id": "fluids-02",
   "category": "fluids",
   "level": "intermediate",
   "q": "In osmosis, which way does water move?",
   "choices": [
    "Toward more dissolved particles",
    "Toward fewer dissolved particles",
    "Always from cells into the stomach",
    "Always from blood into the bones"
   ],
   "answer": 0,
   "why": "Osmosis moves water toward the side with more dissolved particles. Sodium is the main driver outside cells.",
   "wrong": [
    null,
    "That reverses osmosis; water follows the more concentrated side.",
    "Direction depends on particles, not a fixed trip to stomach.",
    "Direction depends on particles, not a fixed trip to bone."
   ]
  },
  {
   "id": "fluids-03",
   "category": "fluids",
   "level": "intermediate",
   "q": "Potassium lives mostly inside cells. Why does that make blood potassium tricky?",
   "choices": [
    "Potassium only matters when calcium is also high",
    "A small blood change can have a big heart effect",
    "Potassium has no effect on the heart at all",
    "Blood potassium can never be measured in a lab"
   ],
   "answer": 1,
   "why": "Most potassium is inside cells, so a small change in blood potassium can have a big effect on the heart.",
   "wrong": [
    "Potassium matters on its own, not only with high calcium.",
    null,
    "Heart rhythm is exactly why potassium gets respect.",
    "Blood potassium is a routine lab; interpretation is the tricky part."
   ]
  },
  {
   "id": "fluids-04",
   "category": "fluids",
   "level": "intermediate",
   "q": "An older adult has thirst, dry mouth, dark urine, fast heart rate, and confusion. What pattern fits?",
   "choices": [
    "A normal response that needs no attention",
    "Extra fluid in the tissues, called edema",
    "Dehydration",
    "Low platelets raising bleeding risk"
   ],
   "answer": 2,
   "why": "Dehydration can show as thirst, dry mouth, fast heart rate, low blood pressure, dark urine, and confusion, especially in older adults.",
   "wrong": [
    "Confusion with these signs deserves attention, not dismissal.",
    "Edema is extra tissue fluid and swelling, the opposite picture.",
    null,
    "Low platelets are about bleeding, not this fluid pattern."
   ]
  },
  {
   "id": "fluids-05",
   "category": "fluids",
   "level": "intermediate",
   "q": "Edema is extra fluid in tissues. Which cause list fits the study set?",
   "choices": [
    "Heart, kidney, or liver problems, low protein, veins",
    "Only drinking one extra glass of water at lunch",
    "Only fast breathing and low carbon dioxide",
    "Only low white blood cells and low platelets"
   ],
   "answer": 0,
   "why": "Edema can come from heart, kidney, or liver problems, low protein, veins, inflammation, or medicines.",
   "wrong": [
    null,
    "One glass of water does not explain clinical edema.",
    "Breathing and carbon dioxide are acid-base themes here.",
    "Blood cell counts are not the listed edema causes."
   ]
  },
  {
   "id": "fluids-06",
   "category": "fluids",
   "level": "intermediate",
   "q": "Normal urine output is roughly how much, in milliliters per kilogram per hour (mL/kg/hour)?",
   "choices": [
    "0.5 to 1.0 mL/kg/hour",
    "2.0 to 3.0 mL/kg/hour",
    "0.05 to 0.1 mL/kg/hour",
    "5.0 to 10 mL/kg/hour"
   ],
   "answer": 0,
   "why": "Normal is roughly 0.5 to 1.0 mL/kg/hour. Under 0.5 for several hours is oliguria and worth attention.",
   "wrong": [
    null,
    "That is well above the usual study range.",
    "That is far below the 0.5 oliguria threshold.",
    "That would be an enormous hourly urine volume."
   ]
  },
  {
   "id": "fluids-07",
   "category": "fluids",
   "level": "intermediate",
   "q": "A patient gains 2 kilograms quickly. About how much fluid might that represent?",
   "choices": [
    "About 200 milliliters of fluid",
    "About 2 liters of fluid",
    "About 2 milliliters of fluid",
    "About 20 liters of fluid total"
   ],
   "answer": 1,
   "why": "One kilogram of rapid weight change is about one liter of fluid, so 2 kilograms is about 2 liters. Daily weights catch shifts early.",
   "wrong": [
    "200 milliliters is about 0.2 kilograms, ten times too little.",
    null,
    "2 milliliters weighs almost nothing on a scale.",
    "20 liters would be about 20 kilograms, not 2."
   ]
  },
  {
   "id": "fluids-08",
   "category": "fluids",
   "level": "intermediate",
   "q": "Why can intake and output mislead if only drinks and urine are counted?",
   "choices": [
    "Scales are always wrong in clinical settings",
    "Urine output has no link to kidney function",
    "Gelatin and ice contain no water at all",
    "Ice, drains, vomit, and liquid stool also count"
   ],
   "answer": 3,
   "why": "Intake and output only helps if complete. Ice, gelatin, tube feeds, drains, vomit, and liquid stool all count clinically.",
   "wrong": [
    "Daily weights are useful; the problem here is incomplete counting.",
    "Urine output is a key kidney and perfusion clue.",
    "Ice and gelatin do add fluid once they melt and are taken in.",
    null
   ]
  },
  {
   "id": "safety-01",
   "category": "safety",
   "level": "basics",
   "q": "What is the single most important everyday infection-control habit in healthcare?",
   "choices": [
    "Using antibiotics before procedures",
    "Wearing gloves for the entire shift",
    "Hand hygiene",
    "Changing scrubs after every patient"
   ],
   "answer": 2,
   "why": "Hand hygiene is the single most important everyday infection-control habit.",
   "wrong": [
    "Unneeded antibiotics drive resistance and side effects.",
    "Gloves never replace hand hygiene and are chosen by task.",
    null,
    "Fresh scrubs do not replace cleaning hands between moments."
   ]
  },
  {
   "id": "safety-02",
   "category": "safety",
   "level": "basics",
   "q": "Hands are not visibly soiled in a routine clinical moment. What is usually preferred?",
   "choices": [
    "Alcohol-based sanitizer",
    "Gloves with no hand cleaning",
    "Soap only, never sanitizer",
    "Water alone for five seconds"
   ],
   "answer": 0,
   "why": "Alcohol-based sanitizer is preferred in most clinical moments when hands are not visibly soiled.",
   "wrong": [
    null,
    "Gloves never replace hand hygiene.",
    "Soap has key moments, but sanitizer is preferred in most routine ones.",
    "Water alone briefly is not proper hand hygiene."
   ]
  },
  {
   "id": "safety-03",
   "category": "safety",
   "level": "intermediate",
   "q": "When should soap and water win over sanitizer?",
   "choices": [
    "Visibly dirty hands, restroom, eating, or certain outbreaks",
    "Whenever hands look clean between routine tasks",
    "Never, because sanitizer covers every situation",
    "Only after touching a computer keyboard"
   ],
   "answer": 0,
   "why": "Use soap and water when visibly dirty, after the restroom, before eating, and in suspected or confirmed Clostridioides difficile or norovirus outbreaks.",
   "wrong": [
    null,
    "Clean-looking hands in routine moments usually suit sanitizer.",
    "Sanitizer does not cover visible soil or those outbreaks.",
    "Keyboards are not the listed soap-and-water trigger."
   ]
  },
  {
   "id": "safety-04",
   "category": "safety",
   "level": "basics",
   "q": "Standard precautions apply to every patient. What do they treat as potentially infectious?",
   "choices": [
    "Only blood from patients known to be infected",
    "Blood, most body fluids, broken skin, mucous membranes",
    "Only specimens already labeled as dangerous",
    "Only sweat and intact skin on the arms"
   ],
   "answer": 1,
   "why": "Treat blood, body fluids except sweat, broken skin, and mucous membranes as potentially infectious, for every patient.",
   "wrong": [
    "Standard precautions do not wait for a known infection.",
    null,
    "Labels do not decide it; the precautions are standard.",
    "Sweat is the exception, and intact skin is not the list."
   ]
  },
  {
   "id": "safety-05",
   "category": "safety",
   "level": "basics",
   "q": "How should personal protective equipment (PPE) be chosen?",
   "choices": [
    "For the task and likely exposure",
    "The same full set for every task, by habit",
    "Only when a patient asks for it directly",
    "By whichever size is closest to the door"
   ],
   "answer": 0,
   "why": "PPE is chosen for the task and likely exposure, not worn by habit alone. Gloves never replace hand hygiene.",
   "wrong": [
    null,
    "Habit alone is the wrong guide; exposure risk decides.",
    "Clinical risk, not a patient request, drives PPE choice.",
    "Convenience does not decide protection needs."
   ]
  },
  {
   "id": "safety-06",
   "category": "safety",
   "level": "basics",
   "q": "Infection needs a germ, a way out, travel, a way in, and a susceptible host. What is the point?",
   "choices": [
    "All five links must be treated with antibiotics",
    "Spread is unavoidable once a germ exists",
    "Break any link and you prevent spread",
    "Only the host link can ever be changed"
   ],
   "answer": 2,
   "why": "Break any link in that chain and you prevent spread.",
   "wrong": [
    "Antibiotics treat bacterial infection; they are not every link's fix.",
    "Hand hygiene and precautions exist because spread can be stopped.",
    null,
    "Cleaning, barriers, and hygiene break other links too."
   ]
  },
  {
   "id": "safety-07",
   "category": "safety",
   "level": "basics",
   "q": "Why not use antibiotics for a viral cold?",
   "choices": [
    "Antibiotics only work inside hospitals",
    "Colds are caused by low platelet counts",
    "Viruses are always resistant to hand hygiene",
    "Antibiotics treat bacteria, not viruses"
   ],
   "answer": 3,
   "why": "Antibiotics treat bacterial infections, not viruses. Unneeded use drives resistance and side effects.",
   "wrong": [
    "Setting is not the issue; the target organism is.",
    "Platelets are about clotting, not causing colds.",
    "Hand hygiene still helps stop viral spread.",
    null
   ]
  },
  {
   "id": "safety-08",
   "category": "safety",
   "level": "basics",
   "q": "Before a blood draw, medicine, procedure, or specimen, what safety step comes first?",
   "choices": [
    "Ask only for the room number",
    "Check the schedule time twice",
    "Label the tube before seeing the patient",
    "Use two patient identifiers"
   ],
   "answer": 3,
   "why": "Use two patient identifiers. Most catastrophic bedside errors start with the wrong patient.",
   "wrong": [
    "A room number is a location, not a patient identifier.",
    "The right time does not confirm the right patient.",
    "Pre-labeling away from the patient invites mix-ups.",
    null
   ]
  },
  {
   "id": "conversions-01",
   "category": "conversions",
   "level": "basics",
   "q": "A patient weighs 154 pounds. At 1 kilogram = 2.2 pounds, what is that in kilograms?",
   "choices": [
    "339 kilograms",
    "64 kilograms",
    "70 kilograms",
    "77 kilograms"
   ],
   "answer": 2,
   "why": "154 divided by 2.2 equals 70 kilograms. Drug doses are usually based on kilograms.",
   "wrong": [
    "339 comes from multiplying by 2.2 instead of dividing.",
    "64 would be about 141 pounds, not 154.",
    null,
    "77 comes from dividing by 2, not by 2.2."
   ]
  },
  {
   "id": "conversions-02",
   "category": "conversions",
   "level": "basics",
   "q": "How many milliliters are in 1.5 liters?",
   "choices": [
    "1,500 milliliters",
    "1,050 milliliters",
    "150 milliliters",
    "15,000 milliliters"
   ],
   "answer": 0,
   "why": "1 liter is 1,000 milliliters, so 1.5 liters is 1,500 milliliters.",
   "wrong": [
    null,
    "1,050 adds 50 instead of half a liter, which is 500.",
    "150 milliliters is 0.15 liters, a decimal place short.",
    "15,000 milliliters is 15 liters, ten times too much."
   ]
  },
  {
   "id": "conversions-03",
   "category": "conversions",
   "level": "basics",
   "q": "A cup holds 8 fluid ounces, at about 30 milliliters per ounce. About how many milliliters?",
   "choices": [
    "38 milliliters total",
    "240 milliliters",
    "180 milliliters total",
    "320 milliliters total"
   ],
   "answer": 1,
   "why": "8 times 30 milliliters is about 240 milliliters.",
   "wrong": [
    "38 adds the numbers instead of multiplying them.",
    null,
    "180 milliliters would be about 6 fluid ounces.",
    "320 uses 40 milliliters per ounce, not about 30."
   ]
  },
  {
   "id": "conversions-04",
   "category": "conversions",
   "level": "basics",
   "q": "Three teaspoons, at about 5 milliliters each, equal about how much?",
   "choices": [
    "15 milliliters",
    "5 milliliters in total",
    "30 milliliters in total",
    "8 milliliters in total"
   ],
   "answer": 0,
   "why": "3 times 5 milliliters is 15 milliliters, which is also about one tablespoon.",
   "wrong": [
    null,
    "5 milliliters is only one teaspoon.",
    "30 milliliters would be six teaspoons.",
    "8 adds 3 and 5 instead of multiplying."
   ]
  },
  {
   "id": "conversions-05",
   "category": "conversions",
   "level": "basics",
   "q": "Two tablespoons, at about 15 milliliters each, equal about how much?",
   "choices": [
    "45 milliliters total",
    "30 milliliters",
    "17 milliliters total",
    "15 milliliters total"
   ],
   "answer": 1,
   "why": "2 times 15 milliliters is about 30 milliliters.",
   "wrong": [
    "45 milliliters would be three tablespoons.",
    null,
    "17 adds 2 and 15 instead of multiplying.",
    "15 milliliters is only one tablespoon."
   ]
  },
  {
   "id": "conversions-06",
   "category": "conversions",
   "level": "intermediate",
   "q": "How many milligrams are in 0.5 grams?",
   "choices": [
    "5,000 milligrams",
    "50 milligrams",
    "0.0005 milligrams",
    "500 milligrams"
   ],
   "answer": 3,
   "why": "1 gram is 1,000 milligrams, so 0.5 grams is 500 milligrams.",
   "wrong": [
    "5,000 milligrams is 5 grams, ten times too much.",
    "50 milligrams is 0.05 grams, a decimal place short.",
    "That divides by 1,000 instead of multiplying.",
    null
   ]
  },
  {
   "id": "conversions-07",
   "category": "conversions",
   "level": "intermediate",
   "q": "How many micrograms are in 2 milligrams?",
   "choices": [
    "2,000 micrograms",
    "20,000 micrograms total",
    "200 micrograms total",
    "2,000,000 micrograms"
   ],
   "answer": 0,
   "why": "1 milligram is 1,000 micrograms, so 2 milligrams is 2,000 micrograms. A misplaced decimal can be a thousand-fold error.",
   "wrong": [
    null,
    "20,000 micrograms is 20 milligrams.",
    "200 micrograms is 0.2 milligrams, not 2.",
    "That is 2 grams worth, a thousand times too much."
   ]
  },
  {
   "id": "conversions-08",
   "category": "conversions",
   "level": "basics",
   "q": "A measurement is 10 inches. At 1 inch = 2.54 centimeters, how many centimeters?",
   "choices": [
    "12.54 centimeters",
    "3.94 centimeters",
    "254 centimeters",
    "25.4 centimeters"
   ],
   "answer": 3,
   "why": "10 times 2.54 centimeters is 25.4 centimeters. Height errors quietly wreck body mass index (BMI) and some calculations.",
   "wrong": [
    "12.54 adds instead of multiplying by 10.",
    "3.94 divides by 2.54, the reverse conversion.",
    "254 centimeters would be 100 inches.",
    null
   ]
  },
  {
   "id": "conversions-09",
   "category": "conversions",
   "level": "basics",
   "q": "Using Fahrenheit = Celsius times 9/5 plus 32, what is 38 degrees Celsius?",
   "choices": [
    "98.6 degrees Fahrenheit",
    "70 degrees Fahrenheit",
    "100.4 degrees Fahrenheit",
    "106 degrees Fahrenheit"
   ],
   "answer": 2,
   "why": "38 times 9/5 is 68.4, plus 32 is 100.4°F, the fever anchor to remember.",
   "wrong": [
    "98.6°F is 37°C, average body temperature.",
    "70 skips most of the formula and lands far too low.",
    null,
    "106°F overshoots; the math gives 100.4°F."
   ]
  },
  {
   "id": "conversions-10",
   "category": "conversions",
   "level": "intermediate",
   "q": "A 70 kilogram patient makes urine at 0.5 milliliters per kilogram per hour. How much is that per hour?",
   "choices": [
    "70 milliliters per hour",
    "35 milliliters per hour",
    "140 milliliters per hour",
    "7 milliliters per hour"
   ],
   "answer": 1,
   "why": "70 times 0.5 is 35 milliliters per hour, the low end of the usual 0.5 to 1.0 range.",
   "wrong": [
    "70 milliliters would be 1.0 per kilogram per hour.",
    null,
    "140 milliliters would be 2.0 per kilogram per hour.",
    "7 milliliters misplaces the decimal in 70 times 0.5."
   ]
  },
  {
   "id": "advanced-01",
   "category": "advanced",
   "level": "advanced",
   "q": "What is homeostasis?",
   "choices": [
    "Keeping every internal value exactly fixed all day",
    "Producing extra energy whenever the body is stressed",
    "Removing all waste products from the blood at once",
    "Keeping internal conditions in a workable range for the body"
   ],
   "answer": 3,
   "why": "Homeostasis is the body keeping internal conditions workable, mostly through negative feedback loops.",
   "wrong": [
    "Values move within a range; homeostasis is not one exact fixed number.",
    "That describes a stress response, not the overall balancing process.",
    "Waste removal is one kidney and liver job, not homeostasis itself.",
    null
   ]
  },
  {
   "id": "advanced-02",
   "category": "advanced",
   "level": "advanced",
   "q": "In a negative feedback loop, what happens when a value drifts away from its workable range?",
   "choices": [
    "The response pushes it even farther from the range",
    "The response pushes it back toward the range",
    "The body stops sensing that value until it resets",
    "A different organ takes over the value permanently"
   ],
   "answer": 1,
   "why": "Negative feedback opposes the change, which is why it stabilizes internal conditions.",
   "wrong": [
    "That would amplify the change, which is positive feedback.",
    null,
    "Sensing continues; the loop depends on detecting the change.",
    "Organs cooperate, but there is no permanent hand-off in a feedback loop."
   ]
  },
  {
   "id": "advanced-03",
   "category": "advanced",
   "level": "advanced",
   "q": "A patient is retaining carbon dioxide. Which way does blood pH tend to move?",
   "choices": [
    "More acidic, so the pH falls",
    "More alkaline, so the pH rises steadily",
    "It stays unchanged because lungs do not affect pH",
    "More acidic only after the kidneys have compensated"
   ],
   "answer": 0,
   "why": "Retained carbon dioxide makes blood more acidic; that is the respiratory side of acid-base balance.",
   "wrong": [
    null,
    "Alkaline is what happens when too much carbon dioxide is blown off.",
    "The lungs control carbon dioxide, a main driver of blood pH.",
    "Acidity comes first; kidney compensation is the slower response to it."
   ]
  },
  {
   "id": "advanced-04",
   "category": "advanced",
   "level": "advanced",
   "q": "Breathing fast enough to blow off too much carbon dioxide tends to make blood what?",
   "choices": [
    "More acidic, because breathing adds acid",
    "Thicker, because carbon dioxide thins the blood",
    "Lower in bicarbonate within a few seconds",
    "More alkaline"
   ],
   "answer": 3,
   "why": "Losing too much carbon dioxide shifts blood toward alkaline; retaining it shifts blood toward acidic.",
   "wrong": [
    "Breathing removes carbon dioxide, so over-breathing removes acid.",
    "Carbon dioxide changes acidity here, not blood thickness in this way.",
    "Bicarbonate is the kidney side and changes much more slowly.",
    null
   ]
  },
  {
   "id": "advanced-05",
   "category": "advanced",
   "level": "advanced",
   "q": "Metabolic acid-base problems center mainly on what?",
   "choices": [
    "Carbon dioxide retained or blown off by the lungs as breathing changes",
    "Oxygen carried on hemoglobin inside the red blood cells of the blood",
    "Bicarbonate and acids from metabolism, gut losses, or kidney function",
    "Sodium moving water between the cells and the blood around them"
   ],
   "answer": 2,
   "why": "Metabolic problems are the bicarbonate side, while respiratory problems are the carbon dioxide side.",
   "wrong": [
    "Carbon dioxide is the respiratory side of acid-base balance.",
    "Oxygen carrying is about saturation, not the metabolic acid-base center.",
    null,
    "Sodium drives water movement, but it is not the center of metabolic acid-base problems."
   ]
  },
  {
   "id": "advanced-06",
   "category": "advanced",
   "level": "advanced",
   "q": "Which pairing of compensation speed is right?",
   "choices": [
    "Kidneys in minutes to hours, lungs over hours to days",
    "Both systems fully compensate within a few minutes",
    "Lungs in minutes to hours, kidneys over hours to days",
    "Both systems need several days before starting"
   ],
   "answer": 2,
   "why": "The lungs are the fast system and the kidneys are the slow system.",
   "wrong": [
    "This reverses them: breathing can change carbon dioxide quickly.",
    "Kidney compensation needs hours to days, not minutes.",
    null,
    "The lungs begin compensating in minutes to hours."
   ]
  },
  {
   "id": "advanced-07",
   "category": "advanced",
   "level": "advanced",
   "q": "Cardiac output equals heart rate times stroke volume. At 70 beats per minute and 70 milliliters per beat, output is about what?",
   "choices": [
    "140 milliliters per minute, from adding the two",
    "7.0 liters per minute, from the heart rate alone",
    "490 milliliters per minute, after moving a decimal",
    "4.9 liters per minute"
   ],
   "answer": 3,
   "why": "70 times 70 is 4,900 milliliters per minute, which is 4.9 liters per minute.",
   "wrong": [
    "Cardiac output multiplies rate by stroke volume; it does not add them.",
    "Heart rate alone ignores how much each beat ejects.",
    "70 times 70 is 4,900, not 490; the decimal matters.",
    null
   ]
  },
  {
   "id": "advanced-08",
   "category": "advanced",
   "level": "advanced",
   "q": "Why can a very fast heart rate still give poor cardiac output?",
   "choices": [
    "Fast hearts always pump against no resistance",
    "Each beat may eject very little blood",
    "Stroke volume rises automatically with heart rate",
    "Cardiac output depends only on blood pressure"
   ],
   "answer": 1,
   "why": "Output is rate times stroke volume, so tiny beats can add up to little output.",
   "wrong": [
    "Resistance does not disappear just because the rate is fast.",
    null,
    "Stroke volume can fall when there is less time to fill.",
    "Output is rate times stroke volume, not blood pressure alone."
   ]
  },
  {
   "id": "advanced-09",
   "category": "advanced",
   "level": "advanced",
   "q": "Preload is best described as what?",
   "choices": [
    "How much the ventricle is stretched by returning blood",
    "The resistance the ventricle must pump against",
    "The pressure left in the arteries during relaxation",
    "How fast electrical signals travel through the heart"
   ],
   "answer": 0,
   "why": "Preload is the stretch from blood returning to the ventricle before it pumps.",
   "wrong": [
    null,
    "That resistance is afterload, the other half of this pair.",
    "That is diastolic pressure, not ventricular stretch.",
    "That is conduction, not the filling stretch of the ventricle."
   ]
  },
  {
   "id": "advanced-10",
   "category": "advanced",
   "level": "advanced",
   "q": "Afterload is best described as what?",
   "choices": [
    "How much returning blood stretches the ventricle",
    "The amount of blood ejected in one single beat",
    "The average pressure perfusing the organs",
    "The resistance the ventricle must pump against"
   ],
   "answer": 3,
   "why": "Afterload is the load after the ventricle starts ejecting: the resistance it pumps against.",
   "wrong": [
    "That stretch before ejection is preload.",
    "That amount is stroke volume.",
    "That average is mean arterial pressure.",
    null
   ]
  },
  {
   "id": "advanced-11",
   "category": "advanced",
   "level": "advanced",
   "q": "Blood pressure is 120/75. Mean arterial pressure is about diastolic plus one-third of pulse pressure, so about what?",
   "choices": [
    "90 millimeters of mercury",
    "75 millimeters of mercury, the diastolic value alone",
    "97.5, the simple average of 120 and 75",
    "120 millimeters of mercury, the systolic value alone"
   ],
   "answer": 0,
   "why": "Pulse pressure is 45, one-third is 15, and 75 plus 15 is 90.",
   "wrong": [
    null,
    "Mean arterial pressure adds one-third of pulse pressure to diastolic.",
    "The heart spends more time in diastole, so it is not a simple average.",
    "Systolic alone overstates average organ perfusion pressure."
   ]
  },
  {
   "id": "advanced-12",
   "category": "advanced",
   "level": "advanced",
   "q": "Why is mean arterial pressure useful beyond the systolic number?",
   "choices": [
    "It estimates average organ perfusion pressure",
    "It measures how much oxygen the blood is carrying",
    "It shows the exact volume ejected with each beat",
    "It replaces checking whether tissues are perfused"
   ],
   "answer": 0,
   "why": "Mean arterial pressure estimates the average pressure driving blood to organs better than systolic alone.",
   "wrong": [
    null,
    "Oxygen carrying is about hemoglobin and saturation, not pressure.",
    "Volume per beat is stroke volume, a different measure.",
    "A pressure estimate never replaces looking at the patient and tissues."
   ]
  },
  {
   "id": "advanced-13",
   "category": "advanced",
   "level": "advanced",
   "q": "Which statement about shock is most accurate?",
   "choices": [
    "Shock always begins with a very low blood pressure reading in every patient",
    "Tissues are not getting enough oxygen for their needs, and blood pressure can look acceptable early",
    "Shock is another word for a fast heart rate with cold and sweaty skin",
    "Shock only happens after heavy external bleeding that anyone can see"
   ],
   "answer": 1,
   "why": "Shock is inadequate tissue oxygen, not simply a low blood pressure number.",
   "wrong": [
    "Blood pressure can look acceptable early while tissues suffer.",
    null,
    "A fast rate can be a sign, but shock is about tissue oxygen.",
    "Bleeding is one cause; shock is defined by tissue oxygen, not one cause."
   ]
  },
  {
   "id": "advanced-14",
   "category": "advanced",
   "level": "advanced",
   "q": "What does glomerular filtration rate add beyond a creatinine value alone?",
   "choices": [
    "A direct count of red cells made by the marrow",
    "An estimate of how well the kidneys filter",
    "Proof that urine output will stay normal all day",
    "The exact amount of protein lost in the urine"
   ],
   "answer": 1,
   "why": "Glomerular filtration rate estimates filtering; creatinine alone can look normal while filtration is already reduced.",
   "wrong": [
    "Red cell production is not what filtration rate estimates.",
    null,
    "A filtration estimate cannot guarantee the day's urine output.",
    "Protein loss is a urine finding, not the filtration estimate."
   ]
  },
  {
   "id": "redflags-01",
   "category": "redflags",
   "level": "intermediate",
   "q": "A patient who was alert this morning is now newly confused. Why does that deserve prompt escalation?",
   "choices": [
    "The brain is often the first organ to complain",
    "Confusion only matters if the temperature is high",
    "It usually just means the patient needs more sleep",
    "It proves the problem is in the brain itself"
   ],
   "answer": 0,
   "why": "The brain needs constant oxygen and glucose, so new confusion is an early warning sign.",
   "wrong": [
    null,
    "New confusion matters on its own, fever or no fever.",
    "A sudden change from baseline is not ordinary tiredness.",
    "Many body-wide problems show up first as confusion."
   ]
  },
  {
   "id": "redflags-02",
   "category": "redflags",
   "level": "intermediate",
   "q": "Which cluster with chest pressure makes it especially concerning?",
   "choices": [
    "A mild appetite, a preference for sitting up, and a usual resting pulse",
    "Dry skin, brittle nails, a slow-growing rash, and mild seasonal allergies",
    "Shortness of breath, sweating, nausea, or pain spreading to arm, back, neck, or jaw",
    "Sore calves after exercise, a stuffy nose, and a headache from poor sleep"
   ],
   "answer": 2,
   "why": "Chest pain or pressure with those accompanying signs is a red flag worth escalating promptly.",
   "wrong": [
    "These do not form the concerning cluster described for chest pressure.",
    "These are not the warning companions of chest pressure.",
    null,
    "Neither is the spreading pain, sweating, or breathlessness cluster."
   ]
  },
  {
   "id": "redflags-03",
   "category": "redflags",
   "level": "advanced",
   "q": "Face drooping, arm weakness, and speech trouble appear suddenly. What is the key point?",
   "choices": [
    "These are stroke signs, and time matters",
    "These are expected signs of ordinary fatigue",
    "They only matter if they last until the next shift",
    "They point mainly to a low platelet count"
   ],
   "answer": 0,
   "why": "Sudden face, arm, and speech changes are stroke signs; escalate promptly because time matters.",
   "wrong": [
    null,
    "Sudden one-sided weakness and speech trouble are never ordinary fatigue.",
    "Waiting loses time; stroke signs need prompt escalation.",
    "Platelets affect clotting, but this sudden cluster is stroke signs."
   ]
  },
  {
   "id": "redflags-04",
   "category": "redflags",
   "level": "intermediate",
   "q": "Which breathing finding is a red flag?",
   "choices": [
    "Very fast, very slow, noisy, or labored breathing, or blue or gray lips",
    "Quiet, even breathing at a usual resting rate with pink lips",
    "An occasional sigh while talking comfortably in full sentences",
    "Breathing a little faster right after walking, then settling down"
   ],
   "answer": 0,
   "why": "Rate, noise, effort, and lip color all flag breathing trouble worth escalating.",
   "wrong": [
    null,
    "That is reassuring breathing, not a red flag.",
    "A comfortable sigh is not labored or noisy breathing.",
    "A brief rise with activity differs from labored breathing at rest."
   ]
  },
  {
   "id": "redflags-05",
   "category": "redflags",
   "level": "advanced",
   "q": "Cold mottled skin, a weak pulse, low urine output, confusion, and falling blood pressure together suggest what?",
   "choices": [
    "Good hydration with a strong circulation",
    "Poor perfusion",
    "A simple measurement error in one device",
    "Normal recovery after a routine blood draw"
   ],
   "answer": 1,
   "why": "Together these signs say blood is not reaching and supplying tissues well.",
   "wrong": [
    "Cold mottled skin and low urine output argue the opposite.",
    null,
    "Several body signs agreeing is not one device misreading.",
    "This cluster is far beyond a routine draw's effects."
   ]
  },
  {
   "id": "redflags-06",
   "category": "redflags",
   "level": "advanced",
   "q": "Fever or low temperature plus fast heart rate, fast breathing, confusion, or low blood pressure can be what?",
   "choices": [
    "Sepsis, the body's damaging response to infection",
    "A normal response that never needs escalation",
    "Proof the infection is only in the bloodstream",
    "Dehydration in every case, with no other cause"
   ],
   "answer": 0,
   "why": "That cluster can be sepsis, a whole-body damaging response, not just a local infection.",
   "wrong": [
    null,
    "Confusion or low blood pressure with infection signs needs prompt attention.",
    "Sepsis is not simply infection in the blood.",
    "Dehydration can mimic parts, but this cluster can be sepsis."
   ]
  },
  {
   "id": "redflags-07",
   "category": "redflags",
   "level": "intermediate",
   "q": "Which finding belongs on the escalate-promptly list?",
   "choices": [
    "A soft abdomen with normal bowel sounds",
    "Mild hunger before a scheduled meal",
    "A rigid abdomen",
    "A healed scar that looks unchanged"
   ],
   "answer": 2,
   "why": "Sudden severe pain, a rigid abdomen, vomiting blood, black tarry stool, or uncontrolled bleeding are red flags.",
   "wrong": [
    "That is a reassuring abdominal finding.",
    "Ordinary hunger is not a red flag finding.",
    null,
    "An unchanged healed scar is not an emergency sign."
   ]
  },
  {
   "id": "redflags-08",
   "category": "redflags",
   "level": "intermediate",
   "q": "A monitor shows a number that does not match how the patient looks. What is the right response?",
   "choices": [
    "Chart the machine number because devices are objective",
    "Ignore it if the patient is not complaining loudly",
    "Average it with yesterday's value and move on",
    "Recheck the measurement, check the patient, and escalate the mismatch"
   ],
   "answer": 3,
   "why": "Trust neither blindly: recheck, look at the patient, and escalate a mismatch instead of trusting the machine.",
   "wrong": [
    "Devices can misread; a mismatch is itself a red flag.",
    "Quiet patients can still be in trouble, and mismatches need checking.",
    "Averaging hides a possible real change or a bad measurement.",
    null
   ]
  },
  {
   "id": "redflags-09",
   "category": "redflags",
   "level": "advanced",
   "q": "Why is respiratory rate singled out among vital signs?",
   "choices": [
    "It is one of the most undercounted vital signs",
    "It is the only vital sign machines measure exactly",
    "It never changes until very late in illness",
    "It matters only for patients with lung disease"
   ],
   "answer": 0,
   "why": "Breathing rate changes early in many emergencies, yet it is often estimated instead of counted.",
   "wrong": [
    null,
    "Rate is often estimated, and machines can misread it too.",
    "Breathing often changes early, which is why counting it matters.",
    "Fast or slow breathing flags problems across many systems."
   ]
  },
  {
   "id": "redflags-10",
   "category": "redflags",
   "level": "advanced",
   "q": "Hard-to-wake sleepiness in a patient who is usually alert is best treated as what?",
   "choices": [
    "A sign the patient is finally resting well",
    "A red flag worth escalating",
    "Normal if the room lights are dimmed",
    "Only relevant at the end of a shift"
   ],
   "answer": 1,
   "why": "New confusion, hard-to-wake sleepiness, or sudden behavior change can be the brain complaining first.",
   "wrong": [
    "Hard to wake is different from ordinary restful sleep.",
    null,
    "Lighting does not explain a big change from baseline.",
    "Timing of the shift does not change how concerning it is."
   ]
  },
  {
   "id": "redflags-11",
   "category": "redflags",
   "level": "intermediate",
   "q": "Vomiting blood or black tarry stool should make you think of what?",
   "choices": [
    "A normal effect of eating a dark-colored meal",
    "A vitamin deficiency that can wait for clinic",
    "Proof the platelet count is higher than usual",
    "Possible serious bleeding that needs prompt escalation"
   ],
   "answer": 3,
   "why": "Both are listed red flags alongside uncontrolled bleeding and sudden severe pain.",
   "wrong": [
    "Food can color stool, but tarry stool or vomited blood must not be assumed away.",
    "These findings can mean active bleeding, not a routine deficiency.",
    "Bleeding signs do not prove high platelets.",
    null
   ]
  },
  {
   "id": "redflags-12",
   "category": "redflags",
   "level": "advanced",
   "q": "Sudden vision loss or sudden severe imbalance fits which red-flag group?",
   "choices": [
    "Signs of simple dehydration in older adults",
    "Expected effects of a routine eye exam",
    "Normal aging changes that come on gradually",
    "Stroke signs"
   ],
   "answer": 3,
   "why": "Stroke signs also include face drooping, arm weakness, and speech trouble; time matters.",
   "wrong": [
    "Dehydration can confuse, but sudden vision loss is a stroke sign.",
    "A sudden loss outside that setting is a red flag, not expected.",
    "The sudden onset is exactly what makes these concerning.",
    null
   ]
  },
  {
   "id": "terminology-01",
   "category": "terminology",
   "level": "basics",
   "q": "Decode hypo-glyc-emia part by part.",
   "choices": [
    "High blood sugar after a large meal",
    "Low blood sugar",
    "Sugar found in the urine sample",
    "Low sugar stored inside the liver"
   ],
   "answer": 1,
   "why": "Hypo- is low, glyc- is sugar, and -emia is a blood condition.",
   "wrong": [
    "High would be hyper-, not hypo-.",
    null,
    "A urine condition would end in -uria, not -emia.",
    "-emia points to blood, not liver storage."
   ]
  },
  {
   "id": "terminology-02",
   "category": "terminology",
   "level": "basics",
   "q": "You know tachy- means fast and card- means heart. Tachycardia is what?",
   "choices": [
    "A slow heart rate during deep sleep",
    "An enlarged heart muscle wall",
    "Inflammation around the whole heart",
    "A fast heart rate"
   ],
   "answer": 3,
   "why": "Tachy-card-ia is fast plus heart plus condition.",
   "wrong": [
    "Slow is brady-, as in bradycardia.",
    "Enlargement is -megaly, as in cardiomegaly.",
    "Inflammation is -itis, and around is peri-.",
    null
   ]
  },
  {
   "id": "terminology-03",
   "category": "terminology",
   "level": "basics",
   "q": "Nephr-itis breaks down to what?",
   "choices": [
    "Kidney inflammation",
    "Liver inflammation with yellow skin",
    "A kidney condition without inflammation",
    "Nerve pain along one side"
   ],
   "answer": 0,
   "why": "Nephro- or ren- is kidney, and -itis is inflammation.",
   "wrong": [
    null,
    "Liver is hepato-, not nephr-.",
    "-itis specifically signals inflammation.",
    "Nerve is neuro- and pain is -algia."
   ]
  },
  {
   "id": "terminology-04",
   "category": "terminology",
   "level": "intermediate",
   "q": "Anti-coagul-ant, read by its parts, is a medicine that does what?",
   "choices": [
    "Dissolves every clot already formed",
    "Lowers fever by cooling the body",
    "Opens narrowed airways in the lungs",
    "Reduces clotting"
   ],
   "answer": 3,
   "why": "Anti- is against, coagul- is clotting, and -ant is the agent.",
   "wrong": [
    "Anticoagulants prevent forming or growing; they do not usually dissolve clots.",
    "That is an antipyretic, from pyro-, fire or heat.",
    "That is a bronchodilator.",
    null
   ]
  },
  {
   "id": "terminology-05",
   "category": "terminology",
   "level": "basics",
   "q": "When decoding a built medical word, which part should you read first?",
   "choices": [
    "The prefix, because it always comes first",
    "The longest root in the middle of the word",
    "The first vowel, to find the body system",
    "The suffix, then work backward"
   ],
   "answer": 3,
   "why": "The suffix gives the condition or procedure; then prefix and root fill in where and how much.",
   "wrong": [
    "Order on the page is not the best decoding order.",
    "Roots help, but the suffix frames the whole meaning.",
    "Vowels just link parts; they do not name a system.",
    null
   ]
  },
  {
   "id": "terminology-06",
   "category": "terminology",
   "level": "intermediate",
   "q": "Cardio-megaly, from parts you know, means what?",
   "choices": [
    "Pain coming from the heart muscle",
    "Disease of the heart in general",
    "Enlargement of the heart",
    "Inflammation of the heart lining"
   ],
   "answer": 2,
   "why": "Cardio- is heart and -megaly is enlargement.",
   "wrong": [
    "Pain is -algia, not -megaly.",
    "Disease is -pathy, a broader suffix.",
    null,
    "Inflammation is -itis."
   ]
  },
  {
   "id": "terminology-07",
   "category": "terminology",
   "level": "intermediate",
   "q": "Leuko-penia: -penia means deficiency, so this is what?",
   "choices": [
    "A high white blood cell count",
    "Too few platelets in the blood",
    "Too little hemoglobin to carry oxygen",
    "A low white blood cell count"
   ],
   "answer": 3,
   "why": "Leukopenia is a deficiency of white blood cells; leukocytosis is the high side.",
   "wrong": [
    "High white cells are leukocytosis.",
    "Low platelets are thrombocytopenia.",
    "That is anemia, not leukopenia.",
    null
   ]
  },
  {
   "id": "terminology-08",
   "category": "terminology",
   "level": "basics",
   "q": "Hem-aturia combines blood with a urine condition. It means what?",
   "choices": [
    "Painful urination with burning",
    "An abnormally large urine volume",
    "Blood in the urine",
    "No urine, or almost none at all"
   ],
   "answer": 2,
   "why": "Hemo- is blood and -uria is a urine condition.",
   "wrong": [
    "Painful urination is dysuria.",
    "Large volume is polyuria.",
    null,
    "That is anuria."
   ]
  },
  {
   "id": "terminology-09",
   "category": "terminology",
   "level": "intermediate",
   "q": "Neuralgia versus neuropathy: neuralgia is what?",
   "choices": [
    "Nerve pain",
    "Nerve disease of any kind",
    "Enlargement of a peripheral nerve",
    "Inflammation inside the spinal cord"
   ],
   "answer": 0,
   "why": "-algia is pain; -pathy is disease, so neuropathy is nerve disease.",
   "wrong": [
    null,
    "That broader disease word is neuropathy.",
    "Enlargement is -megaly.",
    "Inflammation is -itis, and the root differs."
   ]
  },
  {
   "id": "terminology-10",
   "category": "terminology",
   "level": "intermediate",
   "q": "Build the word: liver (hepato-) plus disease (-pathy) gives a word meaning what?",
   "choices": [
    "Inflammation of the liver tissue",
    "Disease of the liver",
    "Enlargement of the liver itself",
    "Surgical removal of the liver"
   ],
   "answer": 1,
   "why": "Hepatopathy is hepato- plus -pathy, liver disease.",
   "wrong": [
    "Inflammation would use -itis, as in hepatitis.",
    null,
    "Enlargement would use -megaly.",
    "Removal would use -ectomy."
   ]
  },
  {
   "id": "terminology-11",
   "category": "terminology",
   "level": "basics",
   "q": "Brady-pnea, if brady- is slow, means what?",
   "choices": [
    "Slow breathing",
    "Fast breathing at rest",
    "Difficult or labored breathing",
    "No breathing at all for a time"
   ],
   "answer": 0,
   "why": "Brady- is slow and -pnea is breathing; tachypnea is fast breathing.",
   "wrong": [
    null,
    "Fast is tachy-, giving tachypnea.",
    "Difficult is dys-, giving dyspnea.",
    "Without is a-, giving apnea."
   ]
  },
  {
   "id": "terminology-12",
   "category": "terminology",
   "level": "basics",
   "q": "Poly-uria means what, exactly?",
   "choices": [
    "Urinating often in small amounts",
    "Too little urine output overall",
    "Blood visible in the urine",
    "An abnormally large urine volume"
   ],
   "answer": 3,
   "why": "Poly- is much; polyuria is large volume, not just urinating often.",
   "wrong": [
    "Frequency alone is not polyuria; volume is the point.",
    "Too little is oliguria, from oligo-.",
    "Blood in urine is hematuria.",
    null
   ]
  },
  {
   "id": "terminology-13",
   "category": "terminology",
   "level": "intermediate",
   "q": "Hyper-glyc-emia, built like hypoglycemia but with hyper-, is what?",
   "choices": [
    "Low blood sugar before a meal",
    "Sugar stored as glycogen in muscle",
    "High blood sugar",
    "A blood condition with too few cells"
   ],
   "answer": 2,
   "why": "Hyper- is high or over, glyc- is sugar, -emia is a blood condition.",
   "wrong": [
    "Low is hypo-, the opposite prefix.",
    "-emia is about blood, not muscle storage.",
    null,
    "Deficiency of cells uses -penia, not glyc-."
   ]
  },
  {
   "id": "terminology-14",
   "category": "terminology",
   "level": "intermediate",
   "q": "Osteo- is bone and -pathy is disease. An osteopathy in word-part terms is what?",
   "choices": [
    "Pain felt in a single bone",
    "A disease of bone",
    "Inflammation of the skin surface",
    "Cutting into a bone surgically"
   ],
   "answer": 1,
   "why": "Osteo- plus -pathy reads as bone disease, whatever the specific cause.",
   "wrong": [
    "Pain would be -algia.",
    null,
    "Skin is derm- and inflammation is -itis.",
    "Cutting into is -otomy."
   ]
  },
  {
   "id": "terminology-15",
   "category": "terminology",
   "level": "basics",
   "q": "Intravenous contains intra-, so it means what?",
   "choices": [
    "Between two neighboring veins",
    "Within a vein",
    "Around the outside of a vein",
    "Before a vein is entered"
   ],
   "answer": 1,
   "why": "Intra- is within; inter- is between, endo- inside, peri- around.",
   "wrong": [
    "Between is inter-, as in intercostal.",
    null,
    "Around is peri-, as in pericardium.",
    "Before is pre-, as in preoperative."
   ]
  },
  {
   "id": "terminology-16",
   "category": "terminology",
   "level": "intermediate",
   "q": "Pericardium: peri- plus card- points to what?",
   "choices": [
    "The muscle inside the heart wall",
    "The space between the two lungs",
    "The sac around the heart",
    "A condition of fast heart beating"
   ],
   "answer": 2,
   "why": "Peri- is around and card- is heart.",
   "wrong": [
    "Inside is endo-, not peri-.",
    "Between is inter-, and lung is pulmo-.",
    null,
    "Fast heart condition is tachycardia."
   ]
  },
  {
   "id": "terminology-17",
   "category": "terminology",
   "level": "intermediate",
   "q": "A thrombus and an embolus differ how?",
   "choices": [
    "A thrombus travels through vessels; an embolus stays where it formed",
    "A thrombus forms only in veins; an embolus forms only in arteries",
    "A thrombus is an old, organized clot; an embolus is always brand new",
    "A thrombus stays where it formed; an embolus traveled and lodged elsewhere"
   ],
   "answer": 3,
   "why": "Thrombus stays, embolus travels: that is the whole distinction.",
   "wrong": [
    "This reverses them; the embolus is the traveler.",
    "The difference is staying versus traveling, not vessel type.",
    "Age is not what separates these words.",
    null
   ]
  },
  {
   "id": "terminology-18",
   "category": "terminology",
   "level": "intermediate",
   "q": "Material breaks loose, travels through the blood, and lodges in a lung vessel. That material is what?",
   "choices": [
    "An embolus",
    "A thrombus, since it began as a clot",
    "A hemorrhage inside the lung tissue",
    "An infarction of the traveling material"
   ],
   "answer": 0,
   "why": "Material that traveled and lodged elsewhere is an embolus.",
   "wrong": [
    null,
    "Once it travels and lodges, embolus is the right word.",
    "Hemorrhage is heavy bleeding, not traveled material.",
    "Infarction is tissue death from lost flow."
   ]
  },
  {
   "id": "terminology-19",
   "category": "terminology",
   "level": "intermediate",
   "q": "Ischemia versus infarction: which is tissue death?",
   "choices": [
    "Ischemia, once flow drops at all",
    "Infarction",
    "Both mean tissue death equally",
    "Neither; both only mean low oxygen"
   ],
   "answer": 1,
   "why": "Ischemia is not enough flow and is often reversible; infarction is tissue death from lost flow.",
   "wrong": [
    "Ischemia can reverse if flow returns in time.",
    null,
    "They mark different stages: low flow versus death.",
    "Infarction specifically means tissue death."
   ]
  },
  {
   "id": "terminology-20",
   "category": "terminology",
   "level": "intermediate",
   "q": "Hypoxemia and hypoxia: blood first, tissues second. Hypoxemia is what?",
   "choices": [
    "Low oxygen reaching the tissues",
    "Low oxygen in the blood",
    "No breathing for a short period",
    "Blue or gray color near the skin"
   ],
   "answer": 1,
   "why": "Hypoxemia is low blood oxygen; hypoxia is low oxygen reaching tissues.",
   "wrong": [
    "That tissue-level word is hypoxia.",
    null,
    "No breathing is apnea.",
    "That visible color is cyanosis."
   ]
  },
  {
   "id": "terminology-21",
   "category": "terminology",
   "level": "basics",
   "q": "An appendectomy is what kind of procedure?",
   "choices": [
    "Cutting into the appendix to look",
    "Making an opening from the appendix",
    "Looking at the appendix with a scope",
    "Surgical removal of the appendix"
   ],
   "answer": 3,
   "why": "-ectomy is surgical removal; -otomy is cutting into, -ostomy is making an opening.",
   "wrong": [
    "Cutting into is -otomy.",
    "Making an opening is -ostomy.",
    "Looking with an instrument is -scopy.",
    null
   ]
  },
  {
   "id": "terminology-22",
   "category": "terminology",
   "level": "intermediate",
   "q": "A colostomy differs from a colotomy how?",
   "choices": [
    "A colostomy removes the colon entirely",
    "A colotomy makes a lasting opening",
    "A colostomy makes an opening; a colotomy cuts into the colon",
    "They are two spellings of one procedure"
   ],
   "answer": 2,
   "why": "-ostomy is making an opening and -otomy is cutting into.",
   "wrong": [
    "Removal is -ectomy, not -ostomy.",
    "The opening word is -ostomy; -otomy is the cut.",
    null,
    "One letter changes the procedure here."
   ]
  },
  {
   "id": "terminology-23",
   "category": "terminology",
   "level": "basics",
   "q": "Dyspnea, apnea, tachypnea: which is difficult breathing?",
   "choices": [
    "Dyspnea",
    "Apnea, breathing with great effort",
    "Tachypnea, breathing with difficulty",
    "All three mean difficult breathing"
   ],
   "answer": 0,
   "why": "Dys- is difficult, a- is without, and tachy- is fast.",
   "wrong": [
    null,
    "Apnea is no breathing.",
    "Tachypnea is fast breathing, rate not effort.",
    "Each prefix changes the meaning."
   ]
  },
  {
   "id": "terminology-24",
   "category": "terminology",
   "level": "intermediate",
   "q": "Aseptic versus sterile: which is the stricter claim?",
   "choices": [
    "Aseptic, because it covers every surface",
    "They are exactly equal in meaning",
    "Sterile, free of living microorganisms",
    "Whichever word appears on the package"
   ],
   "answer": 2,
   "why": "Aseptic practices prevent contamination; sterile means free of living microorganisms.",
   "wrong": [
    "Aseptic is about practices, and sterile is stricter.",
    "Sterile claims more than aseptic technique does.",
    null,
    "The definitions differ regardless of packaging."
   ]
  },
  {
   "id": "terminology-25",
   "category": "terminology",
   "level": "basics",
   "q": "The elbow is proximal to the wrist. Proximal means what?",
   "choices": [
    "Farther from the trunk or attachment",
    "Nearer the trunk or attachment",
    "Toward the midline of the body",
    "Near the surface of the skin"
   ],
   "answer": 1,
   "why": "Proximal is nearer the trunk; distal is farther away.",
   "wrong": [
    "Farther away is distal.",
    null,
    "Toward the midline is medial.",
    "Near the surface is superficial."
   ]
  },
  {
   "id": "terminology-26",
   "category": "terminology",
   "level": "basics",
   "q": "Medial and lateral: a medial structure is what?",
   "choices": [
    "Toward the side of the body",
    "Toward the midline",
    "Above another part of the body",
    "At the front of the body"
   ],
   "answer": 1,
   "why": "Medial is toward the midline; lateral is toward the side.",
   "wrong": [
    "That is lateral.",
    null,
    "Above is superior.",
    "Front is anterior."
   ]
  },
  {
   "id": "terminology-27",
   "category": "terminology",
   "level": "basics",
   "q": "Supine: on your spine. So a supine patient is what?",
   "choices": [
    "Lying face down on the bed",
    "Sitting upright in a chair",
    "Lying face up",
    "Standing with arms at the sides"
   ],
   "answer": 2,
   "why": "Supine is face up; prone is face down.",
   "wrong": [
    "Face down is prone.",
    "Sitting is neither supine nor prone.",
    null,
    "Supine describes lying, not standing."
   ]
  },
  {
   "id": "terminology-28",
   "category": "terminology",
   "level": "basics",
   "q": "Superior, inferior, anterior, posterior: posterior means what?",
   "choices": [
    "Above another part",
    "Back of the body",
    "Below another part",
    "Front of the body"
   ],
   "answer": 1,
   "why": "Anterior is front, posterior is back, superior above, inferior below.",
   "wrong": [
    "Above is superior.",
    null,
    "Below is inferior.",
    "Front is anterior."
   ]
  },
  {
   "id": "terminology-29",
   "category": "terminology",
   "level": "basics",
   "q": "Swelling in both ankles is described as what?",
   "choices": [
    "Bilateral",
    "Unilateral, since ankles match",
    "Distal, since ankles are far away",
    "Superficial, since swelling shows"
   ],
   "answer": 0,
   "why": "Bilateral is both sides; unilateral is one side.",
   "wrong": [
    null,
    "Unilateral means one side only.",
    "Distal is about distance, not both sides.",
    "Superficial is near the surface, not sidedness."
   ]
  },
  {
   "id": "terminology-30",
   "category": "terminology",
   "level": "basics",
   "q": "A superficial cut is one that is what?",
   "choices": [
    "Farther inside the tissues",
    "On the back of the body",
    "Near the surface",
    "Toward the side of a limb"
   ],
   "answer": 2,
   "why": "Superficial is near the surface; deep is farther inside.",
   "wrong": [
    "That is deep.",
    "Back is posterior.",
    null,
    "Toward the side is lateral."
   ]
  },
  {
   "id": "terminology-31",
   "category": "terminology",
   "level": "basics",
   "q": "An antipyretic, with pyro- pointing to fire or heat, does what?",
   "choices": [
    "Relieves pain without sleepiness",
    "Reduces nausea and vomiting",
    "Lowers fever",
    "Treats a bacterial infection"
   ],
   "answer": 2,
   "why": "Anti- plus pyro- gives a medicine against fever heat.",
   "wrong": [
    "Pain relief is an analgesic.",
    "That is an antiemetic.",
    null,
    "That is an antibiotic."
   ]
  },
  {
   "id": "terminology-32",
   "category": "terminology",
   "level": "basics",
   "q": "An antiemetic is given to do what?",
   "choices": [
    "Lower high blood pressure",
    "Reduce nausea and vomiting",
    "Relax and open narrowed airways",
    "Calm a person into sleepiness"
   ],
   "answer": 1,
   "why": "Antiemetic is the nausea and vomiting word among the anti- medicines.",
   "wrong": [
    "That is an antihypertensive.",
    null,
    "That is a bronchodilator.",
    "That is a sedative, and breathing still needs watching."
   ]
  },
  {
   "id": "terminology-33",
   "category": "terminology",
   "level": "intermediate",
   "q": "Analgesic breaks into an- plus algia. It means a medicine that does what?",
   "choices": [
    "Lowers a high fever quickly",
    "Reduces blood clotting risk",
    "Relieves pain",
    "Makes the kidneys put out urine"
   ],
   "answer": 2,
   "why": "An- is without and algia is pain, so an analgesic relieves pain.",
   "wrong": [
    "Fever lowering is antipyretic.",
    "Clotting reduction is anticoagulant.",
    null,
    "More urine is a diuretic's job."
   ]
  },
  {
   "id": "terminology-34",
   "category": "terminology",
   "level": "intermediate",
   "q": "A bronchodilator does what?",
   "choices": [
    "Relaxes and opens narrowed airways in the lungs",
    "Thickens mucus so it stays put",
    "Slows breathing to save energy",
    "Kills bacteria living in the lungs"
   ],
   "answer": 0,
   "why": "Broncho- points to airways and dilating opens them.",
   "wrong": [
    null,
    "Opening airways is the action, not thickening mucus.",
    "A sedative can slow breathing; a bronchodilator opens airways.",
    "Killing bacteria is an antibiotic's job."
   ]
  },
  {
   "id": "terminology-35",
   "category": "terminology",
   "level": "intermediate",
   "q": "An antibiotic treats what?",
   "choices": [
    "Bacterial infection, not viruses",
    "Viral colds and bacterial infections alike",
    "Fever from any cause at all",
    "Pain after a surgical procedure"
   ],
   "answer": 0,
   "why": "Antibiotics treat bacteria; unneeded use drives resistance and side effects.",
   "wrong": [
    null,
    "Antibiotics do not treat viruses.",
    "Fever lowering is an antipyretic.",
    "Pain relief is an analgesic."
   ]
  },
  {
   "id": "terminology-36",
   "category": "terminology",
   "level": "intermediate",
   "q": "A diuretic is a 'water pill' because it does what?",
   "choices": [
    "Tells kidneys to reabsorb more water",
    "Lowers fever by increasing sweating",
    "Makes the kidneys put out more urine",
    "Opens airways so fluid can leave"
   ],
   "answer": 2,
   "why": "Diuretics increase urine output; antidiuretic hormone does the opposite.",
   "wrong": [
    "Reabsorbing water is antidiuretic hormone's signal.",
    "Fever lowering is an antipyretic.",
    null,
    "Airway opening is a bronchodilator."
   ]
  },
  {
   "id": "terminology-37",
   "category": "terminology",
   "level": "intermediate",
   "q": "Antidiuretic hormone: anti- plus urine-making. What does it do?",
   "choices": [
    "Makes the kidneys put out much more urine within the hour",
    "Raises blood sugar during a fast by releasing stored glucose",
    "Sets the body's metabolic speed for growth and energy use",
    "Tells the kidneys to reabsorb water, so urine output falls"
   ],
   "answer": 3,
   "why": "Made in the hypothalamus and released from the pituitary, it helps the body hold onto water.",
   "wrong": [
    "That is a diuretic; antidiuretic is against urine-making.",
    "Raising glucose is glucagon's job.",
    "Metabolic speed is mainly the thyroid.",
    null
   ]
  },
  {
   "id": "terminology-38",
   "category": "terminology",
   "level": "basics",
   "q": "Syncope is what?",
   "choices": [
    "Unusual sleepiness and reduced responsiveness over several hours",
    "Heavy sweating that comes on with chest pain or shock",
    "Fainting, usually from a brief drop in blood flow to the brain",
    "Blue or gray color from low oxygen in blood near skin"
   ],
   "answer": 2,
   "why": "Syncope is fainting, not ordinary sleepiness or dizziness alone.",
   "wrong": [
    "That is lethargy, more concerning than tiredness.",
    "Heavy sweating is diaphoresis.",
    null,
    "That color is cyanosis."
   ]
  },
  {
   "id": "terminology-39",
   "category": "terminology",
   "level": "basics",
   "q": "Jaundice, yellow skin or eyes, often points to what?",
   "choices": [
    "Low oxygen in blood near the skin",
    "Liver, bile, or red-cell breakdown",
    "Too few platelets in the blood",
    "Extra fluid collecting in the tissues"
   ],
   "answer": 1,
   "why": "Extra bilirubin yellows skin and eyes and points to those sources.",
   "wrong": [
    "Low oxygen gives blue or gray cyanosis.",
    null,
    "Low platelets raise bleeding risk, not yellow color.",
    "Extra tissue fluid is edema."
   ]
  },
  {
   "id": "terminology-40",
   "category": "terminology",
   "level": "intermediate",
   "q": "Triage means sorting patients by what?",
   "choices": [
    "Arrival time, strictly first come",
    "Insurance type and ability to pay",
    "Urgency, not who arrived first",
    "Age, from oldest to youngest"
   ],
   "answer": 2,
   "why": "Triage sorts by urgency so the sickest are seen first.",
   "wrong": [
    "Arrival order is exactly what triage overrides.",
    "Urgency, not payment, drives triage.",
    null,
    "A sick young patient can outrank a stable older one."
   ]
  },
  {
   "id": "terminology-41",
   "category": "terminology",
   "level": "intermediate",
   "q": "Why does a patient's baseline matter so much?",
   "choices": [
    "It is the average value for all adults",
    "It never changes across a lifetime",
    "It replaces every later measurement",
    "A change from their usual state often matters most"
   ],
   "answer": 3,
   "why": "Baseline is the usual state or starting measurement to compare against.",
   "wrong": [
    "Baseline is personal, not a population average.",
    "Baselines shift with age and illness.",
    "Later measurements gain meaning by comparison with it.",
    null
   ]
  },
  {
   "id": "terminology-42",
   "category": "terminology",
   "level": "intermediate",
   "q": "A contraindication is what?",
   "choices": [
    "A reason a treatment is strongly recommended for this patient",
    "A reason a treatment should not be used, or only with great caution",
    "A side effect that appears in the days after a treatment",
    "A second opinion requested from another treating clinician"
   ],
   "answer": 1,
   "why": "Contra- is against: a reason pointing against using a treatment.",
   "wrong": [
    "That supporting reason is an indication.",
    null,
    "A contraindication is known before, not an effect after.",
    "It is a caution about treatment, not a consultation."
   ]
  },
  {
   "id": "terminology-43",
   "category": "terminology",
   "level": "intermediate",
   "q": "Acute does not automatically mean what?",
   "choices": [
    "Sudden in onset",
    "Short-term in course",
    "Different from chronic",
    "Severe"
   ],
   "answer": 3,
   "why": "Acute is sudden or short-term; chronic is long-lasting. Timing is not severity.",
   "wrong": [
    "Sudden is exactly part of acute.",
    "Short-term is also part of acute.",
    "Acute and chronic do differ in timing.",
    null
   ]
  },
  {
   "id": "terminology-44",
   "category": "terminology",
   "level": "intermediate",
   "q": "Benign versus malignant: malignant means what?",
   "choices": [
    "Not cancerous and not spreading",
    "Sudden and short-term in course",
    "Cancerous, able to invade or spread",
    "Free of living microorganisms"
   ],
   "answer": 2,
   "why": "Benign is not cancerous and not spreading; malignant can invade or spread.",
   "wrong": [
    "That is benign.",
    "That timing word is acute.",
    null,
    "That is sterile."
   ]
  },
  {
   "id": "terminology-45",
   "category": "terminology",
   "level": "intermediate",
   "q": "Electrocardiogram ends in -gram, so it is what?",
   "choices": [
    "The process of recording the heart",
    "Looking at the heart with a scope",
    "A disease of the heart muscle",
    "The record or tracing itself"
   ],
   "answer": 3,
   "why": "-gram is the record, -graphy the process of recording, -scopy looking with an instrument.",
   "wrong": [
    "The process would be -graphy.",
    "Looking with an instrument is -scopy.",
    "Disease is -pathy.",
    null
   ]
  },
  {
   "id": "terminology-46",
   "category": "terminology",
   "level": "intermediate",
   "q": "Thrombocytopenia raises which risk?",
   "choices": [
    "Infection, because white cells are low",
    "Clotting, because platelets are high",
    "Low oxygen, because hemoglobin fell",
    "Bleeding, because platelets are low"
   ],
   "answer": 3,
   "why": "Thrombocytopenia is low platelets, and platelets help form clots.",
   "wrong": [
    "Low white cells are leukopenia.",
    "-penia is deficiency, so platelets are low.",
    "Low hemoglobin is anemia.",
    null
   ]
  },
  {
   "id": "terminology-47",
   "category": "terminology",
   "level": "intermediate",
   "q": "Hypovolemia differs from dehydration how?",
   "choices": [
    "Dehydration can be blood loss from the circulation; hypovolemia is water loss only",
    "Hypovolemia is too little circulating volume and can be blood loss; dehydration is mainly water loss",
    "They are exact synonyms, since all circulating volume is simply water",
    "Hypovolemia means extra fluid collecting in the tissues as swelling"
   ],
   "answer": 1,
   "why": "Volume in the circulation is the hypovolemia idea; water loss alone is dehydration.",
   "wrong": [
    "This reverses them.",
    null,
    "Blood loss shows why they are not identical.",
    "Extra tissue fluid is edema."
   ]
  },
  {
   "id": "terminology-48",
   "category": "terminology",
   "level": "basics",
   "q": "Aspiration, in airway terms, is what?",
   "choices": [
    "Food, liquid, or stomach contents entering the airway or lungs",
    "Listening to the lungs and heart with a stethoscope",
    "Feeling the chest and abdomen with the hands",
    "Walking in the hallway after a procedure is finished"
   ],
   "answer": 0,
   "why": "Aspiration is material going into the airway instead of the stomach.",
   "wrong": [
    null,
    "Listening is auscultation.",
    "Feeling is palpation.",
    "Walking is ambulating."
   ]
  },
  {
   "id": "terminology-49",
   "category": "terminology",
   "level": "basics",
   "q": "Auscultation and palpation: palpation is what?",
   "choices": [
    "Listening through a stethoscope",
    "Feeling with the hands",
    "Looking with an instrument",
    "Sorting patients by urgency"
   ],
   "answer": 1,
   "why": "Auscultation is listening, usually with a stethoscope; palpation is feeling.",
   "wrong": [
    "That is auscultation.",
    null,
    "That is -scopy.",
    "That is triage."
   ]
  },
  {
   "id": "terminology-50",
   "category": "terminology",
   "level": "intermediate",
   "q": "Perfusion is more than a blood pressure number because it means what?",
   "choices": [
    "Blood actually reaching and supplying tissues",
    "Oxygen measured at the fingertip",
    "The volume ejected in one beat",
    "Fluid draining through lymph vessels"
   ],
   "answer": 0,
   "why": "Pressure can look acceptable while tissues are still under-supplied.",
   "wrong": [
    null,
    "That is oxygen saturation, not tissue supply itself.",
    "That is stroke volume.",
    "Lymph drainage is not blood supplying tissues."
   ]
  },
  {
   "id": "terminology-51",
   "category": "terminology",
   "level": "intermediate",
   "q": "Lethargy is best described as what?",
   "choices": [
    "Fainting from a brief drop in brain blood flow",
    "Heavy sweating during chest pain",
    "Unusual sleepiness and reduced responsiveness",
    "Having a fever above the usual range"
   ],
   "answer": 2,
   "why": "Lethargy is more concerning than ordinary tiredness.",
   "wrong": [
    "Fainting is syncope.",
    "Heavy sweating is diaphoresis.",
    null,
    "Having a fever is febrile."
   ]
  },
  {
   "id": "terminology-52",
   "category": "terminology",
   "level": "basics",
   "q": "Febrile and afebrile: afebrile means what?",
   "choices": [
    "Not having a fever",
    "Having a high fever",
    "Having a low temperature only",
    "Sweating heavily after fever"
   ],
   "answer": 0,
   "why": "A- is without, so afebrile is without fever.",
   "wrong": [
    null,
    "Having a fever is febrile.",
    "Afebrile just means no fever, not specifically low.",
    "Heavy sweating is diaphoresis."
   ]
  }
 ],
 "glossary": [
  {
   "id": "g-heart-rate",
   "term": "heart rate",
   "aliases": [
    "Heart rate",
    "heart rates"
   ],
   "def": "How many times the heart beats per minute; resting healthy adults are usually 60 to 100."
  },
  {
   "id": "g-tachycardia",
   "term": "tachycardia",
   "aliases": [
    "Tachycardia",
    "tachycardic"
   ],
   "def": "A heart rate over 100 beats per minute."
  },
  {
   "id": "g-bradycardia",
   "term": "bradycardia",
   "aliases": [
    "Bradycardia",
    "bradycardic"
   ],
   "def": "A heart rate under 60 beats per minute; trained athletes can normally run lower."
  },
  {
   "id": "g-respiratory-rate",
   "term": "respiratory rate",
   "aliases": [
    "Respiratory rate",
    "respiratory rates",
    "breathing rate"
   ],
   "def": "Breaths per minute; resting adults are usually 12 to 18, and some sources teach 12 to 20."
  },
  {
   "id": "g-fever",
   "term": "fever",
   "aliases": [
    "Fever",
    "fevers"
   ],
   "def": "A temperature generally 100.4°F (38°C) or higher. Fever is a sign, not a diagnosis."
  },
  {
   "id": "g-blood-pressure",
   "term": "blood pressure",
   "aliases": [
    "Blood pressure",
    "blood pressures"
   ],
   "def": "Pressure of blood in the arteries, written systolic over diastolic. Normal adult pressure is under 120/80 millimeters of mercury."
  },
  {
   "id": "g-systolic",
   "term": "systolic",
   "aliases": [
    "Systolic"
   ],
   "def": "The top blood pressure number: pressure when the heart squeezes."
  },
  {
   "id": "g-diastolic",
   "term": "diastolic",
   "aliases": [
    "Diastolic"
   ],
   "def": "The bottom blood pressure number: pressure when the heart relaxes."
  },
  {
   "id": "g-hypertension",
   "term": "hypertension",
   "aliases": [
    "Hypertension",
    "hypertensive"
   ],
   "def": "High blood pressure. Stage 1 is 130 to 139 or 80 to 89; stage 2 is 140 or higher or 90 or higher."
  },
  {
   "id": "g-pulse-oximeter",
   "term": "pulse oximeter",
   "aliases": [
    "Pulse oximeter",
    "pulse oximeters"
   ],
   "def": "A device that estimates oxygen saturation; cold hands, movement, poor circulation, nail products, and skin pigmentation can affect accuracy."
  },
  {
   "id": "g-oxygen-saturation",
   "term": "oxygen saturation",
   "aliases": [
    "Oxygen saturation",
    "SpO2"
   ],
   "def": "How fully hemoglobin is loaded with oxygen, usually 95% to 100% in a healthy adult at sea level."
  },
  {
   "id": "g-body-mass-index",
   "term": "body mass index",
   "aliases": [
    "Body mass index",
    "BMI"
   ],
   "def": "Weight in kilograms divided by height in meters squared; a screening tool, not a body-fat measurement."
  },
  {
   "id": "g-obesity",
   "term": "obesity",
   "aliases": [
    "Obesity",
    "obese"
   ],
   "def": "In adults, a body mass index of 30 or higher."
  },
  {
   "id": "g-millimeters-of-mercury",
   "term": "millimeters of mercury",
   "aliases": [
    "Millimeters of mercury",
    "mm Hg",
    "millimeter of mercury"
   ],
   "def": "The unit blood pressure is measured in, written mm Hg."
  },
  {
   "id": "g-perfusion",
   "term": "perfusion",
   "aliases": [
    "Perfusion",
    "perfused",
    "perfusing"
   ],
   "def": "Blood actually reaching and supplying tissues. A blood pressure number alone is not perfusion."
  },
  {
   "id": "g-alveoli",
   "term": "alveoli",
   "aliases": [
    "Alveoli",
    "alveolus",
    "alveolar"
   ],
   "def": "Tiny air sacs in the lungs wrapped in capillaries, where gas exchange happens."
  },
  {
   "id": "g-capillaries",
   "term": "capillaries",
   "aliases": [
    "Capillaries",
    "capillary"
   ],
   "def": "The smallest blood vessels, where exchange between blood and tissues happens."
  },
  {
   "id": "g-arteries",
   "term": "arteries",
   "aliases": [
    "Arteries",
    "artery",
    "arterial"
   ],
   "def": "Vessels carrying blood away from the heart. Pulmonary arteries are the oxygen exception."
  },
  {
   "id": "g-veins",
   "term": "veins",
   "aliases": [
    "Veins",
    "vein",
    "venous"
   ],
   "def": "Vessels carrying blood back to the heart. Pulmonary veins are the oxygen exception."
  },
  {
   "id": "g-ventricle",
   "term": "ventricle",
   "aliases": [
    "Ventricle",
    "ventricles",
    "ventricular"
   ],
   "def": "A lower pumping chamber of the heart; the left ventricle has the thickest wall."
  },
  {
   "id": "g-atrium",
   "term": "atrium",
   "aliases": [
    "Atrium",
    "atria",
    "atrial"
   ],
   "def": "An upper receiving chamber of the heart."
  },
  {
   "id": "g-bile",
   "term": "bile",
   "aliases": [
    "Bile"
   ],
   "def": "A digestive fluid made by the liver."
  },
  {
   "id": "g-glycogen",
   "term": "glycogen",
   "aliases": [
    "Glycogen"
   ],
   "def": "Stored sugar, kept in the liver among other places."
  },
  {
   "id": "g-insulin",
   "term": "insulin",
   "aliases": [
    "Insulin"
   ],
   "def": "A pancreatic hormone that lowers blood glucose."
  },
  {
   "id": "g-glucagon",
   "term": "glucagon",
   "aliases": [
    "Glucagon"
   ],
   "def": "A pancreatic hormone that raises blood glucose."
  },
  {
   "id": "g-bone-marrow",
   "term": "bone marrow",
   "aliases": [
    "Bone marrow",
    "marrow"
   ],
   "def": "Tissue inside bones that makes red cells, white cells, and platelets."
  },
  {
   "id": "g-thyroid",
   "term": "thyroid",
   "aliases": [
    "Thyroid"
   ],
   "def": "A gland that sets much of the body's metabolic speed."
  },
  {
   "id": "g-adrenal-glands",
   "term": "adrenal glands",
   "aliases": [
    "Adrenal glands",
    "adrenal gland",
    "adrenal"
   ],
   "def": "Glands that help with stress, salt, water, and blood pressure."
  },
  {
   "id": "g-hormones",
   "term": "hormones",
   "aliases": [
    "Hormones",
    "hormone",
    "hormonal"
   ],
   "def": "Chemical messengers released by endocrine glands for slower control of growth, metabolism, stress, and blood sugar."
  },
  {
   "id": "g-electrolytes",
   "term": "electrolytes",
   "aliases": [
    "Electrolytes",
    "electrolyte"
   ],
   "def": "Charged minerals in body fluids, such as sodium and potassium, controlled in part by the kidneys."
  },
  {
   "id": "g-bilirubin",
   "term": "bilirubin",
   "aliases": [
    "Bilirubin"
   ],
   "def": "A yellow pigment; extra bilirubin causes jaundice."
  },
  {
   "id": "g-ph",
   "term": "pH",
   "aliases": [
    "PH"
   ],
   "def": "A measure of acidity. Normal arterial blood pH is 7.35 to 7.45; small changes matter."
  },
  {
   "id": "g-acidemia",
   "term": "acidemia",
   "aliases": [
    "Acidemia",
    "acidemic"
   ],
   "def": "Blood pH below 7.35."
  },
  {
   "id": "g-alkalemia",
   "term": "alkalemia",
   "aliases": [
    "Alkalemia",
    "alkalemic",
    "alkaline"
   ],
   "def": "Blood pH above 7.45."
  },
  {
   "id": "g-carbon-dioxide",
   "term": "carbon dioxide",
   "aliases": [
    "Carbon dioxide"
   ],
   "def": "A waste gas removed by the lungs; retaining it makes blood more acidic, blowing off too much makes it more alkaline."
  },
  {
   "id": "g-bicarbonate",
   "term": "bicarbonate",
   "aliases": [
    "Bicarbonate",
    "HCO3"
   ],
   "def": "A base controlled mainly by the kidneys, usually 22 to 26 milliequivalents per liter on a blood gas."
  },
  {
   "id": "g-glucose",
   "term": "glucose",
   "aliases": [
    "Glucose",
    "blood sugar",
    "fasting glucose"
   ],
   "def": "Blood sugar. Fasting under 100 milligrams per deciliter is normal for a nonpregnant adult."
  },
  {
   "id": "g-hemoglobin-a1c",
   "term": "hemoglobin A1C",
   "aliases": [
    "Hemoglobin A1C",
    "A1C"
   ],
   "def": "A test reflecting average glucose over about 2 to 3 months; under 5.7% is normal."
  },
  {
   "id": "g-prediabetes",
   "term": "prediabetes",
   "aliases": [
    "Prediabetes",
    "prediabetic"
   ],
   "def": "Glucose above normal but below diabetes range: fasting 100 to 125, or hemoglobin A1C 5.7% to 6.4%."
  },
  {
   "id": "g-diabetes",
   "term": "diabetes",
   "aliases": [
    "Diabetes",
    "diabetic"
   ],
   "def": "A condition of high blood glucose; fasting 126 or higher or hemoglobin A1C 6.5% or higher is diabetes range and usually needs confirmation."
  },
  {
   "id": "g-sodium",
   "term": "sodium",
   "aliases": [
    "Sodium"
   ],
   "def": "An electrolyte usually 135 to 145 milliequivalents per liter. Think water balance and the brain."
  },
  {
   "id": "g-potassium",
   "term": "potassium",
   "aliases": [
    "Potassium"
   ],
   "def": "An electrolyte usually 3.5 to 5.0 milliequivalents per liter in many nursing references. Think heart rhythm."
  },
  {
   "id": "g-calcium",
   "term": "calcium",
   "aliases": [
    "Calcium"
   ],
   "def": "A mineral often about 8.5 to 10.2 milligrams per deciliter total. Think bones, nerves, muscles, and clotting."
  },
  {
   "id": "g-creatinine",
   "term": "creatinine",
   "aliases": [
    "Creatinine"
   ],
   "def": "A key kidney marker, often about 0.6 to 1.2 milligrams per deciliter; a rise from baseline matters."
  },
  {
   "id": "g-blood-urea-nitrogen",
   "term": "blood urea nitrogen",
   "aliases": [
    "Blood urea nitrogen",
    "BUN"
   ],
   "def": "A kidney-related lab often about 7 to 20 milligrams per deciliter; it also rises with dehydration, high protein intake, and gut bleeding."
  },
  {
   "id": "g-hemoglobin",
   "term": "hemoglobin",
   "aliases": [
    "Hemoglobin"
   ],
   "def": "The oxygen-carrying protein in red cells, roughly 13 to 18 grams per deciliter in males and 12 to 16 in females."
  },
  {
   "id": "g-hematocrit",
   "term": "hematocrit",
   "aliases": [
    "Hematocrit"
   ],
   "def": "The percentage of blood made of red cells, roughly 40% to 55% in males and 36% to 48% in females."
  },
  {
   "id": "g-white-blood-cells",
   "term": "white blood cells",
   "aliases": [
    "White blood cells",
    "white blood cell",
    "WBC",
    "white cells"
   ],
   "def": "Infection-fighting cells, usually about 4,500 to 11,000 per microliter; high does not prove infection by itself."
  },
  {
   "id": "g-platelets",
   "term": "platelets",
   "aliases": [
    "Platelets",
    "platelet"
   ],
   "def": "Cell fragments that help form clots, usually 150,000 to 400,000 per microliter; very low platelets raise bleeding risk."
  },
  {
   "id": "g-albumin",
   "term": "albumin",
   "aliases": [
    "Albumin"
   ],
   "def": "A blood protein that affects the total calcium number."
  },
  {
   "id": "g-acidosis",
   "term": "acidosis",
   "aliases": [
    "Acidosis",
    "acidic"
   ],
   "def": "A condition or process making the body more acidic; -osis is a condition, often not inflammation."
  },
  {
   "id": "g-osmosis",
   "term": "osmosis",
   "aliases": [
    "Osmosis",
    "osmotic"
   ],
   "def": "Movement of water toward the side with more dissolved particles; sodium is the main driver outside cells."
  },
  {
   "id": "g-dehydration",
   "term": "dehydration",
   "aliases": [
    "Dehydration",
    "dehydrated"
   ],
   "def": "Mainly water loss; can show as thirst, dry mouth, fast heart rate, low blood pressure, dark urine, and confusion."
  },
  {
   "id": "g-edema",
   "term": "edema",
   "aliases": [
    "Edema",
    "edematous",
    "swelling"
   ],
   "def": "Extra fluid in tissues, seen as swelling."
  },
  {
   "id": "g-urine-output",
   "term": "urine output",
   "aliases": [
    "Urine output"
   ],
   "def": "Urine made over time, roughly 0.5 to 1.0 milliliters per kilogram per hour in adults."
  },
  {
   "id": "g-oliguria",
   "term": "oliguria",
   "aliases": [
    "Oliguria",
    "oliguric"
   ],
   "def": "Too little urine output; under 0.5 milliliters per kilogram per hour for several hours is worth attention."
  },
  {
   "id": "g-anuria",
   "term": "anuria",
   "aliases": [
    "Anuria",
    "anuric"
   ],
   "def": "No urine, or almost none."
  },
  {
   "id": "g-polyuria",
   "term": "polyuria",
   "aliases": [
    "Polyuria",
    "polyuric"
   ],
   "def": "Abnormally large urine volume, not just urinating often."
  },
  {
   "id": "g-dysuria",
   "term": "dysuria",
   "aliases": [
    "Dysuria"
   ],
   "def": "Painful urination."
  },
  {
   "id": "g-hematuria",
   "term": "hematuria",
   "aliases": [
    "Hematuria"
   ],
   "def": "Blood in the urine."
  },
  {
   "id": "g-hypovolemia",
   "term": "hypovolemia",
   "aliases": [
    "Hypovolemia",
    "hypovolemic"
   ],
   "def": "Too little fluid volume in the circulation; it can also be blood loss, unlike dehydration, which is mainly water loss."
  },
  {
   "id": "g-diuretic",
   "term": "diuretic",
   "aliases": [
    "Diuretic",
    "diuretics"
   ],
   "def": "A medicine that makes the kidneys put out more urine, a water pill."
  },
  {
   "id": "g-antidiuretic-hormone",
   "term": "antidiuretic hormone",
   "aliases": [
    "Antidiuretic hormone",
    "antidiuretic",
    "ADH"
   ],
   "def": "Made in the hypothalamus and released from the pituitary; tells kidneys to reabsorb water, so urine output falls."
  },
  {
   "id": "g-hand-hygiene",
   "term": "hand hygiene",
   "aliases": [
    "Hand hygiene"
   ],
   "def": "Cleaning hands; the single most important everyday infection-control habit in healthcare."
  },
  {
   "id": "g-standard-precautions",
   "term": "standard precautions",
   "aliases": [
    "Standard precautions"
   ],
   "def": "Precautions for every patient: treat blood, body fluids except sweat, broken skin, and mucous membranes as potentially infectious."
  },
  {
   "id": "g-personal-protective-equipment",
   "term": "personal protective equipment",
   "aliases": [
    "Personal protective equipment",
    "PPE"
   ],
   "def": "Gear such as gloves chosen for the task and likely exposure. Gloves never replace hand hygiene."
  },
  {
   "id": "g-patient-identifiers",
   "term": "patient identifiers",
   "aliases": [
    "Patient identifiers",
    "patient identifier",
    "identifiers"
   ],
   "def": "Two ways of confirming who a patient is, used before medicines, blood draws, procedures, and specimens."
  },
  {
   "id": "g-resistance",
   "term": "resistance",
   "aliases": [
    "Resistance",
    "resistant"
   ],
   "def": "Germs no longer responding to a medicine; unneeded antibiotics drive antibiotic resistance."
  },
  {
   "id": "g-homeostasis",
   "term": "homeostasis",
   "aliases": [
    "Homeostasis",
    "homeostatic"
   ],
   "def": "The body keeping internal conditions in a workable range, mostly through negative feedback loops."
  },
  {
   "id": "g-negative-feedback",
   "term": "negative feedback",
   "aliases": [
    "Negative feedback",
    "feedback loop",
    "feedback loops"
   ],
   "def": "A loop where the response opposes a change and pushes a value back toward its workable range."
  },
  {
   "id": "g-compensation",
   "term": "compensation",
   "aliases": [
    "Compensation",
    "compensate",
    "compensates",
    "compensating"
   ],
   "def": "One system adjusting for an acid-base problem: lungs in minutes to hours, kidneys over hours to days."
  },
  {
   "id": "g-cardiac-output",
   "term": "cardiac output",
   "aliases": [
    "Cardiac output"
   ],
   "def": "Heart rate times stroke volume: how much blood the heart pumps per minute."
  },
  {
   "id": "g-stroke-volume",
   "term": "stroke volume",
   "aliases": [
    "Stroke volume"
   ],
   "def": "The amount of blood ejected in one beat."
  },
  {
   "id": "g-preload",
   "term": "preload",
   "aliases": [
    "Preload"
   ],
   "def": "How much the ventricle is stretched by returning blood."
  },
  {
   "id": "g-afterload",
   "term": "afterload",
   "aliases": [
    "Afterload"
   ],
   "def": "The resistance the ventricle must pump against."
  },
  {
   "id": "g-mean-arterial-pressure",
   "term": "mean arterial pressure",
   "aliases": [
    "Mean arterial pressure",
    "MAP"
   ],
   "def": "About diastolic plus one-third of pulse pressure; estimates average organ perfusion pressure."
  },
  {
   "id": "g-pulse-pressure",
   "term": "pulse pressure",
   "aliases": [
    "Pulse pressure"
   ],
   "def": "Systolic minus diastolic blood pressure."
  },
  {
   "id": "g-shock",
   "term": "shock",
   "aliases": [
    "Shock"
   ],
   "def": "Tissues not getting enough oxygen for their needs; blood pressure can look acceptable early."
  },
  {
   "id": "g-glomerular-filtration-rate",
   "term": "glomerular filtration rate",
   "aliases": [
    "Glomerular filtration rate",
    "GFR",
    "filtration rate"
   ],
   "def": "An estimate of how well the kidneys filter; creatinine alone can look normal while filtration is already reduced."
  },
  {
   "id": "g-sepsis",
   "term": "sepsis",
   "aliases": [
    "Sepsis",
    "septic"
   ],
   "def": "The body's damaging, whole-body response to infection. It is not simply infection in the blood."
  },
  {
   "id": "g-confusion",
   "term": "confusion",
   "aliases": [
    "Confusion",
    "confused"
   ],
   "def": "New or worsened unclear thinking; the brain is often the first organ to complain."
  },
  {
   "id": "g-stroke",
   "term": "stroke",
   "aliases": [
    "Stroke",
    "strokes"
   ],
   "def": "Brain injury from lost or disrupted blood flow; signs include face drooping, arm weakness, and speech trouble. Time matters."
  },
  {
   "id": "g-prefix",
   "term": "prefix",
   "aliases": [
    "Prefix",
    "prefixes"
   ],
   "def": "The word part at the front, often showing how much, where, or when."
  },
  {
   "id": "g-root",
   "term": "root",
   "aliases": [
    "Root",
    "roots"
   ],
   "def": "The word part naming a body part or substance."
  },
  {
   "id": "g-suffix",
   "term": "suffix",
   "aliases": [
    "Suffix",
    "suffixes"
   ],
   "def": "The word part at the end, naming a condition or procedure. Read it first."
  },
  {
   "id": "g-hypoglycemia",
   "term": "hypoglycemia",
   "aliases": [
    "Hypoglycemia",
    "hypoglycemic"
   ],
   "def": "Low blood sugar: hypo- low, glyc- sugar, -emia blood condition."
  },
  {
   "id": "g-hyperglycemia",
   "term": "hyperglycemia",
   "aliases": [
    "Hyperglycemia",
    "hyperglycemic"
   ],
   "def": "High blood sugar: hyper- high, glyc- sugar, -emia blood condition."
  },
  {
   "id": "g-nephritis",
   "term": "nephritis",
   "aliases": [
    "Nephritis"
   ],
   "def": "Kidney inflammation: nephr- kidney plus -itis inflammation."
  },
  {
   "id": "g-appendicitis",
   "term": "appendicitis",
   "aliases": [
    "Appendicitis"
   ],
   "def": "Inflammation of the appendix."
  },
  {
   "id": "g-cardiomegaly",
   "term": "cardiomegaly",
   "aliases": [
    "Cardiomegaly"
   ],
   "def": "Enlargement of the heart: cardio- heart plus -megaly enlargement."
  },
  {
   "id": "g-neuralgia",
   "term": "neuralgia",
   "aliases": [
    "Neuralgia"
   ],
   "def": "Nerve pain: neuro- nerve plus -algia pain."
  },
  {
   "id": "g-neuropathy",
   "term": "neuropathy",
   "aliases": [
    "Neuropathy",
    "neuropathic"
   ],
   "def": "Nerve disease: neuro- nerve plus -pathy disease."
  },
  {
   "id": "g-appendectomy",
   "term": "appendectomy",
   "aliases": [
    "Appendectomy",
    "appendectomies"
   ],
   "def": "Surgical removal of the appendix; -ectomy is removal."
  },
  {
   "id": "g-colostomy",
   "term": "colostomy",
   "aliases": [
    "Colostomy",
    "colostomies"
   ],
   "def": "A surgically made opening from the colon; -ostomy is making an opening."
  },
  {
   "id": "g-anemia",
   "term": "anemia",
   "aliases": [
    "Anemia",
    "anemic"
   ],
   "def": "Too little hemoglobin or too few red cells to carry oxygen normally."
  },
  {
   "id": "g-leukocytosis",
   "term": "leukocytosis",
   "aliases": [
    "Leukocytosis"
   ],
   "def": "A high white blood cell count."
  },
  {
   "id": "g-leukopenia",
   "term": "leukopenia",
   "aliases": [
    "Leukopenia",
    "leukopenic"
   ],
   "def": "A low white blood cell count; -penia is deficiency."
  },
  {
   "id": "g-thrombocytopenia",
   "term": "thrombocytopenia",
   "aliases": [
    "Thrombocytopenia",
    "thrombocytopenic"
   ],
   "def": "Low platelets, so bleeding risk rises."
  },
  {
   "id": "g-thrombus",
   "term": "thrombus",
   "aliases": [
    "Thrombus",
    "thrombi",
    "clot",
    "clots"
   ],
   "def": "A clot where it formed. Thrombus stays, embolus travels."
  },
  {
   "id": "g-embolus",
   "term": "embolus",
   "aliases": [
    "Embolus",
    "emboli",
    "embolism"
   ],
   "def": "Material that traveled through the blood and lodged elsewhere."
  },
  {
   "id": "g-hemorrhage",
   "term": "hemorrhage",
   "aliases": [
    "Hemorrhage",
    "hemorrhages",
    "hemorrhagic",
    "bleeding"
   ],
   "def": "Heavy or uncontrolled bleeding, inside or outside the body."
  },
  {
   "id": "g-aseptic",
   "term": "aseptic",
   "aliases": [
    "Aseptic"
   ],
   "def": "Practices that prevent contamination."
  },
  {
   "id": "g-sterile",
   "term": "sterile",
   "aliases": [
    "Sterile",
    "sterility"
   ],
   "def": "Free of living microorganisms; the stricter claim compared with aseptic."
  },
  {
   "id": "g-dyspnea",
   "term": "dyspnea",
   "aliases": [
    "Dyspnea",
    "dyspneic",
    "shortness of breath"
   ],
   "def": "Difficult or labored breathing."
  },
  {
   "id": "g-apnea",
   "term": "apnea",
   "aliases": [
    "Apnea",
    "apneic"
   ],
   "def": "No breathing."
  },
  {
   "id": "g-tachypnea",
   "term": "tachypnea",
   "aliases": [
    "Tachypnea",
    "tachypneic"
   ],
   "def": "Fast breathing."
  },
  {
   "id": "g-bradypnea",
   "term": "bradypnea",
   "aliases": [
    "Bradypnea"
   ],
   "def": "Slow breathing: brady- slow plus -pnea breathing."
  },
  {
   "id": "g-hypoxemia",
   "term": "hypoxemia",
   "aliases": [
    "Hypoxemia",
    "hypoxemic"
   ],
   "def": "Low oxygen in the blood. Blood first, tissues second."
  },
  {
   "id": "g-hypoxia",
   "term": "hypoxia",
   "aliases": [
    "Hypoxia",
    "hypoxic"
   ],
   "def": "Low oxygen reaching tissues."
  },
  {
   "id": "g-ischemia",
   "term": "ischemia",
   "aliases": [
    "Ischemia",
    "ischemic"
   ],
   "def": "Not enough blood flow for a tissue's needs; often reversible if flow returns in time."
  },
  {
   "id": "g-infarction",
   "term": "infarction",
   "aliases": [
    "Infarction",
    "infarct",
    "myocardial infarction"
   ],
   "def": "Tissue death from lost blood flow, as in myocardial infarction, a heart attack."
  },
  {
   "id": "g-arrhythmia",
   "term": "arrhythmia",
   "aliases": [
    "Arrhythmia",
    "arrhythmias"
   ],
   "def": "An abnormal heart rhythm, fast, slow, or irregular."
  },
  {
   "id": "g-aspiration",
   "term": "aspiration",
   "aliases": [
    "Aspiration",
    "aspirate",
    "aspirated"
   ],
   "def": "Food, liquid, or stomach contents entering the airway or lungs."
  },
  {
   "id": "g-syncope",
   "term": "syncope",
   "aliases": [
    "Syncope",
    "fainting"
   ],
   "def": "Fainting, usually from a brief drop in blood flow to the brain."
  },
  {
   "id": "g-lethargy",
   "term": "lethargy",
   "aliases": [
    "Lethargy",
    "lethargic"
   ],
   "def": "Unusual sleepiness and reduced responsiveness, more concerning than ordinary tiredness."
  },
  {
   "id": "g-cyanosis",
   "term": "cyanosis",
   "aliases": [
    "Cyanosis",
    "cyanotic"
   ],
   "def": "Blue or gray color from low oxygen in blood near the skin."
  },
  {
   "id": "g-jaundice",
   "term": "jaundice",
   "aliases": [
    "Jaundice",
    "jaundiced"
   ],
   "def": "Yellow skin or eyes from extra bilirubin, often pointing to liver, bile, or red-cell breakdown."
  },
  {
   "id": "g-diaphoresis",
   "term": "diaphoresis",
   "aliases": [
    "Diaphoresis",
    "diaphoretic",
    "sweating"
   ],
   "def": "Heavy sweating, often a warning sign with chest pain or shock."
  },
  {
   "id": "g-acute",
   "term": "acute",
   "aliases": [
    "Acute",
    "acutely"
   ],
   "def": "Sudden or short-term. Acute does not automatically mean severe."
  },
  {
   "id": "g-chronic",
   "term": "chronic",
   "aliases": [
    "Chronic",
    "chronically"
   ],
   "def": "Long-lasting."
  },
  {
   "id": "g-benign",
   "term": "benign",
   "aliases": [
    "Benign"
   ],
   "def": "Not cancerous and not spreading."
  },
  {
   "id": "g-malignant",
   "term": "malignant",
   "aliases": [
    "Malignant",
    "malignancy"
   ],
   "def": "Cancerous, able to invade or spread."
  },
  {
   "id": "g-febrile",
   "term": "febrile",
   "aliases": [
    "Febrile"
   ],
   "def": "Having a fever."
  },
  {
   "id": "g-afebrile",
   "term": "afebrile",
   "aliases": [
    "Afebrile"
   ],
   "def": "Not having a fever."
  },
  {
   "id": "g-anterior",
   "term": "anterior",
   "aliases": [
    "Anterior"
   ],
   "def": "Front of the body."
  },
  {
   "id": "g-posterior",
   "term": "posterior",
   "aliases": [
    "Posterior"
   ],
   "def": "Back of the body."
  },
  {
   "id": "g-superior",
   "term": "superior",
   "aliases": [
    "Superior"
   ],
   "def": "Above another part."
  },
  {
   "id": "g-inferior",
   "term": "inferior",
   "aliases": [
    "Inferior"
   ],
   "def": "Below another part."
  },
  {
   "id": "g-medial",
   "term": "medial",
   "aliases": [
    "Medial",
    "midline"
   ],
   "def": "Toward the midline of the body."
  },
  {
   "id": "g-lateral",
   "term": "lateral",
   "aliases": [
    "Lateral"
   ],
   "def": "Toward the side of the body."
  },
  {
   "id": "g-proximal",
   "term": "proximal",
   "aliases": [
    "Proximal"
   ],
   "def": "Nearer the trunk or attachment; the elbow is proximal to the wrist."
  },
  {
   "id": "g-distal",
   "term": "distal",
   "aliases": [
    "Distal"
   ],
   "def": "Farther from the trunk or attachment."
  },
  {
   "id": "g-superficial",
   "term": "superficial",
   "aliases": [
    "Superficial"
   ],
   "def": "Near the surface."
  },
  {
   "id": "g-deep",
   "term": "deep",
   "aliases": [
    "Deep"
   ],
   "def": "Farther inside the body."
  },
  {
   "id": "g-unilateral",
   "term": "unilateral",
   "aliases": [
    "Unilateral"
   ],
   "def": "One side only."
  },
  {
   "id": "g-bilateral",
   "term": "bilateral",
   "aliases": [
    "Bilateral",
    "bilaterally"
   ],
   "def": "Both sides."
  },
  {
   "id": "g-supine",
   "term": "supine",
   "aliases": [
    "Supine"
   ],
   "def": "Lying face up. Supine: on your spine."
  },
  {
   "id": "g-prone",
   "term": "prone",
   "aliases": [
    "Prone"
   ],
   "def": "Lying face down."
  },
  {
   "id": "g-intravenous",
   "term": "intravenous",
   "aliases": [
    "Intravenous",
    "intravenously"
   ],
   "def": "Within a vein: intra- within."
  },
  {
   "id": "g-pericardium",
   "term": "pericardium",
   "aliases": [
    "Pericardium",
    "pericardial"
   ],
   "def": "The sac around the heart: peri- around plus card- heart."
  },
  {
   "id": "g-auscultation",
   "term": "auscultation",
   "aliases": [
    "Auscultation",
    "auscultate"
   ],
   "def": "Listening, usually with a stethoscope."
  },
  {
   "id": "g-palpation",
   "term": "palpation",
   "aliases": [
    "Palpation",
    "palpate"
   ],
   "def": "Feeling with the hands."
  },
  {
   "id": "g-electrocardiogram",
   "term": "electrocardiogram",
   "aliases": [
    "Electrocardiogram",
    "electrocardiograms"
   ],
   "def": "The tracing or record of the heart's electrical activity; -gram is the record."
  },
  {
   "id": "g-triage",
   "term": "triage",
   "aliases": [
    "Triage",
    "triaged"
   ],
   "def": "Sorting patients by urgency, not by who arrived first."
  },
  {
   "id": "g-baseline",
   "term": "baseline",
   "aliases": [
    "Baseline",
    "baselines"
   ],
   "def": "The patient's usual state or starting measurement; a change from baseline often matters most."
  },
  {
   "id": "g-contraindication",
   "term": "contraindication",
   "aliases": [
    "Contraindication",
    "contraindications",
    "contraindicated"
   ],
   "def": "A reason a treatment should not be used, or only with great caution."
  },
  {
   "id": "g-ambulate",
   "term": "ambulate",
   "aliases": [
    "Ambulate",
    "ambulating",
    "ambulatory",
    "ambulates"
   ],
   "def": "Walk. Ambulatory can mean able to walk, or outpatient care."
  },
  {
   "id": "g-nothing-by-mouth",
   "term": "nothing by mouth",
   "aliases": [
    "Nothing by mouth"
   ],
   "def": "No food or drink."
  },
  {
   "id": "g-as-needed",
   "term": "as needed",
   "aliases": [
    "As needed"
   ],
   "def": "Given only when the stated need occurs."
  },
  {
   "id": "g-analgesic",
   "term": "analgesic",
   "aliases": [
    "Analgesic",
    "analgesics"
   ],
   "def": "A medicine that relieves pain: an- without plus algia pain."
  },
  {
   "id": "g-antipyretic",
   "term": "antipyretic",
   "aliases": [
    "Antipyretic",
    "antipyretics"
   ],
   "def": "A medicine that lowers fever; pyro- points to fire or heat."
  },
  {
   "id": "g-anticoagulant",
   "term": "anticoagulant",
   "aliases": [
    "Anticoagulant",
    "anticoagulants"
   ],
   "def": "A medicine that reduces blood clotting; it does not usually dissolve an existing clot."
  },
  {
   "id": "g-antihypertensive",
   "term": "antihypertensive",
   "aliases": [
    "Antihypertensive",
    "antihypertensives"
   ],
   "def": "A medicine that lowers high blood pressure."
  },
  {
   "id": "g-antiemetic",
   "term": "antiemetic",
   "aliases": [
    "Antiemetic",
    "antiemetics"
   ],
   "def": "A medicine that reduces nausea and vomiting."
  },
  {
   "id": "g-antibiotic",
   "term": "antibiotic",
   "aliases": [
    "Antibiotic",
    "antibiotics"
   ],
   "def": "A medicine that treats bacterial infection, not viruses."
  },
  {
   "id": "g-bronchodilator",
   "term": "bronchodilator",
   "aliases": [
    "Bronchodilator",
    "bronchodilators"
   ],
   "def": "A medicine that relaxes and opens narrowed airways."
  },
  {
   "id": "g-sedative",
   "term": "sedative",
   "aliases": [
    "Sedative",
    "sedatives"
   ],
   "def": "A medicine that calms or makes a person sleepy; breathing and responsiveness still need watching."
  },
  {
   "id": "g-preoperative",
   "term": "preoperative",
   "aliases": [
    "Preoperative"
   ],
   "def": "Before an operation: pre- before."
  },
  {
   "id": "g-postoperative",
   "term": "postoperative",
   "aliases": [
    "Postoperative"
   ],
   "def": "After an operation: post- after."
  },
  {
   "id": "g-inflammation",
   "term": "inflammation",
   "aliases": [
    "Inflammation",
    "inflamed",
    "inflammatory"
   ],
   "def": "The body's response to injury or infection; the suffix -itis means inflammation."
  },
  {
   "id": "g-infection",
   "term": "infection",
   "aliases": [
    "Infection",
    "infections",
    "infectious",
    "infected"
   ],
   "def": "Germs invading and multiplying in the body; spread needs a germ, a way out, a way to travel, a way in, and a susceptible host."
  }
 ],
 "reference": [
  {
   "id": "ref-basics",
   "title": "Basics",
   "groups": [
    {
     "title": "Vital signs and body numbers",
     "items": [
      "**Study ranges, not clinical orders.** Reference ranges vary by lab, age, sex, pregnancy, altitude, medicines, and the person. A trend and symptoms often matter more than one number.",
      "1. Resting heart rate, healthy adult: **60 to 100 beats per minute**.",
      "2. **Tachycardia** over 100; **bradycardia** under 60. Trained athletes can normally run lower.",
      "3. Resting respiratory rate: **12 to 18 breaths per minute** (some sources 12 to 20).",
      "4. Average temperature about **98.6°F (37°C)**; normal around 97.7 to 99.1°F by person and site.",
      "5. Fever is generally **100.4°F (38°C) or higher**. A sign, not a diagnosis.",
      "6. Blood pressure: systolic (heart squeezes) over diastolic (heart relaxes).",
      "7. Normal adult blood pressure: **under 120/80 millimeters of mercury (mm Hg)**.",
      "8. Elevated 120 to 129 and under 80; stage 1 hypertension 130 to 139 or 80 to 89; stage 2, 140 or higher or 90 or higher.",
      "9. Over **180 systolic and/or 120 diastolic** is severe and needs prompt attention, especially with chest pain, shortness of breath, weakness, vision change, or trouble speaking.",
      "10. Low blood pressure is often under about 90/60, but dizziness, fainting, confusion, and poor perfusion matter more.",
      "11. Oxygen saturation (SpO2): usually **95% to 100%** in a healthy adult at sea level.",
      "12. Pulse oximeters can read a few points off: cold hands, movement, poor circulation, nail products, skin pigmentation. Look at the patient too.",
      "13. Pain 0 to 10 is subjective; the patient's report is the main source.",
      "14. Body mass index (BMI): under 18.5 underweight, 18.5 to under 25 healthy, 25 to under 30 overweight, **30 or higher obesity**.",
      "15. BMI screens; it does not measure body fat. Muscle can raise it without excess fat."
     ]
    },
    {
     "title": "Organ systems, one line each",
     "items": [
      "16. **Cardiovascular:** heart and vessels move blood, oxygen, nutrients, hormones, waste.",
      "17. **Respiratory:** lungs bring in oxygen, remove carbon dioxide.",
      "18. **Nervous:** brain, spinal cord, nerves sense, decide, send fast signals.",
      "19. **Endocrine:** glands release hormones for slower control of growth, metabolism, stress, blood sugar.",
      "20. **Digestive:** breaks food down, absorbs nutrients and water, removes solid waste.",
      "21. **Urinary:** kidneys filter blood; control water, electrolytes, acid-base balance, urine.",
      "22. **Skeletal:** support, protection, mineral storage, blood cells made in marrow.",
      "23. **Muscular:** movement, posture, heat.",
      "24. **Integumentary:** skin barrier, temperature, sensation, vitamin D.",
      "25. **Lymphatic and immune:** drains extra fluid, defends against infection and abnormal cells.",
      "26. **Reproductive:** gametes, sex hormones, pregnancy support in females."
     ]
    },
    {
     "title": "Major organs and flow",
     "items": [
      "27. Right side: body to vena cava, right atrium, tricuspid valve, right ventricle, pulmonary valve, pulmonary arteries, lungs.",
      "28. Left side: lungs to pulmonary veins, left atrium, mitral valve, left ventricle, aortic valve, aorta, body.",
      "29. Arteries away from heart, veins back, capillaries exchange. Pulmonary vessels are the oxygen exception.",
      "30. Gas exchange in the **alveoli**: oxygen in, carbon dioxide out.",
      "31. Left ventricle has the thickest wall; it pumps against the whole body's resistance.",
      "32. Liver: nutrients and medicines, bile, many blood proteins, glycogen storage, detoxifying.",
      "33. Kidneys: filter blood, urine, blood pressure and electrolytes, vitamin D, red cell signal.",
      "34. Pancreas: digestive enzymes; insulin lowers glucose, glucagon raises it.",
      "35. Brain needs constant oxygen and glucose; confusion is an early warning sign.",
      "36. Bone marrow makes red cells, white cells, platelets; spleen filters blood and helps immunity.",
      "37. Thyroid sets much of metabolic speed; adrenal glands help stress, salt, water, blood pressure."
     ]
    }
   ]
  },
  {
   "id": "ref-intermediate",
   "title": "Intermediate",
   "groups": [
    {
     "title": "Blood, acid-base, and common labs",
     "items": [
      "38. Arterial blood pH **7.35 to 7.45**. Below acidemia, above alkalemia.",
      "39. Partial pressure of carbon dioxide (PaCO2) 35 to 45 mm Hg, controlled mainly by lungs.",
      "40. Bicarbonate (HCO3) 22 to 26 milliequivalents per liter (mEq/L) on a blood gas, controlled mainly by kidneys.",
      "41. Fasting glucose under 100 milligrams per deciliter (mg/dL) normal (nonpregnant adult); 100 to 125 prediabetes; 126 or higher diabetes range, usually confirm.",
      "42. Hemoglobin A1C, about 2 to 3 months: under 5.7% normal, 5.7% to 6.4% prediabetes, 6.5% or higher diabetes range.",
      "43. Sodium **135 to 145 mEq/L**. Water balance and brain.",
      "44. Potassium **3.5 to 5.0 mEq/L** in many nursing references (some labs 5.2). Heart rhythm.",
      "45. Total calcium about 8.5 to 10.2 mg/dL. Bones, nerves, muscles, clotting; albumin affects total.",
      "46. Creatinine often 0.6 to 1.2 mg/dL; muscle mass affects it, rise from baseline matters.",
      "47. Blood urea nitrogen (BUN) often 7 to 20 mg/dL; also rises with dehydration, high protein, gut bleeding.",
      "48. Hemoglobin roughly 13 to 18 grams per deciliter (g/dL) males, 12 to 16 females. Carries oxygen.",
      "49. Hematocrit, percentage red cells: roughly 40% to 55% males, 36% to 48% females.",
      "50. White blood cells (WBC) about 4,500 to 11,000 per microliter; high does not prove infection alone.",
      "51. Platelets 150,000 to 400,000 per microliter; very low raises bleeding risk."
     ]
    },
    {
     "title": "Fluids, electrolytes, and kidneys",
     "items": [
      "52. Adult body roughly 60% water, less with more fat and older age.",
      "53. Osmosis: water toward more dissolved particles; sodium drives water outside cells.",
      "54. Potassium is mostly inside cells, so small blood changes can affect the heart greatly.",
      "55. Dehydration: thirst, dry mouth, fast heart rate, low blood pressure, dark urine, confusion.",
      "56. Edema: extra tissue fluid; heart, kidney, liver, low protein, veins, inflammation, medicines.",
      "57. Urine output roughly **0.5 to 1.0 milliliters per kilogram per hour (mL/kg/hour)**; under 0.5 for several hours is oliguria.",
      "58. One kilogram rapid weight change is about one liter of fluid; daily weights catch shifts early.",
      "59. Intake and output must be complete: ice, gelatin, tube feeds, drains, vomit, liquid stool count."
     ]
    },
    {
     "title": "Infection control and safety",
     "items": [
      "60. Hand hygiene is the single most important everyday infection-control habit.",
      "61. Alcohol sanitizer is preferred in most clinical moments when hands are not visibly soiled.",
      "62. Soap and water when visibly dirty, after restroom, before eating, and in suspected or confirmed Clostridioides difficile or norovirus outbreaks.",
      "63. Standard precautions for every patient: blood, body fluids except sweat, broken skin, mucous membranes as potentially infectious.",
      "64. Personal protective equipment (PPE) by task and exposure; gloves never replace hand hygiene.",
      "65. Infection needs a germ, way out, way to travel, way in, susceptible host. Break any link.",
      "66. Antibiotics treat bacteria, not viruses; unneeded use drives resistance and side effects.",
      "67. Two patient identifiers before medicines, blood draws, procedures, specimens."
     ]
    },
    {
     "title": "Units and conversions nurses actually use",
     "items": [
      "68. 1 kilogram = 2.2 pounds. Doses usually use kilograms.",
      "69. 1 liter = 1,000 milliliters; 1 fluid ounce about 30 milliliters.",
      "70. 1 teaspoon about 5 milliliters; 1 tablespoon about 15 milliliters.",
      "71. 1 gram = 1,000 milligrams; 1 milligram = 1,000 micrograms. A decimal can be a thousand-fold error.",
      "72. 1 inch = 2.54 centimeters. Height errors wreck BMI and some doses.",
      "73. Celsius to Fahrenheit: times 9/5, plus 32. Anchor: 38°C = 100.4°F."
     ]
    }
   ]
  },
  {
   "id": "ref-advanced",
   "title": "A few advanced ideas",
   "groups": [
    {
     "title": "Homeostasis, acid-base, circulation, kidneys",
     "items": [
      "74. Homeostasis: internal conditions kept workable, mostly by negative feedback.",
      "75. Respiratory acid-base: retaining carbon dioxide is more acidic; blowing off too much is more alkaline.",
      "76. Metabolic acid-base: bicarbonate and acids from metabolism, gut losses, or kidney function.",
      "77. Lungs compensate in minutes to hours; kidneys over hours to days.",
      "78. Cardiac output = heart rate times stroke volume. Fast does not always mean more output.",
      "79. Preload: ventricle stretch from returning blood. Afterload: resistance it pumps against.",
      "80. Mean arterial pressure (MAP): about diastolic plus one-third of pulse pressure; average organ perfusion pressure.",
      "81. Shock: tissues not getting enough oxygen; blood pressure can look acceptable early.",
      "82. Glomerular filtration rate (GFR) estimates kidney filtering; creatinine alone can look normal while filtration is reduced."
     ]
    },
    {
     "title": "Red flags worth escalating",
     "items": [
      "83. New confusion, hard-to-wake sleepiness, sudden behavior change.",
      "84. Chest pain or pressure, especially with shortness of breath, sweating, nausea, or pain to arm, back, neck, jaw.",
      "85. Stroke signs: face drooping, arm weakness, speech trouble, sudden vision loss, sudden severe imbalance. Time matters.",
      "86. Breathing very fast, very slow, noisy, labored, or blue or gray lips. Respiratory rate is undercounted.",
      "87. Poor perfusion together: cold or mottled skin, weak pulse, low urine output, confusion, falling blood pressure.",
      "88. Fever or low temperature with fast heart rate, fast breathing, confusion, or low blood pressure can be sepsis.",
      "89. Sudden severe pain, rigid abdomen, vomiting blood, black tarry stool, uncontrolled bleeding.",
      "90. A number that does not match the patient: recheck, check the patient, escalate the mismatch."
     ]
    }
   ]
  },
  {
   "id": "ref-terminology",
   "title": "Medical terminology",
   "groups": [
    {
     "title": "How words are built",
     "items": [
      "**Prefix** (how much, where, when) + **root** (body part or substance) + **suffix** (condition or procedure). Read the suffix first, then work backward.",
      "**Hypo-glyc-emia:** low + sugar + blood condition. **Tachy-card-ia:** fast + heart + condition. **Nephr-itis:** kidney + inflammation.",
      "**Anti-coagul-ant:** against + clotting + agent. **Anti-diuretic:** against + urine-making, so the body holds onto water."
     ]
    },
    {
     "title": "Word parts that unlock many words",
     "items": [
      "**Hypo- / hyper-:** low / high. **Tachy- / brady-:** fast / slow. **Dys- / a- or an-:** difficult / without.",
      "**Anti-:** against. **Pre- / post-:** before / after. **Intra- / inter- / endo- / peri-:** within / between / inside / around.",
      "**Poly- / oligo-:** much / little. **-itis / -osis:** inflammation / a condition or process.",
      "**-emia / -uria / -penia:** blood condition / urine condition / deficiency.",
      "**-algia / -pathy / -megaly:** pain / disease / enlargement.",
      "**-ectomy / -otomy / -ostomy:** removal / cutting into / making an opening.",
      "**Roots:** cardio- heart, pulmo- lung, nephro- or ren- kidney, hepato- liver, neuro- nerve, hemo- blood, gastro- stomach, derm- skin, osteo- bone."
     ]
    },
    {
     "title": "Direction and position",
     "items": [
      "**Anterior / posterior:** front / back. **Superior / inferior:** above / below.",
      "**Medial / lateral:** toward midline / toward side. **Proximal / distal:** nearer trunk / farther away.",
      "**Superficial / deep:** near surface / farther inside. **Unilateral / bilateral:** one side / both.",
      "**Supine / prone:** face up / face down. Supine: on your spine."
     ]
    },
    {
     "title": "Common symptoms and findings",
     "items": [
      "**Acute / chronic:** sudden or short-term / long-lasting. Acute is not automatically severe.",
      "**Benign / malignant:** not cancerous / cancerous, able to invade or spread. **Febrile / afebrile:** fever / no fever.",
      "**Syncope:** fainting. **Lethargy:** unusual sleepiness and reduced responsiveness.",
      "**Cyanosis:** blue or gray from low oxygen. **Jaundice:** yellow from extra bilirubin. **Diaphoresis:** heavy sweating."
     ]
    },
    {
     "title": "Fluids and kidneys",
     "items": [
      "**Diuretic:** kidneys put out more urine. **Antidiuretic hormone (ADH):** kidneys reabsorb water, urine output falls.",
      "**Edema:** extra tissue fluid. **Oliguria / anuria / polyuria:** too little / almost none / abnormally large volume.",
      "**Dysuria / hematuria:** painful urination / blood in urine.",
      "**Hypovolemia:** too little circulating volume, can be blood loss; dehydration is mainly water loss."
     ]
    },
    {
     "title": "Heart and lungs",
     "items": [
      "**Dyspnea / apnea / tachypnea:** difficult / no / fast breathing.",
      "**Hypoxemia / hypoxia:** low oxygen in blood / reaching tissues.",
      "**Ischemia:** not enough flow, often reversible. **Infarction:** tissue death from lost flow.",
      "**Arrhythmia:** abnormal rhythm. **Perfusion:** blood reaching tissues. **Aspiration:** food, liquid, or stomach contents in the airway."
     ]
    },
    {
     "title": "Blood and infection",
     "items": [
      "**Anemia:** too little hemoglobin or red cells. **Leukocytosis / leukopenia:** high / low white cells.",
      "**Thrombocytopenia:** low platelets, bleeding risk rises.",
      "**Thrombus / embolus:** clot where it formed / material that traveled and lodged.",
      "**Hemorrhage:** heavy or uncontrolled bleeding. **Sepsis:** damaging whole-body response to infection.",
      "**Aseptic / sterile:** prevent contamination / free of living microorganisms."
     ]
    },
    {
     "title": "Procedures and charting",
     "items": [
      "**Auscultation / palpation:** listening / feeling with hands.",
      "**-scopy / -gram / -graphy:** looking with an instrument / the record / the process of recording.",
      "**Triage:** sorting by urgency. **Baseline:** usual state. **Contraindication:** reason not to use a treatment.",
      "**Ambulate:** walk. **Nothing by mouth / as needed:** write these out when confusion is possible."
     ]
    },
    {
     "title": "Medication and action terms",
     "items": [
      "**Analgesic:** relieves pain. **Antipyretic:** lowers fever. **Anticoagulant:** reduces clotting, does not usually dissolve clots.",
      "**Antihypertensive:** lowers high blood pressure. **Antiemetic:** reduces nausea and vomiting.",
      "**Antibiotic:** bacterial infection, not viruses. **Bronchodilator:** opens narrowed airways.",
      "**Sedative:** calms or makes sleepy; breathing and responsiveness still need watching."
     ]
    }
   ]
  }
 ],
 "sources": [
  {
   "label": "MedlinePlus, Vital signs",
   "url": "https://medlineplus.gov/ency/article/002341.htm"
  },
  {
   "label": "American Heart Association, blood pressure categories",
   "url": "https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure"
  },
  {
   "label": "Centers for Disease Control and Prevention (CDC), Adult BMI Categories",
   "url": "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html?CDC_AA_refVal=https%3A%2F%2Fwww.cdc.gov%2Fobesity%2Fadult%2Findex.html"
  },
  {
   "label": "MedlinePlus, Pulse oximetry",
   "url": "https://medlineplus.gov/lab-tests/pulse-oximetry/"
  },
  {
   "label": "National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK), Diabetes Tests & Diagnosis",
   "url": "https://www.niddk.nih.gov/health-information/diabetes/overview/tests-diagnosis"
  },
  {
   "label": "MedlinePlus, Complete blood count",
   "url": "https://medlineplus.gov/ency/article/003642.htm"
  },
  {
   "label": "OpenStax, Clinical Nursing Skills, Adult Lab Values",
   "url": "https://openstax.org/books/clinical-nursing-skills/pages/a-adult-lab-values"
  },
  {
   "label": "Cleveland Clinic, Arterial blood gas",
   "url": "https://my.clevelandclinic.org/health/diagnostics/22409-arterial-blood-gas-abg&rut=520c768eff892b5e48ab22ed49c67e9e1201e7647f9c1a6516f4a4b85e28c84d"
  },
  {
   "label": "CDC, Hand Hygiene for Healthcare Workers",
   "url": "https://www.cdc.gov/clean-hands/hcp/clinical-safety/?CDC_AAref_Val=https%3A%2F%2Fwww.cdc.gov%2Fhandhygiene%2Ffiresafety%2Findex.html"
  },
  {
   "label": "CDC, Standard Precautions",
   "url": "https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-table-4.html"
  },
  {
   "label": "StatPearls, Normal and Abnormal Urine Output",
   "url": "https://www.statpearls.com/point-of-care/161116"
  },
  {
   "label": "OpenStax, Anatomy and Physiology, Anatomical Terminology",
   "url": "https://openstax.org/books/anatomy-and-physiology/pages/1-6-anatomical-terminology"
  },
  {
   "label": "MedlinePlus, Antidiuretic hormone blood test",
   "url": "https://medlineplus.gov/ency/article/003702.htm"
  },
  {
   "label": "National Toxicology Program (National Institutes of Health), Embolus",
   "url": "https://ntp.niehs.nih.gov/atlas/nnl/cardiovascular-system/blood-vessel/Embolus"
  }
 ],
 "flashcards": [
  {
   "id": "fc-vitals-01",
   "category": "vitals",
   "level": "basics",
   "front": "Normal resting heart rate in a healthy adult?",
   "back": "**60 to 100 beats per minute**.",
   "tag": "Fact 1"
  },
  {
   "id": "fc-vitals-02",
   "category": "vitals",
   "level": "basics",
   "front": "What heart rates count as tachycardia and bradycardia, and who is the common exception?",
   "back": "**Tachycardia:** over 100 beats per minute. **Bradycardia:** under 60. Trained athletes can normally run lower.",
   "tag": "Fact 2"
  },
  {
   "id": "fc-vitals-03",
   "category": "vitals",
   "level": "basics",
   "front": "Normal resting respiratory rate in an adult?",
   "back": "Usually **12 to 18 breaths per minute**. Some sources teach 12 to 20.",
   "tag": "Fact 3"
  },
  {
   "id": "fc-vitals-04",
   "category": "vitals",
   "level": "basics",
   "front": "Average body temperature, and the usual normal range?",
   "back": "About **98.6°F (37°C)**, with a normal range around 97.7 to 99.1°F depending on the person and where you measure.",
   "tag": "Fact 4"
  },
  {
   "id": "fc-vitals-05",
   "category": "vitals",
   "level": "basics",
   "front": "What temperature generally counts as a fever?",
   "back": "**100.4°F (38°C) or higher**. Fever is a sign, not a diagnosis.",
   "tag": "Fact 5"
  },
  {
   "id": "fc-vitals-06",
   "category": "vitals",
   "level": "basics",
   "front": "In a blood pressure reading, what do the top and bottom numbers mean?",
   "back": "Systolic over diastolic: **systolic** is pressure when the heart squeezes, **diastolic** is pressure when it relaxes.",
   "tag": "Fact 6"
  },
  {
   "id": "fc-vitals-07",
   "category": "vitals",
   "level": "basics",
   "front": "Normal adult blood pressure?",
   "back": "**Under 120/80 millimeters of mercury (mm Hg)**.",
   "tag": "Fact 7"
  },
  {
   "id": "fc-vitals-08",
   "category": "vitals",
   "level": "basics",
   "front": "Blood pressure categories: elevated, stage 1 hypertension, and stage 2 hypertension?",
   "back": "**Elevated:** 120 to 129 systolic and under 80 diastolic. **Stage 1:** 130 to 139 or 80 to 89. **Stage 2:** 140 or higher or 90 or higher.",
   "tag": "Fact 8"
  },
  {
   "id": "fc-vitals-09",
   "category": "vitals",
   "level": "basics",
   "front": "How high does blood pressure have to be to count as severe, and which symptoms make it especially urgent?",
   "back": "Higher than **180 systolic and/or 120 diastolic** needs prompt clinical attention, especially with chest pain, shortness of breath, weakness, vision change, or trouble speaking.",
   "tag": "Fact 9"
  },
  {
   "id": "fc-vitals-10",
   "category": "vitals",
   "level": "basics",
   "front": "Low blood pressure is often described as under about what, and what matters more than the number?",
   "back": "Under about **90/60**, but dizziness, fainting, confusion, and poor perfusion matter more than the number alone.",
   "tag": "Fact 10"
  },
  {
   "id": "fc-vitals-11",
   "category": "vitals",
   "level": "basics",
   "front": "Usual oxygen saturation on a pulse oximeter in a healthy adult at sea level?",
   "back": "**95% to 100%** oxygen saturation (SpO2).",
   "tag": "Fact 11"
  },
  {
   "id": "fc-vitals-12",
   "category": "vitals",
   "level": "basics",
   "front": "What can make a pulse oximeter read a few points off?",
   "back": "Cold hands, movement, poor circulation, nail products, and skin pigmentation can affect accuracy. Look at the patient too, not just the machine.",
   "tag": "Fact 12"
  },
  {
   "id": "fc-vitals-13",
   "category": "vitals",
   "level": "basics",
   "front": "Pain is often rated 0 to 10. What is the main source for judging pain, and can vital signs prove it?",
   "back": "Pain is subjective, so **the patient's report is the main source**. Vital signs do not prove or disprove pain.",
   "tag": "Fact 13"
  },
  {
   "id": "fc-vitals-14",
   "category": "vitals",
   "level": "basics",
   "front": "How is body mass index calculated, and what are the adult categories?",
   "back": "Body mass index (BMI) is weight in kilograms divided by height in meters squared. Under 18.5 underweight, 18.5 to under 25 healthy weight, 25 to under 30 overweight, **30 or higher obesity**.",
   "tag": "Fact 14"
  },
  {
   "id": "fc-vitals-15",
   "category": "vitals",
   "level": "basics",
   "front": "Why can body mass index mislead in a very muscular person?",
   "back": "Body mass index (BMI) is a **screening tool, not a body-fat measurement**. A very muscular person can have a high BMI without excess fat.",
   "tag": "Fact 15"
  },
  {
   "id": "fc-systems-01",
   "category": "systems",
   "level": "basics",
   "front": "What does the cardiovascular system do, in one line?",
   "back": "The heart and blood vessels move blood, oxygen, nutrients, hormones, and waste.",
   "tag": "Fact 16"
  },
  {
   "id": "fc-systems-02",
   "category": "systems",
   "level": "basics",
   "front": "What does the respiratory system do, in one line?",
   "back": "The lungs bring in oxygen and remove carbon dioxide.",
   "tag": "Fact 17"
  },
  {
   "id": "fc-systems-03",
   "category": "systems",
   "level": "basics",
   "front": "What does the nervous system do, in one line?",
   "back": "The brain, spinal cord, and nerves sense, decide, and send fast signals.",
   "tag": "Fact 18"
  },
  {
   "id": "fc-systems-04",
   "category": "systems",
   "level": "basics",
   "front": "What does the endocrine system do, and how does its speed compare with nerves?",
   "back": "Glands release hormones for **slower** control of growth, metabolism, stress, and blood sugar.",
   "tag": "Fact 19"
  },
  {
   "id": "fc-systems-05",
   "category": "systems",
   "level": "basics",
   "front": "What does the digestive system do, in one line?",
   "back": "Breaks food down, absorbs nutrients and water, and removes solid waste.",
   "tag": "Fact 20"
  },
  {
   "id": "fc-systems-06",
   "category": "systems",
   "level": "basics",
   "front": "What does the urinary system control besides making urine?",
   "back": "The kidneys filter blood and control water, electrolytes, acid-base balance, and urine.",
   "tag": "Fact 21"
  },
  {
   "id": "fc-systems-07",
   "category": "systems",
   "level": "basics",
   "front": "Besides support and protection, what two jobs does the skeletal system do?",
   "back": "Bones support and protect the body, **store minerals**, and **make blood cells in marrow**.",
   "tag": "Fact 22"
  },
  {
   "id": "fc-systems-08",
   "category": "systems",
   "level": "basics",
   "front": "What three jobs does the muscular system do?",
   "back": "Muscles move the body, maintain posture, and produce heat.",
   "tag": "Fact 23"
  },
  {
   "id": "fc-systems-09",
   "category": "systems",
   "level": "basics",
   "front": "What does the integumentary system do, in one line?",
   "back": "Skin is a barrier and helps with temperature, sensation, and vitamin D.",
   "tag": "Fact 24"
  },
  {
   "id": "fc-systems-10",
   "category": "systems",
   "level": "basics",
   "front": "What do the lymphatic and immune systems do?",
   "back": "Drain extra fluid and defend against infection and abnormal cells.",
   "tag": "Fact 25"
  },
  {
   "id": "fc-systems-11",
   "category": "systems",
   "level": "basics",
   "front": "What does the reproductive system do, in one line?",
   "back": "Produces gametes and sex hormones and supports pregnancy in females.",
   "tag": "Fact 26"
  },
  {
   "id": "fc-organs-01",
   "category": "organs",
   "level": "basics",
   "front": "Trace blood flow through the right side of the heart, from the body to the lungs.",
   "back": "Body → vena cava → right atrium → **tricuspid valve** → right ventricle → **pulmonary valve** → pulmonary arteries → lungs.",
   "tag": "Fact 27"
  },
  {
   "id": "fc-organs-02",
   "category": "organs",
   "level": "basics",
   "front": "Trace blood flow through the left side of the heart, from the lungs to the body.",
   "back": "Lungs → pulmonary veins → left atrium → **mitral valve** → left ventricle → **aortic valve** → aorta → body.",
   "tag": "Fact 28"
  },
  {
   "id": "fc-organs-03",
   "category": "organs",
   "level": "basics",
   "front": "Arteries, veins, and capillaries: which way does blood move in each, and what is the oxygen exception?",
   "back": "Arteries carry blood **away** from the heart, veins carry it **back**, and capillaries are where exchange happens. Pulmonary arteries and veins are the oxygen exception.",
   "tag": "Fact 29"
  },
  {
   "id": "fc-organs-04",
   "category": "organs",
   "level": "basics",
   "front": "Where does gas exchange happen in the lungs, and which way do the gases move?",
   "back": "In the **alveoli**, tiny air sacs wrapped in capillaries. Oxygen moves into blood; carbon dioxide moves out.",
   "tag": "Fact 30"
  },
  {
   "id": "fc-organs-05",
   "category": "organs",
   "level": "basics",
   "front": "Which heart chamber has the thickest wall, and why?",
   "back": "The **left ventricle**, because it pumps against the whole body's resistance.",
   "tag": "Fact 31"
  },
  {
   "id": "fc-organs-06",
   "category": "organs",
   "level": "basics",
   "front": "Name the liver's main jobs.",
   "back": "Processes nutrients and medicines, makes bile and many blood proteins, stores glycogen, and detoxifies substances.",
   "tag": "Fact 32"
  },
  {
   "id": "fc-organs-07",
   "category": "organs",
   "level": "basics",
   "front": "Besides making urine, what do the kidneys do?",
   "back": "Filter blood, control blood pressure and electrolytes, activate vitamin D, and signal red blood cell production.",
   "tag": "Fact 33"
  },
  {
   "id": "fc-organs-08",
   "category": "organs",
   "level": "basics",
   "front": "What does the pancreas make, and what do insulin and glucagon do to blood glucose?",
   "back": "Digestive enzymes and hormones. **Insulin lowers** blood glucose; **glucagon raises** it.",
   "tag": "Fact 34"
  },
  {
   "id": "fc-organs-09",
   "category": "organs",
   "level": "basics",
   "front": "Why is confusion an early warning sign in many emergencies?",
   "back": "The brain needs a **constant supply of oxygen and glucose**, so it complains early when either runs short.",
   "tag": "Fact 35"
  },
  {
   "id": "fc-organs-10",
   "category": "organs",
   "level": "basics",
   "front": "Bone marrow versus spleen: what does each do for the blood?",
   "back": "**Bone marrow** makes red cells, white cells, and platelets. The **spleen** filters blood and helps the immune system.",
   "tag": "Fact 36"
  },
  {
   "id": "fc-organs-11",
   "category": "organs",
   "level": "basics",
   "front": "Thyroid versus adrenal glands: what does each mainly control?",
   "back": "The **thyroid** sets much of the body's metabolic speed. The **adrenal glands** help with stress, salt, water, and blood pressure.",
   "tag": "Fact 37"
  },
  {
   "id": "fc-labs-01",
   "category": "labs",
   "level": "intermediate",
   "front": "Normal arterial blood pH, and what are the names for below and above it?",
   "back": "**7.35 to 7.45**. Below is acidemia, above is alkalemia. Small changes matter.",
   "tag": "Fact 38"
  },
  {
   "id": "fc-labs-02",
   "category": "labs",
   "level": "intermediate",
   "front": "Usual partial pressure of carbon dioxide on a blood gas, and which organ mainly controls it?",
   "back": "Partial pressure of carbon dioxide (PaCO2) is usually **35 to 45 millimeters of mercury (mm Hg)**, controlled mainly by the **lungs**.",
   "tag": "Fact 39"
  },
  {
   "id": "fc-labs-03",
   "category": "labs",
   "level": "intermediate",
   "front": "Usual bicarbonate on a blood gas, and which organ mainly controls it?",
   "back": "Bicarbonate (HCO3) is usually **22 to 26 milliequivalents per liter (mEq/L)**, controlled mainly by the **kidneys**.",
   "tag": "Fact 40"
  },
  {
   "id": "fc-labs-04",
   "category": "labs",
   "level": "intermediate",
   "front": "Fasting glucose in a nonpregnant adult: normal, prediabetes range, and diabetes range?",
   "back": "Under **100 milligrams per deciliter (mg/dL)** normal; 100 to 125 prediabetes range; 126 or higher diabetes range, usually needing confirmation.",
   "tag": "Fact 41"
  },
  {
   "id": "fc-labs-05",
   "category": "labs",
   "level": "intermediate",
   "front": "What does hemoglobin A1C reflect, and what are its normal, prediabetes, and diabetes ranges?",
   "back": "Average glucose over about **2 to 3 months**. Under 5.7% normal, 5.7% to 6.4% prediabetes, 6.5% or higher diabetes range.",
   "tag": "Fact 42"
  },
  {
   "id": "fc-labs-06",
   "category": "labs",
   "level": "intermediate",
   "front": "Usual sodium range, and what should you think of first?",
   "back": "**135 to 145 milliequivalents per liter (mEq/L)**. Think water balance and the brain.",
   "tag": "Fact 43"
  },
  {
   "id": "fc-labs-07",
   "category": "labs",
   "level": "intermediate",
   "front": "Usual potassium range in many nursing references, and what should you think of first?",
   "back": "**3.5 to 5.0 milliequivalents per liter (mEq/L)**, though some labs go to 5.2. Think heart rhythm.",
   "tag": "Fact 44"
  },
  {
   "id": "fc-labs-08",
   "category": "labs",
   "level": "intermediate",
   "front": "Usual total calcium range, what it affects, and what can skew the total number?",
   "back": "About **8.5 to 10.2 milligrams per deciliter (mg/dL)**. Think bones, nerves, muscles, and clotting; albumin affects the total number.",
   "tag": "Fact 45"
  },
  {
   "id": "fc-labs-09",
   "category": "labs",
   "level": "intermediate",
   "front": "Usual creatinine range, what it marks, and why baseline matters?",
   "back": "Often about **0.6 to 1.2 milligrams per deciliter (mg/dL)**, a key kidney marker. Muscle mass affects it, and a rise from the person's baseline matters.",
   "tag": "Fact 46"
  },
  {
   "id": "fc-labs-10",
   "category": "labs",
   "level": "intermediate",
   "front": "Usual blood urea nitrogen range, and what besides kidney problems can raise it?",
   "back": "Blood urea nitrogen (BUN) is often about **7 to 20 milligrams per deciliter (mg/dL)**. It also rises with dehydration, high protein intake, and bleeding in the gut.",
   "tag": "Fact 47"
  },
  {
   "id": "fc-labs-11",
   "category": "labs",
   "level": "intermediate",
   "front": "Rough hemoglobin ranges in males and females, and what hemoglobin does?",
   "back": "Roughly **13 to 18 grams per deciliter (g/dL)** in males and **12 to 16** in females. It carries oxygen.",
   "tag": "Fact 48"
  },
  {
   "id": "fc-labs-12",
   "category": "labs",
   "level": "intermediate",
   "front": "What is hematocrit, and what are the rough ranges in males and females?",
   "back": "The percentage of blood made of red cells: roughly **40% to 55%** in males and **36% to 48%** in females.",
   "tag": "Fact 49"
  },
  {
   "id": "fc-labs-13",
   "category": "labs",
   "level": "intermediate",
   "front": "Usual white blood cell count, and does a high count prove infection?",
   "back": "White blood cells (WBC) are usually about **4,500 to 11,000 per microliter**. High can mean infection, inflammation, stress, or steroids; it does not prove infection by itself.",
   "tag": "Fact 50"
  },
  {
   "id": "fc-labs-14",
   "category": "labs",
   "level": "intermediate",
   "front": "Usual platelet count, and what happens when platelets are very low?",
   "back": "**150,000 to 400,000 per microliter**. Platelets help form clots, so very low platelets raise bleeding risk.",
   "tag": "Fact 51"
  },
  {
   "id": "fc-fluids-01",
   "category": "fluids",
   "level": "intermediate",
   "front": "About how much of an adult body is water, and who has less?",
   "back": "Roughly **60% water**, less with more body fat and older age. Water is not filler; it is where chemistry happens.",
   "tag": "Fact 52"
  },
  {
   "id": "fc-fluids-02",
   "category": "fluids",
   "level": "intermediate",
   "front": "Which way does osmosis move water, and what is the main driver outside cells?",
   "back": "Toward the side with **more dissolved particles**. Sodium is the main driver of water movement outside cells.",
   "tag": "Fact 53"
  },
  {
   "id": "fc-fluids-03",
   "category": "fluids",
   "level": "intermediate",
   "front": "Where does most potassium live, and why does that make blood potassium so touchy?",
   "back": "Mostly **inside cells**, so a small change in blood potassium can have a big effect on the heart.",
   "tag": "Fact 54"
  },
  {
   "id": "fc-fluids-04",
   "category": "fluids",
   "level": "intermediate",
   "front": "How can dehydration show up, especially in older adults?",
   "back": "Thirst, dry mouth, fast heart rate, low blood pressure, dark urine, and confusion.",
   "tag": "Fact 55"
  },
  {
   "id": "fc-fluids-05",
   "category": "fluids",
   "level": "intermediate",
   "front": "What is edema, and what can cause it?",
   "back": "Extra fluid in tissues. It can come from heart, kidney, or liver problems, low protein, veins, inflammation, or medicines.",
   "tag": "Fact 56"
  },
  {
   "id": "fc-fluids-06",
   "category": "fluids",
   "level": "intermediate",
   "front": "Normal urine output per kilogram per hour, and what counts as oliguria?",
   "back": "Roughly **0.5 to 1.0 milliliters per kilogram per hour (mL/kg/hour)**. Under 0.5 for several hours is oliguria and worth attention.",
   "tag": "Fact 57"
  },
  {
   "id": "fc-fluids-07",
   "category": "fluids",
   "level": "intermediate",
   "front": "One kilogram of rapid weight change equals about how much fluid, and why weigh daily?",
   "back": "About **one liter of fluid**. Daily weights often catch fluid shifts before swelling is obvious.",
   "tag": "Fact 58"
  },
  {
   "id": "fc-fluids-08",
   "category": "fluids",
   "level": "intermediate",
   "front": "Intake and output only helps if it is complete. What easy-to-miss things count?",
   "back": "Ice, gelatin, tube feeds, drains, vomit, and liquid stool all count in clinical settings.",
   "tag": "Fact 59"
  },
  {
   "id": "fc-safety-01",
   "category": "safety",
   "level": "intermediate",
   "front": "What is the single most important everyday infection-control habit in healthcare?",
   "back": "**Hand hygiene**.",
   "tag": "Fact 60"
  },
  {
   "id": "fc-safety-02",
   "category": "safety",
   "level": "intermediate",
   "front": "When is alcohol-based sanitizer the preferred choice in clinical care?",
   "back": "In most clinical moments **when hands are not visibly soiled**.",
   "tag": "Fact 61"
  },
  {
   "id": "fc-safety-03",
   "category": "safety",
   "level": "intermediate",
   "front": "When must you use soap and water instead of sanitizer?",
   "back": "When hands are visibly dirty, after the restroom, before eating, and in suspected or confirmed Clostridioides difficile or norovirus outbreaks.",
   "tag": "Fact 62"
  },
  {
   "id": "fc-safety-04",
   "category": "safety",
   "level": "intermediate",
   "front": "Standard precautions apply to every patient. What do you treat as potentially infectious?",
   "back": "Blood, body fluids **except sweat**, broken skin, and mucous membranes.",
   "tag": "Fact 63"
  },
  {
   "id": "fc-safety-05",
   "category": "safety",
   "level": "intermediate",
   "front": "How do you choose personal protective equipment, and what never replaces hand hygiene?",
   "back": "Personal protective equipment (PPE) is chosen for the **task and likely exposure**, not worn by habit alone. Gloves never replace hand hygiene.",
   "tag": "Fact 64"
  },
  {
   "id": "fc-safety-06",
   "category": "safety",
   "level": "intermediate",
   "front": "What links does infection need, and how do you prevent spread?",
   "back": "A germ, a way out, a way to travel, a way in, and a susceptible host. **Break any link** and you prevent spread.",
   "tag": "Fact 65"
  },
  {
   "id": "fc-safety-07",
   "category": "safety",
   "level": "intermediate",
   "front": "What do antibiotics treat, what do they not treat, and why does overuse matter?",
   "back": "They treat **bacterial infections, not viruses**. Unneeded antibiotics drive resistance and side effects.",
   "tag": "Fact 66"
  },
  {
   "id": "fc-safety-08",
   "category": "safety",
   "level": "intermediate",
   "front": "How many patient identifiers before medicines, blood draws, procedures, and specimens, and why?",
   "back": "**Two identifiers**. Most catastrophic bedside errors start with the wrong patient.",
   "tag": "Fact 67"
  },
  {
   "id": "fc-conversions-01",
   "category": "conversions",
   "level": "intermediate",
   "front": "One kilogram equals how many pounds, and which unit are drug doses usually based on?",
   "back": "**1 kilogram = 2.2 pounds**. Drug doses are usually based on kilograms.",
   "tag": "Fact 68"
  },
  {
   "id": "fc-conversions-02",
   "category": "conversions",
   "level": "intermediate",
   "front": "How many milliliters in a liter, and about how many in a fluid ounce?",
   "back": "**1 liter = 1,000 milliliters**; 1 fluid ounce is about 30 milliliters.",
   "tag": "Fact 69"
  },
  {
   "id": "fc-conversions-03",
   "category": "conversions",
   "level": "intermediate",
   "front": "How many milliliters in a teaspoon and in a tablespoon?",
   "back": "1 teaspoon is about **5 milliliters**; 1 tablespoon is about **15 milliliters**.",
   "tag": "Fact 70"
  },
  {
   "id": "fc-conversions-04",
   "category": "conversions",
   "level": "intermediate",
   "front": "Grams to milligrams to micrograms: what are the steps, and why be careful?",
   "back": "1 gram = 1,000 milligrams; 1 milligram = 1,000 micrograms. A misplaced decimal can be a **thousand-fold error**.",
   "tag": "Fact 71"
  },
  {
   "id": "fc-conversions-05",
   "category": "conversions",
   "level": "intermediate",
   "front": "One inch equals how many centimeters, and what do height errors quietly wreck?",
   "back": "**1 inch = 2.54 centimeters**. Height errors quietly wreck body mass index (BMI) and some dose calculations.",
   "tag": "Fact 72"
  },
  {
   "id": "fc-conversions-06",
   "category": "conversions",
   "level": "intermediate",
   "front": "How do you convert Celsius to Fahrenheit, and what anchor is worth memorizing?",
   "back": "Multiply by 9/5, then add 32. Anchor: **38°C = 100.4°F**.",
   "tag": "Fact 73"
  },
  {
   "id": "fc-advanced-01",
   "category": "advanced",
   "level": "advanced",
   "front": "What is homeostasis, and how does the body mostly achieve it?",
   "back": "Keeping internal conditions in a workable range, mostly through **negative feedback loops**.",
   "tag": "Fact 74"
  },
  {
   "id": "fc-advanced-02",
   "category": "advanced",
   "level": "advanced",
   "front": "Respiratory acid-base problems come from which gas, and which way does each change push the blood?",
   "back": "Carbon dioxide: **retaining it makes blood more acidic**; blowing off too much makes it more alkaline.",
   "tag": "Fact 75"
  },
  {
   "id": "fc-advanced-03",
   "category": "advanced",
   "level": "advanced",
   "front": "What do metabolic acid-base problems center on?",
   "back": "**Bicarbonate** and acids from metabolism, gut losses, or kidney function.",
   "tag": "Fact 76"
  },
  {
   "id": "fc-advanced-04",
   "category": "advanced",
   "level": "advanced",
   "front": "How fast do the lungs and kidneys compensate for acid-base problems?",
   "back": "Lungs in **minutes to hours**; kidneys over **hours to days**. Fast system, slow system.",
   "tag": "Fact 77"
  },
  {
   "id": "fc-advanced-05",
   "category": "advanced",
   "level": "advanced",
   "front": "What is the cardiac output formula, and why does a fast heart not always mean more output?",
   "back": "**Cardiac output = heart rate × stroke volume**. A fast heart does not always mean more output if each beat ejects very little.",
   "tag": "Fact 78"
  },
  {
   "id": "fc-advanced-06",
   "category": "advanced",
   "level": "advanced",
   "front": "Preload versus afterload: what is each?",
   "back": "**Preload** is how much the ventricle is stretched by returning blood. **Afterload** is the resistance it must pump against.",
   "tag": "Fact 79"
  },
  {
   "id": "fc-advanced-07",
   "category": "advanced",
   "level": "advanced",
   "front": "How do you estimate mean arterial pressure, and why use it?",
   "back": "Mean arterial pressure (MAP) is about **diastolic plus one-third of pulse pressure**. It estimates average organ perfusion pressure better than systolic alone.",
   "tag": "Fact 80"
  },
  {
   "id": "fc-advanced-08",
   "category": "advanced",
   "level": "advanced",
   "front": "What is shock, if it is not simply low blood pressure?",
   "back": "Tissues **not getting enough oxygen for their needs**. Blood pressure can look acceptable early.",
   "tag": "Fact 81"
  },
  {
   "id": "fc-advanced-09",
   "category": "advanced",
   "level": "advanced",
   "front": "What does glomerular filtration rate estimate, and why can creatinine alone mislead?",
   "back": "Glomerular filtration rate (GFR) estimates how well kidneys filter. Creatinine alone can look normal while filtration is already reduced.",
   "tag": "Fact 82"
  },
  {
   "id": "fc-redflags-01",
   "category": "redflags",
   "level": "intermediate",
   "front": "Which sudden brain changes are red flags worth escalating, and why?",
   "back": "New confusion, hard-to-wake sleepiness, or a sudden behavior change. The brain is often the first organ to complain.",
   "tag": "Fact 83"
  },
  {
   "id": "fc-redflags-02",
   "category": "redflags",
   "level": "intermediate",
   "front": "Chest pain or pressure is especially concerning with which other signs?",
   "back": "Shortness of breath, sweating, nausea, or pain spreading to arm, back, neck, or jaw.",
   "tag": "Fact 84"
  },
  {
   "id": "fc-redflags-03",
   "category": "redflags",
   "level": "intermediate",
   "front": "Name the stroke signs worth escalating right away.",
   "back": "Face drooping, arm weakness, speech trouble, sudden vision loss, or sudden severe imbalance. **Time matters**.",
   "tag": "Fact 85"
  },
  {
   "id": "fc-redflags-04",
   "category": "redflags",
   "level": "intermediate",
   "front": "Which breathing changes are red flags, and which vital sign is most undercounted?",
   "back": "Breathing that is very fast, very slow, noisy, labored, or with blue or gray lips. Respiratory rate is one of the most undercounted vital signs.",
   "tag": "Fact 86"
  },
  {
   "id": "fc-redflags-05",
   "category": "redflags",
   "level": "advanced",
   "front": "Which signs together point to poor perfusion?",
   "back": "Cold or mottled skin, weak pulse, low urine output, confusion, and falling blood pressure.",
   "tag": "Fact 87"
  },
  {
   "id": "fc-redflags-06",
   "category": "redflags",
   "level": "advanced",
   "front": "Fever or low temperature plus which signs can mean sepsis, and what is sepsis?",
   "back": "Fast heart rate, fast breathing, confusion, or low blood pressure. Sepsis is the body's **damaging response to infection**.",
   "tag": "Fact 88"
  },
  {
   "id": "fc-redflags-07",
   "category": "redflags",
   "level": "intermediate",
   "front": "Which sudden pain, abdomen, and bleeding signs are red flags?",
   "back": "Sudden severe pain, a rigid abdomen, vomiting blood, black tarry stool, or uncontrolled bleeding.",
   "tag": "Fact 89"
  },
  {
   "id": "fc-redflags-08",
   "category": "redflags",
   "level": "intermediate",
   "front": "A number does not match the patient. What do you do?",
   "back": "**Recheck the measurement, check the patient, and escalate the mismatch** instead of trusting the machine.",
   "tag": "Fact 90"
  },
  {
   "id": "fc-terminology-01",
   "category": "terminology",
   "level": "basics",
   "front": "How is a medical word usually built, and which part do you read first?",
   "back": "**Prefix** (how much, where, or when) + **root** (body part or substance) + **suffix** (condition or procedure). Read the suffix first, then work backward.",
   "tag": "Terminology: How to decode"
  },
  {
   "id": "fc-terminology-02",
   "category": "terminology",
   "level": "basics",
   "front": "Decode it piece by piece: hypo-glyc-emia",
   "back": "Low + sugar + blood condition, so **low blood sugar**.",
   "tag": "Terminology: Worked example"
  },
  {
   "id": "fc-terminology-03",
   "category": "terminology",
   "level": "basics",
   "front": "Decode it piece by piece: tachy-card-ia",
   "back": "**Fast + heart + condition**.",
   "tag": "Terminology: Worked example"
  },
  {
   "id": "fc-terminology-04",
   "category": "terminology",
   "level": "basics",
   "front": "Decode it piece by piece: nephr-itis",
   "back": "**Kidney + inflammation**.",
   "tag": "Terminology: Worked example"
  },
  {
   "id": "fc-terminology-05",
   "category": "terminology",
   "level": "basics",
   "front": "Decode it piece by piece: anti-coagul-ant",
   "back": "Against + clotting + agent: a medicine that **reduces clotting**.",
   "tag": "Terminology: Worked example"
  },
  {
   "id": "fc-terminology-06",
   "category": "terminology",
   "level": "basics",
   "front": "Decode it piece by piece: anti-diuretic",
   "back": "Against + urine-making, so it helps the body **hold onto water**.",
   "tag": "Terminology: Worked example"
  },
  {
   "id": "fc-terminology-07",
   "category": "terminology",
   "level": "basics",
   "front": "Hypo- / hyper-",
   "back": "**Low or under / high or over**. Hypoglycemia, hypertension.",
   "tag": "Terminology: Word parts"
  },
  {
   "id": "fc-terminology-08",
   "category": "terminology",
   "level": "basics",
   "front": "Tachy- / brady-",
   "back": "**Fast / slow**. Tachycardia, bradypnea.",
   "tag": "Terminology: Word parts"
  },
  {
   "id": "fc-terminology-09",
   "category": "terminology",
   "level": "basics",
   "front": "Dys- / a- or an-",
   "back": "**Difficult or abnormal / without**. Dyspnea, apnea.",
   "tag": "Terminology: Word parts"
  },
  {
   "id": "fc-terminology-10",
   "category": "terminology",
   "level": "basics",
   "front": "Anti-",
   "back": "**Against**. Antibiotic, antipyretic.",
   "tag": "Terminology: Word parts"
  },
  {
   "id": "fc-terminology-11",
   "category": "terminology",
   "level": "basics",
   "front": "Pre- / post-",
   "back": "**Before / after**. Preoperative, postoperative.",
   "tag": "Terminology: Word parts"
  },
  {
   "id": "fc-terminology-12",
   "category": "terminology",
   "level": "basics",
   "front": "Intra- / inter- / endo- / peri-",
   "back": "**Within / between / inside / around**. Intravenous, intercostal, endocrine, pericardium.",
   "tag": "Terminology: Word parts"
  },
  {
   "id": "fc-terminology-13",
   "category": "terminology",
   "level": "basics",
   "front": "Poly- / oligo-",
   "back": "**Many or much / few or little**. Polyuria, oliguria.",
   "tag": "Terminology: Word parts"
  },
  {
   "id": "fc-terminology-14",
   "category": "terminology",
   "level": "basics",
   "front": "-itis / -osis",
   "back": "**Inflammation / a condition or process, often not inflammation**. Appendicitis, acidosis.",
   "tag": "Terminology: Word parts"
  },
  {
   "id": "fc-terminology-15",
   "category": "terminology",
   "level": "intermediate",
   "front": "-emia / -uria / -penia",
   "back": "**Blood condition / urine condition / deficiency**. Anemia, hematuria, leukopenia.",
   "tag": "Terminology: Word parts"
  },
  {
   "id": "fc-terminology-16",
   "category": "terminology",
   "level": "intermediate",
   "front": "-algia / -pathy / -megaly",
   "back": "**Pain / disease / enlargement**. Neuralgia, neuropathy, cardiomegaly.",
   "tag": "Terminology: Word parts"
  },
  {
   "id": "fc-terminology-17",
   "category": "terminology",
   "level": "intermediate",
   "front": "-ectomy / -otomy / -ostomy",
   "back": "**Surgical removal / cutting into / making an opening**. Appendectomy is removal; a colostomy is an opening.",
   "tag": "Terminology: Word parts"
  },
  {
   "id": "fc-terminology-18",
   "category": "terminology",
   "level": "intermediate",
   "front": "Common roots: cardio-, pulmo-, nephro- or ren-, hepato-, neuro-, hemo- or hemato-, gastro-, derm-, osteo-",
   "back": "Cardio- **heart**, pulmo- **lung**, nephro- or ren- **kidney**, hepato- **liver**, neuro- **nerve**, hemo- or hemato- **blood**, gastro- **stomach**, derm- **skin**, osteo- **bone**.",
   "tag": "Terminology: Word parts"
  },
  {
   "id": "fc-terminology-19",
   "category": "terminology",
   "level": "basics",
   "front": "Anterior / posterior",
   "back": "**Front / back** of the body.",
   "tag": "Terminology: Direction and position"
  },
  {
   "id": "fc-terminology-20",
   "category": "terminology",
   "level": "basics",
   "front": "Superior / inferior",
   "back": "**Above / below** another part.",
   "tag": "Terminology: Direction and position"
  },
  {
   "id": "fc-terminology-21",
   "category": "terminology",
   "level": "basics",
   "front": "Medial / lateral",
   "back": "**Toward the midline / toward the side**.",
   "tag": "Terminology: Direction and position"
  },
  {
   "id": "fc-terminology-22",
   "category": "terminology",
   "level": "basics",
   "front": "Proximal / distal",
   "back": "**Nearer the trunk or attachment / farther away**. The elbow is proximal to the wrist.",
   "tag": "Terminology: Direction and position"
  },
  {
   "id": "fc-terminology-23",
   "category": "terminology",
   "level": "basics",
   "front": "Superficial / deep",
   "back": "**Near the surface / farther inside**.",
   "tag": "Terminology: Direction and position"
  },
  {
   "id": "fc-terminology-24",
   "category": "terminology",
   "level": "basics",
   "front": "Unilateral / bilateral",
   "back": "**One side / both sides**.",
   "tag": "Terminology: Direction and position"
  },
  {
   "id": "fc-terminology-25",
   "category": "terminology",
   "level": "basics",
   "front": "Supine / prone",
   "back": "Lying **face up / face down**. Supine: on your spine.",
   "tag": "Terminology: Direction and position"
  },
  {
   "id": "fc-terminology-26",
   "category": "terminology",
   "level": "basics",
   "front": "Acute / chronic",
   "back": "**Sudden or short-term / long-lasting**. Acute does not automatically mean severe.",
   "tag": "Terminology: Symptoms and findings"
  },
  {
   "id": "fc-terminology-27",
   "category": "terminology",
   "level": "basics",
   "front": "Benign / malignant",
   "back": "**Not cancerous and not spreading / cancerous, able to invade or spread**.",
   "tag": "Terminology: Symptoms and findings"
  },
  {
   "id": "fc-terminology-28",
   "category": "terminology",
   "level": "basics",
   "front": "Febrile / afebrile",
   "back": "**Having a fever / not having one**.",
   "tag": "Terminology: Symptoms and findings"
  },
  {
   "id": "fc-terminology-29",
   "category": "terminology",
   "level": "basics",
   "front": "Syncope",
   "back": "**Fainting**, usually from a brief drop in blood flow to the brain.",
   "tag": "Terminology: Symptoms and findings"
  },
  {
   "id": "fc-terminology-30",
   "category": "terminology",
   "level": "intermediate",
   "front": "Lethargy",
   "back": "Unusual sleepiness and reduced responsiveness, **more concerning than ordinary tiredness**.",
   "tag": "Terminology: Symptoms and findings"
  },
  {
   "id": "fc-terminology-31",
   "category": "terminology",
   "level": "intermediate",
   "front": "Cyanosis",
   "back": "**Blue or gray color** from low oxygen in blood near the skin.",
   "tag": "Terminology: Symptoms and findings"
  },
  {
   "id": "fc-terminology-32",
   "category": "terminology",
   "level": "intermediate",
   "front": "Jaundice",
   "back": "**Yellow skin or eyes** from extra bilirubin, often pointing to liver, bile, or red-cell breakdown.",
   "tag": "Terminology: Symptoms and findings"
  },
  {
   "id": "fc-terminology-33",
   "category": "terminology",
   "level": "intermediate",
   "front": "Diaphoresis",
   "back": "**Heavy sweating**, often a warning sign with chest pain or shock.",
   "tag": "Terminology: Symptoms and findings"
  },
  {
   "id": "fc-terminology-34",
   "category": "terminology",
   "level": "intermediate",
   "front": "Diuretic",
   "back": "A medicine that makes the kidneys put out **more urine**, a water pill.",
   "tag": "Terminology: Fluids and kidneys"
  },
  {
   "id": "fc-terminology-35",
   "category": "terminology",
   "level": "intermediate",
   "front": "Antidiuretic hormone",
   "back": "Antidiuretic hormone (ADH): made in the hypothalamus, released from the pituitary; tells kidneys to **reabsorb water, so urine output falls**.",
   "tag": "Terminology: Fluids and kidneys"
  },
  {
   "id": "fc-terminology-36",
   "category": "terminology",
   "level": "basics",
   "front": "Edema",
   "back": "**Extra fluid in tissues**, seen as swelling.",
   "tag": "Terminology: Fluids and kidneys"
  },
  {
   "id": "fc-terminology-37",
   "category": "terminology",
   "level": "intermediate",
   "front": "Oliguria",
   "back": "**Too little urine output**.",
   "tag": "Terminology: Fluids and kidneys"
  },
  {
   "id": "fc-terminology-38",
   "category": "terminology",
   "level": "intermediate",
   "front": "Anuria",
   "back": "**No urine, or almost none**.",
   "tag": "Terminology: Fluids and kidneys"
  },
  {
   "id": "fc-terminology-39",
   "category": "terminology",
   "level": "intermediate",
   "front": "Polyuria",
   "back": "Abnormally **large urine volume**, not just urinating often.",
   "tag": "Terminology: Fluids and kidneys"
  },
  {
   "id": "fc-terminology-40",
   "category": "terminology",
   "level": "intermediate",
   "front": "Dysuria / hematuria",
   "back": "**Painful urination / blood in the urine**.",
   "tag": "Terminology: Fluids and kidneys"
  },
  {
   "id": "fc-terminology-41",
   "category": "terminology",
   "level": "intermediate",
   "front": "Hypovolemia",
   "back": "Too little fluid volume in the circulation. Dehydration is mainly water loss; hypovolemia can also be **blood loss**.",
   "tag": "Terminology: Fluids and kidneys"
  },
  {
   "id": "fc-terminology-42",
   "category": "terminology",
   "level": "intermediate",
   "front": "Dyspnea / apnea / tachypnea",
   "back": "**Difficult breathing / no breathing / fast breathing**.",
   "tag": "Terminology: Heart and lungs"
  },
  {
   "id": "fc-terminology-43",
   "category": "terminology",
   "level": "intermediate",
   "front": "Hypoxemia / hypoxia",
   "back": "**Low oxygen in the blood / low oxygen reaching tissues**. Blood first, tissues second.",
   "tag": "Terminology: Heart and lungs"
  },
  {
   "id": "fc-terminology-44",
   "category": "terminology",
   "level": "intermediate",
   "front": "Ischemia",
   "back": "**Not enough blood flow** for a tissue's needs. Often reversible if flow returns in time.",
   "tag": "Terminology: Heart and lungs"
  },
  {
   "id": "fc-terminology-45",
   "category": "terminology",
   "level": "intermediate",
   "front": "Infarction",
   "back": "**Tissue death from lost blood flow**, as in myocardial infarction, a heart attack.",
   "tag": "Terminology: Heart and lungs"
  },
  {
   "id": "fc-terminology-46",
   "category": "terminology",
   "level": "intermediate",
   "front": "Arrhythmia",
   "back": "An **abnormal heart rhythm**, fast, slow, or irregular.",
   "tag": "Terminology: Heart and lungs"
  },
  {
   "id": "fc-terminology-47",
   "category": "terminology",
   "level": "intermediate",
   "front": "Perfusion",
   "back": "Blood actually **reaching and supplying tissues**. A blood pressure number alone is not perfusion.",
   "tag": "Terminology: Heart and lungs"
  },
  {
   "id": "fc-terminology-48",
   "category": "terminology",
   "level": "intermediate",
   "front": "Aspiration",
   "back": "Food, liquid, or stomach contents **entering the airway or lungs**.",
   "tag": "Terminology: Heart and lungs"
  },
  {
   "id": "fc-terminology-49",
   "category": "terminology",
   "level": "intermediate",
   "front": "Anemia",
   "back": "Too little hemoglobin or too few red cells to **carry oxygen normally**.",
   "tag": "Terminology: Blood and infection"
  },
  {
   "id": "fc-terminology-50",
   "category": "terminology",
   "level": "intermediate",
   "front": "Leukocytosis / leukopenia",
   "back": "**High / low white blood cell count**.",
   "tag": "Terminology: Blood and infection"
  },
  {
   "id": "fc-terminology-51",
   "category": "terminology",
   "level": "intermediate",
   "front": "Thrombocytopenia",
   "back": "**Low platelets**, so bleeding risk rises.",
   "tag": "Terminology: Blood and infection"
  },
  {
   "id": "fc-terminology-52",
   "category": "terminology",
   "level": "intermediate",
   "front": "Thrombus / embolus",
   "back": "A clot **where it formed** / material that **traveled and lodged elsewhere**. Thrombus stays, embolus travels.",
   "tag": "Terminology: Blood and infection"
  },
  {
   "id": "fc-terminology-53",
   "category": "terminology",
   "level": "basics",
   "front": "Hemorrhage",
   "back": "**Heavy or uncontrolled bleeding**, inside or outside the body.",
   "tag": "Terminology: Blood and infection"
  },
  {
   "id": "fc-terminology-54",
   "category": "terminology",
   "level": "intermediate",
   "front": "Sepsis",
   "back": "The body's **damaging, whole-body response to infection**. It is not simply infection in the blood.",
   "tag": "Terminology: Blood and infection"
  },
  {
   "id": "fc-terminology-55",
   "category": "terminology",
   "level": "intermediate",
   "front": "Aseptic / sterile",
   "back": "Practices that **prevent contamination** / **free of living microorganisms**. Sterile is the stricter claim.",
   "tag": "Terminology: Blood and infection"
  },
  {
   "id": "fc-terminology-56",
   "category": "terminology",
   "level": "basics",
   "front": "Auscultation / palpation",
   "back": "**Listening**, usually with a stethoscope / **feeling with the hands**.",
   "tag": "Terminology: Procedures and charting"
  },
  {
   "id": "fc-terminology-57",
   "category": "terminology",
   "level": "intermediate",
   "front": "-scopy / -gram / -graphy",
   "back": "**Looking with an instrument / the record or image / the process of recording**. Electrocardiogram is the tracing.",
   "tag": "Terminology: Procedures and charting"
  },
  {
   "id": "fc-terminology-58",
   "category": "terminology",
   "level": "basics",
   "front": "Triage",
   "back": "Sorting patients by **urgency, not by who arrived first**.",
   "tag": "Terminology: Procedures and charting"
  },
  {
   "id": "fc-terminology-59",
   "category": "terminology",
   "level": "basics",
   "front": "Baseline",
   "back": "The patient's **usual state or starting measurement**. A change from baseline often matters most.",
   "tag": "Terminology: Procedures and charting"
  },
  {
   "id": "fc-terminology-60",
   "category": "terminology",
   "level": "intermediate",
   "front": "Contraindication",
   "back": "A reason a treatment **should not be used**, or should be used only with great caution.",
   "tag": "Terminology: Procedures and charting"
  },
  {
   "id": "fc-terminology-61",
   "category": "terminology",
   "level": "basics",
   "front": "Ambulate",
   "back": "**Walk**. Ambulatory can mean able to walk, or outpatient care.",
   "tag": "Terminology: Procedures and charting"
  },
  {
   "id": "fc-terminology-62",
   "category": "terminology",
   "level": "basics",
   "front": "Nothing by mouth / as needed",
   "back": "**No food or drink / given only when the stated need occurs**. Write these out when there is any chance of confusion.",
   "tag": "Terminology: Procedures and charting"
  },
  {
   "id": "fc-terminology-63",
   "category": "terminology",
   "level": "intermediate",
   "front": "Analgesic",
   "back": "**Relieves pain**. An- plus algia: without pain.",
   "tag": "Terminology: Medication terms"
  },
  {
   "id": "fc-terminology-64",
   "category": "terminology",
   "level": "intermediate",
   "front": "Antipyretic",
   "back": "**Lowers fever**. Pyro- points to fire or heat.",
   "tag": "Terminology: Medication terms"
  },
  {
   "id": "fc-terminology-65",
   "category": "terminology",
   "level": "intermediate",
   "front": "Anticoagulant",
   "back": "**Reduces blood clotting**. It prevents clots from forming or growing; it does not usually dissolve an existing clot.",
   "tag": "Terminology: Medication terms"
  },
  {
   "id": "fc-terminology-66",
   "category": "terminology",
   "level": "intermediate",
   "front": "Antihypertensive",
   "back": "**Lowers high blood pressure**.",
   "tag": "Terminology: Medication terms"
  },
  {
   "id": "fc-terminology-67",
   "category": "terminology",
   "level": "intermediate",
   "front": "Antiemetic",
   "back": "**Reduces nausea and vomiting**.",
   "tag": "Terminology: Medication terms"
  },
  {
   "id": "fc-terminology-68",
   "category": "terminology",
   "level": "basics",
   "front": "Antibiotic",
   "back": "Treats **bacterial infection, not viruses**.",
   "tag": "Terminology: Medication terms"
  },
  {
   "id": "fc-terminology-69",
   "category": "terminology",
   "level": "intermediate",
   "front": "Bronchodilator",
   "back": "**Relaxes and opens narrowed airways**.",
   "tag": "Terminology: Medication terms"
  },
  {
   "id": "fc-terminology-70",
   "category": "terminology",
   "level": "intermediate",
   "front": "Sedative",
   "back": "Calms or makes a person sleepy; **breathing and responsiveness still need watching**.",
   "tag": "Terminology: Medication terms"
  }
 ]
};
