// ============================================================================
// PICTURE VOCABULARY DATA (VISUAL MNEMONIC DICTIONARY)
// Extracted from E:\picture vocabulary\picture vocab.pdf (Words 1–100)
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
  }
];
