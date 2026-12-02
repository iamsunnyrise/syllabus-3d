// ============================================================================
// PICTURE VOCABULARY DATA (VISUAL MNEMONIC DICTIONARY)
// Extracted from E:\picture vocabulary\picture vocab.pdf (Words 1–200)
// ============================================================================

export interface PictureVocabWord {
  id: string;
  sno: number;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  hindiMeaning: string;
  englishMeaning: string;
  trick: string;
  synonyms: string[];
  antonyms: string[];
  example: string;
  imageUrl: string;
  accentColor: 'indigo' | 'purple' | 'amber' | 'rose' | 'teal';
}

export const PICTURE_VOCAB_WORDS: PictureVocabWord[] = [
  {
    "id": "pv-001-abash",
    "sno": 1,
    "word": "Abash",
    "phonetic": "/ uh-BASH /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "शर्मिंदा करना",
    "englishMeaning": "To make someone feel embarrassed or ashamed",
    "trick": "'A'+'Bash' — सामने Bash (पीट) पड़े तो इंसान शर्मिंदा हो जाता है।",
    "synonyms": [
      "Embarrass",
      "Humiliate",
      "Shame"
    ],
    "antonyms": [
      "Encourage",
      "Comfort",
      "Reassure"
    ],
    "example": "His sharp comment abashed the young intern in front of the whole team.",
    "imageUrl": "/picture-vocab/01-abash.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-002-abate",
    "sno": 2,
    "word": "Abate",
    "phonetic": "/ uh-BAYT /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कम होना",
    "englishMeaning": "To become less intense or widespread",
    "trick": "'Ate' — बहुत खाना खा लिया तो भूख कम हो गई।",
    "synonyms": [
      "Subside",
      "Diminish",
      "Decrease"
    ],
    "antonyms": [
      "Intensify",
      "Increase",
      "Escalate"
    ],
    "example": "The economic crisis shows no signs of abating anytime soon.",
    "imageUrl": "/picture-vocab/02-abate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-003-abdicate",
    "sno": 3,
    "word": "Abdicate",
    "phonetic": "/ AB-di-kayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "त्यागना / छोड़ देना",
    "englishMeaning": "To give up a position, right, or power formally",
    "trick": "'Ab'+'Dicate' — अब राजकाज संभालने में दिक्कत हो रही है इसलिए कुर्सी छोड़ दी।",
    "synonyms": [
      "Renounce",
      "Relinquish",
      "Surrender"
    ],
    "antonyms": [
      "Claim",
      "Seize",
      "Retain"
    ],
    "example": "The CEO was forced to abdicate his position after the scandal.",
    "imageUrl": "/picture-vocab/03-abdicate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-004-abduct",
    "sno": 4,
    "word": "Abduct",
    "phonetic": "/ ab-DUHKT /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अपहरण करना",
    "englishMeaning": "To take someone away illegally by force",
    "trick": "'Ab'+'Duct' — किसी को Duct (खींचकर) Ab (दूर) ले जाना।",
    "synonyms": [
      "Kidnap",
      "Seize",
      "Snatch"
    ],
    "antonyms": [
      "Release",
      "Rescue",
      "Free"
    ],
    "example": "The fraudster tried to abduct the key witness before the trial.",
    "imageUrl": "/picture-vocab/04-abduct.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-005-abecedarian",
    "sno": 5,
    "word": "Abecedarian",
    "phonetic": "/ ay-bee-see-DAIR-ee-uhn /",
    "partOfSpeech": "Noun/Adjective",
    "hindiMeaning": "नौसिखिया / बुनियादी",
    "englishMeaning": "A beginner learning the basics",
    "trick": "'ABC' + 'Darian' — ABC सीखने वाला यानी बिल्कुल शुरुआती या नौसिखिया।",
    "synonyms": [
      "Novice",
      "Beginner",
      "Rookie"
    ],
    "antonyms": [
      "Expert",
      "Veteran",
      "Master"
    ],
    "example": "Every expert was once an abecedarian in the banking field.",
    "imageUrl": "/picture-vocab/05-abecedarian.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-006-aberrant",
    "sno": 6,
    "word": "Aberrant",
    "phonetic": "/ uh-BER-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "असामान्य / पथभ्रष्ट",
    "englishMeaning": "Departing from normal standards or behavior",
    "trick": "'Ab'+'Errant' — अब इसके व्यवहार में error आ गया है यानी असामान्य।",
    "synonyms": [
      "Abnormal",
      "Deviant",
      "Atypical"
    ],
    "antonyms": [
      "Normal",
      "Typical",
      "Standard"
    ],
    "example": "His aberrant behavior during the meeting shocked everyone.",
    "imageUrl": "/picture-vocab/006-uh-ber-uhnt.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-007-abeyance",
    "sno": 7,
    "word": "Abeyance",
    "phonetic": "/ uh-BAY-uhns /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अस्थायी रोक / स्थगन",
    "englishMeaning": "A state of temporary suspension",
    "trick": "'अभी'+'Bye' — काम को अभी Bye बोल दिया, बाद में देखेंगे यानी अस्थायी रोक।",
    "synonyms": [
      "Suspension",
      "Pause",
      "Dormancy"
    ],
    "antonyms": [
      "Continuation",
      "Resumption",
      "Action"
    ],
    "example": "The new policy has been kept in abeyance pending further review.",
    "imageUrl": "/picture-vocab/007-abeyance.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-008-abjure",
    "sno": 8,
    "word": "Abjure",
    "phonetic": "/ ab-JOOR /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "साफ इनकार करना / त्यागना",
    "englishMeaning": "To renounce or reject a belief formally",
    "trick": "'Ab'+'Jury' — Jury (जूरी) के सामने गलत काम से मुकर जाना।",
    "synonyms": [
      "Renounce",
      "Forsake",
      "Reject"
    ],
    "antonyms": [
      "Embrace",
      "Accept",
      "Adopt"
    ],
    "example": "The defaulter was forced to abjure all claims on the disputed property.",
    "imageUrl": "/picture-vocab/008-abjure.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-009-ablution",
    "sno": 9,
    "word": "Ablution",
    "phonetic": "/ uh-BLOO-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "शुद्धि स्नान / हाथ-मुँह धोना",
    "englishMeaning": "The act of washing oneself, often for religious reasons",
    "trick": "'अब'+'Lotion' — पहले नहा-धो लो, फिर अब Lotion लगाओ यानी नहाना-धोना।",
    "synonyms": [
      "Washing",
      "Cleansing",
      "Purification"
    ],
    "antonyms": [
      "Dirt",
      "Pollution",
      "Contamination"
    ],
    "example": "Ritual ablution before prayers is common in many religions.",
    "imageUrl": "/picture-vocab/009-uh-bloo-shuhn.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-010-abnegate",
    "sno": 10,
    "word": "Abnegate",
    "phonetic": "/ AB-ni-gayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "त्यागना / इनकार करना",
    "englishMeaning": "To renounce or give up something, especially a right or comfort",
    "trick": "'अब ना'+'Get' — 'मुझे अब कुछ नहीं Get करना' कहकर सब त्याग देना।",
    "synonyms": [
      "Renounce",
      "Forsake",
      "Surrender"
    ],
    "antonyms": [
      "Claim",
      "Assert",
      "Keep"
    ],
    "example": "The monk chose to abnegate all worldly pleasures and live simply.",
    "imageUrl": "/picture-vocab/010-abnegate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-011-abrogate",
    "sno": 11,
    "word": "Abrogate",
    "phonetic": "/ AB-ruh-gayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "रद्द करना / समाप्त करना",
    "englishMeaning": "To abolish or annul formally",
    "trick": "'Ab'+'Roko'+'Gate' — 'अब इस नियम को गेट पर ही रोको!' कहकर पुराना कानून रद्द कर दिया।",
    "synonyms": [
      "Abolish",
      "Repeal",
      "Revoke"
    ],
    "antonyms": [
      "Enact",
      "Establish",
      "Enforce"
    ],
    "example": "Both companies agreed to abrogate the old trade agreement.",
    "imageUrl": "/picture-vocab/011-abrogate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-012-abscission",
    "sno": 12,
    "word": "Abscission",
    "phonetic": "/ ab-SIZH-uhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "कटाव / अलग होना",
    "englishMeaning": "The natural shedding of a plant part, or separation",
    "trick": "'Abs'+'Scissors' — Scissors से काटकर अलग कर देना।",
    "synonyms": [
      "Cutting",
      "Removal",
      "Separation"
    ],
    "antonyms": [
      "Attachment",
      "Growth",
      "Union"
    ],
    "example": "Abscission of old leaves helps trees conserve energy in winter.",
    "imageUrl": "/picture-vocab/012-ab-sizh-uhn.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-013-abscond",
    "sno": 13,
    "word": "Abscond",
    "phonetic": "/ ab-SKOND /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "फरार होना / भाग जाना",
    "englishMeaning": "To leave secretly, especially to avoid arrest",
    "trick": "'अब'+'Second' — पुलिस आई और चोर एक Second में फरार हो गया।",
    "synonyms": [
      "Flee",
      "Escape",
      "Run off"
    ],
    "antonyms": [
      "Stay",
      "Remain",
      "Face"
    ],
    "example": "The fraudster absconded with the investors' money before the audit.",
    "imageUrl": "/picture-vocab/013-abscond.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-014-abstain",
    "sno": 14,
    "word": "Abstain",
    "phonetic": "/ ab-STAYN /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "परहेज़ करना / दूर रहना",
    "englishMeaning": "To refrain from doing something",
    "trick": "'Abs'+'Stain' — Stain (दाग) से दूर रहना यानी परहेज़ करना।",
    "synonyms": [
      "Refrain",
      "Avoid",
      "Forbear"
    ],
    "antonyms": [
      "Indulge",
      "Partake",
      "Consume"
    ],
    "example": "Doctors advise patients to abstain from alcohol during treatment.",
    "imageUrl": "/picture-vocab/014-abstain.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-015-abstemious",
    "sno": 15,
    "word": "Abstemious",
    "phonetic": "/ ab-STEE-mee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "संयमी / खाने-पीने में कम",
    "englishMeaning": "Not self-indulgent, especially in eating and drinking",
    "trick": "'Abs'+'Team' — Abs बनाने वाली Team पिज्जा-मिठाई से दूर रहती है यानी संयमी।",
    "synonyms": [
      "Temperate",
      "Moderate",
      "Restrained"
    ],
    "antonyms": [
      "Gluttonous",
      "Indulgent",
      "Excessive"
    ],
    "example": "His abstemious lifestyle helped him live a long and healthy life.",
    "imageUrl": "/picture-vocab/015-ab-stee-mee-uhs.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-016-abstruse",
    "sno": 16,
    "word": "Abstruse",
    "phonetic": "/ ab-STROOS /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "समझने में मुश्किल / जटिल",
    "englishMeaning": "Difficult to understand; obscure",
    "trick": "'अब'+'Stress' — Reasoning का इतना कठिन Puzzle देखकर अब Stress हो गया।",
    "synonyms": [
      "Obscure",
      "Complex",
      "Recondite"
    ],
    "antonyms": [
      "Simple",
      "Clear",
      "Obvious"
    ],
    "example": "The professor's lecture on quantum physics was too abstruse for the freshers.",
    "imageUrl": "/picture-vocab/016-abstruse.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-017-accede",
    "sno": 17,
    "word": "Accede",
    "phonetic": "/ ak-SEED /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "मान लेना / सहमत होना",
    "englishMeaning": "To agree to a request or demand",
    "trick": "'Accept' — Accede ≈ Accept: किसी की बात Accept कर लेना यानी सहमत हो जाना।",
    "synonyms": [
      "Agree",
      "Consent",
      "Assent"
    ],
    "antonyms": [
      "Refuse",
      "Deny",
      "Reject"
    ],
    "example": "The management finally acceded to the workers' demand for higher wages.",
    "imageUrl": "/picture-vocab/017-accede.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-018-accolade",
    "sno": 18,
    "word": "Accolade",
    "phonetic": "/ AK-uh-layd /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "सम्मान / पुरस्कार",
    "englishMeaning": "An award or expression of praise",
    "trick": "'A'+'Collar' — Topper को सम्मान मिला तो उसने गर्व से Collar ऊँचा कर लिया।",
    "synonyms": [
      "Award",
      "Honor",
      "Tribute"
    ],
    "antonyms": [
      "Criticism",
      "Blame",
      "Censure"
    ],
    "example": "The scientist received a prestigious accolade for her breakthrough research.",
    "imageUrl": "/picture-vocab/018-ak-uh-layd.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-019-accost",
    "sno": 19,
    "word": "Accost",
    "phonetic": "/ uh-KAWST /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अचानक पास आकर बात करना",
    "englishMeaning": "To approach and speak to someone boldly",
    "trick": "'अकड़'+'Cost' — सेल्समैन ने रास्ता रोककर अकड़ से Cost बताना शुरू कर दिया।",
    "synonyms": [
      "Approach",
      "Address",
      "Confront"
    ],
    "antonyms": [
      "Avoid",
      "Ignore",
      "Shun"
    ],
    "example": "A salesman accosted me at the mall with an offer I didn't want.",
    "imageUrl": "/picture-vocab/019-accost.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-020-accrue",
    "sno": 20,
    "word": "Accrue",
    "phonetic": "/ uh-KROO /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "धीरे-धीरे इकट्ठा होना",
    "englishMeaning": "To accumulate or increase over time",
    "trick": "'A'+'Crew' — जैसे-जैसे Crew (टीम) बढ़े, काम accumulate होता जाता है।",
    "synonyms": [
      "Accumulate",
      "Build up",
      "Amass"
    ],
    "antonyms": [
      "Diminish",
      "Decrease",
      "Deplete"
    ],
    "example": "Interest will accrue on your fixed deposit every quarter.",
    "imageUrl": "/picture-vocab/020-accrue.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-021-acerbic",
    "sno": 21,
    "word": "Acerbic",
    "phonetic": "/ uh-SUR-bik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कड़वा / तीखा / खट्टा",
    "englishMeaning": "Sharp and biting in tone",
    "trick": "'Acid' — जिसकी जुबान एसिड की तरह तीखी और कड़वी हो।",
    "synonyms": [
      "Caustic",
      "Biting",
      "Sharp"
    ],
    "antonyms": [
      "Mild",
      "Sweet",
      "Gentle"
    ],
    "example": "The critic is known for his acerbic reviews of government budgets.",
    "imageUrl": "/picture-vocab/021-uh-sur-bik.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-022-acrimonious",
    "sno": 22,
    "word": "Acrimonious",
    "phonetic": "/ ak-ruh-MOH-nee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कड़वा / कटुतापूर्ण",
    "englishMeaning": "Full of anger and bitterness",
    "trick": "'Crime' — जहाँ Crime होता है वहाँ रिश्तों में कड़वाहट आ जाती है।",
    "synonyms": [
      "Bitter",
      "Hostile",
      "Caustic"
    ],
    "antonyms": [
      "Friendly",
      "Cordial",
      "Amicable"
    ],
    "example": "Their partnership ended in an acrimonious legal battle.",
    "imageUrl": "/picture-vocab/022-acrimonious.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-023-acumen",
    "sno": 23,
    "word": "Acumen",
    "phonetic": "/ AK-yuh-muhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "तेज़ बुद्धि / कुशाग्रता / समझ",
    "englishMeaning": "Keen insight and shrewd judgment",
    "trick": "'I.Q.'+'Men' — जिन Men का IQ लेवल हाई होता है उनमें तेज़ बुद्धि होती है।",
    "synonyms": [
      "Insight",
      "Shrewdness",
      "Sharpness"
    ],
    "antonyms": [
      "Stupidity",
      "Ignorance",
      "Naivety"
    ],
    "example": "His sharp business acumen helped turn the loss-making bank into a profitable one.",
    "imageUrl": "/picture-vocab/023-acumen.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-024-adamant",
    "sno": 24,
    "word": "Adamant",
    "phonetic": "/ AD-uh-muhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अड़ियल / दृढ़",
    "englishMeaning": "Refusing to change one's mind; unyielding",
    "trick": "'Aada'+'Man' — जो आदमी अपनी बात पर अड़ जाए वो अड़ियल होता है।",
    "synonyms": [
      "Unyielding",
      "Inflexible",
      "Resolute"
    ],
    "antonyms": [
      "Flexible",
      "Yielding",
      "Compliant"
    ],
    "example": "The union leader is adamant about the wage hike.",
    "imageUrl": "/picture-vocab/024-ad-uh-muhnt.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-025-admonish",
    "sno": 25,
    "word": "Admonish",
    "phonetic": "/ ad-MON-ish /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "डांटना / चेतावनी देना",
    "englishMeaning": "To warn or reprimand firmly",
    "trick": "'Ad(mi)'+'(Pu)nish' — आदमी को हल्की डांट।",
    "synonyms": [
      "Reprimand",
      "Warn",
      "Rebuke"
    ],
    "antonyms": [
      "Praise",
      "Commend",
      "Approve"
    ],
    "example": "The manager admonished the staff for coming late to the office.",
    "imageUrl": "/picture-vocab/025-admonish.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-026-adumbrate",
    "sno": 26,
    "word": "Adumbrate",
    "phonetic": "/ AD-uhm-brayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "संकेत देना / रूपरेखा बताना",
    "englishMeaning": "To outline or indicate faintly",
    "trick": "'A'+'Dumb'+'Rate' — Dumb (गूंगे) इशारों से किसी बात का संकेत देना।",
    "synonyms": [
      "Outline",
      "Suggest",
      "Foreshadow"
    ],
    "antonyms": [
      "Reveal",
      "Detail",
      "Spell out"
    ],
    "example": "The chairman adumbrated the new policy in his opening remarks.",
    "imageUrl": "/picture-vocab/026-adumbrate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-027-adverse",
    "sno": 27,
    "word": "Adverse",
    "phonetic": "/ ad-VURS /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "विपरीत / प्रतिकूल / हानिकारक",
    "englishMeaning": "Unfavorable or harmful",
    "trick": "'Reverse' — जब हालात Reverse (उल्टे) चल रहे हों यानी विपरीत हों।",
    "synonyms": [
      "Unfavorable",
      "Harmful",
      "Hostile"
    ],
    "antonyms": [
      "Favorable",
      "Beneficial",
      "Positive"
    ],
    "example": "Unseasonal rains had an adverse impact on the rural economy.",
    "imageUrl": "/picture-vocab/027-ad-vurs.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-028-adversity",
    "sno": 28,
    "word": "Adversity",
    "phonetic": "/ ad-VUR-si-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "मुसीबत / विपत्ति",
    "englishMeaning": "A difficult or unpleasant situation",
    "trick": "'Adverse'+'City' — विपरीत City में फँस जाएँ तो मुसीबत आ जाती है।",
    "synonyms": [
      "Hardship",
      "Misfortune",
      "Calamity"
    ],
    "antonyms": [
      "Prosperity",
      "Fortune",
      "Success"
    ],
    "example": "He showed true leadership qualities during times of adversity.",
    "imageUrl": "/picture-vocab/028-adversity.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-029-advocate",
    "sno": 29,
    "word": "Advocate",
    "phonetic": "/ AD-vuh-kayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "समर्थन करना / पक्ष लेना",
    "englishMeaning": "To publicly support or recommend",
    "trick": "'Ad'+'Vocate' — जो अपनी Voice उठाकर समर्थन करे।",
    "synonyms": [
      "Support",
      "Champion",
      "Promote"
    ],
    "antonyms": [
      "Oppose",
      "Discourage",
      "Condemn"
    ],
    "example": "Many economists advocate for a reduction in corporate taxes.",
    "imageUrl": "/picture-vocab/029-advocate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-030-affinity",
    "sno": 30,
    "word": "Affinity",
    "phonetic": "/ uh-FIN-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "स्वाभाविक लगाव",
    "englishMeaning": "A natural liking or attraction",
    "trick": "'A'+'Fine'+'ity' — Fine (अच्छा) लगने वाला स्वाभाविक जुड़ाव।",
    "synonyms": [
      "Attraction",
      "Liking",
      "Rapport"
    ],
    "antonyms": [
      "Aversion",
      "Dislike",
      "Repulsion"
    ],
    "example": "She has a natural affinity for numbers, which helped her in banking.",
    "imageUrl": "/picture-vocab/030-uh-fin-i-tee.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-031-affluent",
    "sno": 31,
    "word": "Affluent",
    "phonetic": "/ AF-loo-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अमीर / संपन्न",
    "englishMeaning": "Wealthy; having a lot of money",
    "trick": "'A'+'Fluent' — जो Fluent इंग्लिश बोलता है लोग मानते हैं अमीर घर से है।",
    "synonyms": [
      "Wealthy",
      "Rich",
      "Prosperous"
    ],
    "antonyms": [
      "Poor",
      "Impoverished",
      "Needy"
    ],
    "example": "The new luxury mall is built in an affluent neighborhood.",
    "imageUrl": "/picture-vocab/031-affluent.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-032-affront",
    "sno": 32,
    "word": "Affront",
    "phonetic": "/ uh-FRUHNT /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "अपमान",
    "englishMeaning": "An action or remark that causes offense",
    "trick": "'A'+'Front' — सामने Front पर insult करना।",
    "synonyms": [
      "Insult",
      "Offense",
      "Slight"
    ],
    "antonyms": [
      "Compliment",
      "Praise",
      "Honor"
    ],
    "example": "His remark was seen as an affront to the entire department.",
    "imageUrl": "/picture-vocab/032-affront.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-033-alacrity",
    "sno": 33,
    "word": "Alacrity",
    "phonetic": "/ uh-LAK-ri-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "तत्परता / खुशी और उत्साह से",
    "englishMeaning": "Brisk and cheerful readiness",
    "trick": "'Ek'+'Lakh' — अगर एक लाख का बोनस मिले तो बड़ी खुशी और तत्परता से काम करेगा।",
    "synonyms": [
      "Eagerness",
      "Enthusiasm",
      "Readiness"
    ],
    "antonyms": [
      "Reluctance",
      "Hesitation",
      "Apathy"
    ],
    "example": "She accepted the job offer from the Reserve Bank with alacrity.",
    "imageUrl": "/picture-vocab/033-uh-lak-ri-tee.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-034-allay",
    "sno": 34,
    "word": "Allay",
    "phonetic": "/ uh-LAY /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कम करना / शांत करना",
    "englishMeaning": "To diminish or relieve fear or concern",
    "trick": "'A'+'Lay' — Lay (लेटाकर) डर को शांत करना।",
    "synonyms": [
      "Soothe",
      "Alleviate",
      "Ease"
    ],
    "antonyms": [
      "Aggravate",
      "Intensify",
      "Provoke"
    ],
    "example": "The RBI's assurance helped allay fears of a bank run.",
    "imageUrl": "/picture-vocab/034-allay.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-035-allege",
    "sno": 35,
    "word": "Allege",
    "phonetic": "/ uh-LEJ /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "आरोप लगाना",
    "englishMeaning": "To claim without proof",
    "trick": "'आरोप'+'लगे' — Allege ≈ 'आरोप लगे': किसी पर बिना सबूत आरोप लगाना।",
    "synonyms": [
      "Claim",
      "Assert",
      "Charge"
    ],
    "antonyms": [
      "Deny",
      "Refute",
      "Disprove"
    ],
    "example": "The whistleblower alleged that the manager was involved in fraud.",
    "imageUrl": "/picture-vocab/035-allege.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-036-alleviate",
    "sno": 36,
    "word": "Alleviate",
    "phonetic": "/ uh-LEE-vee-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कम करना",
    "englishMeaning": "To make pain, suffering, or a problem less severe",
    "trick": "'All'+'Leave'+'Ate' — सब खा लिया तो भूख कम हो गई।",
    "synonyms": [
      "Relieve",
      "Ease",
      "Mitigate"
    ],
    "antonyms": [
      "Aggravate",
      "Worsen",
      "Intensify"
    ],
    "example": "The government's new policy will alleviate poverty in rural areas.",
    "imageUrl": "/picture-vocab/036-uh-lee-vee-ayt.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-037-altruistic",
    "sno": 37,
    "word": "Altruistic",
    "phonetic": "/ al-troo-IS-tik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "परोपकारी / निस्वार्थ",
    "englishMeaning": "Selflessly concerned for others' well-being",
    "trick": "'All'+'True' — जो सबके लिए सच्चा हो वो परोपकारी होता है।",
    "synonyms": [
      "Selfless",
      "Charitable",
      "Generous"
    ],
    "antonyms": [
      "Selfish",
      "Greedy",
      "Egotistical"
    ],
    "example": "The billionaire's altruistic contributions helped build many hospitals.",
    "imageUrl": "/picture-vocab/037-altruistic.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-038-ambiguous",
    "sno": 38,
    "word": "Ambiguous",
    "phonetic": "/ am-BIG-yoo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अस्पष्ट / द्विअर्थी",
    "englishMeaning": "Open to more than one interpretation; unclear",
    "trick": "'Ambi'+'Guess' — जिस बात का मतलब सिर्फ Guess करना पड़े, वो अस्पष्ट है।",
    "synonyms": [
      "Unclear",
      "Vague",
      "Equivocal"
    ],
    "antonyms": [
      "Clear",
      "Definite",
      "Explicit"
    ],
    "example": "The government's ambiguous policy left investors confused.",
    "imageUrl": "/picture-vocab/038-ambiguous.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-039-ambivalent",
    "sno": 39,
    "word": "Ambivalent",
    "phonetic": "/ am-BIV-uh-luhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दुविधा में / मिले-जुले भाव वाला",
    "englishMeaning": "Having mixed or contradictory feelings",
    "trick": "'Bi'+'Valentine' — Bi = दो (Bicycle)। दो Valentine में से किसे चुनूँ? दुविधा!",
    "synonyms": [
      "Conflicted",
      "Uncertain",
      "Torn"
    ],
    "antonyms": [
      "Certain",
      "Decisive",
      "Clear"
    ],
    "example": "Many employees remain ambivalent about the new work-from-home policy.",
    "imageUrl": "/picture-vocab/039-am-biv-uh-luhnt.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-040-ameliorate",
    "sno": 40,
    "word": "Ameliorate",
    "phonetic": "/ uh-MEEL-yuh-rayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "सुधारना / बेहतर करना",
    "englishMeaning": "To make a bad situation better",
    "trick": "'Amul'+'Rate' — अमूल दूध का रेट कम हो तो हालत सुधर जाएगी।",
    "synonyms": [
      "Improve",
      "Better",
      "Enhance"
    ],
    "antonyms": [
      "Worsen",
      "Aggravate",
      "Deteriorate"
    ],
    "example": "Steps must be taken to ameliorate the living conditions of the poor.",
    "imageUrl": "/picture-vocab/040-ameliorate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-041-amenable",
    "sno": 41,
    "word": "Amenable",
    "phonetic": "/ uh-MEE-nuh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मानने वाला / आज्ञाकारी",
    "englishMeaning": "Open and responsive to suggestion",
    "trick": "'A'+'Mean'+'Able' — Mean (बुरा) न होकर सलाह मानने वाला।",
    "synonyms": [
      "Receptive",
      "Agreeable",
      "Compliant"
    ],
    "antonyms": [
      "Stubborn",
      "Defiant",
      "Unyielding"
    ],
    "example": "The board was amenable to the CEO's proposal for digital expansion.",
    "imageUrl": "/picture-vocab/041-amenable.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-042-amiable",
    "sno": 42,
    "word": "Amiable",
    "phonetic": "/ AY-mee-uh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "प्यारा / मिलनसार",
    "englishMeaning": "Having a friendly and pleasant manner",
    "trick": "'Ami' (Friend) + 'Able' — Friend जैसा प्यारा और मिलनसार।",
    "synonyms": [
      "Friendly",
      "Affable",
      "Kind"
    ],
    "antonyms": [
      "Unfriendly",
      "Hostile",
      "Rude"
    ],
    "example": "The amiable receptionist made every visitor feel welcome at the bank.",
    "imageUrl": "/picture-vocab/042-ay-mee-uh-buhl.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-043-amid",
    "sno": 43,
    "word": "Amid",
    "phonetic": "/ uh-MID /",
    "partOfSpeech": "Preposition",
    "hindiMeaning": "के बीच",
    "englishMeaning": "Surrounded by; in the middle of",
    "trick": "'Middle' — मिडल मतलब बीच में।",
    "synonyms": [
      "Among",
      "Surrounded by",
      "In the middle of"
    ],
    "antonyms": [
      "Outside",
      "Apart from",
      "Away from"
    ],
    "example": "The rupee strengthened amid global market uncertainties.",
    "imageUrl": "/picture-vocab/043-amid.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-044-amorphous",
    "sno": 44,
    "word": "Amorphous",
    "phonetic": "/ uh-MAWR-fuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "आकारहीन / अनिश्चित रूप वाला",
    "englishMeaning": "Lacking a clear shape or form",
    "trick": "'A'+'Morph' — अमीबा या पानी की तरह जिसका कोई निश्चित आकार न हो।",
    "synonyms": [
      "Shapeless",
      "Formless",
      "Vague"
    ],
    "antonyms": [
      "Defined",
      "Clear",
      "Structured"
    ],
    "example": "The committee presented an amorphous plan with no clear timeline.",
    "imageUrl": "/picture-vocab/044-amorphous.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-045-anachronism",
    "sno": 45,
    "word": "Anachronism",
    "phonetic": "/ uh-NAK-ruh-niz-uhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "कालदोष / समय से बाहर की वस्तु",
    "englishMeaning": "Something out of its proper time period",
    "trick": "'An'+'Chronological' — जो समय के क्रम में फिट ना हो, जैसे अकबर के हाथ में मोबाइल।",
    "synonyms": [
      "Mistiming",
      "Misplacement",
      "Relic"
    ],
    "antonyms": [
      "Timeliness",
      "Modernity",
      "Relevance"
    ],
    "example": "Using physical ledgers in the age of cloud banking is an anachronism.",
    "imageUrl": "/picture-vocab/045-uh-nak-ruh-niz-uhm.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-046-animosity",
    "sno": 46,
    "word": "Animosity",
    "phonetic": "/ an-uh-MOS-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दुश्मनी / बैर",
    "englishMeaning": "Strong hostility or hatred",
    "trick": "'Enemy'+'City' — Enemy शहर में आ जाए तो दुश्मनी का माहौल बनता है।",
    "synonyms": [
      "Hostility",
      "Enmity",
      "Hatred"
    ],
    "antonyms": [
      "Friendship",
      "Amity",
      "Love"
    ],
    "example": "There is a deep historical animosity between the two rival companies.",
    "imageUrl": "/picture-vocab/046-animosity.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-047-anodyne",
    "sno": 47,
    "word": "Anodyne",
    "phonetic": "/ AN-uh-dahyn /",
    "partOfSpeech": "Noun/Adjective",
    "hindiMeaning": "दर्द निवारक / मन को आराम देने वाला",
    "englishMeaning": "A painkiller, or something that soothes the mind",
    "trick": "'No'+'Dyne' ≈ 'No Pain' — जो दर्द ना दे, यानी दर्द-निवारक या हल्का-फीका।",
    "synonyms": [
      "Painkiller",
      "Soothing",
      "Inoffensive"
    ],
    "antonyms": [
      "Irritant",
      "Harsh",
      "Offensive"
    ],
    "example": "The CEO's speech was an anodyne message to calm the anxious shareholders.",
    "imageUrl": "/picture-vocab/047-anodyne.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-048-anomaly",
    "sno": 48,
    "word": "Anomaly",
    "phonetic": "/ uh-NOM-uh-lee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "असामान्यता",
    "englishMeaning": "Something that deviates from the normal or expected",
    "trick": "'Abnormal' — जो नॉर्मल ना हो वही Anomaly है।",
    "synonyms": [
      "Abnormality",
      "Irregularity",
      "Aberration"
    ],
    "antonyms": [
      "Normality",
      "Regularity",
      "Standard"
    ],
    "example": "The sudden drop in stock prices was an anomaly.",
    "imageUrl": "/picture-vocab/048-uh-nom-uh-lee.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-049-antagonist",
    "sno": 49,
    "word": "Antagonist",
    "phonetic": "/ an-TAG-uh-nist /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "विरोधी / शत्रु",
    "englishMeaning": "A person who actively opposes someone",
    "trick": "'Anti'+'Against' — जो आपके Against (विरुद्ध) खड़ा हो वो विरोधी है।",
    "synonyms": [
      "Opponent",
      "Adversary",
      "Foe"
    ],
    "antonyms": [
      "Ally",
      "Friend",
      "Supporter"
    ],
    "example": "In the novel, the cruel king is the main antagonist.",
    "imageUrl": "/picture-vocab/049-antagonist.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-050-antipathy",
    "sno": 50,
    "word": "Antipathy",
    "phonetic": "/ an-TIP-uh-thee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "घृणा / गहरा विरोध / चिढ़",
    "englishMeaning": "A deep-seated feeling of dislike",
    "trick": "'Anti'+'Sympathy' — Sympathy (हमदर्दी) का उल्टा यानी गहरी नफरत।",
    "synonyms": [
      "Dislike",
      "Hatred",
      "Aversion"
    ],
    "antonyms": [
      "Liking",
      "Sympathy",
      "Affection"
    ],
    "example": "He has a natural antipathy toward corrupt officials.",
    "imageUrl": "/picture-vocab/050-antipathy.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-051-apathy",
    "sno": 51,
    "word": "Apathy",
    "phonetic": "/ AP-uh-thee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "उदासीनता / बेपरवाही",
    "englishMeaning": "Lack of interest, enthusiasm, or concern",
    "trick": "'No'+'Sympathy' — ना हमदर्दी, ना फर्क = उदासीनता।",
    "synonyms": [
      "Indifference",
      "Unconcern",
      "Detachment"
    ],
    "antonyms": [
      "Interest",
      "Enthusiasm",
      "Concern"
    ],
    "example": "The growing voter apathy is a concern for a healthy democracy.",
    "imageUrl": "/picture-vocab/051-ap-uh-thee.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-052-aphorism",
    "sno": 52,
    "word": "Aphorism",
    "phonetic": "/ AF-uh-riz-uhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "सूक्ति / संक्षिप्त सत्य",
    "englishMeaning": "A short phrase expressing a general truth",
    "trick": "'A'+'Formula' — ज़िंदगी का छोटा-सा Formula, जैसे 'मेहनत का फल मीठा होता है'।",
    "synonyms": [
      "Adage",
      "Proverb",
      "Maxim"
    ],
    "antonyms": [
      "Verbosity",
      "Prolixity",
      "Rant"
    ],
    "example": "The book opened with an old aphorism about the value of honesty.",
    "imageUrl": "/picture-vocab/052-aphorism.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-053-aplomb",
    "sno": 53,
    "word": "Aplomb",
    "phonetic": "/ uh-PLOM /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "आत्मविश्वास / संयम",
    "englishMeaning": "Self-confidence in a difficult situation",
    "trick": "'आप'+'Bomb' — Bomb जैसा Confidence!",
    "synonyms": [
      "Poise",
      "Assurance",
      "Composure"
    ],
    "antonyms": [
      "Nervousness",
      "Anxiety",
      "Panic"
    ],
    "example": "The bank manager handled the angry crowd with remarkable aplomb.",
    "imageUrl": "/picture-vocab/053-aplomb.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-054-apocryphal",
    "sno": 54,
    "word": "Apocryphal",
    "phonetic": "/ uh-POK-ruh-fuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मनगढ़ंत / शंकास्पद",
    "englishMeaning": "Of doubtful authenticity, though widely believed",
    "trick": "'A'+'Copy'+'Real' — जिसकी कोई Real Copy न हो यानी मनगढ़ंत।",
    "synonyms": [
      "Fictitious",
      "Unverified",
      "Mythical"
    ],
    "antonyms": [
      "Genuine",
      "Verified",
      "Authentic"
    ],
    "example": "The story of the founder's lucky coin is probably apocryphal.",
    "imageUrl": "/picture-vocab/054-uh-pok-ruh-fuhl.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-055-apotheosis",
    "sno": 55,
    "word": "Apotheosis",
    "phonetic": "/ uh-poth-ee-OH-sis /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "चरम सीमा / सर्वोत्तम उदाहरण / शिखर",
    "englishMeaning": "The highest point of development; culmination",
    "trick": "'Aap'+'Top' — आप अपने करियर के सबसे Top (चरम शिखर) पर पहुँच गए।",
    "synonyms": [
      "Culmination",
      "Zenith",
      "Peak"
    ],
    "antonyms": [
      "Nadir",
      "Bottom",
      "Anticlimax"
    ],
    "example": "Becoming the RBI Governor was the apotheosis of his long banking career.",
    "imageUrl": "/picture-vocab/055-apotheosis.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-056-appease",
    "sno": 56,
    "word": "Appease",
    "phonetic": "/ uh-PEEZ /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "शांत करना / मनाना",
    "englishMeaning": "To pacify by giving in to demands",
    "trick": "'App'+'Please' — गुस्साए इंसान को Please बोलकर शांत करते हैं।",
    "synonyms": [
      "Pacify",
      "Placate",
      "Mollify"
    ],
    "antonyms": [
      "Provoke",
      "Anger",
      "Antagonize"
    ],
    "example": "The management offered a bonus to appease the angry workers.",
    "imageUrl": "/picture-vocab/056-appease.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-057-apprehensive",
    "sno": 57,
    "word": "Apprehensive",
    "phonetic": "/ ap-ri-HEN-siv /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चिंतित / आशंकित / भयभीत",
    "englishMeaning": "Anxious about something that might happen",
    "trick": "'Ab'+'Tension' — रिजल्ट से पहले मन में जो डर और टेंशन होती है।",
    "synonyms": [
      "Anxious",
      "Nervous",
      "Fearful"
    ],
    "antonyms": [
      "Confident",
      "Calm",
      "Assured"
    ],
    "example": "Small shopkeepers are apprehensive about the impact of the new tax rules.",
    "imageUrl": "/picture-vocab/057-ap-ri-hen-siv.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-058-apprise",
    "sno": 58,
    "word": "Apprise",
    "phonetic": "/ uh-PRAHYZ /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "सूचित करना",
    "englishMeaning": "To inform or notify",
    "trick": "'App'+'Rise' — App का Notification यानी सूचना देना।",
    "synonyms": [
      "Inform",
      "Notify",
      "Advise"
    ],
    "antonyms": [
      "Conceal",
      "Withhold",
      "Hide"
    ],
    "example": "The bank must apprise customers of any change in interest rates.",
    "imageUrl": "/picture-vocab/058-apprise.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-059-approbation",
    "sno": 59,
    "word": "Approbation",
    "phonetic": "/ ap-ruh-BAY-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अनुमोदन / प्रशंसा",
    "englishMeaning": "Approval or praise",
    "trick": "'Approval'+'ation' — Approval (मंजूरी) की भावना।",
    "synonyms": [
      "Approval",
      "Endorsement",
      "Praise"
    ],
    "antonyms": [
      "Disapproval",
      "Criticism",
      "Censure"
    ],
    "example": "The new policy met with the approbation of the entire board.",
    "imageUrl": "/picture-vocab/059-approbation.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-060-arbitrary",
    "sno": 60,
    "word": "Arbitrary",
    "phonetic": "/ AHR-bi-trer-ee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मनमाना / बिना नियम के",
    "englishMeaning": "Based on random choice rather than reason",
    "trick": "'अब'+'Try' — कोई नियम नहीं, 'अब जो मन करे Try करो' यानी मनमाना।",
    "synonyms": [
      "Random",
      "Whimsical",
      "Capricious"
    ],
    "antonyms": [
      "Reasoned",
      "Rational",
      "Systematic"
    ],
    "example": "The boss made an arbitrary decision to fire three employees.",
    "imageUrl": "/picture-vocab/060-ahr-bi-trer-ee.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-061-archaic",
    "sno": 61,
    "word": "Archaic",
    "phonetic": "/ ahr-KAY-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पुराना / प्राचीन",
    "englishMeaning": "Very old or outdated",
    "trick": "'Archeology' — पुरातत्व में मिली चीजें बहुत प्राचीन होती हैं।",
    "synonyms": [
      "Ancient",
      "Outdated",
      "Obsolete"
    ],
    "antonyms": [
      "Modern",
      "Current",
      "Contemporary"
    ],
    "example": "The banking system is running on archaic technology that needs an upgrade.",
    "imageUrl": "/picture-vocab/061-archaic.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-062-arrogate",
    "sno": 62,
    "word": "Arrogate",
    "phonetic": "/ AR-uh-gayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अनधिकार ग्रहण करना",
    "englishMeaning": "To claim something without the right to do so",
    "trick": "'Arrogant'+'Gate' — घमंडी आदमी ने बिना हक के Gate पर कब्ज़ा कर लिया।",
    "synonyms": [
      "Claim",
      "Usurp",
      "Assume"
    ],
    "antonyms": [
      "Relinquish",
      "Surrender",
      "Yield"
    ],
    "example": "He tried to arrogate to himself the credit for the whole team's work.",
    "imageUrl": "/picture-vocab/062-arrogate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-063-articulate",
    "sno": 63,
    "word": "Articulate",
    "phonetic": "/ ahr-TIK-yuh-lit /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "स्पष्ट बोलना / विचार साफ रखना",
    "englishMeaning": "Able to express ideas clearly and fluently",
    "trick": "'Art'+'Clear' — जो अपनी बात को Art की तरह Clear और साफ शब्दों में बोले।",
    "synonyms": [
      "Eloquent",
      "Fluent",
      "Expressive"
    ],
    "antonyms": [
      "Inarticulate",
      "Mute",
      "Unclear"
    ],
    "example": "An officer must be able to articulate complex financial policies to rural customers.",
    "imageUrl": "/picture-vocab/063-ahr-tik-yuh-lit.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-064-ascetic",
    "sno": 64,
    "word": "Ascetic",
    "phonetic": "/ uh-SET-ik /",
    "partOfSpeech": "Noun/Adjective",
    "hindiMeaning": "तपस्वी / संन्यासी / सादा जीवन",
    "englishMeaning": "Practicing severe self-discipline and abstaining from worldly pleasures",
    "trick": "'Aastha'+'Tick' — जो दुनिया के सुख छोड़कर सिर्फ आस्था में टिक जाए वो तपस्वी है।",
    "synonyms": [
      "Austere",
      "Hermit",
      "Ascetical"
    ],
    "antonyms": [
      "Hedonistic",
      "Indulgent",
      "Luxurious"
    ],
    "example": "Despite his immense wealth, the founder lived an ascetic life.",
    "imageUrl": "/picture-vocab/064-ascetic.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-065-askance",
    "sno": 65,
    "word": "Askance",
    "phonetic": "/ uh-SKANS /",
    "partOfSpeech": "Adverb",
    "hindiMeaning": "टेढ़ी नज़र से देखना / संदेह से",
    "englishMeaning": "With suspicion or disapproval",
    "trick": "'Ask'+'Glance' — शक भरी तिरछी Glance डालना।",
    "synonyms": [
      "Suspiciously",
      "Sideways",
      "Doubtfully"
    ],
    "antonyms": [
      "Directly",
      "Trustfully",
      "Openly"
    ],
    "example": "The auditor looked askance at the sudden rise in transactions.",
    "imageUrl": "/picture-vocab/065-askance.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-066-assail",
    "sno": 66,
    "word": "Assail",
    "phonetic": "/ uh-SAYL /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "हमला करना / आक्रमण करना",
    "englishMeaning": "To attack violently or criticize strongly",
    "trick": "'Assault' — Assail ≈ Assault यानी ज़ोरदार हमला।",
    "synonyms": [
      "Attack",
      "Assault",
      "Besiege"
    ],
    "antonyms": [
      "Defend",
      "Protect",
      "Support"
    ],
    "example": "Doubts assailed him the moment he signed the risky loan.",
    "imageUrl": "/picture-vocab/066-uh-sayl.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-067-assiduous",
    "sno": 67,
    "word": "Assiduous",
    "phonetic": "/ uh-SIJ-oo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मेहनती / परिश्रमी",
    "englishMeaning": "Showing great care and persistence",
    "trick": "'Ass' — गधे की तरह बिना रुके लगातार मेहनत करने वाला।",
    "synonyms": [
      "Diligent",
      "Industrious",
      "Persevering"
    ],
    "antonyms": [
      "Lazy",
      "Negligent",
      "Careless"
    ],
    "example": "She was very assiduous in preparing for her banking exams.",
    "imageUrl": "/picture-vocab/067-assiduous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-068-assimilate",
    "sno": 68,
    "word": "Assimilate",
    "phonetic": "/ uh-SIM-uh-layt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "आत्मसात करना / मिला लेना",
    "englishMeaning": "To absorb into a group, or understand fully",
    "trick": "'A'+'Similar' — Similar (एक जैसा) बना लेना।",
    "synonyms": [
      "Absorb",
      "Integrate",
      "Incorporate"
    ],
    "antonyms": [
      "Separate",
      "Reject",
      "Exclude"
    ],
    "example": "New recruits need time to assimilate the bank's work culture.",
    "imageUrl": "/picture-vocab/068-assimilate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-069-assuage",
    "sno": 69,
    "word": "Assuage",
    "phonetic": "/ uh-SWAYJ /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कम करना / शांत करना (दर्द या डर)",
    "englishMeaning": "To soothe or relieve pain or fear",
    "trick": "'Aansu'+'Ponch' — किसी के आँसू पोंछकर उसके दुख और दर्द को कम करना।",
    "synonyms": [
      "Soothe",
      "Relieve",
      "Alleviate"
    ],
    "antonyms": [
      "Aggravate",
      "Intensify",
      "Worsen"
    ],
    "example": "The RBI issued a statement to assuage the fears of depositors.",
    "imageUrl": "/picture-vocab/069-uh-swayj.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-070-astute",
    "sno": 70,
    "word": "Astute",
    "phonetic": "/ uh-STOOT /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चतुर / होशियार",
    "englishMeaning": "Clever and quick to see how to gain advantage",
    "trick": "'A'+'Student' — अच्छा Student हमेशा चतुर और समझदार होता है।",
    "synonyms": [
      "Shrewd",
      "Clever",
      "Sharp"
    ],
    "antonyms": [
      "Naive",
      "Foolish",
      "Dull"
    ],
    "example": "An astute investor always studies the market trends before investing.",
    "imageUrl": "/picture-vocab/070-astute.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-071-ataraxia",
    "sno": 71,
    "word": "Ataraxia",
    "phonetic": "/ at-uh-RAK-see-uh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "पूर्ण शांति / अनुद्विग्नता",
    "englishMeaning": "Calmness; freedom from anxiety",
    "trick": "'आ, तारा'+'Relax' — आ, छत पर तारे देख और Relax कर, मन एकदम शांत।",
    "synonyms": [
      "Serenity",
      "Equanimity"
    ],
    "antonyms": [
      "Anxiety",
      "Turmoil"
    ],
    "example": "She faced the crisis with remarkable ataraxia, never raising her voice.",
    "imageUrl": "/picture-vocab/071-ataraxia.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-072-attenuate",
    "sno": 72,
    "word": "Attenuate",
    "phonetic": "/ uh-TEN-yoo-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कमज़ोर करना / प्रभाव कम करना",
    "englishMeaning": "To reduce in force, value, or intensity",
    "trick": "'Attention'+'Ate' — जब पढ़ाई से Attention हट जाए तो तैयारी कमज़ोर पड़ जाती है।",
    "synonyms": [
      "Weaken",
      "Reduce",
      "Diminish"
    ],
    "antonyms": [
      "Strengthen",
      "Amplify",
      "Intensify"
    ],
    "example": "New security software was installed to attenuate the risk of cyber attacks.",
    "imageUrl": "/picture-vocab/072-uh-ten-yoo-ayt.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-073-attrition",
    "sno": 73,
    "word": "Attrition",
    "phonetic": "/ uh-TRISH-uhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "घिसाव / धीरे-धीरे कमी",
    "englishMeaning": "Gradual reduction through sustained pressure",
    "trick": "'आटा पिसना' — गेहूँ धीरे-धीरे घिसकर आटा बनता है।",
    "synonyms": [
      "Erosion",
      "Wear",
      "Reduction"
    ],
    "antonyms": [
      "Growth",
      "Expansion",
      "Strengthening"
    ],
    "example": "Employee attrition is a major concern for private banks.",
    "imageUrl": "/picture-vocab/073-attrition.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-074-audacious",
    "sno": 74,
    "word": "Audacious",
    "phonetic": "/ aw-DAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "निडर / साहसी",
    "englishMeaning": "Willing to take bold risks; daring",
    "trick": "'Audi' — ऑडी चलाने वाले निडर होकर साहसी ड्राइविंग करते हैं।",
    "synonyms": [
      "Bold",
      "Daring",
      "Fearless"
    ],
    "antonyms": [
      "Timid",
      "Cautious",
      "Fearful"
    ],
    "example": "Launching a startup during a recession was an audacious move.",
    "imageUrl": "/picture-vocab/074-audacious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-075-augur",
    "sno": 75,
    "word": "Augur",
    "phonetic": "/ AW-ger /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "शकुन बताना / भविष्यवाणी करना",
    "englishMeaning": "To predict or indicate a future event",
    "trick": "'आगे'+'गुरू' — गुरुजी आगे क्या होगा उसका संकेत पहले ही दे देते हैं।",
    "synonyms": [
      "Predict",
      "Portend",
      "Foreshadow"
    ],
    "antonyms": [
      "Doubt",
      "Disprove",
      "Ignore"
    ],
    "example": "The strong quarterly numbers augur well for the bank's future.",
    "imageUrl": "/picture-vocab/075-aw-ger.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-076-austere",
    "sno": 76,
    "word": "Austere",
    "phonetic": "/ aw-STEER /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सादा / आडंबरहीन / सख्त",
    "englishMeaning": "Severely simple; strict in manner or appearance",
    "trick": "'O'+'Saint' — साधु-संतों का रहन-सहन बहुत सादा और नियमों में सख्त होता है।",
    "synonyms": [
      "Severe",
      "Simple",
      "Stern"
    ],
    "antonyms": [
      "Luxurious",
      "Ornate",
      "Elaborate"
    ],
    "example": "Growing up in an austere household taught him the value of saving money.",
    "imageUrl": "/picture-vocab/076-austere.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-077-austerity",
    "sno": 77,
    "word": "Austerity",
    "phonetic": "/ aw-STER-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "कटौती",
    "englishMeaning": "Extreme simplicity or reduction in spending",
    "trick": "'O'+'Stair' — O! बिजली बचाओ, Lift नहीं Stairs से चलो यानी खर्च में कटौती।",
    "synonyms": [
      "Restraint",
      "Frugality",
      "Severity"
    ],
    "antonyms": [
      "Luxury",
      "Extravagance",
      "Indulgence"
    ],
    "example": "The government implemented austerity measures to cut costs.",
    "imageUrl": "/picture-vocab/077-austerity.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-078-aversion",
    "sno": 78,
    "word": "Aversion",
    "phonetic": "/ uh-VUR-zhuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "घृणा / नापसंदगी",
    "englishMeaning": "A strong dislike or disinclination",
    "trick": "'Avoid'+'Version' — जिस चीज़ से Aversion (घृणा) हो, उसे हम Avoid करते हैं।",
    "synonyms": [
      "Dislike",
      "Hatred",
      "Repulsion"
    ],
    "antonyms": [
      "Liking",
      "Attraction",
      "Fondness"
    ],
    "example": "He has a strong aversion to taking risks in the stock market.",
    "imageUrl": "/picture-vocab/078-uh-vur-zhuhn.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-079-avow",
    "sno": 79,
    "word": "Avow",
    "phonetic": "/ uh-VOW /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "खुलकर स्वीकार करना",
    "englishMeaning": "To declare openly",
    "trick": "'A'+'Vow' — Vow (कसम) खाकर साफ-साफ स्वीकार करना।",
    "synonyms": [
      "Admit",
      "Confess",
      "Acknowledge"
    ],
    "antonyms": [
      "Deny",
      "Disavow",
      "Reject"
    ],
    "example": "The CEO avowed his commitment to transparency during the press meet.",
    "imageUrl": "/picture-vocab/079-avow.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-080-axiom",
    "sno": 80,
    "word": "Axiom",
    "phonetic": "/ AK-see-uhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "सिद्धांत / स्वयंसिद्ध सत्य",
    "englishMeaning": "A self-evident truth",
    "trick": "'Exam' — 'मेहनत करोगे तो Exam पास होगा' यह एक स्वयंसिद्ध सत्य है।",
    "synonyms": [
      "Truth",
      "Principle",
      "Maxim"
    ],
    "antonyms": [
      "Falsehood",
      "Lie",
      "Myth"
    ],
    "example": "\"Higher risk brings higher return\" is a basic axiom of investing.",
    "imageUrl": "/picture-vocab/080-axiom.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-081-bacchanalian",
    "sno": 81,
    "word": "Bacchanalian",
    "phonetic": "/ bak-uh-NAY-lee-uhn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मस्ती भरा / पार्टी में डूबा",
    "englishMeaning": "Characterized by drunken revelry",
    "trick": "'बच्चा'+'नाली' — पार्टी में इतना हुड़दंग हुआ कि लोग नाली में गिरे पड़े थे।",
    "synonyms": [
      "Revelrous",
      "Festive",
      "Carousing"
    ],
    "antonyms": [
      "Sober",
      "Restrained",
      "Solemn"
    ],
    "example": "The bacchanalian celebrations after the merger lasted all night.",
    "imageUrl": "/picture-vocab/081-bak-uh-nay-lee-uhn.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-082-bagatelle",
    "sno": 82,
    "word": "Bagatelle",
    "phonetic": "/ BAG-uh-tel /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "छोटी चीज़ / तुच्छ वस्तु",
    "englishMeaning": "A thing of little value; a game",
    "trick": "'बक-बक'+'Tell' — बेकार की बकबक Tell करना यानी मामूली, तुच्छ बात।",
    "synonyms": [
      "Trifle",
      "Triviality",
      "Toy"
    ],
    "antonyms": [
      "Valuable item",
      "Essential",
      "Treasure"
    ],
    "example": "To a billionaire, losing a few thousand dollars is a mere bagatelle.",
    "imageUrl": "/picture-vocab/082-bagatelle.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-083-bedraggled",
    "sno": 83,
    "word": "Bedraggled",
    "phonetic": "/ bih-DRAG-uhld /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "गंदा / बिखरा / थका",
    "englishMeaning": "Wet, dirty and in a messy state",
    "trick": "'Bed'+'Dragged' — Bed से Dragged (घसीटकर) गंदा।",
    "synonyms": [
      "Disheveled",
      "Dilapidated",
      "Muddy"
    ],
    "antonyms": [
      "Neat",
      "Tidy"
    ],
    "example": "The bedraggled traveller stumbled into the bank seeking help.",
    "imageUrl": "/picture-vocab/083-bedraggled.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-084-befall",
    "sno": 84,
    "word": "Befall",
    "phonetic": "/ bih-FAWL /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "होकर रहना / घटित होना",
    "englishMeaning": "To happen to someone, often something unpleasant",
    "trick": "'Be'+'Fall' — जो Fall (गिरना) निश्चित हो वो होकर ही रहता है।",
    "synonyms": [
      "Happen",
      "Occur",
      "Transpire"
    ],
    "antonyms": [
      "Prevent",
      "Avert",
      "Avoid"
    ],
    "example": "Nobody knew what would befall the market after the announcement.",
    "imageUrl": "/picture-vocab/084-bih-fawl.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-085-begrudge",
    "sno": 85,
    "word": "Begrudge",
    "phonetic": "/ bih-GRUHJ /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "ईर्ष्या करना / कुंठा होना",
    "englishMeaning": "To envy someone's success, or give reluctantly",
    "trick": "'Be'+'Grudge' — Grudge (ईर्ष्या) के साथ देना।",
    "synonyms": [
      "Envy",
      "Grudge",
      "Covet"
    ],
    "antonyms": [
      "Celebrate",
      "Applaud",
      "Support"
    ],
    "example": "Nobody begrudged the honest officer his well-deserved promotion.",
    "imageUrl": "/picture-vocab/085-begrudge.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-086-behemoth",
    "sno": 86,
    "word": "Behemoth",
    "phonetic": "/ bih-HEE-muhth /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "विशालकाय / दैत्याकार",
    "englishMeaning": "A huge or monstrous creature or organization",
    "trick": "'Big'+'Mammoth' — Mammoth (विशाल हाथी) जैसा बहुत बड़ा यानी विशालकाय।",
    "synonyms": [
      "Giant",
      "Titan",
      "Monster"
    ],
    "antonyms": [
      "Dwarf",
      "Small",
      "Tiny"
    ],
    "example": "The giant bank emerged as a behemoth after the merger.",
    "imageUrl": "/picture-vocab/086-behemoth.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-087-belie",
    "sno": 87,
    "word": "Belie",
    "phonetic": "/ bih-LAHY /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "झूठा साबित करना / गलत धारणा देना",
    "englishMeaning": "To contradict or show to be false",
    "trick": "'Be'+'Lie' — किसी बात या दिखने वाले भाव को Lie (झूठा) साबित कर देना।",
    "synonyms": [
      "Contradict",
      "Misrepresent",
      "Disguise"
    ],
    "antonyms": [
      "Confirm",
      "Reveal",
      "Prove"
    ],
    "example": "The company's flashy advertisements belie its poor financial health.",
    "imageUrl": "/picture-vocab/087-bih-lahy.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-088-belittle",
    "sno": 88,
    "word": "Belittle",
    "phonetic": "/ bih-LIT-l /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "छोटा दिखाना / कम आंकना",
    "englishMeaning": "To make someone feel unimportant",
    "trick": "'Be'+'Little' — किसी को Little (छोटा) बना देना।",
    "synonyms": [
      "Disparage",
      "Undermine",
      "Denigrate"
    ],
    "antonyms": [
      "Praise",
      "Elevate",
      "Honor"
    ],
    "example": "A good mentor never belittles a junior's ideas.",
    "imageUrl": "/picture-vocab/088-belittle.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-089-bellicose",
    "sno": 89,
    "word": "Bellicose",
    "phonetic": "/ BEL-i-kohs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लड़ाकू / युद्धप्रिय",
    "englishMeaning": "Demonstrating aggression and willingness to fight",
    "trick": "'Bully'+'Cause' — Bully (दबंग) बिना किसी Cause के लड़ने को तैयार रहता है।",
    "synonyms": [
      "Aggressive",
      "Warlike",
      "Combative"
    ],
    "antonyms": [
      "Peaceful",
      "Pacifist",
      "Friendly"
    ],
    "example": "His bellicose statements escalated the tension between the two countries.",
    "imageUrl": "/picture-vocab/089-bellicose.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-090-belligerent",
    "sno": 90,
    "word": "Belligerent",
    "phonetic": "/ buh-LIJ-er-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लड़ाकू / आक्रामक / युद्धरत",
    "englishMeaning": "Hostile and aggressive; eager to fight",
    "trick": "'Billi'+'Ghurrana' — बिल्ली की तरह जो हमेशा गुर्राता रहे और लड़ने को तैयार रहे।",
    "synonyms": [
      "Aggressive",
      "Combative",
      "Hostile"
    ],
    "antonyms": [
      "Peaceful",
      "Friendly",
      "Pacifist"
    ],
    "example": "The belligerent defaulter started arguing with the loan recovery agents.",
    "imageUrl": "/picture-vocab/090-buh-lij-er-uhnt.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-091-bellwether",
    "sno": 91,
    "word": "Bellwether",
    "phonetic": "/ BEL-weth-er /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अगुवा / मार्गदर्शक",
    "englishMeaning": "A person or thing that leads or indicates a trend",
    "trick": "'Bell'+'Weather' — Bell बजे तो सब पीछे चलें, Weather आगे का हाल बताए = अगुआ।",
    "synonyms": [
      "Leader",
      "Trendsetter",
      "Indicator"
    ],
    "antonyms": [
      "Follower",
      "Laggard",
      "Imitator"
    ],
    "example": "The bank's policy is seen as a bellwether for the entire sector.",
    "imageUrl": "/picture-vocab/091-bellwether.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-092-bemoan",
    "sno": 92,
    "word": "Bemoan",
    "phonetic": "/ bih-MOHN /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "शोक करना / रोना",
    "englishMeaning": "To express discontent or sorrow",
    "trick": "'Be'+'Moan' — Moan (कराहना) के साथ शिकायत करना।",
    "synonyms": [
      "Lament",
      "Bewail",
      "Grieve"
    ],
    "antonyms": [
      "Celebrate",
      "Rejoice",
      "Applaud"
    ],
    "example": "Economists bemoan the lack of skilled manpower in rural banking.",
    "imageUrl": "/picture-vocab/092-bemoan.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-093-beneficent",
    "sno": 93,
    "word": "Beneficent",
    "phonetic": "/ buh-NEF-uh-suhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "उपकारी / दानशील / भला करने वाला",
    "englishMeaning": "Generous in doing good deeds",
    "trick": "'Benefit'+'Saint' — संत की तरह जो हमेशा दूसरों का Benefit (भला) करे।",
    "synonyms": [
      "Kind",
      "Generous",
      "Charitable"
    ],
    "antonyms": [
      "Malevolent",
      "Cruel",
      "Selfish"
    ],
    "example": "The beneficent trust opened free coaching centers for underprivileged students.",
    "imageUrl": "/picture-vocab/093-buh-nef-uh-suhnt.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-094-benevolent",
    "sno": 94,
    "word": "Benevolent",
    "phonetic": "/ buh-NEV-uh-luhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दयालु / भलाई करने वाला",
    "englishMeaning": "Kind, generous, and caring",
    "trick": "'Bina'+'Violent' — जो आदमी कभी Violent न हो वो बहुत दयालु होता है।",
    "synonyms": [
      "Kind",
      "Generous",
      "Charitable"
    ],
    "antonyms": [
      "Cruel",
      "Malevolent",
      "Harsh"
    ],
    "example": "The benevolent donor gave millions to the orphanage.",
    "imageUrl": "/picture-vocab/094-benevolent.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-095-benign",
    "sno": 95,
    "word": "Benign",
    "phonetic": "/ bih-NAYN /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कोमल / सौम्य / हानिरहित",
    "englishMeaning": "Gentle, kind, and not harmful",
    "trick": "'Be'+'Nice' — जो हमेशा Nice रहे, वो सौम्य और हानिरहित होता है।",
    "synonyms": [
      "Gentle",
      "Harmless",
      "Kind"
    ],
    "antonyms": [
      "Harmful",
      "Malignant",
      "Harsh"
    ],
    "example": "The doctor assured him that the tumor was benign.",
    "imageUrl": "/picture-vocab/095-benign.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-096-bequeath",
    "sno": 96,
    "word": "Bequeath",
    "phonetic": "/ bih-KWEETH /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "वसीयत में देना",
    "englishMeaning": "To leave something to someone in a will",
    "trick": "'Be'+'Quit' — दुनिया Quit करने से पहले संपत्ति वसीयत में दे जाना।",
    "synonyms": [
      "Leave",
      "Will",
      "Bestow"
    ],
    "antonyms": [
      "Inherit",
      "Receive",
      "Take"
    ],
    "example": "The founder bequeathed his entire estate to the bank's charity fund.",
    "imageUrl": "/picture-vocab/096-bih-kweeth.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-097-bereft",
    "sno": 97,
    "word": "Bereft",
    "phonetic": "/ bih-REFT /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "वंचित / बेसहारा",
    "englishMeaning": "Deprived of something valuable",
    "trick": "'Be'+'Left' — सब छोड़कर चले गए, अकेला Left रह गया यानी वंचित।",
    "synonyms": [
      "Deprived",
      "Robbed",
      "Devoid"
    ],
    "antonyms": [
      "Enriched",
      "Provided",
      "Endowed"
    ],
    "example": "The bereft widow struggled to raise her children after her husband's death.",
    "imageUrl": "/picture-vocab/097-bereft.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-098-beseech",
    "sno": 98,
    "word": "Beseech",
    "phonetic": "/ bih-SEECH /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "विनती करना / गुहार लगाना",
    "englishMeaning": "To beg or implore someone earnestly",
    "trick": "'Be'+'Seek' — हाथ जोड़कर मदद Seek करना यानी गिड़गिड़ाकर विनती करना।",
    "synonyms": [
      "Beg",
      "Implore",
      "Plead"
    ],
    "antonyms": [
      "Demand",
      "Command",
      "Order"
    ],
    "example": "The farmer beseeched the bank to extend his loan repayment period.",
    "imageUrl": "/picture-vocab/098-beseech.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-099-bestow",
    "sno": 99,
    "word": "Bestow",
    "phonetic": "/ bih-STOH /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "प्रदान करना / देना",
    "englishMeaning": "To give as a gift or honor",
    "trick": "'Best'+'Show' — Show में Best को अवॉर्ड प्रदान करना।",
    "synonyms": [
      "Confer",
      "Grant",
      "Award"
    ],
    "antonyms": [
      "Withdraw",
      "Take back",
      "Deny"
    ],
    "example": "The RBI bestowed a lifetime achievement award on the retired governor.",
    "imageUrl": "/picture-vocab/099-bih-stoh.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-100-bevy",
    "sno": 100,
    "word": "Bevy",
    "phonetic": "/ BEV-ee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "झुंड / समूह (पक्षियों या सुंदर लड़कियों का)",
    "englishMeaning": "A large group of people or things of a particular kind",
    "trick": "'बीवी' — शादी में बीवी (Bevy) अपनी सहेलियों का पूरा झुंड लेकर आई।",
    "synonyms": [
      "Group",
      "Flock",
      "Gathering"
    ],
    "antonyms": [
      "Individual",
      "Single",
      "Lone"
    ],
    "example": "A bevy of young graduates applied for the banking job.",
    "imageUrl": "/picture-vocab/100-bevy.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-101-bifurcate",
    "sno": 101,
    "word": "Bifurcate",
    "phonetic": "/ BAHY-fer-kayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "दो हिस्सों में बांटना",
    "englishMeaning": "To divide into two branches",
    "trick": "'Bi' (दो) + 'Fork' — Fork की तरह दो रास्तों में बंट जाना।",
    "synonyms": [
      "Split",
      "Divide",
      "Fork"
    ],
    "antonyms": [
      "Merge",
      "Unite",
      "Combine"
    ],
    "example": "The bank decided to bifurcate its operations into retail and corporate wings.",
    "imageUrl": "/picture-vocab/101-bifurcate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-102-bigot",
    "sno": 102,
    "word": "Bigot",
    "phonetic": "/ BIG-uht /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "कट्टर / संकीर्ण विचार वाला",
    "englishMeaning": "A person intolerant of others' views",
    "trick": "'Big'+'Got' — जो अपने Big (बड़े) विचार को Got (पकड़) कर बैठ जाए।",
    "synonyms": [
      "Fanatic",
      "Extremist",
      "Racist"
    ],
    "antonyms": [
      "Tolerant",
      "Open-minded",
      "Liberal"
    ],
    "example": "A bigot cannot accept new ideas, no matter how sound they are.",
    "imageUrl": "/picture-vocab/102-bigot.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-103-bilious",
    "sno": 103,
    "word": "Bilious",
    "phonetic": "/ BIL-yuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चिड़चिड़ा / क्रोधी",
    "englishMeaning": "Irritable and bad-tempered",
    "trick": "'Bile' (पित्त) — जिसका पित्त बढ़ा हुआ हो और वो चिड़चिड़ा हो।",
    "synonyms": [
      "Irritable",
      "Grumpy",
      "Testy"
    ],
    "antonyms": [
      "Cheerful",
      "Pleasant",
      "Amiable"
    ],
    "example": "The bilious manager snapped at everyone who came near his desk.",
    "imageUrl": "/picture-vocab/103-bilious.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-104-bivouac",
    "sno": 104,
    "word": "Bivouac",
    "phonetic": "/ BIV-wak /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "अस्थायी शिविर / रात बिताना",
    "englishMeaning": "A temporary camp without tents or cover",
    "trick": "'बीहड़'+'Walk' — बीहड़ में दिनभर Walk करके सैनिक रात को बिना टेंट के अस्थायी कैंप लगाते हैं।",
    "synonyms": [
      "Camp",
      "Encampment",
      "Bivvy"
    ],
    "antonyms": [
      "Permanent settlement",
      "Base"
    ],
    "example": "The soldiers bivouacked near the border during the military exercise.",
    "imageUrl": "/picture-vocab/104-bivouac.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-105-blas",
    "sno": 105,
    "word": "Blasé",
    "phonetic": "/ blah-ZAY /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "उदासीन / बेपरवाह (अनुभवी होने के कारण)",
    "englishMeaning": "Unimpressed or indifferent because one has experienced it many times",
    "trick": "'Blah-blah, जाने दो' — सब कुछ इतनी बार देख चुका है कि हर नई चीज़ पर बस यही कहता है।",
    "synonyms": [
      "Indifferent",
      "Unimpressed",
      "Jaded"
    ],
    "antonyms": [
      "Enthusiastic",
      "Impressed",
      "Excited"
    ],
    "example": "After years of traveling, she was blasé about visiting new countries.",
    "imageUrl": "/picture-vocab/105-blas.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-106-blatant",
    "sno": 106,
    "word": "Blatant",
    "phonetic": "/ BLAY-tnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "स्पष्ट / निर्लज्ज",
    "englishMeaning": "Done openly without shame",
    "trick": "'Blast'+'Ant' — Blast करके सबको दिखाने वाला स्पष्ट झूठ।",
    "synonyms": [
      "Obvious",
      "Flagrant",
      "Glaring"
    ],
    "antonyms": [
      "Subtle",
      "Concealed",
      "Hidden"
    ],
    "example": "The company's blatant disregard for safety rules led to the accident.",
    "imageUrl": "/picture-vocab/106-blatant.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-107-blight",
    "sno": 107,
    "word": "Blight",
    "phonetic": "/ BLAHYT /",
    "partOfSpeech": "Verb/Noun",
    "hindiMeaning": "नष्ट करना / झुलसा देना",
    "englishMeaning": "To spoil or destroy something",
    "trick": "'Bright' का उल्टा — जो Bright (चमक) छीन ले।",
    "synonyms": [
      "Ruin",
      "Wither",
      "Destroy"
    ],
    "antonyms": [
      "Flourish",
      "Thrive",
      "Bloom"
    ],
    "example": "Corruption can blight the future of an entire generation.",
    "imageUrl": "/picture-vocab/107-blight.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-108-blithe",
    "sno": 108,
    "word": "Blithe",
    "phonetic": "/ BLAHYTH /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "प्रसन्नचित्त / बेफिक्र",
    "englishMeaning": "Showing a casual and cheerful indifference",
    "trick": "'बे'+'Light' — बेफिक्र और Light (हल्का) मन, कोई टेंशन नहीं।",
    "synonyms": [
      "Carefree",
      "Happy",
      "Lighthearted"
    ],
    "antonyms": [
      "Anxious",
      "Sad",
      "Worried"
    ],
    "example": "Her blithe attitude toward deadlines annoyed the entire team.",
    "imageUrl": "/picture-vocab/108-blithe.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-109-bludgeon",
    "sno": 109,
    "word": "Bludgeon",
    "phonetic": "/ BLUHJ-uhn /",
    "partOfSpeech": "Verb/Noun",
    "hindiMeaning": "मोटी लाठी से मारना / ज़बरदस्ती करना",
    "englishMeaning": "To hit with a heavy object; to force someone",
    "trick": "'Blood'+'Gun' — लाठी से मारकर Blood निकालना।",
    "synonyms": [
      "Club",
      "Cudgel",
      "Bully"
    ],
    "antonyms": [
      "Caress",
      "Soothe",
      "Persuade"
    ],
    "example": "The criminals tried to bludgeon the guard into silence.",
    "imageUrl": "/picture-vocab/109-bludgeon.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-110-bluster",
    "sno": 110,
    "word": "Bluster",
    "phonetic": "/ BLUHS-ter /",
    "partOfSpeech": "Verb/Noun",
    "hindiMeaning": "धौंस जमाना / शोर मचाना",
    "englishMeaning": "To talk loudly and aggressively without real effect",
    "trick": "'Blue'+'Storm' — Blue Storm की तरह ज़ोरदार शोर, पर कुछ नहीं।",
    "synonyms": [
      "Boast",
      "Rant",
      "Swagger"
    ],
    "antonyms": [
      "Whisper",
      "Calm",
      "Humble"
    ],
    "example": "The manager blustered about strict action but never followed through.",
    "imageUrl": "/picture-vocab/110-bluster.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-111-boisterous",
    "sno": 111,
    "word": "Boisterous",
    "phonetic": "/ BOI-ster-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शोरगुल वाला / उधमी",
    "englishMeaning": "Noisy, energetic, and rough",
    "trick": "'Boys'+'Terror' — हॉस्टल के Boys शोर मचाते हैं तो टेरर फैलता है।",
    "synonyms": [
      "Rowdy",
      "Noisy",
      "Rambunctious"
    ],
    "antonyms": [
      "Calm",
      "Quiet",
      "Peaceful"
    ],
    "example": "The boisterous crowd cheered loudly as India won the match.",
    "imageUrl": "/picture-vocab/111-boisterous.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-112-bolster",
    "sno": 112,
    "word": "Bolster",
    "phonetic": "/ BOHL-stuhr /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बढ़ाना / मजबूत करना",
    "englishMeaning": "To support, strengthen, or reinforce",
    "trick": "'Booster' — बूस्टर डोज़ से इम्युनिटी मजबूत होती है।",
    "synonyms": [
      "Strengthen",
      "Reinforce",
      "Boost"
    ],
    "antonyms": [
      "Weaken",
      "Undermine",
      "Diminish"
    ],
    "example": "The merger will bolster the bank's capital base.",
    "imageUrl": "/picture-vocab/112-bolster.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-113-bombastic",
    "sno": 113,
    "word": "Bombastic",
    "phonetic": "/ bom-BAS-tik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बड़बोलेपन से भरा / आडंबरपूर्ण",
    "englishMeaning": "High-sounding but with little meaning",
    "trick": "'Bomb'+'Blast' — जो बातों में बम ब्लास्ट की तरह बड़े शब्द फेंके पर काम कुछ न करे।",
    "synonyms": [
      "Pompous",
      "Grandiose",
      "Pretentious"
    ],
    "antonyms": [
      "Simple",
      "Humble",
      "Plain"
    ],
    "example": "Voters were tired of the politician's bombastic speeches and wanted real jobs.",
    "imageUrl": "/picture-vocab/113-bombastic.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-114-boorish",
    "sno": 114,
    "word": "Boorish",
    "phonetic": "/ BOOR-ish /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "गँवार / असभ्य",
    "englishMeaning": "Rude and ill-mannered",
    "trick": "'Bore' (बोर) + 'ish' — बोर करने वाला गँवार व्यवहार।",
    "synonyms": [
      "Rude",
      "Crude",
      "Ill-mannered"
    ],
    "antonyms": [
      "Polite",
      "Refined",
      "Courteous"
    ],
    "example": "His boorish behaviour at the client meeting cost the company the deal.",
    "imageUrl": "/picture-vocab/114-boorish.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-115-boulevardier",
    "sno": 115,
    "word": "Boulevardier",
    "phonetic": "/ boo-luh-vahr-DYAY /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अमीर और फैशनेबल आदमी",
    "englishMeaning": "A wealthy, fashionable socialite",
    "trick": "'बुलावा'+'Daily' — इतना अमीर और फैशनेबल कि हर पार्टी से Daily बुलावा आता है।",
    "synonyms": [
      "Socialite",
      "Man about town"
    ],
    "antonyms": [
      "Recluse",
      "Loner"
    ],
    "example": "The boulevardier was a regular at all the high-profile banking galas.",
    "imageUrl": "/picture-vocab/115-boulevardier.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-116-bowdlerize",
    "sno": 116,
    "word": "Bowdlerize",
    "phonetic": "/ BOHD-luh-rahyz /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अश्लील अंश हटाना / सेंसर करना",
    "englishMeaning": "To remove offensive content from a text",
    "trick": "'Bold'+'Erase' — किताब से Bold (गंदे/अश्लील) हिस्से Erase कर देना।",
    "synonyms": [
      "Censor",
      "Expurgate",
      "Sanitize"
    ],
    "antonyms": [
      "Restore",
      "Preserve",
      "Include"
    ],
    "example": "The publisher decided to bowdlerize the old novel for school use.",
    "imageUrl": "/picture-vocab/116-bowdlerize.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-117-brevity",
    "sno": 117,
    "word": "Brevity",
    "phonetic": "/ BREV-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "संक्षिप्तता",
    "englishMeaning": "Concise and exact use of words",
    "trick": "'Brief' — बात को छोटे में खत्म करना यानी संक्षिप्तता।",
    "synonyms": [
      "Conciseness",
      "Shortness",
      "Succinctness"
    ],
    "antonyms": [
      "Verbosity",
      "Long-windedness",
      "Prolixity"
    ],
    "example": "The brevity of his speech was appreciated by everyone in the hall.",
    "imageUrl": "/picture-vocab/117-brevity.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-118-broach",
    "sno": 118,
    "word": "Broach",
    "phonetic": "/ BROHCH /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "विषय उठाना / चर्चा शुरू करना",
    "englishMeaning": "To raise a subject for discussion",
    "trick": "'Broad'+'Teach' — Broad (खुलकर) किसी विषय को Teach करना यानी चर्चा शुरू करना।",
    "synonyms": [
      "Mention",
      "Introduce",
      "Raise"
    ],
    "antonyms": [
      "Suppress",
      "Avoid",
      "Conceal"
    ],
    "example": "The finance minister broached the topic of subsidy reform at the meeting.",
    "imageUrl": "/picture-vocab/118-broach.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-119-browbeat",
    "sno": 119,
    "word": "Browbeat",
    "phonetic": "/ BROW-beet /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "धमकाना / डराना",
    "englishMeaning": "To intimidate with stern looks or words",
    "trick": "'Brow'+'Beat' — भौंहें (Brow) चढ़ाकर Beat (धमकाना)।",
    "synonyms": [
      "Intimidate",
      "Bully",
      "Cow"
    ],
    "antonyms": [
      "Encourage",
      "Comfort",
      "Reassure"
    ],
    "example": "The senior tried to browbeat the trainee into signing a false report.",
    "imageUrl": "/picture-vocab/119-browbeat.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-120-brusque",
    "sno": 120,
    "word": "Brusque",
    "phonetic": "/ BRUHSK /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "रूखा / कठोर (व्यवहार में)",
    "englishMeaning": "Abrupt or blunt in manner",
    "trick": "'Brisk'+'Blunt' — Brisk (तेज़) और Blunt (रूखा) बर्ताव।",
    "synonyms": [
      "Abrupt",
      "Blunt",
      "Curt"
    ],
    "antonyms": [
      "Polite",
      "Gracious",
      "Courteous"
    ],
    "example": "His brusque reply offended the customers waiting in line.",
    "imageUrl": "/picture-vocab/120-brusque.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-121-buoyant",
    "sno": 121,
    "word": "Buoyant",
    "phonetic": "/ BOY-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "उछाल वाला / प्रसन्न",
    "englishMeaning": "Cheerful, optimistic, or able to float",
    "trick": "'Boy'+'Ant' — लड़का चींटी जैसा एनर्जी से भरा है।",
    "synonyms": [
      "Cheerful",
      "Upbeat",
      "Floating"
    ],
    "antonyms": [
      "Depressed",
      "Gloomy",
      "Sinking"
    ],
    "example": "Stock markets remained buoyant after the RBI announcement.",
    "imageUrl": "/picture-vocab/121-buoyant.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-122-buxom",
    "sno": 122,
    "word": "Buxom",
    "phonetic": "/ BUHK-suhm /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भरी हुई / आकर्षक काया वाली",
    "englishMeaning": "Having a plump and attractive figure (typically of a woman)",
    "trick": "'Box'+'Some' — Box की तरह भरी-भरी (plump) काया।",
    "synonyms": [
      "Plump",
      "Curvy",
      "Voluptuous"
    ],
    "antonyms": [
      "Skinny",
      "Flat",
      "Gaunt"
    ],
    "example": "The buxom actress was chosen for the role of the queen.",
    "imageUrl": "/picture-vocab/122-buxom.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-123-cachet",
    "sno": 123,
    "word": "Cachet",
    "phonetic": "/ ka-SHAY /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "प्रतिष्ठा / रुतबा",
    "englishMeaning": "The state of being respected or admired; prestige",
    "trick": "'Cash' + 'Set' — जब आप Cash और Set (तैयार) होते हैं, तो आपकी बात का एक अलग रुतबा होता है।",
    "synonyms": [
      "Prestige",
      "Status",
      "Distinction"
    ],
    "antonyms": [
      "Disgrace",
      "Infamy",
      "Obscurity"
    ],
    "example": "Having an MBA from a top college adds cachet to your resume.",
    "imageUrl": "/picture-vocab/123-cachet.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-124-cachinnate",
    "sno": 124,
    "word": "Cachinnate",
    "phonetic": "/ KAK-uh-nayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "ठहाका लगाकर हँसना",
    "englishMeaning": "To laugh loudly and immoderately",
    "trick": "'काका'+'Nate' — काका जोक सुनकर इतनी ज़ोर से ठहाका लगाते हैं कि पूरा घर गूँज जाए।",
    "synonyms": [
      "Guffaw",
      "Roar"
    ],
    "antonyms": [
      "Snicker",
      "Chuckle"
    ],
    "example": "The comedian's joke made the entire audience cachinnate.",
    "imageUrl": "/picture-vocab/124-cachinnate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-125-cachinnation",
    "sno": 125,
    "word": "Cachinnation",
    "phonetic": "/ kak-uh-NAY-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "ठहाका / ज़ोर की हँसी",
    "englishMeaning": "Loud, uncontrolled laughter",
    "trick": "'काका'+'Nation' — काका का ठहाका पूरी Nation में गूँजे = ज़ोर की हँसी।",
    "synonyms": [
      "Laughter",
      "Guffaw",
      "Roar"
    ],
    "antonyms": [
      "Crying",
      "Sobbing",
      "Weeping"
    ],
    "example": "The cachinnation from the next room interrupted the serious meeting.",
    "imageUrl": "/picture-vocab/125-cachinnation.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-126-cacophony",
    "sno": 126,
    "word": "Cacophony",
    "phonetic": "/ kuh-KOF-uh-nee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "कर्कश शोर / कोलाहल",
    "englishMeaning": "A harsh, discordant mixture of sounds",
    "trick": "'काक'+'Phone' — काँव-काँव + बजता Phone!",
    "synonyms": [
      "Din",
      "Racket",
      "Discord"
    ],
    "antonyms": [
      "Harmony",
      "Melody",
      "Silence"
    ],
    "example": "A cacophony of horns greeted the minister as he entered the traffic jam.",
    "imageUrl": "/picture-vocab/126-cacophony.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-127-cadaver",
    "sno": 127,
    "word": "Cadaver",
    "phonetic": "/ kuh-DAV-er /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "शव / लाश",
    "englishMeaning": "A dead body",
    "trick": "'कड़ा'+'Over' — शरीर कड़ा, जिंदगी Over = लाश।",
    "synonyms": [
      "Corpse",
      "Remains",
      "Body"
    ],
    "antonyms": [
      "Living being",
      "Person"
    ],
    "example": "The forensic team examined the cadaver to determine the cause of death.",
    "imageUrl": "/picture-vocab/127-cadaver.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-128-cadaverous",
    "sno": 128,
    "word": "Cadaverous",
    "phonetic": "/ kuh-DAV-er-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लाश जैसा / पीला और दुबला",
    "englishMeaning": "Resembling a corpse in being very pale, thin, or bony",
    "trick": "'Cadaver' (लाश) — बीमारी या भूख से शरीर लाश जैसा पीला और दुबला हो जाना।",
    "synonyms": [
      "Gaunt",
      "Emaciated",
      "Pallid"
    ],
    "antonyms": [
      "Robust",
      "Plump",
      "Healthy"
    ],
    "example": "The long illness left him with a cadaverous appearance.",
    "imageUrl": "/picture-vocab/128-cadaverous.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-129-cajole",
    "sno": 129,
    "word": "Cajole",
    "phonetic": "/ kuh-JOHL /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "फुसलाना / मीठी बातों से मनाना",
    "englishMeaning": "To persuade someone through flattery",
    "trick": "'Kajol' — काजोल की तरह मीठी बातें करके और मक्खन लगाकर मनाना।",
    "synonyms": [
      "Coax",
      "Persuade",
      "Wheedle"
    ],
    "antonyms": [
      "Force",
      "Coerce",
      "Compel"
    ],
    "example": "The agent tried to cajole the retired officer into buying a risky insurance plan.",
    "imageUrl": "/picture-vocab/129-cajole.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-130-cajolery",
    "sno": 130,
    "word": "Cajolery",
    "phonetic": "/ kuh-JOH-luh-ree /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "मीठी बातों से फुसलाना / मनाना",
    "englishMeaning": "Persuasion through flattery",
    "trick": "'Kajol'+'ry' — काजोल जैसी मीठी बातों से मनाने का तरीका।",
    "synonyms": [
      "Coaxing",
      "Flattery",
      "Wheedling"
    ],
    "antonyms": [
      "Force",
      "Coercion",
      "Intimidation"
    ],
    "example": "No amount of cajolery could convince the auditor to hide the fraud.",
    "imageUrl": "/picture-vocab/130-cajolery.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-131-callous",
    "sno": 131,
    "word": "Callous",
    "phonetic": "/ KAL-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कठोर दिल / संवेदनहीन / बेदर्द",
    "englishMeaning": "Insensitive and unfeeling toward others' suffering",
    "trick": "'Kala'+'Dil' — जिसका दिल पत्थर जैसा सख्त और काला हो।",
    "synonyms": [
      "Heartless",
      "Insensitive",
      "Unfeeling"
    ],
    "antonyms": [
      "Compassionate",
      "Caring",
      "Kind"
    ],
    "example": "The management was criticized for its callous attitude toward laid-off workers.",
    "imageUrl": "/picture-vocab/131-callous.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-132-camaraderie",
    "sno": 132,
    "word": "Camaraderie",
    "phonetic": "/ kah-muh-RAH-duh-ree /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दोस्ती / भाईचारा / आपसी विश्वास",
    "englishMeaning": "Mutual trust and friendship among people",
    "trick": "'Kamra'+'Yaari' — एक ही कमरे में साथ रहने वाले दोस्तों के बीच गहरी दोस्ती और भाईचारा।",
    "synonyms": [
      "Friendship",
      "Comradeship",
      "Fellowship"
    ],
    "antonyms": [
      "Hostility",
      "Enmity",
      "Animosity"
    ],
    "example": "A strong sense of camaraderie among branch staff improves productivity.",
    "imageUrl": "/picture-vocab/132-camaraderie.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-133-camarilla",
    "sno": 133,
    "word": "Camarilla",
    "phonetic": "/ kam-uh-RIL-uh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "गुप्त गुट / सलाहकारों का गुप्त समूह",
    "englishMeaning": "A small group of people who scheme and plot in secret",
    "trick": "'Kamra' (कमरा) + 'Lila' (लीला) — कमरे के अंदर गुप्त रूप से चलने वाली साज़िशों की लीला।",
    "synonyms": [
      "Clique",
      "Coterie",
      "Junta"
    ],
    "antonyms": [
      "Open group",
      "Public forum",
      "Community"
    ],
    "example": "The king was heavily influenced by a camarilla of corrupt advisors.",
    "imageUrl": "/picture-vocab/133-camarilla.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-134-canard",
    "sno": 134,
    "word": "Canard",
    "phonetic": "/ kuh-NARD /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "झूठी अफवाह / गलत खबर",
    "englishMeaning": "A false or unfounded rumor or story",
    "trick": "'कान'+'Ard' — कान में पड़ी सुनी-सुनाई बात, जो कान से कान फैले = झूठी अफवाह।",
    "synonyms": [
      "Rumor",
      "Hoax",
      "Falsehood"
    ],
    "antonyms": [
      "Truth",
      "Fact",
      "Reality"
    ],
    "example": "The report that the bank was going bankrupt was a complete canard.",
    "imageUrl": "/picture-vocab/134-canard.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-135-candid",
    "sno": 135,
    "word": "Candid",
    "phonetic": "/ KAN-did /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "स्पष्टवादी / खरा",
    "englishMeaning": "Honest and direct in speech",
    "trick": "'Candid Photo' जैसा — बिना बनावट, सच्चा।",
    "synonyms": [
      "Frank",
      "Honest",
      "Direct"
    ],
    "antonyms": [
      "Secretive",
      "Evasive",
      "Dishonest"
    ],
    "example": "Let us have a candid discussion about the company's financial problems.",
    "imageUrl": "/picture-vocab/135-candid.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-136-capacious",
    "sno": 136,
    "word": "Capacious",
    "phonetic": "/ kuh-PAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "विशाल / बड़ा",
    "englishMeaning": "Having a lot of space",
    "trick": "'Capacity' — जिसमें Capacity (क्षमता) भरपूर हो।",
    "synonyms": [
      "Spacious",
      "Roomy",
      "Ample"
    ],
    "antonyms": [
      "Cramped",
      "Narrow",
      "Small"
    ],
    "example": "The capacious vault of the bank can hold lakhs of gold coins.",
    "imageUrl": "/picture-vocab/136-capacious.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-137-capitulate",
    "sno": 137,
    "word": "Capitulate",
    "phonetic": "/ kuh-PICH-uh-layt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "हार मान लेना / आत्मसमर्पण करना",
    "englishMeaning": "To surrender to an opponent or demand",
    "trick": "'Cap'+'उतार' — टोपी (Cap) उतारकर सिर झुका देना = हार मान लेना।",
    "synonyms": [
      "Surrender",
      "Yield",
      "Submit"
    ],
    "antonyms": [
      "Resist",
      "Fight",
      "Defend"
    ],
    "example": "The management finally capitulated to the workers' demands after a long strike.",
    "imageUrl": "/picture-vocab/137-capitulate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-138-capricious",
    "sno": 138,
    "word": "Capricious",
    "phonetic": "/ kuh-PRISH-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मनमौजी / चंचल",
    "englishMeaning": "Given to sudden changes in mood or behavior",
    "trick": "'Capri' — आजकल लड़के कभी फुल पैंट कभी कैप्री पहनते हैं।",
    "synonyms": [
      "Fickle",
      "Whimsical",
      "Erratic"
    ],
    "antonyms": [
      "Consistent",
      "Steady",
      "Predictable"
    ],
    "example": "Capricious weather makes it difficult to plan an outdoor trip.",
    "imageUrl": "/picture-vocab/138-capricious.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-139-captious",
    "sno": 139,
    "word": "Captious",
    "phonetic": "/ KAP-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नुक्ताचीन / हर बात में गलती निकालने वाला",
    "englishMeaning": "Tending to find faults in everything",
    "trick": "'Capture'+'ious' — हर छोटी गलती Capture करके टोकने वाला।",
    "synonyms": [
      "Critical",
      "Fault-finding",
      "Censorious"
    ],
    "antonyms": [
      "Lenient",
      "Tolerant",
      "Approving"
    ],
    "example": "His captious nature made team meetings stressful for everyone.",
    "imageUrl": "/picture-vocab/139-captious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-140-cardinal",
    "sno": 140,
    "word": "Cardinal",
    "phonetic": "/ KAHR-dn-uhl /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "प्रमुख / मूलभूत",
    "englishMeaning": "Of the greatest importance; fundamental",
    "trick": "'Card'+'Final' — Final Card जैसी सबसे मुख्य बात।",
    "synonyms": [
      "Chief",
      "Principal",
      "Fundamental"
    ],
    "antonyms": [
      "Minor",
      "Secondary",
      "Trivial"
    ],
    "example": "Honesty is the cardinal principle of the banking profession.",
    "imageUrl": "/picture-vocab/140-cardinal.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-141-caricature",
    "sno": 141,
    "word": "Caricature",
    "phonetic": "/ KAR-i-kuh-cher /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "व्यंग्यचित्र / हास्य नकल",
    "englishMeaning": "A comically exaggerated imitation",
    "trick": "'Carry'+'Character' — किसी Character को Carry करके उसकी अजीब नकल बनाना।",
    "synonyms": [
      "Parody",
      "Mockery",
      "Satire"
    ],
    "antonyms": [
      "Portrait",
      "Realism",
      "Accuracy"
    ],
    "example": "The magazine's caricature of the CEO caused a stir in the industry.",
    "imageUrl": "/picture-vocab/141-caricature.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-142-carnage",
    "sno": 142,
    "word": "Carnage",
    "phonetic": "/ KAHR-nij /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "रक्तपात / भारी नरसंहार",
    "englishMeaning": "Widespread slaughter of people",
    "trick": "'Car'+'Rage' — Car में Rage (गुस्सा) से हुआ खून-खराबा।",
    "synonyms": [
      "Massacre",
      "Slaughter",
      "Bloodshed"
    ],
    "antonyms": [
      "Peace",
      "Harmony",
      "Mercy"
    ],
    "example": "The war caused unimaginable carnage across the border towns.",
    "imageUrl": "/picture-vocab/142-carnage.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-143-carping",
    "sno": 143,
    "word": "Carping",
    "phonetic": "/ KAR-ping /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नुक्ताचीनी / छोटी बातों पर शिकायत",
    "englishMeaning": "Constantly complaining about minor issues",
    "trick": "'Car'+'Ping' — WhatsApp पर बार-बार Ping करके छोटी-छोटी बातों की शिकायत करना।",
    "synonyms": [
      "Critical",
      "Fault-finding",
      "Nitpicking"
    ],
    "antonyms": [
      "Supportive",
      "Encouraging",
      "Positive"
    ],
    "example": "Constant carping from the manager demoralized the entire staff.",
    "imageUrl": "/picture-vocab/143-carping.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-144-castigate",
    "sno": 144,
    "word": "Castigate",
    "phonetic": "/ KAS-ti-gayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कड़ी डांट लगाना / फटकारना",
    "englishMeaning": "To reprimand or criticize severely",
    "trick": "'कस के'+'Get out!' — टीचर ने कस के डांटा और बोले 'Get out!' = कड़ी फटकार।",
    "synonyms": [
      "Rebuke",
      "Censure",
      "Reprimand"
    ],
    "antonyms": [
      "Praise",
      "Commend",
      "Laud"
    ],
    "example": "The Supreme Court castigated the authorities for failing to stop bank frauds.",
    "imageUrl": "/picture-vocab/144-castigate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-145-catharsis",
    "sno": 145,
    "word": "Catharsis",
    "phonetic": "/ kuh-THAHR-sis /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भावनात्मक राहत / मन का बोझ उतरना",
    "englishMeaning": "The process of releasing strong emotions for relief",
    "trick": "'Katha' (कथा) — भगवान की कथा सुनकर मन का सारा बोझ उतर जाता है।",
    "synonyms": [
      "Release",
      "Purification",
      "Cleansing"
    ],
    "antonyms": [
      "Suppression",
      "Repression",
      "Stifling"
    ],
    "example": "Writing in a journal can be a cathartic experience for stress relief.",
    "imageUrl": "/picture-vocab/145-catharsis.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-146-cathartic",
    "sno": 146,
    "word": "Cathartic",
    "phonetic": "/ kuh-THAHR-tik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शुद्धिकारी / मन का बोझ हल्का करने वाला",
    "englishMeaning": "Providing emotional release and relief",
    "trick": "'Katha' — भगवान की कथा सुनकर मन का सारा बोझ उतर जाता है।",
    "synonyms": [
      "Purifying",
      "Cleansing",
      "Liberating"
    ],
    "antonyms": [
      "Suppressing",
      "Repressing",
      "Stifling"
    ],
    "example": "Talking openly about his exam failure was a cathartic experience for him.",
    "imageUrl": "/picture-vocab/146-cathartic.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-147-caucus",
    "sno": 147,
    "word": "Caucus",
    "phonetic": "/ KAW-kuhs /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दल की बैठक / गुट",
    "englishMeaning": "A private meeting of a political party or group",
    "trick": "'कौन-कौन'+'Discuss' — पार्टी के चुने हुए लोग बंद कमरे में Discuss करते हैं कि टिकट किसे मिलेगा।",
    "synonyms": [
      "Meeting",
      "Assembly",
      "Convention"
    ],
    "antonyms": [
      "Public gathering",
      "Open forum",
      "Rally"
    ],
    "example": "The party caucus met to decide its candidate for the election.",
    "imageUrl": "/picture-vocab/147-caucus.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-148-cautious",
    "sno": 148,
    "word": "Cautious",
    "phonetic": "/ KAW-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सतर्क / सावधान",
    "englishMeaning": "Careful to avoid potential problems",
    "trick": "'Caution' — रास्ते पर कॉशन बोर्ड देखकर सतर्क हो जाना चाहिए।",
    "synonyms": [
      "Careful",
      "Wary",
      "Prudent"
    ],
    "antonyms": [
      "Reckless",
      "Careless",
      "Rash"
    ],
    "example": "Banks are being highly cautious about lending money to real estate developers.",
    "imageUrl": "/picture-vocab/148-cautious.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-149-caveat",
    "sno": 149,
    "word": "Caveat",
    "phonetic": "/ KAV-ee-at /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "चेतावनी",
    "englishMeaning": "A warning or condition attached to an agreement",
    "trick": "'Cave' — गुफा में जाने से पहले चेतावनी दी जाती है।",
    "synonyms": [
      "Warning",
      "Caution",
      "Condition"
    ],
    "antonyms": [
      "Assurance",
      "Guarantee",
      "Certainty"
    ],
    "example": "The loan approval comes with a major caveat regarding repayment.",
    "imageUrl": "/picture-vocab/149-caveat.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-150-celerity",
    "sno": 150,
    "word": "Celerity",
    "phonetic": "/ suh-LER-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "तेज़ी / फुर्ती / शीघ्रता",
    "englishMeaning": "Swiftness of action or movement",
    "trick": "'Celerio'+'Accelerator' — गाड़ी का एक्सीलरेटर दबाते ही तेज़ी और फुर्ती आ जाती है।",
    "synonyms": [
      "Speed",
      "Swiftness",
      "Rapidity"
    ],
    "antonyms": [
      "Slowness",
      "Delay",
      "Sluggishness"
    ],
    "example": "The fire brigade responded with great celerity to save the bank records.",
    "imageUrl": "/picture-vocab/150-celerity.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-151-cerebral",
    "sno": 151,
    "word": "Cerebral",
    "phonetic": "/ suh-REE-bruhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मस्तिष्कीय / बौद्धिक",
    "englishMeaning": "Related to the brain or intellectual activity",
    "trick": "'Cerebrum' (Brain) — Brain से जुड़ा हुआ।",
    "synonyms": [
      "Intellectual",
      "Mental",
      "Analytical"
    ],
    "antonyms": [
      "Physical",
      "Emotional",
      "Instinctive"
    ],
    "example": "The debate was too cerebral for casual viewers to enjoy.",
    "imageUrl": "/picture-vocab/151-cerebral.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-152-cerulean",
    "sno": 152,
    "word": "Cerulean",
    "phonetic": "/ suh-ROO-lee-uhn /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "आसमान जैसा नीला",
    "englishMeaning": "Deep blue like a clear sky",
    "trick": "'Sea'+'Rule' — समुद्र और आसमान जैसा नीला।",
    "synonyms": [
      "Sky-blue",
      "Azure",
      "Deep blue"
    ],
    "antonyms": [
      "Red",
      "Brown",
      "Dull"
    ],
    "example": "The cerulean sky of the mountain resort refreshed everyone.",
    "imageUrl": "/picture-vocab/152-cerulean.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-153-charlatan",
    "sno": 153,
    "word": "Charlatan",
    "phonetic": "/ SHAR-luh-tuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "ढोंगी / पाखंडी",
    "englishMeaning": "A person who falsely claims special knowledge or skill",
    "trick": "'Charla' = 'छल' — छल करके खुद को Expert बताने वाला ढोंगी (नकली बाबा, नकली डॉक्टर)।",
    "synonyms": [
      "Impostor",
      "Fraud",
      "Quack"
    ],
    "antonyms": [
      "Expert",
      "Professional",
      "Genuine"
    ],
    "example": "The financial charlatan cheated hundreds of investors with a fake scheme.",
    "imageUrl": "/picture-vocab/153-charlatan.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-154-chicanery",
    "sno": 154,
    "word": "Chicanery",
    "phonetic": "/ shi-KAY-nuh-ree /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "धोखा / छल-कपट / हेराफेरी",
    "englishMeaning": "The use of clever tricks to deceive",
    "trick": "'Shikari' — शिकारी जैसे जाल बिछाता है वैसे पैसों के मामले में हेराफेरी करना।",
    "synonyms": [
      "Deception",
      "Trickery",
      "Fraud"
    ],
    "antonyms": [
      "Honesty",
      "Integrity",
      "Sincerity"
    ],
    "example": "The audit exposed the financial chicanery used to hide the company's debts.",
    "imageUrl": "/picture-vocab/154-chicanery.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-155-chimerical",
    "sno": 155,
    "word": "Chimerical",
    "phonetic": "/ kahy-MER-i-kuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मनगढ़ंत / काल्पनिक",
    "englishMeaning": "Wildly fanciful; imaginary",
    "trick": "'Camera'+'cal' — Filter वाली नकली दुनिया।",
    "synonyms": [
      "Fanciful",
      "Imaginary",
      "Illusory"
    ],
    "antonyms": [
      "Real",
      "Practical",
      "Realistic"
    ],
    "example": "The idea of doubling income overnight is a chimerical dream.",
    "imageUrl": "/picture-vocab/155-chimerical.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-156-chronology",
    "sno": 156,
    "word": "Chronology",
    "phonetic": "/ kruh-NOL-uh-jee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "कालक्रम",
    "englishMeaning": "The arrangement of events in time order",
    "trick": "'Chrono' (Time) + 'logy' — Time के हिसाब से क्रम।",
    "synonyms": [
      "Timeline",
      "Sequence",
      "Order"
    ],
    "antonyms": [
      "Disorder",
      "Chaos",
      "Randomness"
    ],
    "example": "The auditor reconstructed the chronology of transactions to find the fraud.",
    "imageUrl": "/picture-vocab/156-chronology.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-157-chthonic",
    "sno": 157,
    "word": "Chthonic",
    "phonetic": "/ THON-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भूमिगत / पाताल संबंधी",
    "englishMeaning": "Relating to the underworld; infernal",
    "trick": "'Thon' = 'Down' — धरती के नीचे, पाताल का।",
    "synonyms": [
      "Underworldly",
      "Infernal"
    ],
    "antonyms": [
      "Heavenly",
      "Celestial"
    ],
    "example": "The ritual invoked chthonic deities of the deep earth.",
    "imageUrl": "/picture-vocab/157-chthonic.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-158-churlish",
    "sno": 158,
    "word": "Churlish",
    "phonetic": "/ CHUR-lish /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "असभ्य / रूखा",
    "englishMeaning": "Rude and unfriendly in behavior",
    "trick": "'चुड़ैल'+'ish' — चुड़ैल जैसा रूखा और असभ्य बर्ताव।",
    "synonyms": [
      "Rude",
      "Boorish",
      "Sullen"
    ],
    "antonyms": [
      "Polite",
      "Courteous",
      "Gracious"
    ],
    "example": "It would be churlish to refuse a simple favor from a long-time colleague.",
    "imageUrl": "/picture-vocab/158-churlish.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-159-cicisbeo",
    "sno": 159,
    "word": "Cicisbeo",
    "phonetic": "/ chee-cheez-BAY-oh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "विवाहिता का साथी",
    "englishMeaning": "A married woman's male companion (while her husband is away)",
    "trick": "'छी-छी'+'Beo' — पति बाहर हो और कोई और आदमी शादीशुदा औरत के साथ घूमे, तो लोग कहें 'छी-छी!'",
    "synonyms": [
      "Companion",
      "Escort"
    ],
    "antonyms": [
      "Stranger",
      "Alone"
    ],
    "example": "In the 18th century, a cicisbeo was an accepted part of high society.",
    "imageUrl": "/picture-vocab/159-cicisbeo.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-160-cimmerian",
    "sno": 160,
    "word": "Cimmerian",
    "phonetic": "/ si-MEER-ee-uhn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "घोर अंधकारमय",
    "englishMeaning": "Very dark; gloomy",
    "trick": "'SIM'+'मर गई' — SIM मर गई, फ़ोन बंद = घोर अंधेरा।",
    "synonyms": [
      "Pitch-dark",
      "Gloomy"
    ],
    "antonyms": [
      "Bright",
      "Luminous"
    ],
    "example": "The Cimmerian basement felt like a different, colder world.",
    "imageUrl": "/picture-vocab/160-cimmerian.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-161-circumvent",
    "sno": 161,
    "word": "Circumvent",
    "phonetic": "/ sur-kuhm-VENT /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "चकमा देना / बचना",
    "englishMeaning": "To find a way around a rule or problem",
    "trick": "'Circle' — गोल-गोल बातें घुमा कर असल मुद्दे को चकमा दे देना।",
    "synonyms": [
      "Bypass",
      "Evade",
      "Dodge"
    ],
    "antonyms": [
      "Confront",
      "Face",
      "Obey"
    ],
    "example": "Clever accountants always find ways to circumvent tax laws.",
    "imageUrl": "/picture-vocab/161-circumvent.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-162-clandestine",
    "sno": 162,
    "word": "Clandestine",
    "phonetic": "/ klan-DES-tin /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "गुप्त / छिपकर किया गया",
    "englishMeaning": "Kept secret or done secretively",
    "trick": "'कल'+'दस'+'Tin' — कल रात दस बजे, Tin के शेड में छुपकर गुप्त मीटिंग।",
    "synonyms": [
      "Secret",
      "Covert",
      "Surreptitious"
    ],
    "antonyms": [
      "Open",
      "Overt",
      "Public"
    ],
    "example": "The RBI uncovered a clandestine operation to launder money through shell companies.",
    "imageUrl": "/picture-vocab/162-clandestine.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-163-clemency",
    "sno": 163,
    "word": "Clemency",
    "phonetic": "/ KLEM-uhn-see /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दया / क्षमादान",
    "englishMeaning": "Mercy shown toward an offender",
    "trick": "'Calm'+'Mann' — शांत और बड़े मन से किसी अपराधी पर दया दिखाना।",
    "synonyms": [
      "Mercy",
      "Leniency",
      "Compassion"
    ],
    "antonyms": [
      "Severity",
      "Harshness",
      "Cruelty"
    ],
    "example": "The defaulter appealed to the bank board for clemency and extra time to pay.",
    "imageUrl": "/picture-vocab/163-clemency.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-164-cloying",
    "sno": 164,
    "word": "Cloying",
    "phonetic": "/ KLOY-ing /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अति मिठास भरा / उबाऊ",
    "englishMeaning": "Excessively sweet or sentimental",
    "trick": "'खोया'+'ing' — ज्यादा खोये की मिठाई से जी भर जाना।",
    "synonyms": [
      "Overly sweet",
      "Sentimental",
      "Sickly"
    ],
    "antonyms": [
      "Subtle",
      "Balanced",
      "Restrained"
    ],
    "example": "The cloying dialogue in the advertisement made it hard to watch.",
    "imageUrl": "/picture-vocab/164-cloying.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-165-coalesce",
    "sno": 165,
    "word": "Coalesce",
    "phonetic": "/ koh-uh-LES /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "मिलना / एकजुट होना / संगठित होना",
    "englishMeaning": "To come together and form one mass",
    "trick": "'Coal' — छोटे-छोटे कोयले के टुकड़े आपस में मिलकर एक बड़ा ढेर बन गए।",
    "synonyms": [
      "Merge",
      "Unite",
      "Combine"
    ],
    "antonyms": [
      "Separate",
      "Divide",
      "Split"
    ],
    "example": "Several small rural banks decided to coalesce into a single strong entity.",
    "imageUrl": "/picture-vocab/165-coalesce.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-166-coda",
    "sno": 166,
    "word": "Coda",
    "phonetic": "/ KOH-duh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अंतिम भाग / समापन",
    "englishMeaning": "A concluding event or passage in a piece of music or literature",
    "trick": "'खुदा (हाफ़िज़)' — हर गाने या कहानी के आखिर में 'खुदा हाफ़िज़' = अंतिम भाग।",
    "synonyms": [
      "Conclusion",
      "Finale",
      "Epilogue"
    ],
    "antonyms": [
      "Prelude",
      "Beginning",
      "Introduction"
    ],
    "example": "The final act of the play served as a fitting coda to the epic trilogy.",
    "imageUrl": "/picture-vocab/166-coda.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-167-cogent",
    "sno": 167,
    "word": "Cogent",
    "phonetic": "/ KOH-juhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "प्रभावशाली / ठोस और अकाट्य (तर्क)",
    "englishMeaning": "Clear, logical, and convincing",
    "trick": "'Court'+'Gent' — कोर्ट में Gentleman वकील के ऐसे ठोस तर्क कि जज भी मान जाए।",
    "synonyms": [
      "Convincing",
      "Persuasive",
      "Compelling"
    ],
    "antonyms": [
      "Weak",
      "Unconvincing",
      "Vague"
    ],
    "example": "The analyst presented a cogent argument for investing in green energy.",
    "imageUrl": "/picture-vocab/167-cogent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-168-cogitate",
    "sno": 168,
    "word": "Cogitate",
    "phonetic": "/ KOJ-i-tayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "गहराई से सोचना / मनन",
    "englishMeaning": "To think deeply about something",
    "trick": "'खोज'+'इतनी' — दिमाग में इतनी खोज कि गहराई से सोचते रहो।",
    "synonyms": [
      "Ponder",
      "Ruminate",
      "Contemplate"
    ],
    "antonyms": [
      "Ignore",
      "Dismiss",
      "Overlook"
    ],
    "example": "The board cogitated for weeks before approving the merger plan.",
    "imageUrl": "/picture-vocab/168-cogitate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-169-cognizant",
    "sno": 169,
    "word": "Cognizant",
    "phonetic": "/ KOG-nuh-zuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "जानकार / अवगत",
    "englishMeaning": "Aware or conscious of something",
    "trick": "'कौन नहीं जानता?' — 'मुझे सब पता है' = अवगत (Aware)।",
    "synonyms": [
      "Aware",
      "Conscious",
      "Mindful"
    ],
    "antonyms": [
      "Ignorant",
      "Unaware",
      "Oblivious"
    ],
    "example": "The committee must be cognizant of the risks before approving the merger.",
    "imageUrl": "/picture-vocab/169-cognizant.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-170-coherent",
    "sno": 170,
    "word": "Coherent",
    "phonetic": "/ koh-HEER-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सुसंगत / स्पष्ट",
    "englishMeaning": "Logical and consistent",
    "trick": "'Co'+'Here' — जो बातें एक साथ जुड़कर साफ समझ आएँ।",
    "synonyms": [
      "Logical",
      "Consistent",
      "Clear"
    ],
    "antonyms": [
      "Incoherent",
      "Confusing",
      "Disjointed"
    ],
    "example": "The candidate provided a very clear and coherent answer during the interview.",
    "imageUrl": "/picture-vocab/170-coherent.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-171-collusion",
    "sno": 171,
    "word": "Collusion",
    "phonetic": "/ kuh-LOO-zhuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "साँठ-गाँठ / मिलीभगत",
    "englishMeaning": "Secret cooperation for a deceitful purpose",
    "trick": "'Kallu'+'Planning' — कल्लू ने चोरों के साथ गुप्त साँठ-गाँठ करके दुकान लुटवा दी।",
    "synonyms": [
      "Conspiracy",
      "Complicity",
      "Connivance"
    ],
    "antonyms": [
      "Transparency",
      "Honesty",
      "Cooperation"
    ],
    "example": "The loan scam happened due to collusion between the builder and corrupt officials.",
    "imageUrl": "/picture-vocab/171-collusion.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-172-colporteur",
    "sno": 172,
    "word": "Colporteur",
    "phonetic": "/ KOL-pawr-tur /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "घुमक्कड़ पुस्तक विक्रेता",
    "englishMeaning": "A peddler of books",
    "trick": "'Cool' + 'Porter' — जो कूली (पोर्टर) की तरह किताबों का बोझ लेकर घूमे और बेचे।",
    "synonyms": [
      "Book peddler",
      "Vendor"
    ],
    "antonyms": [
      "Buyer",
      "Customer"
    ],
    "example": "The colporteur sold religious books to the villagers.",
    "imageUrl": "/picture-vocab/172-colporteur.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-173-commensurate",
    "sno": 173,
    "word": "Commensurate",
    "phonetic": "/ kuh-MEN-ser-it /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अनुरूप / समानुपाती / के बराबर",
    "englishMeaning": "Corresponding in size or degree",
    "trick": "'Common'+'Rate' — जैसा काम और अनुभव होगा उसी के अनुरूप सैलरी का रेट होगा।",
    "synonyms": [
      "Proportional",
      "Equivalent",
      "Corresponding"
    ],
    "antonyms": [
      "Disproportionate",
      "Unequal",
      "Mismatched"
    ],
    "example": "Salary will be commensurate with the candidate's qualifications and experience.",
    "imageUrl": "/picture-vocab/173-commensurate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-174-commination",
    "sno": 174,
    "word": "Commination",
    "phonetic": "/ kom-uh-NAY-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "धमकी / चेतावनी",
    "englishMeaning": "A threat of punishment",
    "trick": "'Command'+'Nation' — पूरे Nation को Command: 'नियम तोड़ा तो सजा मिलेगी' = धमकी।",
    "synonyms": [
      "Threat",
      "Warning",
      "Denunciation"
    ],
    "antonyms": [
      "Praise",
      "Blessing"
    ],
    "example": "The dictator issued a commination against anyone who opposed his rule.",
    "imageUrl": "/picture-vocab/174-commination.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-175-compendium",
    "sno": 175,
    "word": "Compendium",
    "phonetic": "/ kuhm-PEN-dee-uhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "संग्रह / विस्तृत संक्षेप",
    "englishMeaning": "A comprehensive collection of information",
    "trick": "'Complete'+'Medium' — Complete जानकारी का Medium यानी संग्रह।",
    "synonyms": [
      "Collection",
      "Anthology",
      "Digest"
    ],
    "antonyms": [
      "Fragment",
      "Piece",
      "Extract"
    ],
    "example": "The RBI publishes a compendium of all banking regulations annually.",
    "imageUrl": "/picture-vocab/175-compendium.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-176-complacent",
    "sno": 176,
    "word": "Complacent",
    "phonetic": "/ kuhm-PLAY-suhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "आत्मसंतुष्ट / बेपरवाह",
    "englishMeaning": "Overly self-satisfied and unaware of danger",
    "trick": "'Come'+'Place' — अपनी मनचाही Place पर आकर आत्मसंतुष्ट हो गया।",
    "synonyms": [
      "Smug",
      "Self-satisfied",
      "Unconcerned"
    ],
    "antonyms": [
      "Vigilant",
      "Alert",
      "Concerned"
    ],
    "example": "The bank cannot afford to be complacent despite the recent profits.",
    "imageUrl": "/picture-vocab/176-complacent.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-177-complaisant",
    "sno": 177,
    "word": "Complaisant",
    "phonetic": "/ kuhm-PLAY-zuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दूसरों को खुश करने वाला / मेहरबान / विनयपूर्ण",
    "englishMeaning": "Eager to please others; obliging",
    "trick": "'Kam'+'Complain' — जो कभी शिकायत न करे और हमेशा दूसरों को खुश करने के लिए बात मान ले।",
    "synonyms": [
      "Obliging",
      "Accommodating",
      "Agreeable"
    ],
    "antonyms": [
      "Disobliging",
      "Stubborn",
      "Uncooperative"
    ],
    "example": "The hotel staff was very complaisant and fulfilled every request of the guests.",
    "imageUrl": "/picture-vocab/177-complaisant.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-178-compliant",
    "sno": 178,
    "word": "Compliant",
    "phonetic": "/ kuhm-PLAHY-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "आज्ञाकारी / नियमों का पालन करने वाला",
    "englishMeaning": "Willing to obey rules or standards",
    "trick": "'Comply' — जो RBI के हर नियम का चुपचाप पालन करे वो आज्ञाकारी है।",
    "synonyms": [
      "Obedient",
      "Submissive",
      "Conforming"
    ],
    "antonyms": [
      "Defiant",
      "Rebellious",
      "Noncompliant"
    ],
    "example": "All fintech apps must be fully compliant with the new data privacy laws.",
    "imageUrl": "/picture-vocab/178-compliant.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-179-conciliatory",
    "sno": 179,
    "word": "Conciliatory",
    "phonetic": "/ kuhn-SIL-ee-uh-tawr-ee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मिलनसार / सुलह कराने वाला / शांतिदायक",
    "englishMeaning": "Intended to placate or pacify",
    "trick": "'Council' — गाँव की पंचायत हमेशा झगड़ा मिटाकर सुलह कराने वाली बात करती है।",
    "synonyms": [
      "Peacemaking",
      "Pacifying",
      "Placatory"
    ],
    "antonyms": [
      "Provocative",
      "Hostile",
      "Confrontational"
    ],
    "example": "The management adopted a conciliatory tone to end the bank strike.",
    "imageUrl": "/picture-vocab/179-conciliatory.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-180-concise",
    "sno": 180,
    "word": "Concise",
    "phonetic": "/ kuhn-SAYS /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "संक्षिप्त",
    "englishMeaning": "Giving a lot of information clearly in few words",
    "trick": "'Con'+'Size' — Size कम कर देना यानी संक्षिप्त कर देना।",
    "synonyms": [
      "Brief",
      "Succinct",
      "Short"
    ],
    "antonyms": [
      "Lengthy",
      "Verbose",
      "Wordy"
    ],
    "example": "Please keep your report concise and to the point.",
    "imageUrl": "/picture-vocab/180-concise.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-181-concur",
    "sno": 181,
    "word": "Concur",
    "phonetic": "/ kuhn-KUR /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "सहमत होना",
    "englishMeaning": "To agree with someone or something",
    "trick": "'Kaun'+'Kar' — कौन करेगा? सबने कहा हम करेंगे = सहमत होना।",
    "synonyms": [
      "Agree",
      "Consent",
      "Approve"
    ],
    "antonyms": [
      "Disagree",
      "Oppose",
      "Differ"
    ],
    "example": "All the committee members concur with the proposed changes.",
    "imageUrl": "/picture-vocab/181-concur.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-182-condone",
    "sno": 182,
    "word": "Condone",
    "phonetic": "/ kuhn-DOHN /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "माफ करना / ध्यान न देना",
    "englishMeaning": "To accept or forgive bad behavior",
    "trick": "'कान'+'Done' — गलती सुनी, कान बंद किए और बोले 'Done, जाने दो' = माफ करना।",
    "synonyms": [
      "Overlook",
      "Excuse",
      "Pardon"
    ],
    "antonyms": [
      "Condemn",
      "Punish",
      "Censure"
    ],
    "example": "The company does not condone any kind of corruption at the workplace.",
    "imageUrl": "/picture-vocab/182-condone.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-183-conflagration",
    "sno": 183,
    "word": "Conflagration",
    "phonetic": "/ kon-fluh-GRAY-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भीषण आग / अग्निकांड",
    "englishMeaning": "A large, destructive fire",
    "trick": "'Kaun'+'Fire'+'Station' — 'जल्दी फायर स्टेशन को फोन करो!' क्योंकि भीषण आग लगी है।",
    "synonyms": [
      "Inferno",
      "Blaze",
      "Firestorm"
    ],
    "antonyms": [
      "Extinguishment",
      "Quenching",
      "Calm"
    ],
    "example": "A short circuit in the server room caused a massive conflagration.",
    "imageUrl": "/picture-vocab/183-conflagration.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-184-consensus",
    "sno": 184,
    "word": "Consensus",
    "phonetic": "/ kuhn-SEN-suhs /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "सहमति / सर्वसम्मति",
    "englishMeaning": "General agreement among a group",
    "trick": "'Con'+'Sense' — जब सबकी Sense (सोच) एक जैसी हो जाए तो सर्वसम्मति बनती है।",
    "synonyms": [
      "Agreement",
      "Accord",
      "Unanimity"
    ],
    "antonyms": [
      "Disagreement",
      "Discord",
      "Conflict"
    ],
    "example": "The Monetary Policy Committee reached a consensus to keep interest rates unchanged.",
    "imageUrl": "/picture-vocab/184-consensus.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-185-construe",
    "sno": 185,
    "word": "Construe",
    "phonetic": "/ kuhn-STROO /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अर्थ लगाना / व्याख्या करना",
    "englishMeaning": "To interpret the meaning of something",
    "trick": "'Construct' — किसी के शब्दों से दिमाग में कोई मतलब Construct करना यानी अर्थ लगाना।",
    "synonyms": [
      "Interpret",
      "Understand",
      "Explain"
    ],
    "antonyms": [
      "Misinterpret",
      "Misunderstand",
      "Confuse"
    ],
    "example": "His silence during the inquiry was construed as an admission of guilt.",
    "imageUrl": "/picture-vocab/185-construe.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-186-contentious",
    "sno": 186,
    "word": "Contentious",
    "phonetic": "/ kuhn-TEN-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "विवादित / विवादास्पद / झगड़े का कारण",
    "englishMeaning": "Causing or likely to cause disagreement",
    "trick": "'Con'+'Tension' — ऐसा मुद्दा जिस पर चर्चा होते ही सबके बीच Tension और बहस शुरू हो जाए।",
    "synonyms": [
      "Controversial",
      "Disputed",
      "Debatable"
    ],
    "antonyms": [
      "Agreed",
      "Uncontroversial",
      "Settled"
    ],
    "example": "Farm loan waivers remain a contentious issue among economists.",
    "imageUrl": "/picture-vocab/186-contentious.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-187-contraction",
    "sno": 187,
    "word": "Contraction",
    "phonetic": "/ kuhn-TRAK-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "संकुचन / सिकुड़ना",
    "englishMeaning": "The process of becoming smaller or shrinking",
    "trick": "'Contract' — सिकुड़ने को Contract होना कहते हैं।",
    "synonyms": [
      "Shrinking",
      "Reduction",
      "Deflation"
    ],
    "antonyms": [
      "Expansion",
      "Growth",
      "Enlargement"
    ],
    "example": "The GDP showed a sharp contraction last quarter.",
    "imageUrl": "/picture-vocab/187-contraction.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-188-contrite",
    "sno": 188,
    "word": "Contrite",
    "phonetic": "/ kuhn-TRAHYT /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पछतावे से भरा / पश्चातापी",
    "englishMeaning": "Feeling sincere regret and remorse",
    "trick": "'Con'+'Right' — जब इंसान को समझ आ जाए कि वो गलत था और सामने वाला Right था तो पछतावा होता है।",
    "synonyms": [
      "Remorseful",
      "Repentant",
      "Penitent"
    ],
    "antonyms": [
      "Unrepentant",
      "Defiant",
      "Shameless"
    ],
    "example": "The employee looked contrite and apologized for missing the deadline.",
    "imageUrl": "/picture-vocab/188-contrite.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-189-conundrum",
    "sno": 189,
    "word": "Conundrum",
    "phonetic": "/ kuh-NUHN-druhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "पहेली / दुविधा",
    "englishMeaning": "A confusing and difficult problem",
    "trick": "'Kaun'+'Drum' — अंधेरे में कौन ड्रम बजा रहा है यह पहेली है।",
    "synonyms": [
      "Puzzle",
      "Riddle",
      "Dilemma"
    ],
    "antonyms": [
      "Solution",
      "Answer",
      "Clarity"
    ],
    "example": "The central bank is facing an inflation conundrum.",
    "imageUrl": "/picture-vocab/189-conundrum.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-190-convoluted",
    "sno": 190,
    "word": "Convoluted",
    "phonetic": "/ kon-vuh-LOO-tid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "जटिल / उलझा हुआ",
    "englishMeaning": "Extremely complex and difficult to follow",
    "trick": "'कौन-वो-लूटा?' — केस इतना उलझा कि पता ही नहीं चलता 'कौन वो लूटा?' = जटिल।",
    "synonyms": [
      "Complicated",
      "Intricate",
      "Tangled"
    ],
    "antonyms": [
      "Simple",
      "Straightforward",
      "Clear"
    ],
    "example": "The new tax rules are so convoluted that even experts are confused.",
    "imageUrl": "/picture-vocab/190-convoluted.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-191-copious",
    "sno": 191,
    "word": "Copious",
    "phonetic": "/ KOH-pee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बहुत सारा / प्रचुर / विपुल",
    "englishMeaning": "Abundant in supply or quantity",
    "trick": "'Copy' — परीक्षा पास करने के लिए बहुत सारी (प्रचुर मात्रा में) कॉपियां भरकर नोट्स बनाए।",
    "synonyms": [
      "Abundant",
      "Plentiful",
      "Ample"
    ],
    "antonyms": [
      "Scarce",
      "Sparse",
      "Limited"
    ],
    "example": "She took copious notes during the financial literacy workshop.",
    "imageUrl": "/picture-vocab/191-copious.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-192-corpulent",
    "sno": 192,
    "word": "Corpulent",
    "phonetic": "/ KAWR-pyuh-luhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मोटा / स्थूल",
    "englishMeaning": "Fat; having a large body",
    "trick": "'कौर'+'Plenty' — हर बार बड़े-बड़े कौर (निवाले), Plenty खाना = मोटा।",
    "synonyms": [
      "Obese",
      "Portly",
      "Stout"
    ],
    "antonyms": [
      "Thin",
      "Slim",
      "Lean"
    ],
    "example": "The corpulent businessman struggled to fit into the economy class seat.",
    "imageUrl": "/picture-vocab/192-corpulent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-193-corroborate",
    "sno": 193,
    "word": "Corroborate",
    "phonetic": "/ kuh-ROB-uh-rayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "पुष्टि करना / सबूत देकर समर्थन करना",
    "englishMeaning": "To confirm or support with evidence",
    "trick": "'Car'+'Robbery' — कार की Robbery सच में हुई थी, सीसीटीवी ने पुष्टि कर दी।",
    "synonyms": [
      "Confirm",
      "Verify",
      "Validate"
    ],
    "antonyms": [
      "Contradict",
      "Disprove",
      "Refute"
    ],
    "example": "The bank statement helped corroborate his claim that the payment was made.",
    "imageUrl": "/picture-vocab/193-corroborate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-194-countenance",
    "sno": 194,
    "word": "Countenance",
    "phonetic": "/ KOWN-tn-uhns /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "चेहरा / समर्थन देना",
    "englishMeaning": "A person's face or expression; to approve",
    "trick": "'Counter'+'ance' — Counter पर खड़े इंसान का चेहरा।",
    "synonyms": [
      "Face",
      "Expression",
      "Approve"
    ],
    "antonyms": [
      "Disapprove",
      "Reject",
      "Oppose"
    ],
    "example": "The chairman refused to countenance any delay in the reform process.",
    "imageUrl": "/picture-vocab/194-countenance.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-195-crass",
    "sno": 195,
    "word": "Crass",
    "phonetic": "/ kras /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अक्खड़ / बेतमीज़",
    "englishMeaning": "Showing no intelligence or sensitivity; crude",
    "trick": "'Crash' — Crash की तरह बिना तमीज़ के बर्ताव।",
    "synonyms": [
      "Crude",
      "Vulgar",
      "Insensitive"
    ],
    "antonyms": [
      "Refined",
      "Polite",
      "Sensitive"
    ],
    "example": "His crass jokes at the corporate event offended several senior clients.",
    "imageUrl": "/picture-vocab/195-crass.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-196-credulous",
    "sno": 196,
    "word": "Credulous",
    "phonetic": "/ KREJ-uh-luhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "जल्दी विश्वास करने वाला / भोला-भाला",
    "englishMeaning": "Easily deceived; too ready to believe",
    "trick": "'Credit' — जो किसी भी अनजान आदमी की बात पर तुरंत Credit (विश्वास) कर ले वो भोला-भाला है।",
    "synonyms": [
      "Gullible",
      "Naive",
      "Trusting"
    ],
    "antonyms": [
      "Skeptical",
      "Cynical",
      "Distrustful"
    ],
    "example": "Fraudsters target credulous people with fake lottery messages.",
    "imageUrl": "/picture-vocab/196-credulous.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-197-crepuscular",
    "sno": 197,
    "word": "Crepuscular",
    "phonetic": "/ kri-PUS-kyuh-ler /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सांझ/भोर में सक्रिय",
    "englishMeaning": "Active at twilight",
    "trick": "'Creep'+'Us' — सांझ और भोर में मच्छर चुपके से Creep करके Us (हमें) काटते हैं।",
    "synonyms": [
      "Twilight",
      "Dusk-active"
    ],
    "antonyms": [
      "Diurnal",
      "Nocturnal"
    ],
    "example": "Crepuscular animals like rabbits are most active at dawn and dusk.",
    "imageUrl": "/picture-vocab/197-crepuscular.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-198-criterion",
    "sno": 198,
    "word": "Criterion",
    "phonetic": "/ krahy-TEER-ee-uhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "मापदंड / मानक",
    "englishMeaning": "A principle or standard by which something is judged",
    "trick": "'Criteria' — Bank exam फ़ॉर्म की Eligibility Criteria (उम्र, डिग्री) = मापदंड।",
    "synonyms": [
      "Standard",
      "Benchmark",
      "Yardstick"
    ],
    "antonyms": [
      "Guess",
      "Randomness",
      "Exception"
    ],
    "example": "The primary criterion for the loan is a good credit score.",
    "imageUrl": "/picture-vocab/198-criterion.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-199-cryptic",
    "sno": 199,
    "word": "Cryptic",
    "phonetic": "/ KRIP-tik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "रहस्यमयी / गुप्त",
    "englishMeaning": "Mysterious or obscure in meaning",
    "trick": "'Crypto'+'Currency' — क्रिप्टो करेंसी कैसे काम करती है ये रहस्यमयी बात है।",
    "synonyms": [
      "Mysterious",
      "Obscure",
      "Enigmatic"
    ],
    "antonyms": [
      "Clear",
      "Obvious",
      "Transparent"
    ],
    "example": "The CEO sent a cryptic email about the upcoming merger.",
    "imageUrl": "/picture-vocab/199-cryptic.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-200-cursory",
    "sno": 200,
    "word": "Cursory",
    "phonetic": "/ KUR-suh-ree /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सरसरी / जल्दबाजी में किया गया",
    "englishMeaning": "Hasty and superficial; not thorough",
    "trick": "'Cursor' — कंप्यूटर स्क्रीन पर बस ऊपर-ऊपर से तेज़ी से Cursor घुमाना यानी सरसरी नज़र।",
    "synonyms": [
      "Brief",
      "Hasty",
      "Superficial"
    ],
    "antonyms": [
      "Thorough",
      "Detailed",
      "Meticulous"
    ],
    "example": "Even a cursory glance at the balance sheet shows the company is in loss.",
    "imageUrl": "/picture-vocab/200-cursory.webp",
    "accentColor": "teal"
  }
];
