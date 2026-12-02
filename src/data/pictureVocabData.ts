// ============================================================================
// PICTURE VOCABULARY DATA (VISUAL MNEMONIC DICTIONARY)
// Extracted from E:\picture vocabulary\picture vocab.pdf (Words 1–1018)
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
  },
  {
    "id": "pv-201-curtail",
    "sno": 201,
    "word": "Curtail",
    "phonetic": "/ ker-TAYL /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कम करना / कटौती करना / घटाना",
    "englishMeaning": "To reduce or cut short",
    "trick": "'Cut'+'Tail' — कुत्ते की पूँछ (Tail) Cut करके छोटा कर देना यानी कटौती करना।",
    "synonyms": [
      "Reduce",
      "Trim",
      "Cut back"
    ],
    "antonyms": [
      "Extend",
      "Expand",
      "Increase"
    ],
    "example": "The company decided to curtail its travel expenses to save money.",
    "imageUrl": "/picture-vocab/201-curtail.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-202-cynosure",
    "sno": 202,
    "word": "Cynosure",
    "phonetic": "/ SAHY-nuh-shoor /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "आकर्षण का केंद्र",
    "englishMeaning": "A person or thing that is the center of attention",
    "trick": "'Cine'+'Sure' — Cine (सिनेमा) स्टार जहाँ जाए, Sure है सबकी नज़रें उसी पर होंगी।",
    "synonyms": [
      "Center of attention",
      "Focal point",
      "Star"
    ],
    "antonyms": [
      "Outcast",
      "Ignored",
      "Forgotten"
    ],
    "example": "The new CEO was the cynosure of all eyes at the bank's annual gala.",
    "imageUrl": "/picture-vocab/202-cynosure.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-203-dapper",
    "sno": 203,
    "word": "Dapper",
    "phonetic": "/ DAP-er /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "छरहरा / स्मार्ट / बना-ठना",
    "englishMeaning": "Neat and trim in dress and appearance",
    "trick": "'Daftar' — Dapper ≈ दफ़्तर; दफ़्तर जाने के लिए बना-ठना, स्मार्ट तैयार होकर निकलना।",
    "synonyms": [
      "Smart",
      "Spruce",
      "Stylish"
    ],
    "antonyms": [
      "Untidy",
      "Scruffy",
      "Slovenly"
    ],
    "example": "The dapper banker charmed every client at the conference.",
    "imageUrl": "/picture-vocab/203-dapper.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-204-dappled",
    "sno": 204,
    "word": "Dappled",
    "phonetic": "/ DAP-uhld /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "धब्बों वाला / चितकबरा",
    "englishMeaning": "Marked with spots or patches of color",
    "trick": "'Dhabba'+'led' — धब्बों वाला, जैसे चितकबरी गाय।",
    "synonyms": [
      "Spotted",
      "Speckled",
      "Mottled"
    ],
    "antonyms": [
      "Plain",
      "Uniform",
      "Solid"
    ],
    "example": "The dappled sunlight through the trees created a peaceful mood.",
    "imageUrl": "/picture-vocab/204-dappled.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-205-daunt",
    "sno": 205,
    "word": "Daunt",
    "phonetic": "/ DAWNT /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "डराना / हतोत्साहित करना",
    "englishMeaning": "To make someone feel intimidated",
    "trick": "'Daant' — पापा की ज़ोरदार डांट बच्चों को डरा देती है।",
    "synonyms": [
      "Intimidate",
      "Frighten",
      "Discourage"
    ],
    "antonyms": [
      "Encourage",
      "Inspire",
      "Reassure"
    ],
    "example": "Do not let the difficulty of the RBI exam daunt you.",
    "imageUrl": "/picture-vocab/205-daunt.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-206-dearth",
    "sno": 206,
    "word": "Dearth",
    "phonetic": "/ DURTH /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भारी कमी / अभाव",
    "englishMeaning": "A severe scarcity or lack",
    "trick": "'Death' — Death जैसी भारी कमी।",
    "synonyms": [
      "Scarcity",
      "Shortage",
      "Lack"
    ],
    "antonyms": [
      "Abundance",
      "Plenty",
      "Excess"
    ],
    "example": "There is a dearth of skilled banking professionals in rural branches.",
    "imageUrl": "/picture-vocab/206-dearth.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-207-debacle",
    "sno": 207,
    "word": "Debacle",
    "phonetic": "/ dey-BAH-kuhl /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भारी विफलता / पराजय / पतन",
    "englishMeaning": "A sudden and ignominious failure",
    "trick": "'Dabba'+'Gol' — प्रोजेक्ट फेल हो गया और कंपनी का डब्बा गुल हो गया।",
    "synonyms": [
      "Failure",
      "Fiasco",
      "Catastrophe"
    ],
    "antonyms": [
      "Success",
      "Triumph",
      "Victory"
    ],
    "example": "After the product launch debacle, the marketing head resigned.",
    "imageUrl": "/picture-vocab/207-debacle.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-208-debag",
    "sno": 208,
    "word": "Debag",
    "phonetic": "/ dih-BAG /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "पैंट उतारना (जबरदस्ती)",
    "englishMeaning": "To remove someone's trousers by force",
    "trick": "'De'+'Baggy' — किसी की ढीली Baggy पैंट जबरदस्ती De (उतार) देना।",
    "synonyms": [
      "Unpants",
      "Disrobe"
    ],
    "antonyms": [
      "Dress",
      "Clothe"
    ],
    "example": "The school bullies were suspended for trying to debag a junior student.",
    "imageUrl": "/picture-vocab/208-debag.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-209-debase",
    "sno": 209,
    "word": "Debase",
    "phonetic": "/ dih-BAYS /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अवमूल्यन करना / गिराना",
    "englishMeaning": "To lower in quality or value",
    "trick": "'De'+'Base' — Base (नींव) को De (नीचे) करना यानी गिराना।",
    "synonyms": [
      "Degrade",
      "Devalue",
      "Lower"
    ],
    "antonyms": [
      "Elevate",
      "Enhance",
      "Uplift"
    ],
    "example": "Counterfeit currency can debase the value of real money.",
    "imageUrl": "/picture-vocab/209-debase.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-210-debilitate",
    "sno": 210,
    "word": "Debilitate",
    "phonetic": "/ dih-BIL-i-tayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कमज़ोर करना",
    "englishMeaning": "To make someone or something physically weak",
    "trick": "'De'+'Ability' — बीमारी शरीर की Ability कम कर देती है।",
    "synonyms": [
      "Weaken",
      "Enfeeble",
      "Exhaust"
    ],
    "antonyms": [
      "Strengthen",
      "Energize",
      "Invigorate"
    ],
    "example": "The prolonged strike could debilitate the national economy.",
    "imageUrl": "/picture-vocab/210-debilitate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-211-debonair",
    "sno": 211,
    "word": "Debonair",
    "phonetic": "/ deb-uh-NAIR /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "स्मार्ट और सुशील / बांका",
    "englishMeaning": "Confident, stylish, and charming",
    "trick": "'Dev'+'Air' — Dev Anand जैसा Air (अंदाज़) — स्टाइलिश, आत्मविश्वासी और चार्मिंग।",
    "synonyms": [
      "Suave",
      "Charming",
      "Elegant"
    ],
    "antonyms": [
      "Awkward",
      "Clumsy",
      "Uncouth"
    ],
    "example": "The debonair host welcomed every guest at the bank's gala dinner.",
    "imageUrl": "/picture-vocab/211-debonair.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-212-debunk",
    "sno": 212,
    "word": "Debunk",
    "phonetic": "/ dee-BUHNGK /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "पोल खोलना / झूठा साबित करना",
    "englishMeaning": "To expose a belief or claim as false",
    "trick": "'De'+'Bunk' — Bunk (बकवास) को De (हटाना) यानी झूठ पकड़ना।",
    "synonyms": [
      "Expose",
      "Disprove",
      "Refute"
    ],
    "antonyms": [
      "Prove",
      "Support",
      "Validate"
    ],
    "example": "The RBI debunked rumors about the closure of a private bank.",
    "imageUrl": "/picture-vocab/212-debunk.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-213-decamp",
    "sno": 213,
    "word": "Decamp",
    "phonetic": "/ dih-KAMP /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "तुरंत भाग जाना",
    "englishMeaning": "To leave suddenly, often secretly",
    "trick": "'De'+'Camp' — Camp से De (दूर) भाग जाना।",
    "synonyms": [
      "Flee",
      "Abscond",
      "Depart"
    ],
    "antonyms": [
      "Stay",
      "Remain",
      "Arrive"
    ],
    "example": "The fraudster decamped with the investors' money overnight.",
    "imageUrl": "/picture-vocab/213-decamp.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-214-decant",
    "sno": 214,
    "word": "Decant",
    "phonetic": "/ dih-KANT /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "दूसरे बर्तन में उड़ेलना",
    "englishMeaning": "To pour liquid from one container to another",
    "trick": "'De'+'Can' — Can से De (दूसरे बर्तन) में धीरे से डालना।",
    "synonyms": [
      "Pour",
      "Transfer",
      "Decanter"
    ],
    "antonyms": [
      "Keep",
      "Retain",
      "Hold"
    ],
    "example": "The waiter decanted the aged red wine before serving.",
    "imageUrl": "/picture-vocab/214-decant.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-215-decimate",
    "sno": 215,
    "word": "Decimate",
    "phonetic": "/ DES-uh-mayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बड़े पैमाने पर नष्ट करना",
    "englishMeaning": "To destroy a large portion of something",
    "trick": "'Desh'+'Mita' — Desi-mate ≈ देश मिटा दे; ऐसा तूफान जो देश का बड़ा हिस्सा मिटा दे।",
    "synonyms": [
      "Devastate",
      "Wipe out",
      "Ravage"
    ],
    "antonyms": [
      "Preserve",
      "Protect",
      "Save"
    ],
    "example": "The recession decimated the small business sector across the country.",
    "imageUrl": "/picture-vocab/215-decimate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-216-decipher",
    "sno": 216,
    "word": "Decipher",
    "phonetic": "/ dih-SAHY-fer /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अर्थ निकालना / समझना",
    "englishMeaning": "To decode or understand something difficult",
    "trick": "'De'+'Cipher' — कोड (Cipher) को De (हटाना) करना यानी अर्थ निकालना।",
    "synonyms": [
      "Decode",
      "Interpret",
      "Solve"
    ],
    "antonyms": [
      "Encode",
      "Obscure",
      "Confuse"
    ],
    "example": "It is difficult to decipher the doctor's handwriting.",
    "imageUrl": "/picture-vocab/216-decipher.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-217-decorous",
    "sno": 217,
    "word": "Decorous",
    "phonetic": "/ DEK-er-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शालीन / मर्यादित / सभ्य",
    "englishMeaning": "Polite, proper, and respectful behavior",
    "trick": "'Decor' — जैसे घर का Decor सलीकेदार होता है, वैसे ही सलीकेदार और शालीन व्यवहार।",
    "synonyms": [
      "Proper",
      "Polite",
      "Seemly"
    ],
    "antonyms": [
      "Improper",
      "Rude",
      "Indecorous"
    ],
    "example": "Bank officers are expected to maintain decorous behavior with customers.",
    "imageUrl": "/picture-vocab/217-decorous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-218-decoy",
    "sno": 218,
    "word": "Decoy",
    "phonetic": "/ DEE-koi /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "चारा / धोखे का जाल",
    "englishMeaning": "A fake object used to lure someone into a trap",
    "trick": "'Dekho'+'Koi' — 'देखो कोई!' कहकर जाल में फँसाना।",
    "synonyms": [
      "Lure",
      "Bait",
      "Trap"
    ],
    "antonyms": [
      "Genuine",
      "Authentic",
      "Real"
    ],
    "example": "The police used a decoy car to catch the ATM thieves.",
    "imageUrl": "/picture-vocab/218-decoy.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-219-decrepit",
    "sno": 219,
    "word": "Decrepit",
    "phonetic": "/ dih-KREP-it /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "जर्जर / टूटा-फूटा",
    "englishMeaning": "Worn out and ruined by age",
    "trick": "'Crack'+'Pit' — दीवार में Crack, फर्श में Pit (गड्ढा) — पुराना जर्जर मकान।",
    "synonyms": [
      "Dilapidated",
      "Rickety",
      "Feeble"
    ],
    "antonyms": [
      "Sturdy",
      "Robust",
      "New"
    ],
    "example": "The decrepit bank building was finally demolished for renovation.",
    "imageUrl": "/picture-vocab/219-decrepit.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-220-deface",
    "sno": 220,
    "word": "Deface",
    "phonetic": "/ dih-FAYS /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बिगाड़ना / क्षति पहुँचाना",
    "englishMeaning": "To spoil the surface or appearance of something",
    "trick": "'De'+'Face' — Face (चेहरा) बिगाड़ देना।",
    "synonyms": [
      "Damage",
      "Mar"
    ],
    "antonyms": [
      "Beautify",
      "Preserve",
      "Restore"
    ],
    "example": "Vandals defaced the historic bank building with spray paint.",
    "imageUrl": "/picture-vocab/220-deface.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-221-defame",
    "sno": 221,
    "word": "Defame",
    "phonetic": "/ dih-FAYM /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बदनाम करना",
    "englishMeaning": "To damage someone's reputation",
    "trick": "'De'+'Fame' — Fame (प्रसिद्धि) को De (खत्म) कर देना।",
    "synonyms": [
      "Slander",
      "Libel",
      "Malign"
    ],
    "antonyms": [
      "Praise",
      "Honor",
      "Glorify"
    ],
    "example": "The journalist was sued for trying to defame the bank's chairman.",
    "imageUrl": "/picture-vocab/221-defame.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-222-defenestrate",
    "sno": 222,
    "word": "Defenestrate",
    "phonetic": "/ dee-FEN-uh-strayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "खिड़की से बाहर फेंकना",
    "englishMeaning": "To throw someone or something out of a window",
    "trick": "'De Fenk'+'Straight' — 'दे फेंक! Straight खिड़की से बाहर!'",
    "synonyms": [
      "Eject",
      "Expel",
      "Throw out"
    ],
    "antonyms": [
      "Welcome",
      "Admit",
      "Include"
    ],
    "example": "The angry shareholders threatened to defenestrate the entire board.",
    "imageUrl": "/picture-vocab/222-defenestrate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-223-defer",
    "sno": 223,
    "word": "Defer",
    "phonetic": "/ dih-FUR /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "टालना / स्थगित करना",
    "englishMeaning": "To postpone or delay",
    "trick": "'Der'+'Phir' — आज देर हो गई ये मीटिंग फिर कभी करेंगे कहकर काम आगे के लिए टाल देना।",
    "synonyms": [
      "Postpone",
      "Delay",
      "Suspend"
    ],
    "antonyms": [
      "Advance",
      "Expedite",
      "Hasten"
    ],
    "example": "The bank agreed to defer his EMI payments for three months.",
    "imageUrl": "/picture-vocab/223-defer.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-224-deference",
    "sno": 224,
    "word": "Deference",
    "phonetic": "/ DEF-er-uhns /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "सम्मान / आदर",
    "englishMeaning": "Respectful submission or yielding to another",
    "trick": "'Reference' — बड़े व्यक्ति का Reference देना यानी सम्मान देना।",
    "synonyms": [
      "Respect",
      "Regard",
      "Reverence"
    ],
    "antonyms": [
      "Disrespect",
      "Insolence",
      "Contempt"
    ],
    "example": "He stood up out of deference when the chairman entered the room.",
    "imageUrl": "/picture-vocab/224-deference.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-225-defile",
    "sno": 225,
    "word": "Defile",
    "phonetic": "/ dih-FAHYL /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अपवित्र करना",
    "englishMeaning": "To desecrate or make dirty",
    "trick": "'Dee Phaila' — गंदगी दी फैला = अपवित्र करना।",
    "synonyms": [
      "Pollute",
      "Contaminate",
      "Violate"
    ],
    "antonyms": [
      "Purify",
      "Cleanse",
      "Sanctify"
    ],
    "example": "Vandals tried to defile the temple donation box during the festival.",
    "imageUrl": "/picture-vocab/225-defile.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-226-deflation",
    "sno": 226,
    "word": "Deflation",
    "phonetic": "/ de-FLAY-shun /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अवस्फीति / मंदी (कीमतों में गिरावट)",
    "englishMeaning": "A general fall in prices; increase in money's value",
    "trick": "'De'+'Inflate' — फूला हुआ गुब्बारा पिचकना यानी बाज़ार में पैसों और कीमतों का घट जाना।",
    "synonyms": [
      "Price drop",
      "Contraction",
      "Decline"
    ],
    "antonyms": [
      "Inflation",
      "Expansion",
      "Growth"
    ],
    "example": "Prolonged deflation can damage the economy just as much as hyperinflation.",
    "imageUrl": "/picture-vocab/226-deflation.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-227-deflect",
    "sno": 227,
    "word": "Deflect",
    "phonetic": "/ dih-FLEKT /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "मोड़ना / भटकाना",
    "englishMeaning": "To turn aside or cause to change direction",
    "trick": "'De'+'Reflect' — Reflect करने वाली चीज़ को De (दूसरी तरफ) मोड़ना।",
    "synonyms": [
      "Divert",
      "Avert",
      "Sidetrack"
    ],
    "antonyms": [
      "Focus",
      "Direct",
      "Concentrate"
    ],
    "example": "The spokesperson tried to deflect questions about the audit failures.",
    "imageUrl": "/picture-vocab/227-deflect.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-228-defraud",
    "sno": 228,
    "word": "Defraud",
    "phonetic": "/ dih-FRAWD /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "ठगना / धोखा देना",
    "englishMeaning": "To cheat someone out of money or rights",
    "trick": "'De'+'Fraud' — पूरी Fraud (धोखाधड़ी) से De (लूट) लेना।",
    "synonyms": [
      "Swindle",
      "Cheat",
      "Bilk"
    ],
    "antonyms": [
      "Reimburse",
      "Restore",
      "Compensate"
    ],
    "example": "The fake investment scheme defrauded thousands of poor families.",
    "imageUrl": "/picture-vocab/228-defraud.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-229-defray",
    "sno": 229,
    "word": "Defray",
    "phonetic": "/ dih-FRAY /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "खर्च वहन करना",
    "englishMeaning": "To pay a portion of the cost",
    "trick": "'De'+'Free' — खर्च De (दे) दिया, Trip Free!",
    "synonyms": [
      "Cover",
      "Bear",
      "Fund"
    ],
    "antonyms": [
      "Charge",
      "Bill",
      "Demand"
    ],
    "example": "The company agreed to defray the travel expenses of the recruits.",
    "imageUrl": "/picture-vocab/229-defray.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-230-deft",
    "sno": 230,
    "word": "Deft",
    "phonetic": "/ DEFT /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कुशल / निपुण",
    "englishMeaning": "Neatly skillful and quick in movement",
    "trick": "'Deaf' — भले Deaf है लेकिन मशीन सुधारने में बहुत कुशल है।",
    "synonyms": [
      "Skillful",
      "Nimble",
      "Adept"
    ],
    "antonyms": [
      "Clumsy",
      "Awkward",
      "Inept"
    ],
    "example": "The politician handled the controversial questions with deft answers.",
    "imageUrl": "/picture-vocab/230-deft.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-231-defunct",
    "sno": 231,
    "word": "Defunct",
    "phonetic": "/ dih-FUHNGKT /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बंद हो चुका / अप्रचलित / मृतप्राय",
    "englishMeaning": "No longer existing or functioning",
    "trick": "'De'+'Function' — जिस मशीन या कंपनी ने Function (काम) करना बंद कर दिया हो।",
    "synonyms": [
      "Extinct",
      "Obsolete",
      "Dead"
    ],
    "antonyms": [
      "Active",
      "Functional",
      "Operating"
    ],
    "example": "Thousand-rupee notes became defunct after the 2016 demonetization.",
    "imageUrl": "/picture-vocab/231-defunct.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-232-delectable",
    "sno": 232,
    "word": "Delectable",
    "phonetic": "/ dih-LEK-tuh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "स्वादिष्ट / सुहावना",
    "englishMeaning": "Extremely delicious or delightful",
    "trick": "'Dil'+'Chahta' — जिसे देखते ही दिल खाने को ललचाए वो बहुत स्वादिष्ट है।",
    "synonyms": [
      "Delicious",
      "Scrumptious",
      "Delightful"
    ],
    "antonyms": [
      "Disgusting",
      "Repulsive",
      "Unappetizing"
    ],
    "example": "The bakery next to our branch sells delectable pastries.",
    "imageUrl": "/picture-vocab/232-delectable.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-233-delectation",
    "sno": 233,
    "word": "Delectation",
    "phonetic": "/ dee-lek-TAY-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "आनंद / खुशी",
    "englishMeaning": "Great pleasure and enjoyment",
    "trick": "'Delight'+'ation' — Delight (खुशी) देने वाला आनंद।",
    "synonyms": [
      "Delight",
      "Enjoyment",
      "Pleasure"
    ],
    "antonyms": [
      "Sorrow",
      "Pain",
      "Displeasure"
    ],
    "example": "The chef prepared the dish with great care for the guests' delectation.",
    "imageUrl": "/picture-vocab/233-delectation.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-234-delineate",
    "sno": 234,
    "word": "Delineate",
    "phonetic": "/ dih-LIN-ee-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "वर्णन करना / रूपरेखा",
    "englishMeaning": "To describe or outline precisely",
    "trick": "'Line' — चारों तरफ Line खींच कर विस्तार से वर्णन करना।",
    "synonyms": [
      "Outline",
      "Describe",
      "Depict"
    ],
    "antonyms": [
      "Confuse",
      "Obscure",
      "Blur"
    ],
    "example": "The manager asked him to delineate the new marketing strategy.",
    "imageUrl": "/picture-vocab/234-delineate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-235-deliquesce",
    "sno": 235,
    "word": "Deliquesce",
    "phonetic": "/ del-i-KWES /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "नमी सोखकर पिघल जाना",
    "englishMeaning": "To dissolve by absorbing moisture",
    "trick": "'De' + 'Liquesce' (Liquid) — नमी सोखकर पिघल जाना।",
    "synonyms": [
      "Melt",
      "Dissolve"
    ],
    "antonyms": [
      "Solidify",
      "Freeze"
    ],
    "example": "The old manuscript began to deliquesce in the damp basement.",
    "imageUrl": "/picture-vocab/235-deliquesce.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-236-demagogue",
    "sno": 236,
    "word": "Demagogue",
    "phonetic": "/ DEM-uh-gog /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भड़काऊ नेता / जनोत्तेजक नेता",
    "englishMeaning": "A political leader who gains support by appealing to emotions and prejudices",
    "trick": "'Dimag'+'Aag' — ऐसा नेता जो लोगों के दिमाग में भावनाओं की आग भड़का कर वोट बटोरे।",
    "synonyms": [
      "Agitator",
      "Firebrand",
      "Rabble-rouser"
    ],
    "antonyms": [
      "Statesman",
      "Leader",
      "Unifier"
    ],
    "example": "A true statesman thinks of the economy, while a demagogue only plays with emotions.",
    "imageUrl": "/picture-vocab/236-demagogue.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-237-demure",
    "sno": 237,
    "word": "Demure",
    "phonetic": "/ dih-MYOOR /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शर्मीला / संकोची",
    "englishMeaning": "Shy, modest, and reserved",
    "trick": "'De' (नीचे) + 'Mure' (मोड़) — नज़रें नीचे मोड़ना।",
    "synonyms": [
      "Modest",
      "Shy",
      "Reserved"
    ],
    "antonyms": [
      "Bold",
      "Brazen",
      "Forward"
    ],
    "example": "Despite being a famous actress, she has a very demure personality.",
    "imageUrl": "/picture-vocab/237-demure.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-238-denigrate",
    "sno": 238,
    "word": "Denigrate",
    "phonetic": "/ DEN-i-grayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बदनाम करना / नीचा दिखाना",
    "englishMeaning": "To criticize unfairly; to disparage",
    "trick": "'Down'+'Grade' — किसी की इमेज या काम का Grade जानबूझकर Down करना यानी बदनाम करना।",
    "synonyms": [
      "Belittle",
      "Disparage",
      "Defame"
    ],
    "antonyms": [
      "Praise",
      "Honor",
      "Exalt"
    ],
    "example": "You should not denigrate your competitors to sell your own product.",
    "imageUrl": "/picture-vocab/238-denigrate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-239-denouement",
    "sno": 239,
    "word": "Denouement",
    "phonetic": "/ dey-noo-MAHN /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अंत / अंतिम परिणाम / समाप्ति",
    "englishMeaning": "The final resolution of a story or sequence",
    "trick": "'The'+'End'+'Moment' — किसी फिल्म या नाटक का सबसे आखिरी (अंतिम परिणाम वाला) मोमेंट।",
    "synonyms": [
      "Conclusion",
      "Resolution",
      "Finale"
    ],
    "antonyms": [
      "Beginning",
      "Opening",
      "Start"
    ],
    "example": "The merger negotiations reached a happy denouement late last night.",
    "imageUrl": "/picture-vocab/239-denouement.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-240-deprecate",
    "sno": 240,
    "word": "Deprecate",
    "phonetic": "/ DEP-ri-kayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "निंदा करना / विरोध करना",
    "englishMeaning": "To express strong disapproval",
    "trick": "'Appreciate' का उल्टा — निंदा करना।",
    "synonyms": [
      "Condemn",
      "Disapprove",
      "Deplore"
    ],
    "antonyms": [
      "Approve",
      "Praise",
      "Endorse"
    ],
    "example": "The new policy was heavily deprecated by the labor unions.",
    "imageUrl": "/picture-vocab/240-deprecate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-241-deride",
    "sno": 241,
    "word": "Deride",
    "phonetic": "/ dih-RAHYD /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "मज़ाक उड़ाना",
    "englishMeaning": "To mock or laugh at contemptuously",
    "trick": "'Ride' — खराब Ride करोगे तो पीछे बैठे दोस्त मज़ाक उड़ाएंगे।",
    "synonyms": [
      "Mock",
      "Ridicule",
      "Scoff"
    ],
    "antonyms": [
      "Praise",
      "Respect",
      "Admire"
    ],
    "example": "It is unprofessional to deride the ideas of your junior colleagues.",
    "imageUrl": "/picture-vocab/241-deride.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-242-derivative",
    "sno": 242,
    "word": "Derivative",
    "phonetic": "/ di-RIV-uh-tiv /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "व्युत्पन्न / मूल नहीं",
    "englishMeaning": "Imitative of other work; not original",
    "trick": "'Derive' — किसी चीज़ से Derive (निकला हुआ) लेकिन नया नहीं।",
    "synonyms": [
      "Imitative",
      "Unoriginal",
      "Copied"
    ],
    "antonyms": [
      "Innovative",
      "Novel"
    ],
    "example": "Critics dismissed the film as a derivative work with no fresh ideas.",
    "imageUrl": "/picture-vocab/242-derivative.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-243-derogatory",
    "sno": 243,
    "word": "Derogatory",
    "phonetic": "/ dih-ROG-uh-tawr-ee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अपमानजनक",
    "englishMeaning": "Showing a critical or disrespectful attitude",
    "trick": "'Dhero Gaali' — ढेरों गालियाँ देना = अपमानजनक बातें करना।",
    "synonyms": [
      "Disparaging",
      "Insulting",
      "Offensive"
    ],
    "antonyms": [
      "Complimentary",
      "Respectful",
      "Flattering"
    ],
    "example": "Making derogatory comments about competitors is against company policy.",
    "imageUrl": "/picture-vocab/243-derogatory.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-244-desiccate",
    "sno": 244,
    "word": "Desiccate",
    "phonetic": "/ DES-i-kayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "सुखाना / नमी निकाल देना",
    "englishMeaning": "To remove moisture from; to dry out completely",
    "trick": "'Desi'+'Cake' — देसी धूप में रख-रख कर नारियल को पूरा सुखा दिया।",
    "synonyms": [
      "Dry",
      "Dehydrate",
      "Parch"
    ],
    "antonyms": [
      "Moisten",
      "Hydrate",
      "Wet"
    ],
    "example": "Severe drought can desiccate thousands of acres of fertile farmland.",
    "imageUrl": "/picture-vocab/244-desiccate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-245-desideratum",
    "sno": 245,
    "word": "Desideratum",
    "phonetic": "/ di-sid-uh-RAY-tuhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "आवश्यक वस्तु / इच्छित वस्तु",
    "englishMeaning": "Something desired or needed",
    "trick": "'Desire'+'Item' — सबसे ज़रूरी चाहत वाली चीज़।",
    "synonyms": [
      "Necessity",
      "Requirement"
    ],
    "antonyms": [
      "Surplus",
      "Luxury"
    ],
    "example": "Clean drinking water is the primary desideratum for the village.",
    "imageUrl": "/picture-vocab/245-desideratum.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-246-despondent",
    "sno": 246,
    "word": "Despondent",
    "phonetic": "/ dih-SPON-duhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "निराश / हताश / मायूस",
    "englishMeaning": "In low spirits from loss of hope",
    "trick": "'Desh'+'Pond' — गाँव का तालाब सूख गया तो सारे किसान निराश और हताश होकर बैठ गए।",
    "synonyms": [
      "Hopeless",
      "Dejected",
      "Disheartened"
    ],
    "antonyms": [
      "Hopeful",
      "Optimistic",
      "Cheerful"
    ],
    "example": "Do not feel despondent if you fail in your first attempt; keep trying.",
    "imageUrl": "/picture-vocab/246-despondent.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-247-despot",
    "sno": 247,
    "word": "Despot",
    "phonetic": "/ DES-puht /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "तानाशाह / निरंकुश",
    "englishMeaning": "A ruler with absolute power who uses it oppressively",
    "trick": "'Desh'+'Pati' — जो खुद को पूरे देश का पति (मालिक) समझे और मनमानी करे।",
    "synonyms": [
      "Tyrant",
      "Dictator",
      "Autocrat"
    ],
    "antonyms": [
      "Democrat",
      "Republican",
      "Liberator"
    ],
    "example": "The branch manager ruled like a despot, ignoring all feedback.",
    "imageUrl": "/picture-vocab/247-despot.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-248-desultory",
    "sno": 248,
    "word": "Desultory",
    "phonetic": "/ DES-uhl-tawr-ee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "असंगत / बिना योजना",
    "englishMeaning": "Lacking a plan, purpose, or enthusiasm",
    "trick": "'De'+'Result' — बिना टारगेट के असंगत काम करोगे तो Result नहीं मिलेगा।",
    "synonyms": [
      "Random",
      "Aimless",
      "Haphazard"
    ],
    "antonyms": [
      "Systematic",
      "Methodical",
      "Purposeful"
    ],
    "example": "The police made a desultory attempt to find the missing files.",
    "imageUrl": "/picture-vocab/248-desultory.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-249-deteriorate",
    "sno": 249,
    "word": "Deteriorate",
    "phonetic": "/ dih-TEER-ee-uh-rayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "खराब होना",
    "englishMeaning": "To become progressively worse",
    "trick": "'Terror'+'Rate' — टेरर का रेट बढ़ने से हालात खराब होते हैं।",
    "synonyms": [
      "Worsen",
      "Decline",
      "Degenerate"
    ],
    "antonyms": [
      "Improve",
      "Enhance",
      "Recover"
    ],
    "example": "The asset quality of the bank began to deteriorate quickly.",
    "imageUrl": "/picture-vocab/249-deteriorate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-250-deterrent",
    "sno": 250,
    "word": "Deterrent",
    "phonetic": "/ dih-TUR-uhnt /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "रोकने वाला / निवारक",
    "englishMeaning": "Something that discourages an action",
    "trick": "'Darr'+'Rent' — इतना ऊँचा Rent देखकर लोग डर कर रुक जाते हैं = रोकने वाली चीज़।",
    "synonyms": [
      "Discouragement",
      "Check",
      "Hindrance"
    ],
    "antonyms": [
      "Incentive",
      "Encouragement",
      "Motivation"
    ],
    "example": "High penalty fees act as a strong deterrent against late credit card payments.",
    "imageUrl": "/picture-vocab/250-deterrent.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-251-deviate",
    "sno": 251,
    "word": "Deviate",
    "phonetic": "/ DEE-vee-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "भटकना / हट जाना / अलग होना",
    "englishMeaning": "To move away from an established course or standard",
    "trick": "'De'+'Via' — तय Via (रास्ते) से हटकर De (दूर) चला गया।",
    "synonyms": [
      "Diverge",
      "Stray",
      "Depart"
    ],
    "antonyms": [
      "Conform",
      "Follow",
      "Adhere"
    ],
    "example": "The committee did not deviate from the RBI's monetary policy framework.",
    "imageUrl": "/picture-vocab/251-deviate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-252-devious",
    "sno": 252,
    "word": "Devious",
    "phonetic": "/ DEE-vee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चालाक / कपटी",
    "englishMeaning": "Showing a skillful, dishonest way of achieving something",
    "trick": "'De'+'Via' — सीधे Via (रास्ते) से हटकर चालाकी से जाना।",
    "synonyms": [
      "Cunning",
      "Sneaky",
      "Crafty"
    ],
    "antonyms": [
      "Honest",
      "Direct",
      "Straightforward"
    ],
    "example": "The fraudster used a devious scheme to lure investors into a trap.",
    "imageUrl": "/picture-vocab/252-devious.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-253-diaphanous",
    "sno": 253,
    "word": "Diaphanous",
    "phonetic": "/ dahy-AF-uh-nuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पारदर्शी / हल्का",
    "englishMeaning": "Light, delicate and translucent",
    "trick": "'Diya'+'Fanoos' — दिये के फ़ानूस का पतला काँच, जिसमें से रोशनी आर-पार दिखे।",
    "synonyms": [
      "Sheer",
      "Transparent"
    ],
    "antonyms": [
      "Opaque",
      "Thick"
    ],
    "example": "She wore a diaphanous scarf that caught the sunlight.",
    "imageUrl": "/picture-vocab/253-diaphanous.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-254-diatribe",
    "sno": 254,
    "word": "Diatribe",
    "phonetic": "/ DAHY-uh-trahyb /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "कड़ी निंदा / तीखा भाषण या हमला",
    "englishMeaning": "A bitter, abusive criticism",
    "trick": "'Daya'+'Tribe' — बिना किसी Daya (दया) के किसी पर शब्दों से तीखा प्रहार और कड़ी निंदा करना।",
    "synonyms": [
      "Tirade",
      "Harangue",
      "Philippic"
    ],
    "antonyms": [
      "Praise",
      "Tribute",
      "Eulogy"
    ],
    "example": "The union leader launched a long diatribe against the new pension rules.",
    "imageUrl": "/picture-vocab/254-diatribe.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-255-dichotomy",
    "sno": 255,
    "word": "Dichotomy",
    "phonetic": "/ dahy-KOT-uh-mee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दो भागों में विभाजन / विरोधाभास",
    "englishMeaning": "A division into two sharply contrasting parts",
    "trick": "'Do'+'Cut' — किसी चीज़ को Cut करके दो बिल्कुल अलग और विपरीत भागों में बाँट देना।",
    "synonyms": [
      "Division",
      "Split",
      "Contrast"
    ],
    "antonyms": [
      "Unity",
      "Harmony",
      "Agreement"
    ],
    "example": "There is a sharp dichotomy between the booming stock market and slow job growth.",
    "imageUrl": "/picture-vocab/255-dichotomy.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-256-dictum",
    "sno": 256,
    "word": "Dictum",
    "phonetic": "/ DIK-tuhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "आधिकारिक कथन / निर्णय",
    "englishMeaning": "An authoritative statement or pronouncement",
    "trick": "'Dictate'+'Tum' — बॉस Dictate करता है: 'Tum यही करोगे!' = आधिकारिक कथन।",
    "synonyms": [
      "Pronouncement",
      "Declaration",
      "Edict"
    ],
    "antonyms": [
      "Question",
      "Doubt",
      "Suggestion"
    ],
    "example": "The dictum 'customer is king' is followed by every successful bank.",
    "imageUrl": "/picture-vocab/256-dictum.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-257-diffident",
    "sno": 257,
    "word": "Diffident",
    "phonetic": "/ DIF-i-duhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "संकोची / झिझकने वाला",
    "englishMeaning": "Lacking self-confidence; shy",
    "trick": "'Diff'+'Confident' — Confident से Different (उल्टा) = आत्मविश्वास की कमी, संकोची।",
    "synonyms": [
      "Shy",
      "Timid",
      "Hesitant"
    ],
    "antonyms": [
      "Confident",
      "Bold",
      "Assertive"
    ],
    "example": "He was too diffident to express his opinion in the meeting.",
    "imageUrl": "/picture-vocab/257-diffident.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-258-diffuse",
    "sno": 258,
    "word": "Diffuse",
    "phonetic": "/ dih-FYOOZ /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "फैलाना / बिखेरना / तनाव कम करना",
    "englishMeaning": "To spread over a wide area or to reduce tension",
    "trick": "'Fuse' — बल्ब से रोशनी चारों तरफ फैलती है या बम का फ्यूज़ निकाल कर तनाव कम किया जाता है।",
    "synonyms": [
      "Spread",
      "Disperse",
      "Disseminate"
    ],
    "antonyms": [
      "Concentrate",
      "Gather",
      "Focus"
    ],
    "example": "New branches were opened to diffuse banking services across remote villages.",
    "imageUrl": "/picture-vocab/258-diffuse.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-259-digression",
    "sno": 259,
    "word": "Digression",
    "phonetic": "/ di-GRESH-uhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "विषयांतर / भटकाव",
    "englishMeaning": "A temporary departure from the main subject",
    "trick": "'Di'+'Progress' — Progress से हटकर किसी और तरफ भटकना।",
    "synonyms": [
      "Deviation",
      "Departure",
      "Excursion"
    ],
    "antonyms": [
      "Focus",
      "Continuity",
      "Convergence"
    ],
    "example": "The speaker's constant digressions made the lecture hard to follow.",
    "imageUrl": "/picture-vocab/259-digression.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-260-dilapidated",
    "sno": 260,
    "word": "Dilapidated",
    "phonetic": "/ dih-LAP-i-day-tid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "टूटा-फूटा / जर्जर",
    "englishMeaning": "In a state of disrepair or ruin",
    "trick": "'Dil pe Peeda' — टूटा-फूटा पुश्तैनी घर देखकर दिल पे पीड़ा होती है।",
    "synonyms": [
      "Ruined",
      "Decayed",
      "Ramshackle"
    ],
    "antonyms": [
      "Pristine",
      "Well-maintained",
      "Sturdy"
    ],
    "example": "The bank branch was shifted because the old building was dilapidated.",
    "imageUrl": "/picture-vocab/260-dilapidated.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-261-dilettante",
    "sno": 261,
    "word": "Dilettante",
    "phonetic": "/ DIL-i-tahnt /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "शौकिया / अधकचरा जानकार",
    "englishMeaning": "A person who takes up an activity as a hobby but without serious commitment",
    "trick": "'Dil' + 'Tante' — दिल से सिर्फ शौकिया तौर पर कुछ करने वाला।",
    "synonyms": [
      "Amateur",
      "Dabbler",
      "Non-professional"
    ],
    "antonyms": [
      "Professional",
      "Expert",
      "Specialist"
    ],
    "example": "He was dismissed as a dilettante who had no deep knowledge of finance.",
    "imageUrl": "/picture-vocab/261-dilettante.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-262-diligent",
    "sno": 262,
    "word": "Diligent",
    "phonetic": "/ DIL-i-juhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मेहनती / परिश्रमी",
    "englishMeaning": "Showing care and effort in work",
    "trick": "'Dilli'+'Gent' — दिल्ली के लोग काम में बहुत मेहनती होते हैं।",
    "synonyms": [
      "Hardworking",
      "Industrious",
      "Assiduous"
    ],
    "antonyms": [
      "Lazy",
      "Negligent",
      "Indolent"
    ],
    "example": "You need to be highly diligent to clear the SBI PO mains.",
    "imageUrl": "/picture-vocab/262-diligent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-263-dirge",
    "sno": 263,
    "word": "Dirge",
    "phonetic": "/ DURJ /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "शोक गीत / मातम का गीत",
    "englishMeaning": "A mournful song for the dead",
    "trick": "'Dard'+'Geet' — दर्द से भरा हुआ शोक गीत जो किसी की मृत्यु पर गाया जाता है।",
    "synonyms": [
      "Lament",
      "Elegy",
      "Requiem"
    ],
    "antonyms": [
      "Anthem",
      "Jubilee",
      "Celebration"
    ],
    "example": "Critics wrote that the high tax rate would sing a dirge for small startups.",
    "imageUrl": "/picture-vocab/263-dirge.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-264-disabuse",
    "sno": 264,
    "word": "Disabuse",
    "phonetic": "/ dis-uh-BYOOZ /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "भ्रम दूर करना",
    "englishMeaning": "To free someone from a mistaken belief",
    "trick": "'This'+'Ab Use' — 'This (गलत बात) अब Use मत करो' — किसी का भ्रम दूर करना।",
    "synonyms": [
      "Enlighten",
      "Correct",
      "Undeceive"
    ],
    "antonyms": [
      "Deceive",
      "Mislead",
      "Confuse"
    ],
    "example": "The RBI clarification disabused investors of the fear of a bank run.",
    "imageUrl": "/picture-vocab/264-disabuse.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-265-discerning",
    "sno": 265,
    "word": "Discerning",
    "phonetic": "/ dih-SUR-ning /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "विवेकी / समझदार / पारखी",
    "englishMeaning": "Having or showing good judgment",
    "trick": "'Dis'+'Scanning' — जो बात को Scanning की तरह ध्यान से देखे वो विवेकी है।",
    "synonyms": [
      "Perceptive",
      "Insightful",
      "Astute"
    ],
    "antonyms": [
      "Obtuse",
      "Unperceptive",
      "Ignorant"
    ],
    "example": "A discerning investor always reads the offer document carefully.",
    "imageUrl": "/picture-vocab/265-discerning.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-266-discombobulate",
    "sno": 266,
    "word": "Discombobulate",
    "phonetic": "/ dis-kuhm-BOB-yuh-layt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "घबरा देना / उलझा देना",
    "englishMeaning": "To confuse or disconcert",
    "trick": "'Disco' (डिस्को) + 'Bob' + 'Late' — डिस्को में लेट होकर इतना डांस किया कि दिमाग ही उलझ गया (घबरा गया)।",
    "synonyms": [
      "Confuse",
      "Bewilder",
      "Upset"
    ],
    "antonyms": [
      "Clarify",
      "Enlighten",
      "Calm"
    ],
    "example": "The unexpected audit discombobulated the branch manager.",
    "imageUrl": "/picture-vocab/266-discombobulate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-267-discordant",
    "sno": 267,
    "word": "Discordant",
    "phonetic": "/ dis-KAWR-duhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बेमेल / असंगत / बेसुरा",
    "englishMeaning": "Disagreeing or not in harmony",
    "trick": "'Disco'+'Dance' — डिस्को में बिना ताल-मेल के डांस करना बेमेल है।",
    "synonyms": [
      "Inharmonious",
      "Conflicting",
      "Jarring"
    ],
    "antonyms": [
      "Harmonious",
      "Melodious",
      "Consistent"
    ],
    "example": "There were a few discordant voices in the board meeting regarding the merger.",
    "imageUrl": "/picture-vocab/267-discordant.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-268-discrepancy",
    "sno": 268,
    "word": "Discrepancy",
    "phonetic": "/ dih-SKREP-uhn-see /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अंतर / विसंगति",
    "englishMeaning": "A difference between things that should be the same",
    "trick": "'Disk'+'Pan' — डिस्क और पैन के आकार में अंतर है।",
    "synonyms": [
      "Difference",
      "Inconsistency",
      "Mismatch"
    ],
    "antonyms": [
      "Agreement",
      "Consistency",
      "Match"
    ],
    "example": "The auditor found a huge discrepancy in the accounts.",
    "imageUrl": "/picture-vocab/268-discrepancy.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-269-disenfranchise",
    "sno": 269,
    "word": "Disenfranchise",
    "phonetic": "/ dis-en-FRAN-chahyz /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अधिकार छीनना (विशेषकर वोट का)",
    "englishMeaning": "To deprive someone of a right or privilege",
    "trick": "'Dis'+'Franchise' — किसी से Franchise (वोट देने का अधिकार) छीन लेना।",
    "synonyms": [
      "Deprive",
      "Disqualify",
      "Disempower"
    ],
    "antonyms": [
      "Enfranchise",
      "Empower",
      "Enable"
    ],
    "example": "Lack of digital access can disenfranchise poor citizens from government schemes.",
    "imageUrl": "/picture-vocab/269-disenfranchise.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-270-disingenuous",
    "sno": 270,
    "word": "Disingenuous",
    "phonetic": "/ dis-in-JEN-yoo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कपटी / बेईमान / दिखावटी भोलापन",
    "englishMeaning": "Not candid or sincere; pretending to be innocent",
    "trick": "'Dis'+'Genuine' — जो इंसान अंदर से Genuine (सच्चा) न हो बल्कि कपटी और नाटक करने वाला हो।",
    "synonyms": [
      "Insincere",
      "Deceitful",
      "Hypocritical"
    ],
    "antonyms": [
      "Sincere",
      "Honest",
      "Candid"
    ],
    "example": "It was disingenuous of the broker to claim he knew nothing about the hidden fees.",
    "imageUrl": "/picture-vocab/270-disingenuous.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-271-dismal",
    "sno": 271,
    "word": "Dismal",
    "phonetic": "/ DIZ-muhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "खराब / निराशाजनक",
    "englishMeaning": "Depressing, gloomy, or causing sadness",
    "trick": "'Dis' (नहीं) + 'Smile' — जिस दिन चेहरे पर Smile न हो, ऐसा उदास और निराशाजनक दिन।",
    "synonyms": [
      "Gloomy",
      "Bleak",
      "Depressing"
    ],
    "antonyms": [
      "Cheerful",
      "Bright",
      "Hopeful"
    ],
    "example": "The quarterly earnings report was extremely dismal.",
    "imageUrl": "/picture-vocab/271-dismal.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-272-disparage",
    "sno": 272,
    "word": "Disparage",
    "phonetic": "/ dih-SPAR-ij /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "निंदा करना / तुच्छ समझना / नीचा दिखाना",
    "englishMeaning": "To belittle or speak of in a derogatory way",
    "trick": "'This'+'Par'+'Age' — 'इस उम्र में तुमसे कुछ नहीं होगा' कहकर किसी को छोटा दिखाना और निंदा करना।",
    "synonyms": [
      "Belittle",
      "Undermine",
      "Criticize"
    ],
    "antonyms": [
      "Praise",
      "Admire",
      "Respect"
    ],
    "example": "A good leader never tries to disparage the efforts of his team members.",
    "imageUrl": "/picture-vocab/272-disparage.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-273-disparity",
    "sno": 273,
    "word": "Disparity",
    "phonetic": "/ dih-SPAR-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "असमानता",
    "englishMeaning": "A great difference or inequality",
    "trick": "'This'+'Party' — दो पार्टियों के उसूलों में असमानता।",
    "synonyms": [
      "Inequality",
      "Gap",
      "Imbalance"
    ],
    "antonyms": [
      "Equality",
      "Parity",
      "Similarity"
    ],
    "example": "There is a massive income disparity between urban and rural areas.",
    "imageUrl": "/picture-vocab/273-disparity.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-274-dispassionate",
    "sno": 274,
    "word": "Dispassionate",
    "phonetic": "/ dis-PASH-uh-nit /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "निष्पक्ष / भावनाओं से रहित / तटस्थ",
    "englishMeaning": "Not influenced by strong emotion; impartial",
    "trick": "'Dis'+'Passion' — जो अपनी भावनाओं को साइड में रखकर बिल्कुल ठंडे दिमाग और निष्पक्ष भाव से फैसला ले।",
    "synonyms": [
      "Impartial",
      "Objective",
      "Detached"
    ],
    "antonyms": [
      "Biased",
      "Emotional",
      "Subjective"
    ],
    "example": "Auditors must make a dispassionate analysis of the company's accounts.",
    "imageUrl": "/picture-vocab/274-dispassionate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-275-dissemble",
    "sno": 275,
    "word": "Dissemble",
    "phonetic": "/ dih-SEM-buhl /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "छुपाना / पाखंड करना",
    "englishMeaning": "To conceal one's true motives or feelings",
    "trick": "'Dis'+'Resemble' — जैसा अंदर है वैसा न दिखना यानी अपनी असली भावना या इरादे छुपाना।",
    "synonyms": [
      "Disguise",
      "Conceal",
      "Feign"
    ],
    "antonyms": [
      "Reveal",
      "Confess",
      "Disclose"
    ],
    "example": "The CEO tried to dissemble his anxiety when reporters asked about the debt.",
    "imageUrl": "/picture-vocab/275-dissemble.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-276-disseminate",
    "sno": 276,
    "word": "Disseminate",
    "phonetic": "/ dih-SEM-uh-nayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "फैलाना / प्रचारित करना",
    "englishMeaning": "To spread widely (information, knowledge)",
    "trick": "'This'+'Seminar' — इस सेमिनार के ज़रिए नई नीतियों का ज्ञान फैलाया जाएगा।",
    "synonyms": [
      "Spread",
      "Circulate",
      "Broadcast"
    ],
    "antonyms": [
      "Conceal",
      "Suppress",
      "Withhold"
    ],
    "example": "The RBI uses its website to disseminate financial information.",
    "imageUrl": "/picture-vocab/276-disseminate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-277-dissent",
    "sno": 277,
    "word": "Dissent",
    "phonetic": "/ dih-SENT /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "असहमति / मतभेद",
    "englishMeaning": "Disagreement with a widely held view",
    "trick": "'Dis'+'Consent' — जब आपकी किसी फैसले से Consent (सहमति) न हो यानी असहमति जताना।",
    "synonyms": [
      "Disagreement",
      "Objection",
      "Opposition"
    ],
    "antonyms": [
      "Agreement",
      "Consensus",
      "Accord"
    ],
    "example": "Two members of the panel expressed dissent over the rate hike decision.",
    "imageUrl": "/picture-vocab/277-dissent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-278-dissipate",
    "sno": 278,
    "word": "Dissipate",
    "phonetic": "/ DIS-uh-payt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बिखर जाना / खत्म होना",
    "englishMeaning": "To scatter or gradually disappear",
    "trick": "'Dis'+'Sip'+'Ate' — छोटी-छोटी Sip (घूंट) और Ate (खाना) से पैसा धीरे-धीरे खत्म हो जाता है।",
    "synonyms": [
      "Scatter",
      "Disperse",
      "Vanish"
    ],
    "antonyms": [
      "Accumulate",
      "Gather",
      "Collect"
    ],
    "example": "Inflation can dissipate household savings over time.",
    "imageUrl": "/picture-vocab/278-dissipate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-279-dissonance",
    "sno": 279,
    "word": "Dissonance",
    "phonetic": "/ DIS-uh-nuhns /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "असहमति / टकराव / बेसुरापन",
    "englishMeaning": "Lack of harmony or agreement",
    "trick": "'Dis'+'Sonance' (Sound) — जब Sound (आवाज़) Dis (अलग) हो जाए तो बेसुरापन पैदा होता है।",
    "synonyms": [
      "Discord",
      "Conflict",
      "Disagreement"
    ],
    "antonyms": [
      "Harmony",
      "Agreement",
      "Accord"
    ],
    "example": "There is a cognitive dissonance between the company's words and actions.",
    "imageUrl": "/picture-vocab/279-dissonance.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-280-dissuade",
    "sno": 280,
    "word": "Dissuade",
    "phonetic": "/ dih-SWAYD /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "रोकना / मना करना / हतोत्साहित करना",
    "englishMeaning": "To persuade someone not to do something",
    "trick": "'Is'+'Swaad' — 'इस स्वाद के चक्कर में जंक फूड मत खाओ' — किसी को काम करने से मना करना।",
    "synonyms": [
      "Deter",
      "Discourage"
    ],
    "antonyms": [
      "Persuade",
      "Encourage",
      "Urge"
    ],
    "example": "The RBI tried to dissuade retail investors from putting money in risky crypto assets.",
    "imageUrl": "/picture-vocab/280-dissuade.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-281-dithyramb",
    "sno": 281,
    "word": "Dithyramb",
    "phonetic": "/ DITH-uh-ram /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अत्यंत उत्साहपूर्ण भाषण",
    "englishMeaning": "A wildly enthusiastic speech or piece of writing",
    "trick": "'Dil'+'Ram' — दिल से 'राम-राम' गाते हुए पूरे जोश वाला भजन या भाषण।",
    "synonyms": [
      "Rant",
      "Tirade",
      "Oration"
    ],
    "antonyms": [
      "Whisper",
      "Mumble"
    ],
    "example": "His speech turned into a dithyramb about the glory of the company.",
    "imageUrl": "/picture-vocab/281-dithyramb.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-282-divergent",
    "sno": 282,
    "word": "Divergent",
    "phonetic": "/ dahy-VUR-juhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अलग-अलग / भिन्न दिशाओं में जाने वाला",
    "englishMeaning": "Tending to move apart from a common point",
    "trick": "'Diversion' — जब सड़क पर डायवर्जन आता है तो गाड़ियां अलग-अलग दिशाओं में मुड़ जाती हैं।",
    "synonyms": [
      "Different",
      "Diverging",
      "Contrasting"
    ],
    "antonyms": [
      "Similar",
      "Convergent",
      "Aligned"
    ],
    "example": "The two economists hold divergent views on how to control inflation.",
    "imageUrl": "/picture-vocab/282-divergent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-283-divulge",
    "sno": 283,
    "word": "Divulge",
    "phonetic": "/ dih-VUHLJ /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "भेद खोलना / गुप्त जानकारी प्रकट करना",
    "englishMeaning": "To make known private information",
    "trick": "'Dil'+'Ugal' — दिल में छुपा हुआ सारा राज़ बाहर उगल देना यानी भेद खोलना।",
    "synonyms": [
      "Reveal",
      "Disclose",
      "Leak"
    ],
    "antonyms": [
      "Conceal",
      "Hide",
      "Withhold"
    ],
    "example": "Bank employees are strictly forbidden to divulge customer account details.",
    "imageUrl": "/picture-vocab/283-divulge.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-284-docile",
    "sno": 284,
    "word": "Docile",
    "phonetic": "/ DOS-uhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "आज्ञाकारी / सीधा",
    "englishMeaning": "Easily managed or trained; submissive",
    "trick": "'Doc'+'Smile' — Doctor की बात Smile से मानने वाला सीधा मरीज़।",
    "synonyms": [
      "Obedient",
      "Compliant",
      "Submissive"
    ],
    "antonyms": [
      "Stubborn",
      "Defiant",
      "Unruly"
    ],
    "example": "The trainees were docile and followed every instruction without question.",
    "imageUrl": "/picture-vocab/284-docile.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-285-dogged",
    "sno": 285,
    "word": "Dogged",
    "phonetic": "/ DAW-gid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दृढ़ / हठी / हार न मानने वाला",
    "englishMeaning": "Persistent and determined; refusing to give up",
    "trick": "'Dog'+'Zid' — बुलडॉग अगर किसी चीज़ को पकड़ ले तो छोड़ता नहीं, वैसे ही अपनी धुन का पक्का रहना।",
    "synonyms": [
      "Persistent",
      "Determined",
      "Tenacious"
    ],
    "antonyms": [
      "Fickle",
      "Weak",
      "Irresolute"
    ],
    "example": "His dogged determination helped him crack the RBI Grade B exam on his third try.",
    "imageUrl": "/picture-vocab/285-dogged.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-286-dogmatic",
    "sno": 286,
    "word": "Dogmatic",
    "phonetic": "/ dog-MAT-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "हठधर्मी / कट्टर",
    "englishMeaning": "Asserting opinions as if they were unquestionably true",
    "trick": "'Dog'+'Mat' — डॉग मैट पर बैठ जाए तो हटने से मना कर देता है।",
    "synonyms": [
      "Opinionated",
      "Dictatorial",
      "Rigid"
    ],
    "antonyms": [
      "Open-minded",
      "Flexible",
      "Tolerant"
    ],
    "example": "He is too dogmatic to accept any modern changes in the banking sector.",
    "imageUrl": "/picture-vocab/286-dogmatic.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-287-dolorous",
    "sno": 287,
    "word": "Dolorous",
    "phonetic": "/ DOH-ler-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दुखी / शोकपूर्ण",
    "englishMeaning": "Exhibiting sorrow or distress",
    "trick": "'Dollar'+'Loss' — Dollar में Loss, निवेशक दुखी।",
    "synonyms": [
      "Sorrowful",
      "Mournful",
      "Grievous"
    ],
    "antonyms": [
      "Joyful",
      "Cheerful",
      "Happy"
    ],
    "example": "The dolorous news of the founder's death spread quickly.",
    "imageUrl": "/picture-vocab/287-dolorous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-288-dormant",
    "sno": 288,
    "word": "Dormant",
    "phonetic": "/ DAWR-muhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सुप्त / निष्क्रिय (जो अभी चालू न हो)",
    "englishMeaning": "Inactive but capable of being activated",
    "trick": "'Door'+'Mat' — डोरमैट पर पड़े-पड़े सो जाना; जिस खाते में 2 साल से लेन-देन न हो वो Dormant (सुप्त) है।",
    "synonyms": [
      "Inactive",
      "Latent",
      "Sleeping"
    ],
    "antonyms": [
      "Active",
      "Awake",
      "Functioning"
    ],
    "example": "You need to submit fresh KYC documents to reactivate your dormant bank account.",
    "imageUrl": "/picture-vocab/288-dormant.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-289-doughty",
    "sno": 289,
    "word": "Doughty",
    "phonetic": "/ DOW-tee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "वीर / साहसी / मजबूत",
    "englishMeaning": "Brave, persistent, and resolute",
    "trick": "'Dau' — Doughty (डाउ-टी) ≈ दाऊ (बलराम) जैसे वीर और ताकतवर, जो किसी से नहीं डरते।",
    "synonyms": [
      "Brave",
      "Fearless",
      "Valiant"
    ],
    "antonyms": [
      "Cowardly",
      "Weak",
      "Timid"
    ],
    "example": "The doughty soldiers defended the border for three long weeks.",
    "imageUrl": "/picture-vocab/289-doughty.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-290-dovish",
    "sno": 290,
    "word": "Dovish",
    "phonetic": "/ DUHV-ish /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नरम रवैया",
    "englishMeaning": "Favoring gentle or accommodative policies",
    "trick": "'Dove' (कबूतर) = नरम; RBI Dovish = रेट घटाना।",
    "synonyms": [
      "Soft",
      "Accommodative",
      "Gentle"
    ],
    "antonyms": [
      "Hawkish",
      "Aggressive",
      "Strict"
    ],
    "example": "Investors expected a dovish approach from the Federal Reserve.",
    "imageUrl": "/picture-vocab/290-dovish.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-291-dubious",
    "sno": 291,
    "word": "Dubious",
    "phonetic": "/ DOO-bee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "संदिग्ध / शंकालु",
    "englishMeaning": "Hesitating or doubting; suspicious",
    "trick": "'Dooba' — जिस स्कीम में पैसा डूबा हुआ लगे वो संदिग्ध होती है।",
    "synonyms": [
      "Doubtful",
      "Suspicious",
      "Questionable"
    ],
    "antonyms": [
      "Certain",
      "Trustworthy",
      "Reliable"
    ],
    "example": "The bank rejected his loan due to dubious financial records.",
    "imageUrl": "/picture-vocab/291-dubious.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-292-duplicity",
    "sno": 292,
    "word": "Duplicity",
    "phonetic": "/ doo-PLIS-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "धोखा / दोगलापन / छल-कपट",
    "englishMeaning": "Deceitful double-dealing",
    "trick": "'Duplicate' — मुँह पर कुछ और पीठ पीछे कुछ और बोलने वाला दोगलापन और धोखा।",
    "synonyms": [
      "Deceit",
      "Deception",
      "Hypocrisy"
    ],
    "antonyms": [
      "Honesty",
      "Sincerity",
      "Truthfulness"
    ],
    "example": "The company was blacklisted after its duplicity in tax filing was caught.",
    "imageUrl": "/picture-vocab/292-duplicity.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-293-dwindle",
    "sno": 293,
    "word": "Dwindle",
    "phonetic": "/ DWIN-duhl /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "धीरे-धीरे कम होना / घटना",
    "englishMeaning": "To gradually decrease in size or amount",
    "trick": "'Din Dhale' — जैसे-जैसे दिन ढलता है, रोशनी धीरे-धीरे कम होती जाती है।",
    "synonyms": [
      "Diminish",
      "Decrease",
      "Shrink"
    ],
    "antonyms": [
      "Increase",
      "Grow",
      "Expand"
    ],
    "example": "The bank's customer base began to dwindle after the service charges were hiked.",
    "imageUrl": "/picture-vocab/293-dwindle.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-294-dyspeptic",
    "sno": 294,
    "word": "Dyspeptic",
    "phonetic": "/ dis-PEP-tik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चिड़चिड़ा / पाचन-बिगड़ा",
    "englishMeaning": "Irritable and bad-tempered, often from indigestion",
    "trick": "'Dis'+'Pepsi' — ज़्यादा Pepsi पीकर पेट Disturb और मूड चिड़चिड़ा।",
    "synonyms": [
      "Irritable",
      "Grumpy",
      "Sour"
    ],
    "antonyms": [
      "Cheerful",
      "Easygoing",
      "Content"
    ],
    "example": "His dyspeptic remarks at breakfast annoyed the entire family.",
    "imageUrl": "/picture-vocab/294-dyspeptic.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-295-ebullient",
    "sno": 295,
    "word": "Ebullient",
    "phonetic": "/ ih-BUHL-yuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "जोशीला / उत्साह से भरा",
    "englishMeaning": "Overflowing with enthusiasm and excitement",
    "trick": "'E'+'Bullet' — नई बुलेट बाइक गिफ्ट में पाकर लड़का जोशीला हो गया।",
    "synonyms": [
      "Exuberant",
      "Enthusiastic",
      "Buoyant"
    ],
    "antonyms": [
      "Depressed",
      "Gloomy",
      "Apathetic"
    ],
    "example": "The stock market was ebullient after the favorable budget announcement.",
    "imageUrl": "/picture-vocab/295-ebullient.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-296-ebullition",
    "sno": 296,
    "word": "Ebullition",
    "phonetic": "/ eb-uh-LISH-uhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "उबाल / भावनाओं का फूटना",
    "englishMeaning": "An outburst of sudden strong emotion",
    "trick": "'Ebullient' (उबलता) — उबलते हुए गुस्से का फूटना।",
    "synonyms": [
      "Outburst",
      "Eruption",
      "Boiling"
    ],
    "antonyms": [
      "Calm",
      "Restraint",
      "Peace"
    ],
    "example": "An ebullition of anger followed the surprise announcement.",
    "imageUrl": "/picture-vocab/296-ebullition.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-297-eccentric",
    "sno": 297,
    "word": "Eccentric",
    "phonetic": "/ ik-SEN-trik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अजीब / सनकी",
    "englishMeaning": "Unconventional and slightly strange",
    "trick": "'Ex'+'Center' — Center (केंद्र) से Ex (बाहर) रहने वाला अजीब।",
    "synonyms": [
      "Odd",
      "Quirky",
      "Unconventional"
    ],
    "antonyms": [
      "Normal",
      "Conventional",
      "Ordinary"
    ],
    "example": "The eccentric scientist had 27 cats and wore a lab coat to dinner.",
    "imageUrl": "/picture-vocab/297-eccentric.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-298-ecdysis",
    "sno": 298,
    "word": "Ecdysis",
    "phonetic": "/ EK-di-sis /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "केंचुल / पुरानी खाल उतारना",
    "englishMeaning": "The process of shedding old skin or shell in animals",
    "trick": "'Exit'+'Dress' — सांप अपनी पुरानी Dress (खाल) से Exit करता है।",
    "synonyms": [
      "Molting",
      "Shedding",
      "Skin-casting"
    ],
    "antonyms": [
      "Retention",
      "Keeping",
      "Preservation"
    ],
    "example": "Ecdysis helps insects grow larger by shedding their outer shell.",
    "imageUrl": "/picture-vocab/298-ecdysis.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-299-echelon",
    "sno": 299,
    "word": "Echelon",
    "phonetic": "/ ESH-uh-lon /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "स्तर / पदक्रम / ओहदा",
    "englishMeaning": "A level or rank in an organization",
    "trick": "'Aish'+'Lawn' — ऊँचे Echelon (पद) वाले अफ़सर Lawn वाले बंगलों में ऐश करते हैं।",
    "synonyms": [
      "Level",
      "Rank",
      "Tier"
    ],
    "antonyms": [
      "Bottom",
      "Base",
      "Ground"
    ],
    "example": "These policy decisions are made only by the upper echelons of the ministry.",
    "imageUrl": "/picture-vocab/299-echelon.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-300-eclectic",
    "sno": 300,
    "word": "Eclectic",
    "phonetic": "/ ih-KLEK-tik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "विविध / विभिन्न स्रोतों से लिया हुआ",
    "englishMeaning": "Selecting from a variety of sources",
    "trick": "'Ek'+'Collect' — एक-एक करके अलग-अलग जगहों से आइडिया कलेक्ट करना।",
    "synonyms": [
      "Diverse",
      "Varied",
      "Wide-ranging"
    ],
    "antonyms": [
      "Uniform",
      "Homogeneous",
      "Singular"
    ],
    "example": "The mutual fund portfolio has an eclectic mix of large and small cap stocks.",
    "imageUrl": "/picture-vocab/300-eclectic.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-301-eclipse",
    "sno": 301,
    "word": "Eclipse",
    "phonetic": "/ ih-KLIPS /",
    "partOfSpeech": "Verb/Noun",
    "hindiMeaning": "ग्रहण / ओझल होना",
    "englishMeaning": "To obscure or overshadow something",
    "trick": "'A'+'Clips' — जब सूरज को कुछ Clips (क्लिप) करके ढक दिया जाए।",
    "synonyms": [
      "Obscure",
      "Shadow",
      "Overshadow"
    ],
    "antonyms": [
      "Reveal",
      "Illuminate",
      "Brighten"
    ],
    "example": "The success of the new product will eclipse the company's previous failures.",
    "imageUrl": "/picture-vocab/301-eclipse.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-302-effervesce",
    "sno": 302,
    "word": "Effervesce",
    "phonetic": "/ ef-er-VES /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बुलबुले उठना / जोश से भरना",
    "englishMeaning": "To bubble up; to show high spirits",
    "trick": "'Fizz' + 'escence' — Cold Drink की तरह बुलबुले उठना।",
    "synonyms": [
      "Bubble",
      "Fizz",
      "Sparkle"
    ],
    "antonyms": [
      "Flat",
      "Dull",
      "Stagnate"
    ],
    "example": "The team effervesced with excitement after winning the deal.",
    "imageUrl": "/picture-vocab/302-effervesce.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-303-effervescent",
    "sno": 303,
    "word": "Effervescent",
    "phonetic": "/ ef-er-VES-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बुलबुलेदार / जोश भरा",
    "englishMeaning": "Bubbly and enthusiastic",
    "trick": "'Fizz' — Fizz (बुलबुले) वाली Cold Drink की तरह जोश भरा।",
    "synonyms": [
      "Bubbly",
      "Lively",
      "Vivacious"
    ],
    "antonyms": [
      "Flat",
      "Dull",
      "Lifeless"
    ],
    "example": "Her effervescent personality made her the star of the team.",
    "imageUrl": "/picture-vocab/303-effervescent.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-304-effigy",
    "sno": 304,
    "word": "Effigy",
    "phonetic": "/ EF-i-jee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "पुतला / प्रतिमा",
    "englishMeaning": "A sculpture or model of a person, often for protest",
    "trick": "'Figure'+'जी' — दशहरे पर रावण-जी का Figure (पुतला) जलाते हैं, वही Effigy है।",
    "synonyms": [
      "Dummy",
      "Figure",
      "Statue"
    ],
    "antonyms": [
      "Real person",
      "Original"
    ],
    "example": "Protestors burned an effigy of the corrupt official outside the parliament.",
    "imageUrl": "/picture-vocab/304-effigy.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-305-efflorescence",
    "sno": 305,
    "word": "Efflorescence",
    "phonetic": "/ ef-luh-RES-uhns /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "फूल खिलना / सतह पर पाउडर जमना",
    "englishMeaning": "A powdery surface bloom; the state of flowering",
    "trick": "'Flower' — पौधे पर फूल खिलना, या गीली दीवार पर सफ़ेद पाउडर का फूल जैसा खिल जाना।",
    "synonyms": [
      "Bloom",
      "Flowering"
    ],
    "antonyms": [
      "Withering",
      "Decay"
    ],
    "example": "The efflorescence on the old wall indicated rising damp.",
    "imageUrl": "/picture-vocab/305-efflorescence.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-306-effrontery",
    "sno": 306,
    "word": "Effrontery",
    "phonetic": "/ ih-FRUHN-tuh-ree /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "ढीठता / गुस्ताखी / बेशर्मी",
    "englishMeaning": "Insolent or impertinent boldness",
    "trick": "'Front'+'तेरी' — गलती करके भी Front (सामने) आकर बहस? तेरी हिम्मत! यानी ढीठता।",
    "synonyms": [
      "Audacity",
      "Impudence",
      "Nerve"
    ],
    "antonyms": [
      "Humility",
      "Shyness",
      "Timidity"
    ],
    "example": "The fraudster had the effrontery to ask for another loan after defaulting on the first.",
    "imageUrl": "/picture-vocab/306-effrontery.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-307-egalitarian",
    "sno": 307,
    "word": "Egalitarian",
    "phonetic": "/ ih-gal-i-TAIR-ee-uhn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "समानतावादी / समतावादी",
    "englishMeaning": "Believing in the equality of all people",
    "trick": "'Equal' — जो समाज में हर इंसान को Equal (समान) अधिकार देने में विश्वास रखे।",
    "synonyms": [
      "Equal",
      "Fair",
      "Impartial"
    ],
    "antonyms": [
      "Discriminatory",
      "Elitist",
      "Hierarchical"
    ],
    "example": "Financial inclusion aims to build a more egalitarian society.",
    "imageUrl": "/picture-vocab/307-egalitarian.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-308-egregious",
    "sno": 308,
    "word": "Egregious",
    "phonetic": "/ ih-GREE-juhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भयानक / बहुत बुरा",
    "englishMeaning": "Outstandingly bad; shocking",
    "trick": "'E'+'Great'+'Lie' — जो Lie (झूठ) Great (बहुत बड़ा) हो वो भयानक गलती है।",
    "synonyms": [
      "Flagrant",
      "Glaring",
      "Appalling"
    ],
    "antonyms": [
      "Slight",
      "Minor",
      "Trivial"
    ],
    "example": "The auditor discovered an egregious error in the balance sheet.",
    "imageUrl": "/picture-vocab/308-egregious.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-309-eidolon",
    "sno": 309,
    "word": "Eidolon",
    "phonetic": "/ ahy-DOH-luhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भूत, प्रेत, आदर्श छवि",
    "englishMeaning": "A phantom; an idealized image",
    "trick": "'Eye'+'Doll' — आँख में गुड़िया की भूतिया परछाई।",
    "synonyms": [
      "Phantom",
      "Ghost",
      "Specter"
    ],
    "antonyms": [
      "Reality",
      "Substance"
    ],
    "example": "The eidolon of his lost love haunted his dreams.",
    "imageUrl": "/picture-vocab/309-eidolon.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-310-elated",
    "sno": 310,
    "word": "Elated",
    "phonetic": "/ ih-LAY-tid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बहुत खुश / प्रफुल्लित",
    "englishMeaning": "Extremely happy and excited",
    "trick": "'Election' — इलेक्शन जीतने के बाद उम्मीदवार बहुत खुश होते हैं।",
    "synonyms": [
      "Jubilant",
      "Overjoyed",
      "Thrilled"
    ],
    "antonyms": [
      "Depressed",
      "Sad",
      "Disappointed"
    ],
    "example": "She was elated when she received her joining letter from SBI.",
    "imageUrl": "/picture-vocab/310-elated.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-311-elegiac",
    "sno": 311,
    "word": "Elegiac",
    "phonetic": "/ el-i-JAHY-uhk /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शोकपूर्ण / दुख भरा",
    "englishMeaning": "Expressing sorrow, especially for the dead",
    "trick": "'Alley'+'जय' — गली में जय का जनाज़ा, सब शोक में।",
    "synonyms": [
      "Mournful",
      "Sorrowful",
      "Plaintive"
    ],
    "antonyms": [
      "Joyful",
      "Cheerful",
      "Celebratory"
    ],
    "example": "An elegiac tone pervaded the farewell message from the retiring director.",
    "imageUrl": "/picture-vocab/311-elegiac.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-312-elicit",
    "sno": 312,
    "word": "Elicit",
    "phonetic": "/ ih-LIS-it /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "निकालना / उगलवाना (जानकारी)",
    "englishMeaning": "To draw out a response or information",
    "trick": "'List' — पुलिस ने पूछताछ करके चोर के मुंह से सारे साथियों की List (जानकारी) बाहर निकलवा ली।",
    "synonyms": [
      "Extract",
      "Evoke",
      "Obtain"
    ],
    "antonyms": [
      "Suppress",
      "Conceal",
      "Withhold"
    ],
    "example": "The survey was designed to elicit honest feedback from bank customers.",
    "imageUrl": "/picture-vocab/312-elicit.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-313-eloquent",
    "sno": 313,
    "word": "Eloquent",
    "phonetic": "/ EL-uh-kwuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "वाग्मी / स्पष्ट और प्रभावशाली बोलने वाला",
    "englishMeaning": "Fluent, persuasive, and moving in speech",
    "trick": "'Hello'+'Fluent' — जो \"Hello\" से ही Fluent और असरदार बोले वो वाग्मी है।",
    "synonyms": [
      "Articulate",
      "Persuasive",
      "Expressive"
    ],
    "antonyms": [
      "Inarticulate",
      "Tongue-tied",
      "Dull"
    ],
    "example": "The CEO gave an eloquent speech that inspired all employees.",
    "imageUrl": "/picture-vocab/313-eloquent.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-314-elucidate",
    "sno": 314,
    "word": "Elucidate",
    "phonetic": "/ ih-LOO-si-dayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "स्पष्ट करना / समझाना",
    "englishMeaning": "To make something clear; to explain",
    "trick": "'Loose' — उलझी गाँठ Loose करके साफ़ समझाना।",
    "synonyms": [
      "Explain",
      "Clarify",
      "Illuminate"
    ],
    "antonyms": [
      "Confuse",
      "Obscure",
      "Cloud"
    ],
    "example": "The RBI governor elucidated the objectives of the new policy.",
    "imageUrl": "/picture-vocab/314-elucidate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-315-elusive",
    "sno": 315,
    "word": "Elusive",
    "phonetic": "/ ih-LOO-siv /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पकड़ में न आने वाला / दुर्लभ / चकमा देने वाला",
    "englishMeaning": "Difficult to find, catch, or achieve",
    "trick": "'Illusion' — जो माया या परछाई की तरह हाथ बढ़ाते ही फिसल जाए और पकड़ में न आए।",
    "synonyms": [
      "Evasive",
      "Slippery",
      "Fleeting"
    ],
    "antonyms": [
      "Obvious",
      "Accessible",
      "Obtainable"
    ],
    "example": "Profitability remains elusive for many new e-commerce startups.",
    "imageUrl": "/picture-vocab/315-elusive.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-316-emaciated",
    "sno": 316,
    "word": "Emaciated",
    "phonetic": "/ ih-MAY-shee-ay-tid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अत्यंत दुबला-पतला / कमज़ोर (भूख या बीमारी से)",
    "englishMeaning": "Abnormally thin and weak",
    "trick": "'Mess'+'Ate' — हॉस्टल का Mess छोड़ा, कुछ Ate (खाया) नहीं तो शरीर अत्यंत दुबला हो गया।",
    "synonyms": [
      "Skeletal",
      "Gaunt",
      "Wasted"
    ],
    "antonyms": [
      "Plump",
      "Fat",
      "Robust"
    ],
    "example": "The rescue team found a herd of emaciated cattle in the drought-hit village.",
    "imageUrl": "/picture-vocab/316-emaciated.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-317-embellish",
    "sno": 317,
    "word": "Embellish",
    "phonetic": "/ em-BEL-ish /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "सजाना / संवारना / बात बढ़ा-चढ़ाकर कहना",
    "englishMeaning": "To make more attractive by adding decorative details",
    "trick": "'Bell'+'Polish' — दिवाली पर घर में घंटियाँ (Bell) लगाकर और Polish करके सुंदर सजाना।",
    "synonyms": [
      "Adorn",
      "Decorate",
      "Embroider"
    ],
    "antonyms": [
      "Simplify",
      "Strip",
      "Plain"
    ],
    "example": "Do not embellish your resume with fake skills before the interview.",
    "imageUrl": "/picture-vocab/317-embellish.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-318-embezzle",
    "sno": 318,
    "word": "Embezzle",
    "phonetic": "/ em-BEZ-uhl /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "गबन करना / हेराफेरी करना",
    "englishMeaning": "To steal money entrusted to one's care",
    "trick": "'Em'+'बेइज़्ज़त' — Employee ने बैंक का पैसा गबन किया, पकड़ा गया तो पूरी बेइज़्ज़ती हुई।",
    "synonyms": [
      "Misappropriate",
      "Steal",
      "Defraud"
    ],
    "antonyms": [
      "Restore",
      "Return",
      "Compensate"
    ],
    "example": "The cashier was arrested for trying to embezzle bank funds.",
    "imageUrl": "/picture-vocab/318-embezzle.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-319-emollient",
    "sno": 319,
    "word": "Emollient",
    "phonetic": "/ ih-MOL-yuhnt /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "मुलायम करने वाला / शांत करने वाला",
    "englishMeaning": "Soothing or calming",
    "trick": "'मुलायम' — मुलायम क्रीम जो जलन शांत करे, मुलायम बात जो गुस्सा शांत करे।",
    "synonyms": [
      "Soothing",
      "Softening",
      "Pacifying"
    ],
    "antonyms": [
      "Irritating",
      "Harsh",
      "Aggravating"
    ],
    "example": "Her emollient words helped calm the angry customer quickly.",
    "imageUrl": "/picture-vocab/319-emollient.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-320-empathy",
    "sno": 320,
    "word": "Empathy",
    "phonetic": "/ EM-puh-thee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "सहानुभूति / संवेदना",
    "englishMeaning": "The ability to understand and share another's feelings",
    "trick": "'Sympathy' का बड़ा भाई — जिसमें दूसरे का दर्द अपना लगे।",
    "synonyms": [
      "Compassion",
      "Understanding",
      "Sympathy"
    ],
    "antonyms": [
      "Indifference",
      "Apathy",
      "Coldness"
    ],
    "example": "Customer service agents must handle complaints with empathy.",
    "imageUrl": "/picture-vocab/320-empathy.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-321-empirical",
    "sno": 321,
    "word": "Empirical",
    "phonetic": "/ em-PIR-i-kuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अनुभवजन्य / प्रयोग पर आधारित",
    "englishMeaning": "Based on observation or experiment rather than theory",
    "trick": "'Practical' — Theory नहीं, Practical करके देखा गया सच, यानी प्रयोग पर आधारित।",
    "synonyms": [
      "Experimental",
      "Observational",
      "Practical"
    ],
    "antonyms": [
      "Theoretical",
      "Hypothetical",
      "Speculative"
    ],
    "example": "The RBI relies on empirical data before deciding on interest rates.",
    "imageUrl": "/picture-vocab/321-empirical.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-322-emulate",
    "sno": 322,
    "word": "Emulate",
    "phonetic": "/ EM-yuh-layt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अनुकरण करना / नकल करना",
    "englishMeaning": "To match or surpass by imitation",
    "trick": "'Amul'+'Rate' — हर नई डेयरी कंपनी अमूल की सफलता की नकल करके उसके जैसा बनना चाहती है।",
    "synonyms": [
      "Imitate",
      "Copy",
      "Mimic"
    ],
    "antonyms": [
      "Originate",
      "Innovate",
      "Create"
    ],
    "example": "Many developing nations are trying to emulate India's UPI payment model.",
    "imageUrl": "/picture-vocab/322-emulate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-323-endemic",
    "sno": 323,
    "word": "Endemic",
    "phonetic": "/ en-DEM-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "स्थानिक / किसी विशेष क्षेत्र तक सीमित",
    "englishMeaning": "Native to or confined to a certain region",
    "trick": "'In'+'Desh' — Pandemic पूरी दुनिया में फैलता है लेकिन Endemic सिर्फ किसी एक खास क्षेत्र तक सीमित रहता है।",
    "synonyms": [
      "Native",
      "Local",
      "Indigenous"
    ],
    "antonyms": [
      "Pandemic",
      "Global",
      "Widespread"
    ],
    "example": "Malaria is endemic to certain tropical regions of the world.",
    "imageUrl": "/picture-vocab/323-endemic.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-324-endorse",
    "sno": 324,
    "word": "Endorse",
    "phonetic": "/ en-DAWRS /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "सार्वजनिक समर्थन / पृष्ठांकन",
    "englishMeaning": "To publicly declare approval or support",
    "trick": "Cheque के पीछे Sign = Endorsement — जिसके पीछे आप Sign करते हो, उसका समर्थन करते हो।",
    "synonyms": [
      "Support",
      "Approve",
      "Back"
    ],
    "antonyms": [
      "Reject",
      "Oppose",
      "Condemn"
    ],
    "example": "The RBI endorsed the new digital lending guidelines.",
    "imageUrl": "/picture-vocab/324-endorse.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-325-enervate",
    "sno": 325,
    "word": "Enervate",
    "phonetic": "/ EN-er-vayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कमज़ोर करना / शक्तिहीन करना",
    "englishMeaning": "To make someone feel drained of energy",
    "trick": "'Energy'+'Waste' — फालतू कामों में एनर्जी वेस्ट करोगे तो शरीर कमज़ोर हो जाएगा।",
    "synonyms": [
      "Weaken",
      "Exhaust",
      "Deplete"
    ],
    "antonyms": [
      "Energize",
      "Strengthen",
      "Invigorate"
    ],
    "example": "The long stressful working hours began to enervate him.",
    "imageUrl": "/picture-vocab/325-enervate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-326-enfranchise",
    "sno": 326,
    "word": "Enfranchise",
    "phonetic": "/ en-FRAN-chahyz /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अधिकार देना / वोट का अधिकार देना",
    "englishMeaning": "To give someone the right to vote",
    "trick": "'Franchise' = अधिकार (Domino's Franchise = दुकान का अधिकार); Enfranchise = वोट का अधिकार देना।",
    "synonyms": [
      "Empower",
      "Liberate",
      "Grant rights"
    ],
    "antonyms": [
      "Disenfranchise",
      "Deprive",
      "Suppress"
    ],
    "example": "The new bill aims to enfranchise migrant workers in city elections.",
    "imageUrl": "/picture-vocab/326-enfranchise.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-327-enigma",
    "sno": 327,
    "word": "Enigma",
    "phonetic": "/ uh-NIG-muh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "रहस्य / पहेली",
    "englishMeaning": "A person or thing that is mysterious or difficult to understand",
    "trick": "'In' + 'Magic' — जादूगर का मैजिक कैसे हुआ, यह सबके लिए एक पहेली और रहस्यमयी बात होती है।",
    "synonyms": [
      "Mystery",
      "Puzzle",
      "Riddle"
    ],
    "antonyms": [
      "Clarity",
      "Certainty",
      "Obviousness"
    ],
    "example": "The sudden resignation of the CEO remains an enigma to the employees.",
    "imageUrl": "/picture-vocab/327-enigma.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-328-ennui",
    "sno": 328,
    "word": "Ennui",
    "phonetic": "/ ahn-WEE /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "ऊब / उदासीनता",
    "englishMeaning": "A feeling of listlessness from lack of interest",
    "trick": "'On'+'WiFi' — WiFi On, पर करने को कुछ नहीं = ऊब।",
    "synonyms": [
      "Boredom",
      "Listlessness",
      "Apathy"
    ],
    "antonyms": [
      "Excitement",
      "Enthusiasm",
      "Interest"
    ],
    "example": "The repetitive nature of data entry caused deep ennui among staff.",
    "imageUrl": "/picture-vocab/328-ennui.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-329-ensue",
    "sno": 329,
    "word": "Ensue",
    "phonetic": "/ en-SOO /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "परिणामस्वरूप होना / बाद में आना",
    "englishMeaning": "To happen afterward as a result",
    "trick": "'इन'+'सुई' — गलत Injection की सुई लगी, उसके बाद बुखार आ गया, यानी परिणामस्वरूप होना।",
    "synonyms": [
      "Follow",
      "Result"
    ],
    "antonyms": [
      "Precede",
      "Cause"
    ],
    "example": "A massive sell-off ensued after the RBI announced the rate hike.",
    "imageUrl": "/picture-vocab/329-ensue.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-330-enunciate",
    "sno": 330,
    "word": "Enunciate",
    "phonetic": "/ ih-NUHN-see-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "स्पष्ट उच्चारण करना / साफ़-साफ़ कहना",
    "englishMeaning": "To pronounce words clearly and distinctly",
    "trick": "'Announce' — Railway Announcer की तरह हर शब्द साफ़-साफ़ और स्पष्ट बोलना।",
    "synonyms": [
      "Articulate",
      "Pronounce",
      "Utter"
    ],
    "antonyms": [
      "Mumble",
      "Mutter",
      "Slur"
    ],
    "example": "The RBI governor enunciated the new policy measures clearly in his speech.",
    "imageUrl": "/picture-vocab/330-enunciate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-331-ephemeral",
    "sno": 331,
    "word": "Ephemeral",
    "phonetic": "/ ih-FEM-er-uhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "क्षणिक / अल्पकालिक",
    "englishMeaning": "Lasting for a very short time",
    "trick": "'E'+'Fever' — वायरल फीवर सिर्फ 2-3 दिन के लिए आता है।",
    "synonyms": [
      "Transient",
      "Fleeting",
      "Temporary"
    ],
    "antonyms": [
      "Permanent",
      "Lasting",
      "Enduring"
    ],
    "example": "The spike in sales was ephemeral and dropped the next week.",
    "imageUrl": "/picture-vocab/331-ephemeral.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-332-epiphany",
    "sno": 332,
    "word": "Epiphany",
    "phonetic": "/ ih-PIF-uh-nee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अचानक ज्ञान की प्राप्ति / अचानक समझ आना",
    "englishMeaning": "A sudden, profound realization",
    "trick": "'Apple'+'Fell' — जब न्यूटन के सिर पर सेब गिरा तो अचानक गुरुत्वाकर्षण का दिव्य ज्ञान प्राप्त हुआ।",
    "synonyms": [
      "Realization",
      "Insight",
      "Revelation"
    ],
    "antonyms": [
      "Confusion",
      "Ignorance",
      "Unawareness"
    ],
    "example": "While reading the customer complaints, the founder had an epiphany for a new banking app.",
    "imageUrl": "/picture-vocab/332-epiphany.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-333-epistaxis",
    "sno": 333,
    "word": "Epistaxis",
    "phonetic": "/ ep-uh-STAK-sis /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "नाक से खून आना",
    "englishMeaning": "A nosebleed",
    "trick": "'पिस्टा' — गर्मी में ज्यादा पिस्ता खाया तो नाक से खून (नकसीर) आने लगा।",
    "synonyms": [
      "Nosebleed",
      "Rhinorrhagia"
    ],
    "antonyms": [
      "Health",
      "Wellness"
    ],
    "example": "Epistaxis is common in dry weather when the nasal membranes get dry.",
    "imageUrl": "/picture-vocab/333-epistaxis.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-334-epistolary",
    "sno": 334,
    "word": "Epistolary",
    "phonetic": "/ ih-PIS-tl-er-ee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पत्रों से जुड़ा / पत्राचार संबंधी",
    "englishMeaning": "Relating to or denoting the writing of letters",
    "trick": "'Post' — Post (डाक) से जाने वाली चिट्ठियों से जुड़ा, यानी पत्रों से संबंधित।",
    "synonyms": [
      "Letter-writing",
      "Corresponding"
    ],
    "antonyms": [
      "Oral",
      "Verbal"
    ],
    "example": "The novel was written in an epistolary format, using letters between the characters.",
    "imageUrl": "/picture-vocab/334-epistolary.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-335-epitome",
    "sno": 335,
    "word": "Epitome",
    "phonetic": "/ ih-PIT-uh-mee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "सटीक उदाहरण / प्रतीक",
    "englishMeaning": "A perfect example of a quality",
    "trick": "'A Picture of Me' — \"ईमानदारी का सबसे अच्छा Example चाहिए? मेरी Picture देखो!\"",
    "synonyms": [
      "Embodiment",
      "Model",
      "Paragon"
    ],
    "antonyms": [
      "Antithesis",
      "Opposite",
      "Worst"
    ],
    "example": "The new CEO is the epitome of professional excellence and integrity.",
    "imageUrl": "/picture-vocab/335-epitome.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-336-equanimity",
    "sno": 336,
    "word": "Equanimity",
    "phonetic": "/ ee-kwuh-NIM-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "धैर्य / समभाव",
    "englishMeaning": "Mental calmness under stress",
    "trick": "'Equal'+'Enemy' — सामने Enemy हो तब भी दिमाग का बेलेंस Equal रखना।",
    "synonyms": [
      "Composure",
      "Poise",
      "Serenity"
    ],
    "antonyms": [
      "Agitation",
      "Anxiety",
      "Panic"
    ],
    "example": "A good manager handles crisis situations with equanimity.",
    "imageUrl": "/picture-vocab/336-equanimity.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-337-equestrian",
    "sno": 337,
    "word": "Equestrian",
    "phonetic": "/ ih-KWES-tree-uhn /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "अश्वारोही / घुड़सवार",
    "englishMeaning": "Relating to horses or horse riding",
    "trick": "'इक्का' — इक्का (घोड़ा-गाड़ी / तांगा) चलाने वाला, यानी घुड़सवार; घोड़ों से जुड़ा।",
    "synonyms": [
      "Horseman",
      "Rider"
    ],
    "antonyms": [
      "Pedestrian",
      "Walker"
    ],
    "example": "She won a gold medal in the equestrian event at the Olympics.",
    "imageUrl": "/picture-vocab/337-equestrian.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-338-equitable",
    "sno": 338,
    "word": "Equitable",
    "phonetic": "/ EK-wi-tuh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "न्यायसंगत / निष्पक्ष / बराबर",
    "englishMeaning": "Fair and impartial",
    "trick": "'Equal' — सबको बराबर और बिना भेदभाव के हिस्सा देना यानी न्यायसंगत।",
    "synonyms": [
      "Fair",
      "Just",
      "Impartial"
    ],
    "antonyms": [
      "Unfair",
      "Biased",
      "Partial"
    ],
    "example": "The government aims for an equitable distribution of wealth across the country.",
    "imageUrl": "/picture-vocab/338-equitable.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-339-equivocal",
    "sno": 339,
    "word": "Equivocal",
    "phonetic": "/ ih-KWIV-uh-kuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अस्पष्ट / द्वैअर्थी",
    "englishMeaning": "Open to more than one interpretation",
    "trick": "'Equal'+'Vocal' — दोनों तरफ Equal Vocal होने से बात अस्पष्ट हो जाती है।",
    "synonyms": [
      "Ambiguous",
      "Vague",
      "Unclear"
    ],
    "antonyms": [
      "Clear",
      "Definite",
      "Explicit"
    ],
    "example": "The management's equivocal statement left employees confused.",
    "imageUrl": "/picture-vocab/339-equivocal.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-340-erratic",
    "sno": 340,
    "word": "Erratic",
    "phonetic": "/ ih-RAT-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अनियमित / अस्थिर",
    "englishMeaning": "Irregular and unpredictable in behavior",
    "trick": "'Error'+'Automatic' — जिस मशीन में अपने आप बार-बार Error आए वह अनियमित चलती है।",
    "synonyms": [
      "Irregular",
      "Unpredictable",
      "Inconsistent"
    ],
    "antonyms": [
      "Consistent",
      "Steady",
      "Regular"
    ],
    "example": "Erratic monsoon rains often hurt agricultural production in India.",
    "imageUrl": "/picture-vocab/340-erratic.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-341-erudite",
    "sno": 341,
    "word": "Erudite",
    "phonetic": "/ ER-yoo-dahyt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "विद्वान / ज्ञानी",
    "englishMeaning": "Having or showing great knowledge",
    "trick": "'E'+'Read'+'Diet' — जिसकी डाइट ही किताबें पढ़ना हो वो पक्का विद्वान होगा।",
    "synonyms": [
      "Learned",
      "Scholarly",
      "Knowledgeable"
    ],
    "antonyms": [
      "Ignorant",
      "Illiterate",
      "Uneducated"
    ],
    "example": "The professor wrote an erudite book on the Indian banking system.",
    "imageUrl": "/picture-vocab/341-erudite.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-342-esoteric",
    "sno": 342,
    "word": "Esoteric",
    "phonetic": "/ es-uh-TER-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "गुप्त / गूढ़",
    "englishMeaning": "Understood by only a small group with special knowledge",
    "trick": "'Ishwar'+'Trick' — ईश्वर की माया बहुत गुप्त होती है, आम आदमी नहीं समझ सकता।",
    "synonyms": [
      "Obscure",
      "Arcane",
      "Cryptic"
    ],
    "antonyms": [
      "Obvious",
      "Common",
      "Accessible"
    ],
    "example": "The financial models used by hedge funds are highly esoteric.",
    "imageUrl": "/picture-vocab/342-esoteric.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-343-espouse",
    "sno": 343,
    "word": "Espouse",
    "phonetic": "/ ih-SPOWZ /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "समर्थन करना / अपनाना",
    "englishMeaning": "To adopt or support a cause or belief",
    "trick": "'Spouse' — जैसे इंसान अपने जीवनसाथी का साथ देता है वैसे किसी विचार या नीति का समर्थन करना।",
    "synonyms": [
      "Support",
      "Embrace",
      "Adopt"
    ],
    "antonyms": [
      "Reject",
      "Oppose",
      "Abandon"
    ],
    "example": "Modern economists espouse the use of green energy for sustainable growth.",
    "imageUrl": "/picture-vocab/343-espouse.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-344-esteem",
    "sno": 344,
    "word": "Esteem",
    "phonetic": "/ ih-STEEM /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "सम्मान / आदर",
    "englishMeaning": "Respect and admiration",
    "trick": "'Team' — पूरी Team जिसका आदर करे, उसका Esteem (सम्मान) बढ़ा; Self-esteem = आत्मसम्मान।",
    "synonyms": [
      "Respect",
      "Admiration",
      "Regard"
    ],
    "antonyms": [
      "Disrespect",
      "Contempt",
      "Disdain"
    ],
    "example": "The retired bank chairman is held in high esteem by all employees.",
    "imageUrl": "/picture-vocab/344-esteem.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-345-ethereal",
    "sno": 345,
    "word": "Ethereal",
    "phonetic": "/ ih-THEER-ee-uhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "आकाशीय / अलौकिक / हल्का",
    "englishMeaning": "Extremely delicate and light, seemingly not of this world",
    "trick": "'Air'+'real' — हवा में तैरती परी जैसा हल्का, अलौकिक।",
    "synonyms": [
      "Airy",
      "Celestial",
      "Delicate"
    ],
    "antonyms": [
      "Earthy",
      "Heavy",
      "Tangible"
    ],
    "example": "The ethereal beauty of the mountains at sunrise left everyone speechless.",
    "imageUrl": "/picture-vocab/345-ethereal.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-346-eulogy",
    "sno": 346,
    "word": "Eulogy",
    "phonetic": "/ YOO-luh-jee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "प्रशंसा भाषण / स्तुति",
    "englishMeaning": "A speech of high praise, especially for the dead",
    "trick": "'You'+'Log'+'Ji' — \"आप लोग जी बहुत महान थे\" कहकर किसी के जाने के बाद उसकी प्रशंसा में भाषण देना।",
    "synonyms": [
      "Tribute",
      "Praise",
      "Panegyric"
    ],
    "antonyms": [
      "Criticism",
      "Condemnation",
      "Censure"
    ],
    "example": "He delivered a touching eulogy at the tribute ceremony of the founder.",
    "imageUrl": "/picture-vocab/346-eulogy.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-347-euphoria",
    "sno": 347,
    "word": "Euphoria",
    "phonetic": "/ yoo-FAWR-ee-uh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अत्यधिक खुशी",
    "englishMeaning": "A feeling of intense excitement and happiness",
    "trick": "'UFO' — UFO देखकर लोग खुशी से पागल हो गए।",
    "synonyms": [
      "Elation",
      "Excitement",
      "Jubilation"
    ],
    "antonyms": [
      "Depression",
      "Despair",
      "Gloom"
    ],
    "example": "There was market euphoria following the corporate tax cut.",
    "imageUrl": "/picture-vocab/347-euphoria.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-348-evanescent",
    "sno": 348,
    "word": "Evanescent",
    "phonetic": "/ ev-uh-NES-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "जल्दी गायब हो जाने वाला",
    "englishMeaning": "Quickly fading; fleeting",
    "trick": "'E' + 'Vanescent' (Vanishing) — जल्दी गायब हो जाने वाला।",
    "synonyms": [
      "Fleeting",
      "Ephemeral"
    ],
    "antonyms": [
      "Permanent",
      "Enduring"
    ],
    "example": "The beauty of the cherry blossoms is evanescent, lasting only a week.",
    "imageUrl": "/picture-vocab/348-evanescent.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-349-exacerbate",
    "sno": 349,
    "word": "Exacerbate",
    "phonetic": "/ ig-ZAS-er-bayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बदतर करना / बिगाड़ देना",
    "englishMeaning": "To make a problem or situation worse",
    "trick": "'Extra'+'Baat' — लड़ाई के बीच में एक्स्ट्रा बातें बोलने से स्थिति और बदतर हो जाती है।",
    "synonyms": [
      "Worsen",
      "Aggravate",
      "Intensify"
    ],
    "antonyms": [
      "Improve",
      "Alleviate",
      "Relieve"
    ],
    "example": "Rising crude oil prices will exacerbate the country's trade deficit.",
    "imageUrl": "/picture-vocab/349-exacerbate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-350-exacting",
    "sno": 350,
    "word": "Exacting",
    "phonetic": "/ ig-ZAK-ting /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अत्यंत कठोर / सख्त",
    "englishMeaning": "Demanding great care, effort, or precision",
    "trick": "'Exact'+'ing' — Exact (सटीक) से काम कराने वाला।",
    "synonyms": [
      "Demanding",
      "Rigorous",
      "Stringent"
    ],
    "antonyms": [
      "Lenient",
      "Easygoing",
      "Flexible"
    ],
    "example": "The exacting standards of the RBI audit left no room for errors.",
    "imageUrl": "/picture-vocab/350-exacting.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-351-exchequer",
    "sno": 351,
    "word": "Exchequer",
    "phonetic": "/ eks-CHEK-er /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "राजकोष / खजाना",
    "englishMeaning": "A country's treasury or national fund",
    "trick": "'Extra'+'Cheque' — एक्स्ट्रा चेक सरकारी खजाने में जमा होगा।",
    "synonyms": [
      "Treasury",
      "Coffers",
      "National fund"
    ],
    "antonyms": [
      "Debt",
      "Deficit",
      "Bankruptcy"
    ],
    "example": "Subsidies place a huge financial burden on the national exchequer.",
    "imageUrl": "/picture-vocab/351-exchequer.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-352-exculpate",
    "sno": 352,
    "word": "Exculpate",
    "phonetic": "/ EK-skuhl-payt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "दोषमुक्त करना / बरी करना",
    "englishMeaning": "To clear someone of blame",
    "trick": "'Ex'+'Culprit' — किसी को Culprit (अपराधी) की लिस्ट से बाहर निकाल देना यानी दोषमुक्त करना।",
    "synonyms": [
      "Absolve",
      "Exonerate",
      "Acquit"
    ],
    "antonyms": [
      "Convict",
      "Blame",
      "Accuse"
    ],
    "example": "The audit report helped exculpate the branch manager from all fraud charges.",
    "imageUrl": "/picture-vocab/352-exculpate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-353-exemplary",
    "sno": 353,
    "word": "Exemplary",
    "phonetic": "/ ig-ZEM-pluh-ree /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अनुकरणीय / उत्कृष्ट",
    "englishMeaning": "Serving as a perfect model for others",
    "trick": "'Example' — जो काम इतना अच्छा हो कि दूसरों के लिए Example बन जाए।",
    "synonyms": [
      "Model",
      "Outstanding",
      "Commendable"
    ],
    "antonyms": [
      "Inferior",
      "Mediocre",
      "Poor"
    ],
    "example": "He was awarded for his exemplary service in the rural banking sector.",
    "imageUrl": "/picture-vocab/353-exemplary.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-354-exigent",
    "sno": 354,
    "word": "Exigent",
    "phonetic": "/ EK-si-juhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "तुरंत ज़रूरी / अत्यावश्यक",
    "englishMeaning": "Requiring immediate action; urgent",
    "trick": "'Emergency'+'Urgent' — ऐसा काम जो बहुत Urgent हो और जिसे तुरंत करना ज़रूरी हो।",
    "synonyms": [
      "Urgent",
      "Pressing",
      "Critical"
    ],
    "antonyms": [
      "Trivial",
      "Unimportant",
      "Minor"
    ],
    "example": "The central bank held a midnight meeting due to exigent market conditions.",
    "imageUrl": "/picture-vocab/354-exigent.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-355-exiguous",
    "sno": 355,
    "word": "Exiguous",
    "phonetic": "/ ig-ZIG-yoo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बहुत कम / अत्यल्प",
    "englishMeaning": "Very small; scanty",
    "trick": "'एक'+'ज़रा-सा' — महीने के अंत में बस ज़रा-सा बैलेंस।",
    "synonyms": [
      "Meager",
      "Scanty"
    ],
    "antonyms": [
      "Ample",
      "Abundant"
    ],
    "example": "The family survived on an exiguous income after the factory closed.",
    "imageUrl": "/picture-vocab/355-exiguous.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-356-exonerate",
    "sno": 356,
    "word": "Exonerate",
    "phonetic": "/ ig-ZON-uh-rayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बरी करना / दोषमुक्त करना",
    "englishMeaning": "To officially clear someone of blame",
    "trick": "'Ex'+'Honor' — पुराने कर्मचारी को स-सम्मान दोषों से बरी करना।",
    "synonyms": [
      "Acquit",
      "Absolve",
      "Clear"
    ],
    "antonyms": [
      "Convict",
      "Blame",
      "Accuse"
    ],
    "example": "The CCTV footage helped exonerate the bank manager from fraud charges.",
    "imageUrl": "/picture-vocab/356-exonerate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-357-expatiate",
    "sno": 357,
    "word": "Expatiate",
    "phonetic": "/ ik-SPAY-shee-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "विस्तार से बोलना",
    "englishMeaning": "To speak or write at length on a subject",
    "trick": "'Ex'+'Space' — बात को पूरी Space देकर फैलाना, यानी विस्तार से बोलना या लिखना।",
    "synonyms": [
      "Elaborate",
      "Expound",
      "Dilate"
    ],
    "antonyms": [
      "Summarize",
      "Condense",
      "Abbreviate"
    ],
    "example": "The finance minister expatiated on the benefits of the new tax reform.",
    "imageUrl": "/picture-vocab/357-expatiate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-358-expedite",
    "sno": 358,
    "word": "Expedite",
    "phonetic": "/ EK-spi-dahyt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "शीघ्रता करना / जल्दी निपटाना",
    "englishMeaning": "To make an action happen faster",
    "trick": "'Extra' + 'Speed' — Extra Speed लगाकर काम को जल्दी पूरा करना।",
    "synonyms": [
      "Accelerate",
      "Hasten",
      "Speed up"
    ],
    "antonyms": [
      "Delay",
      "Hinder",
      "Slow down"
    ],
    "example": "The manager promised to expedite the loan approval process.",
    "imageUrl": "/picture-vocab/358-expedite.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-359-expeditious",
    "sno": 359,
    "word": "Expeditious",
    "phonetic": "/ ek-spi-DISH-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "तेज़ / शीघ्र",
    "englishMeaning": "Done quickly and efficiently",
    "trick": "'Expedite'+'ious' — जो काम को Expedite (तेज़) करे।",
    "synonyms": [
      "Prompt",
      "Swift",
      "Efficient"
    ],
    "antonyms": [
      "Slow",
      "Delayed",
      "Sluggish"
    ],
    "example": "The bank used expeditious methods to clear the customer's loan.",
    "imageUrl": "/picture-vocab/359-expeditious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-360-extant",
    "sno": 360,
    "word": "Extant",
    "phonetic": "/ EK-stuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "जीवित / वर्तमान में मौजूद",
    "englishMeaning": "Still in existence",
    "trick": "'Exist' — Extinct का मतलब विलुप्त और Extant का मतलब जो आज भी जीवित या मौजूद है।",
    "synonyms": [
      "Existing",
      "Current",
      "Surviving"
    ],
    "antonyms": [
      "Extinct",
      "Vanished",
      "Dead"
    ],
    "example": "All banks must follow the extant guidelines issued by the RBI.",
    "imageUrl": "/picture-vocab/360-extant.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-361-extenuate",
    "sno": 361,
    "word": "Extenuate",
    "phonetic": "/ ik-STEN-yoo-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कम करना (गलती की गंभीरता)",
    "englishMeaning": "To lessen the seriousness of a fault",
    "trick": "'Extra'+'Tension'+'ghata' — मजबूरी बताकर अपराध या गलती की गंभीरता को कम करना।",
    "synonyms": [
      "Lessen",
      "Mitigate",
      "Palliate"
    ],
    "antonyms": [
      "Aggravate",
      "Worsen",
      "Intensify"
    ],
    "example": "Even extreme poverty cannot extenuate the crime of bank robbery.",
    "imageUrl": "/picture-vocab/361-extenuate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-362-extol",
    "sno": 362,
    "word": "Extol",
    "phonetic": "/ ik-STOHL /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "प्रशंसा करना",
    "englishMeaning": "To praise enthusiastically",
    "trick": "'Extra'+'Tall' — जो एक्स्ट्रा ऊंचे दर्जे का काम करे उसकी सब प्रशंसा करते हैं।",
    "synonyms": [
      "Praise",
      "Glorify",
      "Laud"
    ],
    "antonyms": [
      "Criticize",
      "Condemn",
      "Denounce"
    ],
    "example": "Financial experts extol the benefits of long-term investments.",
    "imageUrl": "/picture-vocab/362-extol.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-363-extraneous",
    "sno": 363,
    "word": "Extraneous",
    "phonetic": "/ ik-STRAY-nee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "गैर-ज़रूरी / बाहरी / असंबद्ध",
    "englishMeaning": "Irrelevant or unrelated to the subject",
    "trick": "'Extra' — जो बात मुद्दे से बाहर और Extra (गैर-ज़रूरी) हो।",
    "synonyms": [
      "Irrelevant",
      "Unrelated",
      "Extrinsic"
    ],
    "antonyms": [
      "Relevant",
      "Essential",
      "Intrinsic"
    ],
    "example": "Please remove all extraneous details from the final project report.",
    "imageUrl": "/picture-vocab/363-extraneous.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-364-facetious",
    "sno": 364,
    "word": "Facetious",
    "phonetic": "/ fuh-SEE-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मज़ाकिया (गंभीर विषय पर अनुचित मज़ाक)",
    "englishMeaning": "Treating serious matters with inappropriate humor",
    "trick": "'Face'+'Hasi' — गंभीर मीटिंग में भी चेहरे पर हंसी लाकर मज़ाकिया बात करना।",
    "synonyms": [
      "Joking",
      "Flippant",
      "Frivolous"
    ],
    "antonyms": [
      "Serious",
      "Earnest",
      "Solemn"
    ],
    "example": "The boss did not like his facetious remarks during the serious audit meeting.",
    "imageUrl": "/picture-vocab/364-facetious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-365-fallacious",
    "sno": 365,
    "word": "Fallacious",
    "phonetic": "/ fuh-LAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "गलत / भ्रामक",
    "englishMeaning": "Based on a mistaken belief",
    "trick": "'False' — जो बात False हो वो गलत और भ्रामक होती है।",
    "synonyms": [
      "Misleading",
      "False",
      "Erroneous"
    ],
    "antonyms": [
      "True",
      "Valid",
      "Accurate"
    ],
    "example": "The rumor about the bank going bankrupt was completely fallacious.",
    "imageUrl": "/picture-vocab/365-fallacious.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-366-fallacy",
    "sno": 366,
    "word": "Fallacy",
    "phonetic": "/ FAL-uh-see /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भ्रांति / गलत विश्वास",
    "englishMeaning": "A mistaken belief or false idea",
    "trick": "'False'+'acy' — False (झूठी) बात।",
    "synonyms": [
      "Misconception",
      "Delusion",
      "Myth"
    ],
    "antonyms": [
      "Truth",
      "Fact",
      "Reality"
    ],
    "example": "It is a fallacy that all debt is bad; some borrowing fuels growth.",
    "imageUrl": "/picture-vocab/366-fallacy.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-367-falter",
    "sno": 367,
    "word": "Falter",
    "phonetic": "/ FAWL-ter /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "लड़खड़ाना / हिचकिचाना / कमज़ोर पड़ना",
    "englishMeaning": "To lose strength or momentum; to hesitate",
    "trick": "'Fall' — चलते-चलते अचानक Fall होने लगना यानी लड़खड़ाना या कमज़ोर पड़ना।",
    "synonyms": [
      "Hesitate",
      "Waver",
      "Stumble"
    ],
    "antonyms": [
      "Persist",
      "Steady",
      "Continue"
    ],
    "example": "The economic recovery began to falter due to high inflation.",
    "imageUrl": "/picture-vocab/367-falter.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-368-farrago",
    "sno": 368,
    "word": "Farrago",
    "phonetic": "/ fuh-RAY-goh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "मिली-जुली अव्यवस्थित चीज़ें",
    "englishMeaning": "A confused mixture; a hodgepodge",
    "trick": "'Fair'+'Go' — मेले में सब चीज़ों का मिला-जुला ढेर।",
    "synonyms": [
      "Medley",
      "Mishmash",
      "Jumble"
    ],
    "antonyms": [
      "Order",
      "Arrangement"
    ],
    "example": "The report was a farrago of half-truths and unrelated statistics.",
    "imageUrl": "/picture-vocab/368-farrago.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-369-fastidious",
    "sno": 369,
    "word": "Fastidious",
    "phonetic": "/ fa-STID-ee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नखरेबाज़ / हर चीज़ में परफेक्शन चाहने वाला",
    "englishMeaning": "Very attentive to detail; hard to please",
    "trick": "'Fussy'+'Tidy' — Fussy (नखरेबाज़) + Tidy (साफ़-सुथरा) = हर चीज़ में Perfection चाहने वाला।",
    "synonyms": [
      "Meticulous",
      "Particular",
      "Punctilious"
    ],
    "antonyms": [
      "Casual",
      "Easygoing",
      "Sloppy"
    ],
    "example": "Auditors are fastidious when checking the company's financial statements.",
    "imageUrl": "/picture-vocab/369-fastidious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-370-fathom",
    "sno": 370,
    "word": "Fathom",
    "phonetic": "/ FATH-uhm /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "गहराई से समझना / थाह लेना",
    "englishMeaning": "To understand after much thought",
    "trick": "'Thah' — समुद्र की गहराई की थाह लेना यानी किसी गहरी बात को पूरी तरह समझना।",
    "synonyms": [
      "Understand",
      "Comprehend",
      "Grasp"
    ],
    "antonyms": [
      "Misunderstand",
      "Confuse",
      "Ignore"
    ],
    "example": "It is hard to fathom why the company took such a huge financial risk.",
    "imageUrl": "/picture-vocab/370-fathom.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-371-fatuous",
    "sno": 371,
    "word": "Fatuous",
    "phonetic": "/ FACH-oo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मूर्खतापूर्ण / बेवकूफी भरा",
    "englishMeaning": "Silly and pointless; foolish",
    "trick": "'फालतू' — फालतू की बेवकूफी भरी बातें करना, यानी मूर्खतापूर्ण।",
    "synonyms": [
      "Foolish",
      "Silly",
      "Absurd"
    ],
    "antonyms": [
      "Wise",
      "Sensible",
      "Intelligent"
    ],
    "example": "It was a fatuous decision to take a massive loan without a business plan.",
    "imageUrl": "/picture-vocab/371-fatuous.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-372-fecund",
    "sno": 372,
    "word": "Fecund",
    "phonetic": "/ FEE-kuhnd /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "उपजाऊ / उर्वर",
    "englishMeaning": "Capable of producing a lot; fertile",
    "trick": "'Fertile'+'कुंड' — Fertile ज़मीन जो फसलों का कुंड (भंडार) भर दे, यानी उपजाऊ।",
    "synonyms": [
      "Fertile",
      "Productive",
      "Prolific"
    ],
    "antonyms": [
      "Barren",
      "Infertile",
      "Sterile"
    ],
    "example": "The Indian startup ecosystem is highly fecund for new innovations.",
    "imageUrl": "/picture-vocab/372-fecund.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-373-felicitous",
    "sno": 373,
    "word": "Felicitous",
    "phonetic": "/ fi-LIS-i-tuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "उचित / सटीक",
    "englishMeaning": "Well-chosen; apt and pleasing",
    "trick": "'Fit'+'Delicious' — मौके पर बिलकुल Fit और सुनने में मीठी लगने वाली बात, यानी उचित।",
    "synonyms": [
      "Apt",
      "Appropriate",
      "Fitting"
    ],
    "antonyms": [
      "Inapt",
      "Unsuitable",
      "Inappropriate"
    ],
    "example": "His felicitous remarks lightened the mood of the tense meeting.",
    "imageUrl": "/picture-vocab/373-felicitous.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-374-fervor",
    "sno": 374,
    "word": "Fervor",
    "phonetic": "/ FUR-ver /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "जोश / उत्साह",
    "englishMeaning": "Intense passion or enthusiasm",
    "trick": "'Fever' — देशभक्ति का फीवर चढ़ना मतलब जोश में आना।",
    "synonyms": [
      "Passion",
      "Zeal",
      "Ardor"
    ],
    "antonyms": [
      "Apathy",
      "Indifference",
      "Coolness"
    ],
    "example": "The scheme was promoted with great fervor across the country.",
    "imageUrl": "/picture-vocab/374-fervor.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-375-fetter",
    "sno": 375,
    "word": "Fetter",
    "phonetic": "/ FET-er /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "बंधन / जंजीर",
    "englishMeaning": "A restraint; something that restricts freedom",
    "trick": "'Feet'+'Tie' — Feet (पैरों) को Tie करके बांधने वाली जंजीर, यानी बेड़ी / बंधन।",
    "synonyms": [
      "Restrain",
      "Shackle",
      "Chain"
    ],
    "antonyms": [
      "Liberate",
      "Free",
      "Release"
    ],
    "example": "Excessive regulations can fetter the growth of small businesses.",
    "imageUrl": "/picture-vocab/375-fetter.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-376-fiasco",
    "sno": 376,
    "word": "Fiasco",
    "phonetic": "/ fee-AS-koh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भारी विफलता / शर्मनाक असफलता",
    "englishMeaning": "A complete failure, often humiliating",
    "trick": "'फीस'+'खो' — कोचिंग की पूरी फीस खो दी और Result zero, यानी भारी विफलता।",
    "synonyms": [
      "Debacle",
      "Failure",
      "Disaster"
    ],
    "antonyms": [
      "Success",
      "Triumph",
      "Victory"
    ],
    "example": "The product launch was a complete fiasco with zero customer interest.",
    "imageUrl": "/picture-vocab/376-fiasco.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-377-fickle",
    "sno": 377,
    "word": "Fickle",
    "phonetic": "/ FIK-uhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चंचल / अस्थिर",
    "englishMeaning": "Changing frequently; unreliable",
    "trick": "'Fikar'+'Kal' — जिसे हर Kal (पल) Fikar (चिंता) बदल जाए वो चंचल मन है।",
    "synonyms": [
      "Capricious",
      "Inconstant",
      "Erratic"
    ],
    "antonyms": [
      "Constant",
      "Steady",
      "Loyal"
    ],
    "example": "Fickle market conditions make day trading very risky.",
    "imageUrl": "/picture-vocab/377-fickle.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-378-fidelity",
    "sno": 378,
    "word": "Fidelity",
    "phonetic": "/ fuh-DEL-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "निष्ठा / वफादारी",
    "englishMeaning": "Faithfulness and loyalty",
    "trick": "'Fi'+'दिल' — दिल सिर्फ एक के लिए, यानी वफादारी।",
    "synonyms": [
      "Loyalty",
      "Faithfulness",
      "Devotion"
    ],
    "antonyms": [
      "Treachery",
      "Betrayal",
      "Disloyalty"
    ],
    "example": "Fidelity to customer data privacy is a core value of the bank.",
    "imageUrl": "/picture-vocab/378-fidelity.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-379-fiduciary",
    "sno": 379,
    "word": "Fiduciary",
    "phonetic": "/ fi-DOO-shee-er-ee /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "विश्वासपात्र / न्यासी",
    "englishMeaning": "Involving trust, especially with money",
    "trick": "'FD'+'Bharosa' — आप बैंक में FD तभी कराते हैं जब बैंक आपका विश्वासपात्र होता है।",
    "synonyms": [
      "Trustee",
      "Custodial",
      "Guardian"
    ],
    "antonyms": [
      "Untrustworthy",
      "Negligent",
      "Irresponsible"
    ],
    "example": "A fund manager has a fiduciary duty to protect the investors' money.",
    "imageUrl": "/picture-vocab/379-fiduciary.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-380-filch",
    "sno": 380,
    "word": "Filch",
    "phonetic": "/ FILCH /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "छोटी चोरी करना",
    "englishMeaning": "To steal something small",
    "trick": "'फिसला' — दुकान से छोटी चीज़ चुपके से जेब में फिसला ली, यानी छोटी चोरी।",
    "synonyms": [
      "Steal",
      "Pilfer",
      "Swipe"
    ],
    "antonyms": [
      "Restore",
      "Give back"
    ],
    "example": "The clerk was caught trying to filch cash from the till.",
    "imageUrl": "/picture-vocab/380-filch.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-381-fiscal",
    "sno": 381,
    "word": "Fiscal",
    "phonetic": "/ FIS-kuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "राजकोषीय",
    "englishMeaning": "Related to government revenue, taxes, and spending",
    "trick": "'Fees'+'Tax' — सरकार की Tax-कमाई और खर्च का हिसाब।",
    "synonyms": [
      "Financial",
      "Monetary",
      "Budgetary"
    ],
    "antonyms": [
      "Non-financial",
      "Personal"
    ],
    "example": "The finance minister presented the fiscal deficit report.",
    "imageUrl": "/picture-vocab/381-fiscal.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-382-flagrant",
    "sno": 382,
    "word": "Flagrant",
    "phonetic": "/ FLAY-gruhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "खुलेआम / घोर / निंदनीय",
    "englishMeaning": "Conspicuously offensive or bad",
    "trick": "'Flag' — Flag (झंडा) लहराकर सबके सामने खुलेआम नियम तोड़ना, यानी घोर उल्लंघन।",
    "synonyms": [
      "Blatant",
      "Glaring",
      "Outrageous"
    ],
    "antonyms": [
      "Subtle",
      "Hidden",
      "Concealed"
    ],
    "example": "The company was fined for its flagrant violation of tax laws.",
    "imageUrl": "/picture-vocab/382-flagrant.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-383-flamboyant",
    "sno": 383,
    "word": "Flamboyant",
    "phonetic": "/ flam-BOI-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भड़कीला / दिखावटी स्टाइल वाला",
    "englishMeaning": "Showy and elaborate in style",
    "trick": "'Flame'+'ant' — Flame (आग) जैसी भड़कीली स्टाइल।",
    "synonyms": [
      "Showy",
      "Extravagant",
      "Theatrical"
    ],
    "antonyms": [
      "Subdued",
      "Modest",
      "Simple"
    ],
    "example": "The flamboyant businessman always arrived in the flashiest car.",
    "imageUrl": "/picture-vocab/383-flamboyant.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-384-florid",
    "sno": 384,
    "word": "Florid",
    "phonetic": "/ FLAWR-id /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भड़कीला / अत्यधिक सजावटी",
    "englishMeaning": "Excessively ornate or flushed",
    "trick": "'Flower' — फूलों की तरह बहुत सजी हुई और भड़कीली चीज़।",
    "synonyms": [
      "Ornate",
      "Flamboyant",
      "Showy"
    ],
    "antonyms": [
      "Plain",
      "Simple",
      "Subdued"
    ],
    "example": "The manager's florid language could not hide the company's losses.",
    "imageUrl": "/picture-vocab/384-florid.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-385-flout",
    "sno": 385,
    "word": "Flout",
    "phonetic": "/ FLOWT /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अवज्ञा करना / नियम तोड़ना",
    "englishMeaning": "To openly disregard a rule",
    "trick": "'Foul'+'Out' — मैच में फाउल करके रेफरी के नियमों की अवज्ञा करना।",
    "synonyms": [
      "Defy",
      "Violate",
      "Disregard"
    ],
    "antonyms": [
      "Obey",
      "Respect",
      "Comply"
    ],
    "example": "Companies that flout environmental regulations will face heavy fines.",
    "imageUrl": "/picture-vocab/385-flout.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-386-foment",
    "sno": 386,
    "word": "Foment",
    "phonetic": "/ foh-MENT /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "भड़काना / उकसाना (अशांति)",
    "englishMeaning": "To stir up or incite trouble",
    "trick": "'Foam'+'Mental' — लोगों का दिमाग भड़का कर दंगे या अशांति को हवा देना।",
    "synonyms": [
      "Incite",
      "Provoke",
      "Instigate"
    ],
    "antonyms": [
      "Calm",
      "Soothe",
      "Pacify"
    ],
    "example": "Fake news on social media was used to foment panic among bank depositors.",
    "imageUrl": "/picture-vocab/386-foment.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-387-forbearance",
    "sno": 387,
    "word": "Forbearance",
    "phonetic": "/ fawr-BAIR-uhns /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "संयम / सहनशीलता / रियायत",
    "englishMeaning": "Patient self-control; tolerance",
    "trick": "'Bear' — मुसीबत में खुद पर काबू रखना और धैर्य दिखाना।",
    "synonyms": [
      "Patience",
      "Tolerance",
      "Restraint"
    ],
    "antonyms": [
      "Impatience",
      "Intolerance",
      "Aggression"
    ],
    "example": "The RBI announced regulatory forbearance to help small businesses during the crisis.",
    "imageUrl": "/picture-vocab/387-forbearance.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-388-forlorn",
    "sno": 388,
    "word": "Forlorn",
    "phonetic": "/ fawr-LAWRN /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अकेला / उदास / अनाथ सा",
    "englishMeaning": "Pitifully sad and abandoned",
    "trick": "'For'+'Loan' — लोन न चुका पाने के कारण आदमी अकेला और उदास महसूस कर रहा है।",
    "synonyms": [
      "Desolate",
      "Abandoned",
      "Wretched"
    ],
    "antonyms": [
      "Cheerful",
      "Happy",
      "Hopeful"
    ],
    "example": "The abandoned office building looked completely forlorn.",
    "imageUrl": "/picture-vocab/388-forlorn.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-389-formidable",
    "sno": 389,
    "word": "Formidable",
    "phonetic": "/ FAWR-mi-duh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भयानक / डरावना / दुर्जेय",
    "englishMeaning": "Inspiring fear or respect through being large or powerful",
    "trick": "'फौजी'+'Able' — फौजी जैसा ताकतवर Opponent, जिससे डर भी लगे और सम्मान भी।",
    "synonyms": [
      "Daunting",
      "Intimidating",
      "Fearful"
    ],
    "antonyms": [
      "Weak",
      "Easy",
      "Insignificant"
    ],
    "example": "The bank faces a formidable challenge in recovering the bad loans.",
    "imageUrl": "/picture-vocab/389-formidable.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-390-fortitude",
    "sno": 390,
    "word": "Fortitude",
    "phonetic": "/ FAWR-ti-tood /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "साहस / धैर्य",
    "englishMeaning": "Courage in facing pain or adversity",
    "trick": "'Fort'+'Attitude' — मुसीबत के समय किले जैसा मजबूत Attitude और साहस रखना।",
    "synonyms": [
      "Courage",
      "Bravery",
      "Resilience"
    ],
    "antonyms": [
      "Cowardice",
      "Weakness",
      "Timidity"
    ],
    "example": "She bore the financial losses with great fortitude and rebuilt her business.",
    "imageUrl": "/picture-vocab/390-fortitude.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-391-fortuitous",
    "sno": 391,
    "word": "Fortuitous",
    "phonetic": "/ fawr-TOO-i-tuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "संयोग से (अक्सर भाग्यशाली)",
    "englishMeaning": "Happening by chance, often lucky",
    "trick": "'Fortune' — जो किस्मत या संयोग से अचानक मिल जाए।",
    "synonyms": [
      "Accidental",
      "Lucky",
      "Chance"
    ],
    "antonyms": [
      "Planned",
      "Intentional",
      "Deliberate"
    ],
    "example": "Meeting the angel investor on the train was a fortuitous event for his startup.",
    "imageUrl": "/picture-vocab/391-fortuitous.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-392-fracas",
    "sno": 392,
    "word": "Fracas",
    "phonetic": "/ FRAY-kuhs /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "हंगामा / शोरगुल वाला झगड़ा",
    "englishMeaning": "A noisy disturbance or quarrel",
    "trick": "'Fracture'+'Case' — झगड़ा, Fracture, फिर पुलिस Case!",
    "synonyms": [
      "Brawl",
      "Scuffle",
      "Uproar"
    ],
    "antonyms": [
      "Peace",
      "Harmony",
      "Calm"
    ],
    "example": "A fracas broke out between rival groups at the bank's annual meeting.",
    "imageUrl": "/picture-vocab/392-fracas.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-393-fractious",
    "sno": 393,
    "word": "Fractious",
    "phonetic": "/ FRAK-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चिड़चिड़ा / उद्दंड",
    "englishMeaning": "Irritable and quarrelsome",
    "trick": "'Fracture' + 'ious' — जिसका मिज़ाज हर बात पर Fracture (टूट) जाए, यानी चिड़चिड़ा।",
    "synonyms": [
      "Irritable",
      "Unruly",
      "Peevish"
    ],
    "antonyms": [
      "Calm",
      "Compliant",
      "Docile"
    ],
    "example": "The fractious crowd refused to listen to the security guards.",
    "imageUrl": "/picture-vocab/393-fractious.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-394-fragile",
    "sno": 394,
    "word": "Fragile",
    "phonetic": "/ FRAJ-uhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नाज़ुक",
    "englishMeaning": "Easily broken or damaged",
    "trick": "Parcel पर लिखा 'FRAGILE' — काँच का सामान, Handle with care, ज़रा-सा गिरा तो टूटा।",
    "synonyms": [
      "Delicate",
      "Brittle",
      "Breakable"
    ],
    "antonyms": [
      "Strong",
      "Sturdy",
      "Tough"
    ],
    "example": "The global supply chain is still fragile.",
    "imageUrl": "/picture-vocab/394-fragile.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-395-frenetic",
    "sno": 395,
    "word": "Frenetic",
    "phonetic": "/ fruh-NET-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पागलपन भरा / अति उत्तेजित / ताबड़तोड़",
    "englishMeaning": "Fast and energetic in a wild, uncontrolled way",
    "trick": "'Free'+'Net' — Free WiFi मिलते ही सब पागलों की तरह ताबड़तोड़ Download करने लगे।",
    "synonyms": [
      "Frantic",
      "Frenzied",
      "Manic"
    ],
    "antonyms": [
      "Calm",
      "Composed",
      "Relaxed"
    ],
    "example": "There was frenetic buying on the stock exchange after the rate cut news.",
    "imageUrl": "/picture-vocab/395-frenetic.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-396-frivolous",
    "sno": 396,
    "word": "Frivolous",
    "phonetic": "/ FRIV-uh-luhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "तुच्छ / गंभीर नहीं",
    "englishMeaning": "Not having any serious purpose or value",
    "trick": "'Free'+'LOL' — Free time में बस LOL वाले Memes देखना, यानी तुच्छ और बेकार काम।",
    "synonyms": [
      "Trivial",
      "Silly",
      "Flippant"
    ],
    "antonyms": [
      "Serious",
      "Important",
      "Significant"
    ],
    "example": "The court dismissed the lawsuit, calling it completely frivolous.",
    "imageUrl": "/picture-vocab/396-frivolous.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-397-frugal",
    "sno": 397,
    "word": "Frugal",
    "phonetic": "/ FROO-guhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मितव्ययी / किफायती / कंजूस",
    "englishMeaning": "Sparing with money; economical",
    "trick": "'Free'+'Google' — जो पैसे बचाने के लिए हर चीज़ बस Free में Google पर ढूंढे वो मितव्ययी है।",
    "synonyms": [
      "Thrifty",
      "Economical",
      "Sparing"
    ],
    "antonyms": [
      "Extravagant",
      "Wasteful",
      "Lavish"
    ],
    "example": "Living a frugal life in your twenties helps build a strong retirement fund.",
    "imageUrl": "/picture-vocab/397-frugal.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-398-fugacious",
    "sno": 398,
    "word": "Fugacious",
    "phonetic": "/ fyoo-GAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "क्षणिक / जल्दी गायब होने वाला",
    "englishMeaning": "Tending to disappear; fleeting",
    "trick": "'Fuse' (फ्यूज) + 'Gious' — फ्यूज होकर हवा में उड़ जाना, यानी जल्दी गायब होने वाला।",
    "synonyms": [
      "Fleeting",
      "Transient",
      "Ephemeral"
    ],
    "antonyms": [
      "Permanent",
      "Lasting",
      "Enduring"
    ],
    "example": "The beauty of the cherry blossoms is fugacious, lasting only a few weeks.",
    "imageUrl": "/picture-vocab/398-fugacious.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-399-fulminate",
    "sno": 399,
    "word": "Fulminate",
    "phonetic": "/ FUHL-muh-nayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कड़ी निंदा करना / भड़कना",
    "englishMeaning": "To protest strongly or criticize harshly",
    "trick": "'Full'+'Minute' — Full Minute तक ज़ोरदार विरोध में बोलना।",
    "synonyms": [
      "Denounce",
      "Protest",
      "Condemn"
    ],
    "antonyms": [
      "Praise",
      "Approve",
      "Support"
    ],
    "example": "The union fulminated against the sudden salary deductions.",
    "imageUrl": "/picture-vocab/399-fulminate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-400-fulsome",
    "sno": 400,
    "word": "Fulsome",
    "phonetic": "/ FUHL-suhm /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अति चापलूसी भरा / ज़रूरत से ज़्यादा",
    "englishMeaning": "Excessive, especially of praise, to the point of being insincere",
    "trick": "'Full'+'Some' — Full ज़्यादा होकर झूठी तारीफ हो जाना।",
    "synonyms": [
      "Excessive",
      "Overdone",
      "Insincere"
    ],
    "antonyms": [
      "Genuine",
      "Moderate",
      "Sincere"
    ],
    "example": "The CEO received fulsome praise from his inner circle, which rang hollow.",
    "imageUrl": "/picture-vocab/400-fulsome.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-401-furtive",
    "sno": 401,
    "word": "Furtive",
    "phonetic": "/ FUR-tiv /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चोरी-छिपे / गुप्त",
    "englishMeaning": "Done secretly to avoid notice",
    "trick": "'फुर्र' — चिड़िया की तरह चुपके से फुर्र हो जाना, यानी चोरी-छिपे।",
    "synonyms": [
      "Stealthy",
      "Sneaky",
      "Clandestine"
    ],
    "antonyms": [
      "Open",
      "Overt",
      "Transparent"
    ],
    "example": "His furtive glances during the interview raised suspicion.",
    "imageUrl": "/picture-vocab/401-furtive.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-402-gadarene",
    "sno": 402,
    "word": "Gadarene",
    "phonetic": "/ GAD-uh-reen /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अंधाधुंध भागना / उन्मत्त दौड़",
    "englishMeaning": "Rushing headlong, often to destruction",
    "trick": "'गधा'+'Run' — गधों का झुंड बिना सोचे अंधाधुंध भागे, सीधा खाई की ओर।",
    "synonyms": [
      "Reckless",
      "Headlong",
      "Uncontrolled"
    ],
    "antonyms": [
      "Cautious",
      "Careful",
      "Steady"
    ],
    "example": "The Gadarene rush to invest in dubious schemes ended in disaster.",
    "imageUrl": "/picture-vocab/402-gadarene.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-403-gaffe",
    "sno": 403,
    "word": "Gaffe",
    "phonetic": "/ GAF /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "सामाजिक भूल / शर्मनाक भूल",
    "englishMeaning": "An embarrassing blunder in public",
    "trick": "'Gaffe' — छोटी सी गलती पर सबके सामने शर्मिंदगी।",
    "synonyms": [
      "Blunder",
      "Faux pas"
    ],
    "antonyms": [
      "Wisdom",
      "Tact",
      "Correctness"
    ],
    "example": "His gaffe at the board meeting made headlines in the business press.",
    "imageUrl": "/picture-vocab/403-gaffe.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-404-gainsay",
    "sno": 404,
    "word": "Gainsay",
    "phonetic": "/ gayn-SAY /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "इनकार करना / खंडन करना / विरोध करना",
    "englishMeaning": "To deny or contradict a fact",
    "trick": "'Against'+'Say' — किसी सच्ची बात के Against (खिलाफ) कुछ बोलना यानी इनकार करना।",
    "synonyms": [
      "Deny",
      "Contradict",
      "Oppose"
    ],
    "antonyms": [
      "Confirm",
      "Affirm",
      "Agree"
    ],
    "example": "No one can gainsay the fact that UPI has revolutionized Indian banking.",
    "imageUrl": "/picture-vocab/404-gainsay.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-405-galvanize",
    "sno": 405,
    "word": "Galvanize",
    "phonetic": "/ GAL-vuh-nahyz /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "प्रेरित करना / जोश भर देना",
    "englishMeaning": "To shock or excite into taking action",
    "trick": "'Galwan' — गलवान घटना ने पूरे देश को एकजुट होकर कुछ करने के लिए प्रेरित किया।",
    "synonyms": [
      "Motivate",
      "Inspire",
      "Stimulate"
    ],
    "antonyms": [
      "Discourage",
      "Deter",
      "Dampen"
    ],
    "example": "The falling profits helped galvanize the management into taking bold steps.",
    "imageUrl": "/picture-vocab/405-galvanize.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-406-gambit",
    "sno": 406,
    "word": "Gambit",
    "phonetic": "/ GAM-bit /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "चतुर चाल / योजना",
    "englishMeaning": "A strategic move or opening sacrifice",
    "trick": "'Game'+'Bit' — Game में एक चतुर चाल का Bit (हिस्सा)।",
    "synonyms": [
      "Ploy",
      "Maneuver",
      "Stratagem"
    ],
    "antonyms": [
      "Foolishness",
      "Blunder",
      "Mistake"
    ],
    "example": "The sudden tax cut was seen as a political gambit ahead of elections.",
    "imageUrl": "/picture-vocab/406-gambit.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-407-gambol",
    "sno": 407,
    "word": "Gambol",
    "phonetic": "/ GAM-buhl /",
    "partOfSpeech": "Verb/Noun",
    "hindiMeaning": "उछल-कूद करना / मस्ती करना",
    "englishMeaning": "To run or jump about playfully",
    "trick": "'Gum'+'Ball' — रबड़ की उछलने वाली Gumball की तरह बच्चे उछल-कूद करते हैं।",
    "synonyms": [
      "Frolic",
      "Skip",
      "Romp"
    ],
    "antonyms": [
      "Dawdle",
      "Stand still",
      "Mope"
    ],
    "example": "The children gambolled in the garden all afternoon.",
    "imageUrl": "/picture-vocab/407-gambol.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-408-gargantuan",
    "sno": 408,
    "word": "Gargantuan",
    "phonetic": "/ gahr-GAN-choo-uhn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "विशाल / दैत्याकार",
    "englishMeaning": "Extremely large in size or amount",
    "trick": "'Ghar'+'Gainda' — घर जितना बड़ा गैंडा यानी विशाल।",
    "synonyms": [
      "Enormous",
      "Colossal",
      "Huge"
    ],
    "antonyms": [
      "Tiny",
      "Small",
      "Miniature"
    ],
    "example": "The company reported a gargantuan loss of ₹10,000 crore this quarter.",
    "imageUrl": "/picture-vocab/408-gargantuan.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-409-garrulous",
    "sno": 409,
    "word": "Garrulous",
    "phonetic": "/ GAR-uh-luhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बातूनी / बकवास करने वाला",
    "englishMeaning": "Excessively talkative",
    "trick": "'Gali'+'Gali'+'Log' — गली-गली के Log (लोग) बहुत बातूनी होते हैं।",
    "synonyms": [
      "Talkative",
      "Loquacious",
      "Chatty"
    ],
    "antonyms": [
      "Taciturn",
      "Silent",
      "Reticent"
    ],
    "example": "He is so garrulous that meetings with him take twice as long.",
    "imageUrl": "/picture-vocab/409-garrulous.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-410-gauche",
    "sno": 410,
    "word": "Gauche",
    "phonetic": "/ GOHSH /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भद्दा / फूहड़ / सामाजिक रूप से अनाड़ी",
    "englishMeaning": "Awkward and lacking social grace",
    "trick": "'Oh Gosh!' — उसकी अनाड़ी और भद्दी हरकत देखकर सब बोले \"Oh Gosh!\"",
    "synonyms": [
      "Awkward",
      "Clumsy",
      "Tactless"
    ],
    "antonyms": [
      "Graceful",
      "Elegant",
      "Tactful"
    ],
    "example": "Talking loudly about your salary at a formal dinner is considered gauche.",
    "imageUrl": "/picture-vocab/410-gauche.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-411-gaunt",
    "sno": 411,
    "word": "Gaunt",
    "phonetic": "/ GAWNT /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दुबला-पतला / कमज़ोर",
    "englishMeaning": "Extremely thin and bony, often from hunger or illness",
    "trick": "'Gaanth' — इतना दुबला कि हड्डियों की गांठें दिखें।",
    "synonyms": [
      "Emaciated",
      "Skeletal",
      "Haggard"
    ],
    "antonyms": [
      "Plump",
      "Robust",
      "Portly"
    ],
    "example": "The gaunt beggar's eyes told a story of years of hunger.",
    "imageUrl": "/picture-vocab/411-gaunt.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-412-gelid",
    "sno": 412,
    "word": "Gelid",
    "phonetic": "/ JEL-id /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बर्फ जैसा ठंडा",
    "englishMeaning": "Extremely cold or icy",
    "trick": "'Jelly'+'id' — Jelly जैसा ठंडा और जमा हुआ।",
    "synonyms": [
      "Icy",
      "Freezing",
      "Frigid"
    ],
    "antonyms": [
      "Warm",
      "Hot",
      "Balmy"
    ],
    "example": "A gelid wind swept through the northern mountain villages.",
    "imageUrl": "/picture-vocab/412-gelid.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-413-generic",
    "sno": 413,
    "word": "Generic",
    "phonetic": "/ juh-NER-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सामान्य / बिना किसी विशेष ब्रांड का",
    "englishMeaning": "Shared by a whole group; common",
    "trick": "'General' — जेनेरिक दवाइयां किसी खास ब्रांड के नाम से नहीं बल्कि सामान्य नाम से मिलती हैं।",
    "synonyms": [
      "Common",
      "General",
      "Universal"
    ],
    "antonyms": [
      "Specific",
      "Branded",
      "Unique"
    ],
    "example": "The applicant gave a very generic answer instead of specific examples.",
    "imageUrl": "/picture-vocab/413-generic.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-414-germane",
    "sno": 414,
    "word": "Germane",
    "phonetic": "/ jer-MAYN /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "प्रासंगिक / संबंधित",
    "englishMeaning": "Relevant and appropriate to the subject",
    "trick": "'Jad'+'Main' — जो बात मुद्दे की जड़ (Main Point) से जुड़ी हो यानी प्रासंगिक।",
    "synonyms": [
      "Relevant",
      "Pertinent",
      "Applicable"
    ],
    "antonyms": [
      "Irrelevant",
      "Unrelated",
      "Extraneous"
    ],
    "example": "The judge asked the lawyer to keep the arguments germane to the case.",
    "imageUrl": "/picture-vocab/414-germane.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-415-gesticulate",
    "sno": 415,
    "word": "Gesticulate",
    "phonetic": "/ je-STIK-yuh-layt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "इशारे करना / हाथ हिलाना",
    "englishMeaning": "To use gestures while speaking",
    "trick": "'Gesture' — बात करते समय Gesture से इशारे करना।",
    "synonyms": [
      "Signal",
      "Motion",
      "Gesture"
    ],
    "antonyms": [
      "Freeze",
      "Stand still",
      "Be still"
    ],
    "example": "The orator gesticulated passionately while explaining the banking reforms.",
    "imageUrl": "/picture-vocab/415-gesticulate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-416-glib",
    "sno": 416,
    "word": "Glib",
    "phonetic": "/ GLIB /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चिकनी-चुपड़ी / बिना सोचे बोलने वाला",
    "englishMeaning": "Fluent but insincere and shallow",
    "trick": "'G'+'Lib' (Lip) — जिसकी Lip से बिना सोचे बातें निकलें।",
    "synonyms": [
      "Slick",
      "Insincere",
      "Superficial"
    ],
    "antonyms": [
      "Sincere",
      "Genuine",
      "Earnest"
    ],
    "example": "His glib answers failed to convince the interview panel.",
    "imageUrl": "/picture-vocab/416-glib.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-417-gluttonous",
    "sno": 417,
    "word": "Gluttonous",
    "phonetic": "/ GLUHT-n-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पेटू / अति लालची",
    "englishMeaning": "Excessively greedy in eating or consuming",
    "trick": "'Gatagat' — गट-गट करके सब कुछ निगल जाने वाला यानी पेटू।",
    "synonyms": [
      "Greedy",
      "Voracious",
      "Insatiable"
    ],
    "antonyms": [
      "Abstinent",
      "Modest",
      "Restrained"
    ],
    "example": "His gluttonous appetite for acquisitions led the company into debt.",
    "imageUrl": "/picture-vocab/417-gluttonous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-418-gossamer",
    "sno": 418,
    "word": "Gossamer",
    "phonetic": "/ GOS-uh-mer /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "अत्यंत पतला / हल्का",
    "englishMeaning": "Extremely delicate and thin",
    "trick": "'Go'+'Summer' — Summer की हल्की हवा में उड़ता पतला धागा।",
    "synonyms": [
      "Delicate",
      "Filmy",
      "Sheer"
    ],
    "antonyms": [
      "Thick",
      "Coarse",
      "Heavy"
    ],
    "example": "The gossamer fabric of the saree made it look almost weightless.",
    "imageUrl": "/picture-vocab/418-gossamer.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-419-gouge",
    "sno": 419,
    "word": "Gouge",
    "phonetic": "/ GOWJ /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "लूटना / अधिक कीमत वसूलना",
    "englishMeaning": "To swindle or overcharge someone",
    "trick": "'Gaaj' — दुकानदार ने ऊँची कीमत की गाज ग्राहक पर गिरा दी यानी लूट लिया।",
    "synonyms": [
      "Swindle",
      "Cheat",
      "Overcharge"
    ],
    "antonyms": [
      "Undercharge",
      "Fair deal",
      "Give value"
    ],
    "example": "The local vendors often try to gouge tourists during the peak season.",
    "imageUrl": "/picture-vocab/419-gouge.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-420-grandiloquent",
    "sno": 420,
    "word": "Grandiloquent",
    "phonetic": "/ gran-DIL-uh-kwuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बड़बोला / आडंबरपूर्ण भाषा बोलने वाला",
    "englishMeaning": "Using fancy words to impress; pompous",
    "trick": "'Grand'+'Eloquent' — अपनी शान दिखाने के लिए बड़े-बड़े और भारी-भरकम शब्दों में बड़बोलापन दिखाना।",
    "synonyms": [
      "Pompous",
      "Pretentious",
      "Bombastic"
    ],
    "antonyms": [
      "Simple",
      "Humble",
      "Plain"
    ],
    "example": "Investors prefer clear numbers over grandiloquent promises from the CEO.",
    "imageUrl": "/picture-vocab/420-grandiloquent.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-421-grandiose",
    "sno": 421,
    "word": "Grandiose",
    "phonetic": "/ GRAN-dee-ohs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "विशाल / दिखावटी / आडंबरपूर्ण",
    "englishMeaning": "Excessively grand or ambitious",
    "trick": "'Grand' (बड़ा) — Grand से भी ज्यादा विशाल और दिखावटी सोच।",
    "synonyms": [
      "Pompous",
      "Ambitious",
      "Pretentious"
    ],
    "antonyms": [
      "Modest",
      "Simple",
      "Humble"
    ],
    "example": "The grandiose plans of the startup were never achieved on budget.",
    "imageUrl": "/picture-vocab/421-grandiose.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-422-gratuitous",
    "sno": 422,
    "word": "Gratuitous",
    "phonetic": "/ gruh-TOO-i-tuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अकारण / बिना वजह / मुफ्त का",
    "englishMeaning": "Uncalled for; done without good reason",
    "trick": "'Grahak'+'Tu' — बिना किसी वजह के ग्राहक से तू-तड़ाक करना यानी अकारण।",
    "synonyms": [
      "Unwarranted",
      "Unjustified",
      "Uncalled-for"
    ],
    "antonyms": [
      "Justified",
      "Warranted",
      "Called-for"
    ],
    "example": "Avoid giving gratuitous advice to colleagues when they haven't asked for it.",
    "imageUrl": "/picture-vocab/422-gratuitous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-423-gravitas",
    "sno": 423,
    "word": "Gravitas",
    "phonetic": "/ GRAV-i-tahs /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "गंभीरता / रुतबा",
    "englishMeaning": "Dignity, seriousness, or solemnity of manner",
    "trick": "'Grave' (गंभीर) — जिसके चेहरे और आवाज़ में एक शानदार और गंभीर रुतबा हो।",
    "synonyms": [
      "Dignity",
      "Seriousness",
      "Gravity"
    ],
    "antonyms": [
      "Frivolity",
      "Silliness"
    ],
    "example": "The RBI governor spoke with great gravitas during the press conference.",
    "imageUrl": "/picture-vocab/423-gravitas.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-424-gregarious",
    "sno": 424,
    "word": "Gregarious",
    "phonetic": "/ gri-GAIR-ee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मिलनसार / झुंड में रहने वाला",
    "englishMeaning": "Fond of company; sociable",
    "trick": "'Group' — जो इंसान Group में रहना पसंद करे।",
    "synonyms": [
      "Sociable",
      "Outgoing",
      "Friendly"
    ],
    "antonyms": [
      "Reclusive",
      "Introverted",
      "Antisocial"
    ],
    "example": "Sales jobs are best suited for people with a gregarious nature.",
    "imageUrl": "/picture-vocab/424-gregarious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-425-guile",
    "sno": 425,
    "word": "Guile",
    "phonetic": "/ GAHYL /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "चालाकी / छल-कपट / मक्कारी",
    "englishMeaning": "Sly or cunning intelligence",
    "trick": "'Ghayal' — उसने अपनी धूर्त चालाकी और छल-कपट से सीधे-सादे ग्राहकों को ठग कर घायल कर दिया।",
    "synonyms": [
      "Cunning",
      "Deceit",
      "Trickery"
    ],
    "antonyms": [
      "Honesty",
      "Candor",
      "Sincerity"
    ],
    "example": "The conman used charm and guile to trick people into the Ponzi scheme.",
    "imageUrl": "/picture-vocab/425-guile.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-426-gullible",
    "sno": 426,
    "word": "Gullible",
    "phonetic": "/ GUHL-uh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भोला / आसानी से धोखा खाने वाला",
    "englishMeaning": "Easily deceived or tricked",
    "trick": "'Gully'+'able' — Gully के बच्चे को आसानी से बहला लिया जाता है।",
    "synonyms": [
      "Naive",
      "Credulous",
      "Trusting"
    ],
    "antonyms": [
      "Skeptical",
      "Cynical",
      "Distrustful"
    ],
    "example": "Fraudsters target gullible senior citizens with fake investment schemes.",
    "imageUrl": "/picture-vocab/426-gullible.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-427-hackneyed",
    "sno": 427,
    "word": "Hackneyed",
    "phonetic": "/ HAK-need /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "घिसा-पिटा / बहुत पुराना और उबाऊ",
    "englishMeaning": "Overused and thus lacking originality",
    "trick": "'Hack'+'Neend' — एक ही डायलॉग बार-बार सुनकर अब नींद आने लगी है क्योंकि वो बहुत घिसा-पिटा हो चुका है।",
    "synonyms": [
      "Clichéd",
      "Stale",
      "Trite"
    ],
    "antonyms": [
      "Original",
      "Fresh",
      "Novel"
    ],
    "example": "Avoid using hackneyed phrases in your descriptive English essay.",
    "imageUrl": "/picture-vocab/427-hackneyed.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-428-haggard",
    "sno": 428,
    "word": "Haggard",
    "phonetic": "/ HAG-erd /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "थका / कमज़ोर चेहरा",
    "englishMeaning": "Looking exhausted and unwell",
    "trick": "'Hard'+'Guard' — रात भर जागे Guard का थका चेहरा।",
    "synonyms": [
      "Exhausted",
      "Worn-out",
      "Drawn"
    ],
    "antonyms": [
      "Refreshed",
      "Energetic",
      "Radiant"
    ],
    "example": "After the long audit, the manager looked pale and haggard.",
    "imageUrl": "/picture-vocab/428-haggard.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-429-halcyon",
    "sno": 429,
    "word": "Halcyon",
    "phonetic": "/ HAL-see-uhn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शांतिपूर्ण / सुखद और खुशहाल",
    "englishMeaning": "Peaceful and happy, especially of a past time",
    "trick": "'Hello'+'Sun' — जब Hello (सुप्रभात) और Sun (सूरज) वाले सुखद शांतिपूर्ण दिन हों।",
    "synonyms": [
      "Peaceful",
      "Serene",
      "Tranquil"
    ],
    "antonyms": [
      "Turbulent",
      "Chaotic",
      "Stormy"
    ],
    "example": "Veteran bankers often recall the halcyon days of zero cyber fraud.",
    "imageUrl": "/picture-vocab/429-halcyon.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-430-hallowed",
    "sno": 430,
    "word": "Hallowed",
    "phonetic": "/ HAL-ohd /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पवित्र / मुकद्दस",
    "englishMeaning": "Made holy; greatly revered",
    "trick": "'Hallow' = 'Holy' — शब्द में ही Holy (पवित्र) छुपा है यानी पवित्र।",
    "synonyms": [
      "Sacred",
      "Blessed",
      "Consecrated"
    ],
    "antonyms": [
      "Profane",
      "Unholy",
      "Secular"
    ],
    "example": "The hallowed halls of the central bank have seen many historic decisions.",
    "imageUrl": "/picture-vocab/430-hallowed.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-431-haphazard",
    "sno": 431,
    "word": "Haphazard",
    "phonetic": "/ hap-HAZ-erd /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बेतरतीब / बिना योजना",
    "englishMeaning": "With no particular order or plan",
    "trick": "'Half'+'Hazard' — आधा-अधूरा, जैसे-तैसे किया गया काम यानी बेतरतीब।",
    "synonyms": [
      "Random",
      "Disorderly",
      "Chaotic"
    ],
    "antonyms": [
      "Systematic",
      "Ordered",
      "Methodical"
    ],
    "example": "A haphazard approach to investment can be very dangerous.",
    "imageUrl": "/picture-vocab/431-haphazard.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-432-hapless",
    "sno": 432,
    "word": "Hapless",
    "phonetic": "/ HAP-lis /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अभागा / बदनसीब",
    "englishMeaning": "Unlucky and unfortunate",
    "trick": "'Helpless' — जो बेचारा Helpless (असहाय) हो वही अभागा होता है।",
    "synonyms": [
      "Unfortunate",
      "Unlucky",
      "Jinxed"
    ],
    "antonyms": [
      "Fortunate",
      "Lucky",
      "Blessed"
    ],
    "example": "The hapless customers lost their life savings in the chit-fund scam.",
    "imageUrl": "/picture-vocab/432-hapless.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-433-harangue",
    "sno": 433,
    "word": "Harangue",
    "phonetic": "/ huh-RANG /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "लंबा ज़ोरदार भाषण",
    "englishMeaning": "A lengthy and aggressive speech",
    "trick": "'Har'+'Ang' — गुस्से में हर अंग हिला-हिलाकर लंबा और ज़ोरदार भाषण देना।",
    "synonyms": [
      "Tirade",
      "Diatribe",
      "Lecture"
    ],
    "antonyms": [
      "Praise",
      "Compliment",
      "Silence"
    ],
    "example": "The manager delivered a lengthy harangue about discipline and punctuality.",
    "imageUrl": "/picture-vocab/433-harangue.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-434-harbinger",
    "sno": 434,
    "word": "Harbinger",
    "phonetic": "/ HAHR-bin-jer /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "संकेत / अग्रदूत",
    "englishMeaning": "A sign of something coming in the future",
    "trick": "'Har'+'Finger' — हर उंगली से इशारा करके आगे आने वाले ख़तरे का संकेत देना।",
    "synonyms": [
      "Forerunner",
      "Herald",
      "Sign"
    ],
    "antonyms": [
      "Result",
      "Consequence",
      "Aftermath"
    ],
    "example": "The sudden drop in manufacturing output was a harbinger of recession.",
    "imageUrl": "/picture-vocab/434-harbinger.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-435-harridan",
    "sno": 435,
    "word": "Harridan",
    "phonetic": "/ HAR-i-dn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "चिड़चिड़ी बुढ़िया / झगड़ालू औरत",
    "englishMeaning": "A strict, irritable old woman",
    "trick": "'Har'+'Din' — जो बुढ़िया हर दिन सबसे झगड़ा करे।",
    "synonyms": [
      "Shrew",
      "Termagant",
      "Virago"
    ],
    "antonyms": [
      "Sweet old lady",
      "Gentlewoman"
    ],
    "example": "The harridan next door complained about every small noise.",
    "imageUrl": "/picture-vocab/435-harridan.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-436-haughty",
    "sno": 436,
    "word": "Haughty",
    "phonetic": "/ HAW-tee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "घमंडी / मगरूर",
    "englishMeaning": "Arrogantly superior and disdainful",
    "trick": "'Hot' — जो खुद को बहुत Hot समझे वो घमंडी हो जाता है।",
    "synonyms": [
      "Arrogant",
      "Conceited",
      "Proud"
    ],
    "antonyms": [
      "Humble",
      "Modest",
      "Meek"
    ],
    "example": "His haughty attitude makes him very unpopular among his colleagues.",
    "imageUrl": "/picture-vocab/436-haughty.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-437-hawkish",
    "sno": 437,
    "word": "Hawkish",
    "phonetic": "/ HAWK-ish /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सख्त रवैया",
    "englishMeaning": "Favoring aggressive or strict policies (esp. on interest rates)",
    "trick": "'Hawk' — बाज़ की नज़र सख्त रवैये वाली होती है।",
    "synonyms": [
      "Aggressive",
      "Strict",
      "Hardline"
    ],
    "antonyms": [
      "Dovish",
      "Lenient",
      "Soft"
    ],
    "example": "The RBI maintained a hawkish stance to control inflation.",
    "imageUrl": "/picture-vocab/437-hawkish.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-438-hector",
    "sno": 438,
    "word": "Hector",
    "phonetic": "/ HEK-ter /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "धमकाना / डराना / बदजुबानी करना",
    "englishMeaning": "To bully or intimidate someone",
    "trick": "'Hekdi' — हेकड़ी दिखाकर किसी को डराना-धमकाना।",
    "synonyms": [
      "Bully",
      "Intimidate",
      "Harass"
    ],
    "antonyms": [
      "Encourage",
      "Support",
      "Protect"
    ],
    "example": "The senior manager tried to hector the new recruits into working overtime.",
    "imageUrl": "/picture-vocab/438-hector.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-439-hedged",
    "sno": 439,
    "word": "Hedged",
    "phonetic": "/ HEJD /",
    "partOfSpeech": "Verb/Adjective",
    "hindiMeaning": "सुरक्षित किया हुआ (वित्तीय जोखिम से)",
    "englishMeaning": "Protected against risk, especially financially",
    "trick": "'Hedge' — जैसे खेत के चारों तरफ बाड़ लगाकर फसल सुरक्षित करते हैं वैसे नुकसान से बचने के लिए निवेश सुरक्षित करना।",
    "synonyms": [
      "Protected",
      "Safeguarded",
      "Insured"
    ],
    "antonyms": [
      "Exposed",
      "Unprotected",
      "Vulnerable"
    ],
    "example": "The company hedged its foreign currency exposure to avoid losses from rupee falls.",
    "imageUrl": "/picture-vocab/439-hedged.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-440-hedonist",
    "sno": 440,
    "word": "Hedonist",
    "phonetic": "/ HEE-duh-nist /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भोगवादी / सुखवादी",
    "englishMeaning": "A person devoted to pleasure",
    "trick": "'Head'+'On' — जिसका Head सिर्फ भोग-विलास में On रहे।",
    "synonyms": [
      "Pleasure-seeker",
      "Epicurean",
      "Sybarite"
    ],
    "antonyms": [
      "Ascetic",
      "Stoic",
      "Abstainer"
    ],
    "example": "The billionaire lived the life of a hedonist, traveling the world on a yacht.",
    "imageUrl": "/picture-vocab/440-hedonist.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-441-hegemony",
    "sno": 441,
    "word": "Hegemony",
    "phonetic": "/ hi-JEM-uh-nee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "प्रभुत्व / दबदबा",
    "englishMeaning": "Dominance of one group over others",
    "trick": "'Huge'+'Money' — जिसके पास Huge Money हो उसका दबदबा होता है।",
    "synonyms": [
      "Dominance",
      "Supremacy",
      "Authority"
    ],
    "antonyms": [
      "Subordination",
      "Weakness",
      "Inferiority"
    ],
    "example": "The dollar maintains its hegemony in international trade.",
    "imageUrl": "/picture-vocab/441-hegemony.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-442-heinous",
    "sno": 442,
    "word": "Heinous",
    "phonetic": "/ HAY-nuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "जघन्य / घोर पापी / अत्यंत बुरा",
    "englishMeaning": "Utterly wicked or evil",
    "trick": "'Hinsa' — बहुत ही घिनौनी हिंसा और जघन्य अपराध।",
    "synonyms": [
      "Atrocious",
      "Wicked",
      "Monstrous"
    ],
    "antonyms": [
      "Noble",
      "Virtuous",
      "Honorable"
    ],
    "example": "Stealing pension funds of poor widows is a heinous financial crime.",
    "imageUrl": "/picture-vocab/442-heinous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-443-hendiadys",
    "sno": 443,
    "word": "Hendiadys",
    "phonetic": "/ hen-DAHY-uh-dis /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दो शब्दों से एक भाव (अलंकार)",
    "englishMeaning": "A figure of speech using two words connected by 'and' to express one idea",
    "trick": "'Di' (दो) + 'Idea' — दो शब्द, एक Idea; जैसे 'nice and warm' = 'nicely warm'।",
    "synonyms": [
      "Figure of speech"
    ],
    "antonyms": [
      "Literalness",
      "Prose"
    ],
    "example": "Using 'cup and gold' instead of 'golden cup' is an example of hendiadys.",
    "imageUrl": "/picture-vocab/443-hendiadys.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-444-heresy",
    "sno": 444,
    "word": "Heresy",
    "phonetic": "/ HER-uh-see /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "पाषंड / विधर्म",
    "englishMeaning": "A belief or opinion contrary to orthodox religious doctrine",
    "trick": "'Haira'+'See' — ऐसी बात जिसे सुनकर धर्मगुरु हैरान रह जाएं क्योंकि वो धर्म के खिलाफ है।",
    "synonyms": [
      "Heterodoxy",
      "Dissent",
      "Unorthodoxy"
    ],
    "antonyms": [
      "Orthodoxy",
      "Conformity",
      "Belief"
    ],
    "example": "In some strict societies, questioning old traditions is considered heresy.",
    "imageUrl": "/picture-vocab/444-heresy.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-445-heretic",
    "sno": 445,
    "word": "Heretic",
    "phonetic": "/ HER-i-tik /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "विधर्मी / परंपरा के खिलाफ जाने वाला",
    "englishMeaning": "A person holding a belief contrary to established doctrine",
    "trick": "'Heresy'+'Critic' — Heresy (धर्म-विरोधी बात) करने वाला Critic यानी विधर्मी व्यक्ति।",
    "synonyms": [
      "Dissenter",
      "Rebel",
      "Nonconformist"
    ],
    "antonyms": [
      "Believer",
      "Conformist",
      "Orthodox"
    ],
    "example": "Anyone who opposed the ancient customs was considered a heretic.",
    "imageUrl": "/picture-vocab/445-heretic.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-446-hermetic",
    "sno": 446,
    "word": "Hermetic",
    "phonetic": "/ hur-MET-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पूरी तरह बंद / वायुरुद्ध / बाहरी प्रभाव से अछूता",
    "englishMeaning": "Completely sealed; airtight",
    "trick": "'Har'+'Matka' — हर मटके का मुँह इतना टाइट बंद कि हवा भी अंदर न जा सके।",
    "synonyms": [
      "Sealed",
      "Airtight",
      "Closed"
    ],
    "antonyms": [
      "Open",
      "Exposed",
      "Accessible"
    ],
    "example": "No economy can remain hermetic in today's interconnected global market.",
    "imageUrl": "/picture-vocab/446-hermetic.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-447-heterogeneous",
    "sno": 447,
    "word": "Heterogeneous",
    "phonetic": "/ het-er-uh-JEE-nee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "विविध / भिन्न प्रकार का",
    "englishMeaning": "Diverse in character or content",
    "trick": "'Hetero' = 'Hatke' — हटके यानी अलग-अलग तरह के लोगों का मेल।",
    "synonyms": [
      "Diverse",
      "Mixed",
      "Varied"
    ],
    "antonyms": [
      "Uniform",
      "Homogeneous",
      "Identical"
    ],
    "example": "India has a heterogeneous banking customer base across states.",
    "imageUrl": "/picture-vocab/447-heterogeneous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-448-hiatus",
    "sno": 448,
    "word": "Hiatus",
    "phonetic": "/ hahy-AY-tuhs /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "ठहराव / अंतराल / ब्रेक",
    "englishMeaning": "A pause or gap in a sequence",
    "trick": "'Hata'+'Us' — काम से कुछ समय के लिए हट जाना यानी बीच में एक छोटा सा ब्रेक या ठहराव लेना।",
    "synonyms": [
      "Pause",
      "Gap",
      "Break"
    ],
    "antonyms": [
      "Continuation",
      "Continuity",
      "Flow"
    ],
    "example": "After a two-year hiatus, the company resumed its hiring process.",
    "imageUrl": "/picture-vocab/448-hiatus.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-449-hinder",
    "sno": 449,
    "word": "Hinder",
    "phonetic": "/ HIN-der /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बाधा डालना / रोकना",
    "englishMeaning": "To create difficulties that delay progress",
    "trick": "'Behind' — पीछे से खींचकर रोकना यानी रुकावट डालना।",
    "synonyms": [
      "Obstruct",
      "Impede",
      "Hamper"
    ],
    "antonyms": [
      "Assist",
      "Help",
      "Facilitate"
    ],
    "example": "Poor internet connectivity can hinder digital banking in villages.",
    "imageUrl": "/picture-vocab/449-hinder.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-450-hirsute",
    "sno": 450,
    "word": "Hirsute",
    "phonetic": "/ HUR-soot /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बालों से भरा / रोमिल",
    "englishMeaning": "Hairy or shaggy",
    "trick": "'Hair'+'suit' — जिसके शरीर पर Hair का Suit हो।",
    "synonyms": [
      "Hairy",
      "Shaggy",
      "Bristly"
    ],
    "antonyms": [
      "Bald",
      "Smooth",
      "Hairless"
    ],
    "example": "The hirsute traveller in the jungle survived on wild fruits.",
    "imageUrl": "/picture-vocab/450-hirsute.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-451-histrionic",
    "sno": 451,
    "word": "Histrionic",
    "phonetic": "/ his-tree-ON-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नाटकीय / ज़्यादा भावुक",
    "englishMeaning": "Overly theatrical or dramatic",
    "trick": "'Hi'+'Theatre-On' — 'Hi' बोलते ही जिसका Theatre (नाटक) On हो जाए यानी नाटकीय।",
    "synonyms": [
      "Dramatic",
      "Theatrical",
      "Melodramatic"
    ],
    "antonyms": [
      "Natural",
      "Restrained",
      "Genuine"
    ],
    "example": "Her histrionic reaction to a minor error surprised everyone.",
    "imageUrl": "/picture-vocab/451-histrionic.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-452-homogeneous",
    "sno": 452,
    "word": "Homogeneous",
    "phonetic": "/ hoh-muh-JEE-nee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "समान / एक ही प्रकार का / समरूप",
    "englishMeaning": "Of the same kind; uniform in nature",
    "trick": "'Homo' = 'Home' — एक ही घर (Home) के सब लोग एक जैसे यानी समान।",
    "synonyms": [
      "Uniform",
      "Similar",
      "Identical"
    ],
    "antonyms": [
      "Heterogeneous",
      "Diverse",
      "Varied"
    ],
    "example": "Rural markets are not homogeneous; every village has different banking needs.",
    "imageUrl": "/picture-vocab/452-homogeneous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-453-hubris",
    "sno": 453,
    "word": "Hubris",
    "phonetic": "/ HYOO-bris /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "घमंड / अति अभिमान",
    "englishMeaning": "Excessive pride or self-confidence",
    "trick": "'Hub' — जो खुद को दुनिया का Hub (केंद्र) माने उसमें घमंड आ गया।",
    "synonyms": [
      "Arrogance",
      "Conceit",
      "Pride"
    ],
    "antonyms": [
      "Humility",
      "Modesty",
      "Meekness"
    ],
    "example": "His hubris prevented him from taking advice from senior managers.",
    "imageUrl": "/picture-vocab/453-hubris.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-454-hyperbole",
    "sno": 454,
    "word": "Hyperbole",
    "phonetic": "/ hahy-PUR-buh-lee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अतिशयोक्ति (बात को बहुत बढ़ा-चढ़ाकर कहना)",
    "englishMeaning": "Exaggerated statements not meant literally",
    "trick": "'Hyper'+'Boli' — किसी बात को ज़रूरत से ज्यादा Hyper होकर बढ़ा-चढ़ाकर बोलना।",
    "synonyms": [
      "Exaggeration",
      "Overstatement",
      "Magnification"
    ],
    "antonyms": [
      "Understatement",
      "Truth",
      "Accuracy"
    ],
    "example": "Saying that AI will replace all bankers tomorrow is pure hyperbole.",
    "imageUrl": "/picture-vocab/454-hyperbole.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-455-icarian",
    "sno": 455,
    "word": "Icarian",
    "phonetic": "/ ahy-KAIR-ee-uhn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अति साहसिक / जोखिम भरा",
    "englishMeaning": "Over-ambitious or recklessly adventurous",
    "trick": "'I'+'Car' — बिना ब्रेक की Car दौड़ाना यानी अति साहस।",
    "synonyms": [
      "Reckless",
      "Daring",
      "Over-ambitious"
    ],
    "antonyms": [
      "Cautious",
      "Prudent",
      "Safe"
    ],
    "example": "The Icarian investment scheme collapsed within a year.",
    "imageUrl": "/picture-vocab/455-icarian.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-456-ichthyology",
    "sno": 456,
    "word": "Ichthyology",
    "phonetic": "/ ik-thee-OL-uh-jee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "मत्स्य विज्ञान",
    "englishMeaning": "The study of fish",
    "trick": "'Ik-Thi'+'logy' — \"इक थी मछली...\" का अध्ययन।",
    "synonyms": [
      "Fish study"
    ],
    "antonyms": [
      "Ornithology",
      "Botany"
    ],
    "example": "Ichthyology is crucial for understanding marine ecosystems.",
    "imageUrl": "/picture-vocab/456-ichthyology.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-457-iconoclast",
    "sno": 457,
    "word": "Iconoclast",
    "phonetic": "/ ahy-KON-uh-klast /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "परंपरा तोड़ने वाला",
    "englishMeaning": "A person who attacks cherished beliefs or traditions",
    "trick": "'Icon'+'Clash' — जो पुरानी Icons से Clash करे और उन्हें तोड़ दे।",
    "synonyms": [
      "Rebel",
      "Nonconformist",
      "Revolutionary"
    ],
    "antonyms": [
      "Traditionalist",
      "Conformist",
      "Conservative"
    ],
    "example": "The new governor is an iconoclast who changed decades-old banking rules.",
    "imageUrl": "/picture-vocab/457-iconoclast.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-458-idiosyncrasy",
    "sno": 458,
    "word": "Idiosyncrasy",
    "phonetic": "/ id-ee-uh-SING-kruh-see /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अजीब आदत / विचित्रता",
    "englishMeaning": "A distinctive or peculiar habit",
    "trick": "'Idiot'+'Sing'+'Crazy' — हर Idiot की अपनी एक अलग तरह की Sing (आवाज़) और Crazy आदत होती है।",
    "synonyms": [
      "Quirk",
      "Peculiarity",
      "Eccentricity"
    ],
    "antonyms": [
      "Normality",
      "Convention",
      "Usualness"
    ],
    "example": "His idiosyncrasy of reading every file twice amused his colleagues.",
    "imageUrl": "/picture-vocab/458-idiosyncrasy.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-459-idyllic",
    "sno": 459,
    "word": "Idyllic",
    "phonetic": "/ ahy-DIL-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सुखद / ग्रामीण शांति भरा",
    "englishMeaning": "Extremely peaceful and picturesque",
    "trick": "'Ideal'+'ic' — Ideal (आदर्श) गाँव की शांत ज़िंदगी।",
    "synonyms": [
      "Serene",
      "Picturesque",
      "Pastoral"
    ],
    "antonyms": [
      "Hectic",
      "Chaotic",
      "Urban"
    ],
    "example": "The idyllic countryside surroundings made the banker forget city stress.",
    "imageUrl": "/picture-vocab/459-idyllic.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-460-ignoble",
    "sno": 460,
    "word": "Ignoble",
    "phonetic": "/ ig-NOH-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नीच / अशोभनीय",
    "englishMeaning": "Not honorable in character or purpose",
    "trick": "'In' (नहीं) + 'Noble' (महान) — जो Noble न हो बल्कि घटिया हो।",
    "synonyms": [
      "Dishonorable",
      "Base",
      "Mean"
    ],
    "antonyms": [
      "Noble",
      "Honorable",
      "Worthy"
    ],
    "example": "It was an ignoble act to blame the junior clerk for one's own error.",
    "imageUrl": "/picture-vocab/460-ignoble.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-461-ignominious",
    "sno": 461,
    "word": "Ignominious",
    "phonetic": "/ ig-nuh-MIN-ee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अपमानजनक / शर्मनाक",
    "englishMeaning": "Deserving or causing public disgrace",
    "trick": "'Ig'+'Nomin' (No Name) — नाम (इज़्ज़त) मिट्टी में मिल जाए, ऐसा शर्मनाक।",
    "synonyms": [
      "Humiliating",
      "Disgraceful",
      "Shameful"
    ],
    "antonyms": [
      "Honorable",
      "Glorious",
      "Praiseworthy"
    ],
    "example": "The team suffered an ignominious defeat in the final match.",
    "imageUrl": "/picture-vocab/461-ignominious.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-462-ignominy",
    "sno": 462,
    "word": "Ignominy",
    "phonetic": "/ IG-nuh-min-ee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अपमान / बदनामी",
    "englishMeaning": "Deep personal humiliation and disgrace",
    "trick": "'Ig'+'Nomin' (No Name) — नाम (इज़्ज़त) मिट्टी में मिल जाना यानी बदनामी।",
    "synonyms": [
      "Disgrace",
      "Shame",
      "Humiliation"
    ],
    "antonyms": [
      "Honor",
      "Glory",
      "Respect"
    ],
    "example": "The bank's chairman resigned in ignominy after the fraud was exposed.",
    "imageUrl": "/picture-vocab/462-ignominy.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-463-illicit",
    "sno": 463,
    "word": "Illicit",
    "phonetic": "/ i-LIS-it /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अवैध / गैर-कानूनी",
    "englishMeaning": "Forbidden by law or rules",
    "trick": "'Illegal'+'it' — Illegal (गैर-कानूनी) चीज़।",
    "synonyms": [
      "Illegal",
      "Unlawful",
      "Unauthorized"
    ],
    "antonyms": [
      "Legal",
      "Lawful",
      "Permitted"
    ],
    "example": "The RBI is cracking down on illicit money transfers through shell companies.",
    "imageUrl": "/picture-vocab/463-illicit.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-464-imbroglio",
    "sno": 464,
    "word": "Imbroglio",
    "phonetic": "/ im-BROHL-yoh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "उलझी स्थिति / जटिल विवाद",
    "englishMeaning": "A confused or complicated situation",
    "trick": "'Im'+'Bro'+'Glue' — मैं और Bro Glue से चिपक गए, अब छूट ही नहीं पा रहे यानी उलझन।",
    "synonyms": [
      "Complication",
      "Entanglement",
      "Dispute"
    ],
    "antonyms": [
      "Clarity",
      "Simplicity",
      "Resolution"
    ],
    "example": "The merger turned into a legal imbroglio involving three regulators.",
    "imageUrl": "/picture-vocab/464-imbroglio.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-465-imbue",
    "sno": 465,
    "word": "Imbue",
    "phonetic": "/ im-BYOO /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "भावना से भर देना / रंग देना",
    "englishMeaning": "To inspire or permeate with a feeling or quality",
    "trick": "'In'+'Blue' — कपड़े को Blue रंग में डुबोकर पूरा रंग देना, वैसे ही मन को भावना से भर देना।",
    "synonyms": [
      "Infuse",
      "Instill",
      "Inculcate"
    ],
    "antonyms": [
      "Drain",
      "Deprive",
      "Empty"
    ],
    "example": "Good teachers imbue students with curiosity and confidence.",
    "imageUrl": "/picture-vocab/465-imbue.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-466-immure",
    "sno": 466,
    "word": "Immure",
    "phonetic": "/ ih-MYOOR /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कैद करना / दीवारों में बंद करना",
    "englishMeaning": "To enclose or imprison within walls",
    "trick": "'In'+'Mayur' — मोर (मयूर) को दीवारों के अंदर कैद कर दिया।",
    "synonyms": [
      "Imprison",
      "Confine",
      "Incarcerate"
    ],
    "antonyms": [
      "Free",
      "Release",
      "Liberate"
    ],
    "example": "The witness was virtually immured in a safe house until the trial.",
    "imageUrl": "/picture-vocab/466-immure.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-467-immutable",
    "sno": 467,
    "word": "Immutable",
    "phonetic": "/ ih-MYOO-tuh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अपरिवर्तनीय (जो न बदले)",
    "englishMeaning": "Unchanging over time; unchangeable",
    "trick": "'Im' (नहीं) + 'Mutate' — जो वायरस की तरह कभी Mutate न हो यानी कभी न बदले।",
    "synonyms": [
      "Unchangeable",
      "Fixed",
      "Permanent"
    ],
    "antonyms": [
      "Changeable",
      "Mutable",
      "Variable"
    ],
    "example": "Blockchain technology creates an immutable record of financial transactions.",
    "imageUrl": "/picture-vocab/467-immutable.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-468-impair",
    "sno": 468,
    "word": "Impair",
    "phonetic": "/ im-PAIR /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कमज़ोर करना / बिगाड़ना / नुकसान पहुँचाना",
    "englishMeaning": "To weaken or damage",
    "trick": "'In'+'Pair' — पैर में चोट लग जाए तो चलने की क्षमता कमज़ोर हो जाती है।",
    "synonyms": [
      "Weaken",
      "Damage",
      "Harm"
    ],
    "antonyms": [
      "Strengthen",
      "Improve",
      "Enhance"
    ],
    "example": "Rising bad loans can severely impair a bank's lending capacity.",
    "imageUrl": "/picture-vocab/468-impair.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-469-impeccable",
    "sno": 469,
    "word": "Impeccable",
    "phonetic": "/ im-PEK-uh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "निर्दोष / त्रुटिहीन / बेदाग",
    "englishMeaning": "Without fault or error; perfect",
    "trick": "'Im'+'Pakka' — जिसका काम इतना पक्का और परफेक्ट हो कि उसमें कोई गलती न निकाल सके।",
    "synonyms": [
      "Flawless",
      "Perfect",
      "Faultless"
    ],
    "antonyms": [
      "Flawed",
      "Defective",
      "Imperfect"
    ],
    "example": "You need an impeccable credit score to get the lowest interest rate.",
    "imageUrl": "/picture-vocab/469-impeccable.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-470-impecunious",
    "sno": 470,
    "word": "Impecunious",
    "phonetic": "/ im-pi-KYOO-nee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "निर्धन / कंगाल",
    "englishMeaning": "Having little or no money",
    "trick": "'Im'+'Pe'+'Cu' — \"न पैसा, न कुछ\" यानी कंगाल।",
    "synonyms": [
      "Poor",
      "Penniless",
      "Destitute"
    ],
    "antonyms": [
      "Wealthy",
      "Rich",
      "Affluent"
    ],
    "example": "The impecunious student worked part-time to fund his coaching classes.",
    "imageUrl": "/picture-vocab/470-impecunious.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-471-impede",
    "sno": 471,
    "word": "Impede",
    "phonetic": "/ im-PEED /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "रोकना / बाधित करना",
    "englishMeaning": "To delay or block progress",
    "trick": "'Im'+'Ped' (पेड़) — पेड़ गिराकर रास्ता रोकना।",
    "synonyms": [
      "Hinder",
      "Obstruct",
      "Hamper"
    ],
    "antonyms": [
      "Assist",
      "Aid",
      "Facilitate"
    ],
    "example": "Poor infrastructure can impede the growth of digital banking.",
    "imageUrl": "/picture-vocab/471-impede.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-472-impediment",
    "sno": 472,
    "word": "Impediment",
    "phonetic": "/ im-PED-uh-muhnt /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "बाधा",
    "englishMeaning": "Something that slows down or blocks progress",
    "trick": "'Im'+'Ped' (पेड़) — रास्ते में गिरा पेड़ यानी बाधा।",
    "synonyms": [
      "Obstacle",
      "Barrier",
      "Hindrance"
    ],
    "antonyms": [
      "Aid",
      "Assistance",
      "Help"
    ],
    "example": "High inflation is a major impediment to economic growth.",
    "imageUrl": "/picture-vocab/472-impediment.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-473-impel",
    "sno": 473,
    "word": "Impel",
    "phonetic": "/ im-PEL /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "प्रेरित करना / मजबूर करना",
    "englishMeaning": "To drive or force someone to action",
    "trick": "'I am'+'Compel' — मैं Compel (मजबूर) हूँ इसलिए कुछ करने को प्रेरित हूँ।",
    "synonyms": [
      "Force",
      "Drive",
      "Compel"
    ],
    "antonyms": [
      "Discourage",
      "Deter",
      "Restrain"
    ],
    "example": "The need for financial inclusion impelled the RBI to launch Jan Dhan Yojana.",
    "imageUrl": "/picture-vocab/473-impel.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-474-imperious",
    "sno": 474,
    "word": "Imperious",
    "phonetic": "/ im-PEER-ee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अहंकारी / हुक्म चलाने वाला",
    "englishMeaning": "Arrogantly domineering or overbearing",
    "trick": "'I am' + 'Superior' — जो अपने आप को सबसे सुपीरियर और बॉस माने।",
    "synonyms": [
      "Domineering",
      "Arrogant",
      "Overbearing"
    ],
    "antonyms": [
      "Humble",
      "Submissive",
      "Meek"
    ],
    "example": "The imperious manager refused to listen to any employee suggestions.",
    "imageUrl": "/picture-vocab/474-imperious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-475-impertinent",
    "sno": 475,
    "word": "Impertinent",
    "phonetic": "/ im-PUR-tn-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "ढीठ / गुस्ताख / असंगत",
    "englishMeaning": "Rude and not showing proper respect",
    "trick": "'Important' नहीं — जो बड़ों को Important न समझे और उनसे ढीठ होकर बदतमीज़ी से बात करे।",
    "synonyms": [
      "Insolent",
      "Rude",
      "Impudent"
    ],
    "antonyms": [
      "Respectful",
      "Polite",
      "Courteous"
    ],
    "example": "The interviewer was annoyed by the candidate's impertinent reply.",
    "imageUrl": "/picture-vocab/475-impertinent.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-476-impetuous",
    "sno": 476,
    "word": "Impetuous",
    "phonetic": "/ im-PECH-oo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "जल्दबाज़ / बिना सोचे समझे",
    "englishMeaning": "Acting quickly without thought",
    "trick": "'Impatient' — बेसब्र (Impatient) आदमी बिना सोचे-समझे जल्दबाज़ी करता है।",
    "synonyms": [
      "Rash",
      "Hasty",
      "Impulsive"
    ],
    "antonyms": [
      "Cautious",
      "Deliberate",
      "Thoughtful"
    ],
    "example": "The impetuous decision to take a massive loan ruined his finances.",
    "imageUrl": "/picture-vocab/476-impetuous.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-477-implicit",
    "sno": 477,
    "word": "Implicit",
    "phonetic": "/ im-PLIS-it /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "निहित / अप्रत्यक्ष",
    "englishMeaning": "Implied though not directly stated",
    "trick": "'Im' = 'In' (अंदर) — बात अंदर छुपी है यानी निहित। (Explicit: Ex = Exit, बात बाहर खुलकर)",
    "synonyms": [
      "Implied",
      "Unspoken",
      "Tacit"
    ],
    "antonyms": [
      "Explicit",
      "Direct",
      "Stated"
    ],
    "example": "Silence is often taken as implicit agreement in board meetings.",
    "imageUrl": "/picture-vocab/477-implicit.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-478-implode",
    "sno": 478,
    "word": "Implode",
    "phonetic": "/ im-PLOHD /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अंदर की ओर धंसना / अचानक ढह जाना",
    "englishMeaning": "To collapse inward violently",
    "trick": "'Explode' का उल्टा — Explode मतलब बाहर फटना और Implode मतलब अंदर ही अंदर धंस जाना।",
    "synonyms": [
      "Collapse",
      "Crumble",
      "Cave in"
    ],
    "antonyms": [
      "Explode",
      "Burst",
      "Expand"
    ],
    "example": "Heavy debt caused the real estate bubble to implode overnight.",
    "imageUrl": "/picture-vocab/478-implode.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-479-imprecation",
    "sno": 479,
    "word": "Imprecation",
    "phonetic": "/ im-pri-KAY-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "शाप / बद्दुआ",
    "englishMeaning": "A curse",
    "trick": "'Im'+'Preca' (प्रकोप) — प्रकोप (क्रोध) में दी गई बद्दुआ यानी शाप।",
    "synonyms": [
      "Curse",
      "Malediction",
      "Hex"
    ],
    "antonyms": [
      "Blessing",
      "Benediction",
      "Prayer"
    ],
    "example": "In anger, the old man muttered imprecations against his enemies.",
    "imageUrl": "/picture-vocab/479-imprecation.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-480-impromptu",
    "sno": 480,
    "word": "Impromptu",
    "phonetic": "/ im-PROMP-too /",
    "partOfSpeech": "Adjective/Adverb",
    "hindiMeaning": "तत्काल / बिना तैयारी के",
    "englishMeaning": "Done without being planned or rehearsed",
    "trick": "'Prompt'+'Tu' — अचानक (Prompt) कहा गया \"चल तू बोल!\" यानी बिना तैयारी के।",
    "synonyms": [
      "Spontaneous",
      "Unrehearsed",
      "Offhand"
    ],
    "antonyms": [
      "Planned",
      "Rehearsed",
      "Prepared"
    ],
    "example": "The singer gave an impromptu performance at the local cafe.",
    "imageUrl": "/picture-vocab/480-impromptu.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-481-impugn",
    "sno": 481,
    "word": "Impugn",
    "phonetic": "/ im-PYOON /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "चुनौती देना / संदेह करना",
    "englishMeaning": "To attack as false or questionable",
    "trick": "'Impure' — किसी की ईमानदारी को Impure बताकर उस पर सवाल उठाना।",
    "synonyms": [
      "Challenge",
      "Dispute",
      "Contradict"
    ],
    "antonyms": [
      "Support",
      "Endorse",
      "Affirm"
    ],
    "example": "No one dared to impugn the integrity of the RBI governor.",
    "imageUrl": "/picture-vocab/481-impugn.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-482-impute",
    "sno": 482,
    "word": "Impute",
    "phonetic": "/ im-PYOOT /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "आरोप लगाना / दोष मढ़ना",
    "englishMeaning": "To attribute blame or responsibility",
    "trick": "'In'+'Put' — किसी के सिर पर गलती Put (डाल) देना यानी आरोप लगाना।",
    "synonyms": [
      "Attribute",
      "Ascribe",
      "Assign"
    ],
    "antonyms": [
      "Deny",
      "Exonerate",
      "Absolve"
    ],
    "example": "The company imputed the financial losses to rising raw material costs.",
    "imageUrl": "/picture-vocab/482-impute.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-483-inadvertent",
    "sno": 483,
    "word": "Inadvertent",
    "phonetic": "/ in-uhd-VUR-tnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अनजाने में हुआ / बेइरादा",
    "englishMeaning": "Not resulting from deliberate planning; accidental",
    "trick": "'In'+'Attention' नहीं — ध्यान न होने की वजह से जो गलती अनजाने में हो जाए।",
    "synonyms": [
      "Accidental",
      "Unintentional",
      "Unplanned"
    ],
    "antonyms": [
      "Deliberate",
      "Intentional",
      "Planned"
    ],
    "example": "An inadvertent typing error transferred ten lakhs instead of ten thousand.",
    "imageUrl": "/picture-vocab/483-inadvertent.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-484-incessant",
    "sno": 484,
    "word": "Incessant",
    "phonetic": "/ in-SES-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लगातार / बिना रुके",
    "englishMeaning": "Continuing without pause",
    "trick": "'In'+'Cease' — कभी Ceasefire न हो यानी लगातार।",
    "synonyms": [
      "Constant",
      "Unceasing",
      "Continuous"
    ],
    "antonyms": [
      "Intermittent",
      "Periodic",
      "Stopping"
    ],
    "example": "The incessant noise from the construction site disturbed the bank's customers.",
    "imageUrl": "/picture-vocab/484-incessant.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-485-inchoate",
    "sno": 485,
    "word": "Inchoate",
    "phonetic": "/ in-KOH-it /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अविकसित / प्रारंभिक",
    "englishMeaning": "Just begun; not fully formed",
    "trick": "'In'+'Chhote' — अभी ये प्लान बहुत छोटे (शुरुआती) स्तर पर है।",
    "synonyms": [
      "Rudimentary",
      "Embryonic",
      "Incipient"
    ],
    "antonyms": [
      "Complete",
      "Developed",
      "Mature"
    ],
    "example": "The startup's business model is still in an inchoate stage.",
    "imageUrl": "/picture-vocab/485-inchoate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-486-incisive",
    "sno": 486,
    "word": "Incisive",
    "phonetic": "/ in-SAHY-siv /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "तीखा और सटीक / पैना",
    "englishMeaning": "Penetratingly clear and direct",
    "trick": "'In'+'Scissor' — कैंची (Scissor) जैसा तेज़ और सटीक विश्लेषण।",
    "synonyms": [
      "Sharp",
      "Penetrating",
      "Keen"
    ],
    "antonyms": [
      "Vague",
      "Blunt",
      "Dull"
    ],
    "example": "The newspaper published an incisive analysis of the annual budget.",
    "imageUrl": "/picture-vocab/486-incisive.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-487-incontrovertible",
    "sno": 487,
    "word": "Incontrovertible",
    "phonetic": "/ in-kon-truh-VUR-tuh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "निर्विवाद / अकाट्य (जिसे झुठलाया न जा सके)",
    "englishMeaning": "Impossible to deny or dispute",
    "trick": "'In'+'Controversy' — जिस सबूत पर कोई Controversy (विवाद) हो ही न सके यानी निर्विवाद सत्य।",
    "synonyms": [
      "Indisputable",
      "Unquestionable",
      "Irrefutable"
    ],
    "antonyms": [
      "Disputable",
      "Questionable",
      "Debatable"
    ],
    "example": "The investigators presented incontrovertible proof of the digital fraud.",
    "imageUrl": "/picture-vocab/487-incontrovertible.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-488-inculcate",
    "sno": 488,
    "word": "Inculcate",
    "phonetic": "/ in-KUHL-kayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "मन में बैठाना / सिखाना",
    "englishMeaning": "To instill an idea or habit by persistent instruction",
    "trick": "'In'+'Kul' — कुल (परिवार) के संस्कार मन में बैठाना।",
    "synonyms": [
      "Instill",
      "Implant",
      "Indoctrinate"
    ],
    "antonyms": [
      "Erase",
      "Remove",
      "Eliminate"
    ],
    "example": "Parents must inculcate the habit of saving money in children early.",
    "imageUrl": "/picture-vocab/488-inculcate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-489-incumbent",
    "sno": 489,
    "word": "Incumbent",
    "phonetic": "/ in-KUHM-buhnt /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "वर्तमान पदधारी",
    "englishMeaning": "Currently holding an office or position",
    "trick": "'In'+'Cabin' — जो अभी Cabin के अंदर बैठा है यानी वर्तमान पदधारी।",
    "synonyms": [
      "Current",
      "Present",
      "Sitting"
    ],
    "antonyms": [
      "Former",
      "Ex",
      "Outgoing"
    ],
    "example": "The incumbent chairman was re-elected for another term.",
    "imageUrl": "/picture-vocab/489-incumbent.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-490-indefatigable",
    "sno": 490,
    "word": "Indefatigable",
    "phonetic": "/ in-di-FAT-i-guh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अथक / न थकने वाला",
    "englishMeaning": "Tireless; never showing fatigue",
    "trick": "'India'+'Defeat'+'Fatigue' — India को कोई Defeat नहीं कर सकता और Fatigue भी नहीं आती।",
    "synonyms": [
      "Tireless",
      "Unflagging",
      "Persevering"
    ],
    "antonyms": [
      "Weary",
      "Fatigued",
      "Exhausted"
    ],
    "example": "The indefatigable team worked all night to finish the bank audit.",
    "imageUrl": "/picture-vocab/490-indefatigable.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-491-indigenous",
    "sno": 491,
    "word": "Indigenous",
    "phonetic": "/ in-DIJ-uh-nuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "स्वदेशी / स्थानीय",
    "englishMeaning": "Native to a particular place",
    "trick": "'Indi'+'Gen' — जो इंडिया में ही पैदा हुआ या बना हो, स्वदेशी।",
    "synonyms": [
      "Native",
      "Local",
      "Aboriginal"
    ],
    "antonyms": [
      "Foreign",
      "Imported",
      "Alien"
    ],
    "example": "The government is promoting indigenous technology in the banking sector.",
    "imageUrl": "/picture-vocab/491-indigenous.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-492-indigent",
    "sno": 492,
    "word": "Indigent",
    "phonetic": "/ IN-di-juhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "गरीब / निर्धन / दरिद्र",
    "englishMeaning": "Extremely poor; needy",
    "trick": "'Indi'+'Tang' (तंगहाल) — जिसकी जेब हमेशा तंग रहे और जो बेहद गरीब व ज़रूरतमंद हो।",
    "synonyms": [
      "Poor",
      "Destitute",
      "Impoverished"
    ],
    "antonyms": [
      "Wealthy",
      "Rich",
      "Affluent"
    ],
    "example": "Microfinance institutions provide small loans to indigent families.",
    "imageUrl": "/picture-vocab/492-indigent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-493-indolent",
    "sno": 493,
    "word": "Indolent",
    "phonetic": "/ IN-duh-luhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "आलसी / सुस्त",
    "englishMeaning": "Habitually lazy; avoiding activity",
    "trick": "'In'+'Dole' — जो अपनी जगह से हिले-डुले भी नहीं वो आलसी।",
    "synonyms": [
      "Lazy",
      "Slothful",
      "Idle"
    ],
    "antonyms": [
      "Active",
      "Industrious",
      "Energetic"
    ],
    "example": "An indolent employee cannot survive in the fast-paced corporate world.",
    "imageUrl": "/picture-vocab/493-indolent.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-494-indomitable",
    "sno": 494,
    "word": "Indomitable",
    "phonetic": "/ in-DOM-i-tuh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अदम्य / अजेय",
    "englishMeaning": "Impossible to defeat or subdue",
    "trick": "'In'+'Dominate' — जिसे कोई Dominate न कर सके।",
    "synonyms": [
      "Unconquerable",
      "Invincible",
      "Resolute"
    ],
    "antonyms": [
      "Weak",
      "Subduable",
      "Yielding"
    ],
    "example": "Her indomitable spirit helped her rebuild the business after the crash.",
    "imageUrl": "/picture-vocab/494-indomitable.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-495-ineffable",
    "sno": 495,
    "word": "Ineffable",
    "phonetic": "/ in-EF-uh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अवर्णनीय (शब्दों में न कहा जा सके)",
    "englishMeaning": "Too great to be described in words",
    "trick": "'In'+'Fable' — जिसे Fable (कहानी) में भी बयान न किया जा सके।",
    "synonyms": [
      "Indescribable",
      "Inexpressible",
      "Unutterable"
    ],
    "antonyms": [
      "Expressible",
      "Describable",
      "Ordinary"
    ],
    "example": "Clearing the final exam brought him ineffable joy.",
    "imageUrl": "/picture-vocab/495-ineffable.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-496-ineluctable",
    "sno": 496,
    "word": "Ineluctable",
    "phonetic": "/ in-i-LUHK-tuh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अनिवार्य / अपरिहार्य (जिससे बचा न जा सके)",
    "englishMeaning": "Unable to be avoided or escaped",
    "trick": "'In'+'Luck'+'Taal' — किस्मत के लिखे को कोई टाल नहीं सकता वह अनिवार्य है।",
    "synonyms": [
      "Unavoidable",
      "Inevitable",
      "Unescapable"
    ],
    "antonyms": [
      "Avoidable",
      "Escapable",
      "Preventable"
    ],
    "example": "Digital transformation is an ineluctable reality for modern banks.",
    "imageUrl": "/picture-vocab/496-ineluctable.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-497-inept",
    "sno": 497,
    "word": "Inept",
    "phonetic": "/ in-EPT /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अकुशल / अयोग्य / अनाड़ी",
    "englishMeaning": "Having no skill; clumsy",
    "trick": "'In'+'Expert' — जो अपने काम में बिल्कुल भी Expert न हो यानी अकुशल और अनाड़ी।",
    "synonyms": [
      "Clumsy",
      "Incompetent",
      "Unskilled"
    ],
    "antonyms": [
      "Skillful",
      "Competent",
      "Adept"
    ],
    "example": "The company suffered losses due to inept financial management.",
    "imageUrl": "/picture-vocab/497-inept.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-498-inexorable",
    "sno": 498,
    "word": "Inexorable",
    "phonetic": "/ in-EK-ser-uh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अटल / जिसे रोका न जा सके / निर्मम",
    "englishMeaning": "Impossible to stop or change",
    "trick": "'In'+'Roka' — समय की रफ़्तार या महंगाई जो बिना रुके लगातार बढ़ती ही जाए।",
    "synonyms": [
      "Relentless",
      "Unstoppable",
      "Inevitable"
    ],
    "antonyms": [
      "Stoppable",
      "Yielding",
      "Flexible"
    ],
    "example": "The inexorable rise in automation is changing the nature of banking jobs.",
    "imageUrl": "/picture-vocab/498-inexorable.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-499-infinitesimal",
    "sno": 499,
    "word": "Infinitesimal",
    "phonetic": "/ in-fin-i-TES-uh-muhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बहुत छोटा / अतिसूक्ष्म",
    "englishMeaning": "Extremely small; tiny",
    "trick": "'Infinite'+'Small' — डेसीमल के बाद अनंत ज़ीरो लगा दो तो संख्या बहुत ही सूक्ष्म हो जाती है।",
    "synonyms": [
      "Tiny",
      "Minute",
      "Microscopic"
    ],
    "antonyms": [
      "Huge",
      "Enormous",
      "Massive"
    ],
    "example": "The chances of a security breach in this encrypted system are infinitesimal.",
    "imageUrl": "/picture-vocab/499-infinitesimal.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-500-inflated",
    "sno": 500,
    "word": "Inflated",
    "phonetic": "/ in-FLAY-tid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बढ़ा हुआ",
    "englishMeaning": "Expanded or increased beyond normal",
    "trick": "'In'+'Flat' — Flat टायर में हवा In (अंदर) भरी तो वो फूलकर बढ़ गया।",
    "synonyms": [
      "Bloated",
      "Overpriced",
      "Exaggerated"
    ],
    "antonyms": [
      "Deflated",
      "Reduced",
      "Realistic"
    ],
    "example": "Inflated property prices make housing unaffordable for many.",
    "imageUrl": "/picture-vocab/500-inflated.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-501-inflation",
    "sno": 501,
    "word": "Inflation",
    "phonetic": "/ in-FLAY-shun /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "महंगाई / मुद्रास्फीति",
    "englishMeaning": "A general rise in prices; decrease in money's value",
    "trick": "'Inflate' (फूलना) — गुब्बारे की तरह पैसों की कीमत कम होना और चीज़ों के दाम फूलना।",
    "synonyms": [
      "Price rise",
      "Escalation",
      "Expansion"
    ],
    "antonyms": [
      "Deflation",
      "Reduction",
      "Contraction"
    ],
    "example": "High food prices are the primary driver of retail inflation this month.",
    "imageUrl": "/picture-vocab/501-inflation.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-502-ingratiate",
    "sno": 502,
    "word": "Ingratiate",
    "phonetic": "/ in-GRAY-shee-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "मन में जगह बनाना / खुश करना",
    "englishMeaning": "To bring oneself into favor by deliberate effort",
    "trick": "'In'+'Great'+'Ji' — बॉस को बार-बार 'Great जी!' बोलकर उसके मन में जगह बनाना।",
    "synonyms": [
      "Flatter",
      "Curry favor",
      "Win over"
    ],
    "antonyms": [
      "Offend",
      "Alienate",
      "Displease"
    ],
    "example": "He tried to ingratiate himself with the new branch manager by doing small favors.",
    "imageUrl": "/picture-vocab/502-ingratiate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-503-inherent",
    "sno": 503,
    "word": "Inherent",
    "phonetic": "/ in-HEER-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "स्वाभाविक / अंतर्निहित / जन्मजात",
    "englishMeaning": "Existing as a natural, permanent part of something",
    "trick": "'In' (अंदर) + 'Here' (यहाँ) — जो गुण जन्म से आपके अंदर ही मौजूद हो।",
    "synonyms": [
      "Intrinsic",
      "Innate",
      "Built-in"
    ],
    "antonyms": [
      "Extrinsic",
      "Acquired",
      "External"
    ],
    "example": "Volatility is an inherent feature of the equity market.",
    "imageUrl": "/picture-vocab/503-inherent.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-504-inimical",
    "sno": 504,
    "word": "Inimical",
    "phonetic": "/ ih-NIM-i-kuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "हानिकारक / विरोधी",
    "englishMeaning": "Tending to harm or obstruct",
    "trick": "'Enemy'+'Kal' — Enemy हमेशा आपके लिए हानिकारक होता है।",
    "synonyms": [
      "Harmful",
      "Hostile",
      "Detrimental"
    ],
    "antonyms": [
      "Beneficial",
      "Helpful",
      "Friendly"
    ],
    "example": "High inflation is inimical to steady economic growth.",
    "imageUrl": "/picture-vocab/504-inimical.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-505-innocuous",
    "sno": 505,
    "word": "Innocuous",
    "phonetic": "/ ih-NOK-yoo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "हानिरहित / सीधा-सादा",
    "englishMeaning": "Not harmful or offensive",
    "trick": "'Innocent' — जो चीज़ बिल्कुल मासूम और सीधी-सादी हो जिससे किसी को नुकसान न पहुँचे।",
    "synonyms": [
      "Harmless",
      "Benign",
      "Safe"
    ],
    "antonyms": [
      "Harmful",
      "Dangerous",
      "Toxic"
    ],
    "example": "He made an innocuous joke to break the ice during the meeting.",
    "imageUrl": "/picture-vocab/505-innocuous.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-506-insatiable",
    "sno": 506,
    "word": "Insatiable",
    "phonetic": "/ in-SAY-shuh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अतृप्त / जिसे कभी संतुष्ट न किया जा सके",
    "englishMeaning": "Impossible to satisfy",
    "trick": "'In'+'Satisfy' — जिसे कभी Satisfy (संतुष्ट) न किया जा सके वो अतृप्त है।",
    "synonyms": [
      "Unquenchable",
      "Voracious",
      "Greedy"
    ],
    "antonyms": [
      "Satisfiable",
      "Content",
      "Satiated"
    ],
    "example": "The CEO had an insatiable appetite for acquiring smaller fintech startups.",
    "imageUrl": "/picture-vocab/506-insatiable.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-507-insidious",
    "sno": 507,
    "word": "Insidious",
    "phonetic": "/ in-SID-ee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कपटी / चुपचाप नुकसान पहुँचाने वाला / घातक",
    "englishMeaning": "Proceeding in a gradual, subtle way but with harmful effects",
    "trick": "'Inside' (अंदर ही अंदर) — दीमक या धीमे ज़हर की तरह जो अंदर ही अंदर चुपचाप भारी नुकसान पहुँचाए।",
    "synonyms": [
      "Subtle",
      "Stealthy",
      "Treacherous"
    ],
    "antonyms": [
      "Obvious",
      "Harmless",
      "Beneficial"
    ],
    "example": "Inflation is an insidious tax that slowly eats away your savings.",
    "imageUrl": "/picture-vocab/507-insidious.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-508-insipid",
    "sno": 508,
    "word": "Insipid",
    "phonetic": "/ in-SIP-id /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "फीका / बेस्वाद / नीरस",
    "englishMeaning": "Lacking flavor, interest, or excitement",
    "trick": "'In'+'Sip' — चाय की एक Sip (घूंट) लेते ही पता चल गया चाय फीकी है।",
    "synonyms": [
      "Bland",
      "Dull",
      "Tasteless"
    ],
    "antonyms": [
      "Flavorful",
      "Exciting",
      "Lively"
    ],
    "example": "The company's new advertisement campaign was dull and insipid.",
    "imageUrl": "/picture-vocab/508-insipid.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-509-insolent",
    "sno": 509,
    "word": "Insolent",
    "phonetic": "/ IN-suh-luhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "ढीठ / बदतमीज़ / असभ्य",
    "englishMeaning": "Rude and disrespectful",
    "trick": "'Insult' — जो बात-बात पर बड़ों की Insult करे वो ढीठ है।",
    "synonyms": [
      "Impertinent",
      "Rude",
      "Impudent"
    ],
    "antonyms": [
      "Polite",
      "Respectful",
      "Courteous"
    ],
    "example": "The clerk was suspended for his insolent behavior toward the manager.",
    "imageUrl": "/picture-vocab/509-insolent.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-510-insolvent",
    "sno": 510,
    "word": "Insolvent",
    "phonetic": "/ in-SOL-vuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दिवालिया / कर्ज़ चुकाने में असमर्थ",
    "englishMeaning": "Unable to pay debts",
    "trick": "'In'+'Solve'+'Rent' — जो अपना Rent और Loan Solve न कर सके वो दिवालिया है।",
    "synonyms": [
      "Bankrupt",
      "Broke",
      "Penniless"
    ],
    "antonyms": [
      "Solvent",
      "Wealthy",
      "Creditworthy"
    ],
    "example": "The bank seized the assets of the insolvent borrower.",
    "imageUrl": "/picture-vocab/510-insolvent.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-511-insouciant",
    "sno": 511,
    "word": "Insouciant",
    "phonetic": "/ in-SOO-see-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बेपरवाह / निश्चिंत",
    "englishMeaning": "Showing a casual lack of concern",
    "trick": "'In'+'Sochi' — जिसने कुछ Sochi ही नहीं, वो बेफिक्र।",
    "synonyms": [
      "Carefree",
      "Nonchalant",
      "Indifferent"
    ],
    "antonyms": [
      "Concerned",
      "Anxious",
      "Worried"
    ],
    "example": "His insouciant attitude toward the deadline annoyed his team.",
    "imageUrl": "/picture-vocab/511-insouciant.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-512-insular",
    "sno": 512,
    "word": "Insular",
    "phonetic": "/ IN-suh-ler /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "संकुचित विचार वाला / अलग-थलग",
    "englishMeaning": "Narrow-minded; isolated from outside influence",
    "trick": "'Insulation' — जो अपने दिमाग के चारों तरफ़ परत चढ़ा ले और बाहरी दुनिया के नए विचारों को न अपनाए।",
    "synonyms": [
      "Narrow-minded",
      "Isolated",
      "Parochial"
    ],
    "antonyms": [
      "Open-minded",
      "Cosmopolitan",
      "Global"
    ],
    "example": "Companies with an insular mindset often fail in global markets.",
    "imageUrl": "/picture-vocab/512-insular.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-513-interlocutor",
    "sno": 513,
    "word": "Interlocutor",
    "phonetic": "/ in-ter-LOK-yuh-ter /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "वार्ताकार / बातचीत में शामिल व्यक्ति",
    "englishMeaning": "A person who takes part in a dialogue or conversation",
    "trick": "'Inter'+'Lok'+'Talk' — बातचीत के बीच (Inter) बैठे लोग (Lok) जो Talk करें, वो वार्ताकार।",
    "synonyms": [
      "Speaker",
      "Conversationalist",
      "Participant"
    ],
    "antonyms": [
      "Listener",
      "Audience",
      "Bystander"
    ],
    "example": "The interviewer was a tough interlocutor, asking very tricky questions.",
    "imageUrl": "/picture-vocab/513-interlocutor.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-514-intermittent",
    "sno": 514,
    "word": "Intermittent",
    "phonetic": "/ in-ter-MIT-nt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "रुक-रुक कर होने वाला / अनियमित",
    "englishMeaning": "Occurring at irregular intervals; not continuous",
    "trick": "'Interval'+'Minute' — फिल्म के Interval की तरह जो काम लगातार न होकर रुक-रुक कर हो।",
    "synonyms": [
      "Sporadic",
      "Periodic",
      "Irregular"
    ],
    "antonyms": [
      "Continuous",
      "Constant",
      "Steady"
    ],
    "example": "Intermittent server downtime caused trouble for UPI users today.",
    "imageUrl": "/picture-vocab/514-intermittent.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-515-intractable",
    "sno": 515,
    "word": "Intractable",
    "phonetic": "/ in-TRAK-tuh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बेहद कठिन / ज़िद्दी / अनियंत्रित",
    "englishMeaning": "Hard to control or solve",
    "trick": "'In'+'Track' — जिस समस्या या ज़िद्दी इंसान को वापस सही Track (रास्ते) पर लाना बहुत मुश्किल हो।",
    "synonyms": [
      "Stubborn",
      "Unmanageable",
      "Difficult"
    ],
    "antonyms": [
      "Tractable",
      "Manageable",
      "Compliant"
    ],
    "example": "Unemployment remains an intractable problem for many developing economies.",
    "imageUrl": "/picture-vocab/515-intractable.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-516-intransigent",
    "sno": 516,
    "word": "Intransigent",
    "phonetic": "/ in-TRAN-si-juhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "ज़िद्दी / अड़ियल / समझौता न करने वाला",
    "englishMeaning": "Refusing to compromise or change one's views",
    "trick": "'In'+'Tass-se-Mass'+'Gent' — ऐसा Gent जो अपनी बात से टस-से-मस न हो और कोई समझौता न करे।",
    "synonyms": [
      "Uncompromising",
      "Adamant",
      "Obstinate"
    ],
    "antonyms": [
      "Flexible",
      "Yielding",
      "Compromising"
    ],
    "example": "Talks failed because the union leaders remained intransigent on their demands.",
    "imageUrl": "/picture-vocab/516-intransigent.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-517-intrepid",
    "sno": 517,
    "word": "Intrepid",
    "phonetic": "/ in-TREP-id /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "निडर / साहसी",
    "englishMeaning": "Fearless; adventurous",
    "trick": "'In'+'Trap' — जो मुसीबत के Trap (जाल) में फँसकर भी न डरे वो निडर है।",
    "synonyms": [
      "Fearless",
      "Bold",
      "Courageous"
    ],
    "antonyms": [
      "Fearful",
      "Timid",
      "Cowardly"
    ],
    "example": "Intrepid entrepreneurs often invest in unexplored markets.",
    "imageUrl": "/picture-vocab/517-intrepid.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-518-inundate",
    "sno": 518,
    "word": "Inundate",
    "phonetic": "/ IN-uhn-dayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बाढ़ ला देना / ढेर लगा देना / भर देना",
    "englishMeaning": "To overwhelm with too much of something",
    "trick": "'In'+'Under'+'Water' — In (अंदर) सब Under (नीचे) पानी के, यानी बाढ़ या भरमार।",
    "synonyms": [
      "Flood",
      "Overwhelm",
      "Swamp"
    ],
    "antonyms": [
      "Drain",
      "Empty",
      "Deplete"
    ],
    "example": "The bank helpline was inundated with calls after the server crashed.",
    "imageUrl": "/picture-vocab/518-inundate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-519-invective",
    "sno": 519,
    "word": "Invective",
    "phonetic": "/ in-VEK-tiv /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "गाली-गलौज / अपमानजनक भाषा / कटु निंदा",
    "englishMeaning": "Insulting, abusive language",
    "trick": "'In'+'Bakte' — गुस्से में किसी को उल्टा-सीधा बकना और गाली-गलौज या अपमानजनक भाषा बोलना।",
    "synonyms": [
      "Abuse",
      "Vituperation",
      "Denunciation"
    ],
    "antonyms": [
      "Praise",
      "Compliment",
      "Acclaim"
    ],
    "example": "A professional debate should rely on facts, not personal invective.",
    "imageUrl": "/picture-vocab/519-invective.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-520-inveigle",
    "sno": 520,
    "word": "Inveigle",
    "phonetic": "/ in-VAY-guhl /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "फुसलाना / बहकाना",
    "englishMeaning": "To persuade someone through deception",
    "trick": "'In'+'Vehicle' — Vehicle में बिठाकर बहला-फुसलाकर ले जाना।",
    "synonyms": [
      "Entice",
      "Coax",
      "Lure"
    ],
    "antonyms": [
      "Deter",
      "Discourage",
      "Repel"
    ],
    "example": "The conman inveigled the senior citizen into signing over his property.",
    "imageUrl": "/picture-vocab/520-inveigle.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-521-inveterate",
    "sno": 521,
    "word": "Inveterate",
    "phonetic": "/ in-VET-er-it /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पक्का / कट्टर (आदत से मजबूर)",
    "englishMeaning": "Long-established and unlikely to change",
    "trick": "'In'+'Veteran' — जो किसी आदत में पुराना Veteran (अनुभवी) हो चुका हो।",
    "synonyms": [
      "Habitual",
      "Chronic",
      "Confirmed"
    ],
    "antonyms": [
      "Occasional",
      "Temporary",
      "Casual"
    ],
    "example": "Never lend money to an inveterate gambler.",
    "imageUrl": "/picture-vocab/521-inveterate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-522-irascible",
    "sno": 522,
    "word": "Irascible",
    "phonetic": "/ ih-RAS-uh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "गुस्सैल / चिड़चिड़ा",
    "englishMeaning": "Easily angered",
    "trick": "'I'+'Rash' — Rash driver की तरह छोटी-सी बात पर भड़क जाने वाला गुस्सैल इंसान।",
    "synonyms": [
      "Irritable",
      "Testy",
      "Short-tempered"
    ],
    "antonyms": [
      "Calm",
      "Patient",
      "Easygoing"
    ],
    "example": "It is hard to work under an irascible boss.",
    "imageUrl": "/picture-vocab/522-irascible.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-523-irenic",
    "sno": 523,
    "word": "Irenic",
    "phonetic": "/ ahy-REN-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शांतिप्रिय / शांति चाहने वाला",
    "englishMeaning": "Aiming or promoting peace",
    "trick": "'I'+'Rain' — Rain के बाद सब शांत, यानी शांतिप्रिय।",
    "synonyms": [
      "Peaceful",
      "Pacifist",
      "Conciliatory"
    ],
    "antonyms": [
      "Warlike",
      "Aggressive",
      "Hostile"
    ],
    "example": "The bank took an irenic approach to resolving the dispute with the union.",
    "imageUrl": "/picture-vocab/523-irenic.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-524-irrevocable",
    "sno": 524,
    "word": "Irrevocable",
    "phonetic": "/ ih-REV-uh-kuh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अटल / अपरिवर्तनीय (जिसे रद्द न किया जा सके)",
    "englishMeaning": "Not able to be changed or reversed",
    "trick": "'Ir'+'Revoke' — ऐसा फैसला जिसे एक बार जारी करने के बाद वापस न लिया जा सके।",
    "synonyms": [
      "Permanent",
      "Unalterable",
      "Final"
    ],
    "antonyms": [
      "Revocable",
      "Reversible",
      "Temporary"
    ],
    "example": "The exporter demanded an irrevocable letter of credit from the buyer's bank.",
    "imageUrl": "/picture-vocab/524-irrevocable.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-525-jackanapes",
    "sno": 525,
    "word": "Jackanapes",
    "phonetic": "/ JAK-uh-nayps /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "शरारती / घमंडी / छोटा-मोटा",
    "englishMeaning": "An impudent or conceited person",
    "trick": "'Jack'+'Ape' — Jack नाम का लड़का जो Ape (बंदर) की तरह उछल-कूद और अकड़ दिखाए।",
    "synonyms": [
      "Rascal",
      "Upstart",
      "Brat"
    ],
    "antonyms": [
      "Gentleman",
      "Humble person",
      "Sage"
    ],
    "example": "The young jackanapes in the office thought he could run the bank better than the CEO.",
    "imageUrl": "/picture-vocab/525-jackanapes.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-526-jactation",
    "sno": 526,
    "word": "Jactation",
    "phonetic": "/ jak-TAY-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "डींग हांकना / शेखी",
    "englishMeaning": "Boasting or bragging",
    "trick": "'Jack'+'Station' — Station पर खड़े Jack की डींगें।",
    "synonyms": [
      "Boasting",
      "Braggadocio",
      "Swagger"
    ],
    "antonyms": [
      "Humility",
      "Modesty",
      "Silence"
    ],
    "example": "The politician's jactation about his achievements bored the audience.",
    "imageUrl": "/picture-vocab/526-jactation.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-527-jactitate",
    "sno": 527,
    "word": "Jactitate",
    "phonetic": "/ jak-ti-TAYT /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बार-बार फेंकना / उछालना",
    "englishMeaning": "To fling or toss about",
    "trick": "'Jack'+'Titli' — Jack तितली (Titli) पकड़ने के लिए हाथ इधर-उधर उछालता है।",
    "synonyms": [
      "Toss",
      "Fling",
      "Shake"
    ],
    "antonyms": [
      "Hold",
      "Steady",
      "Calm"
    ],
    "example": "The boxer jactitated his gloves before the match began.",
    "imageUrl": "/picture-vocab/527-jactitate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-528-jactitation",
    "sno": 528,
    "word": "Jactitation",
    "phonetic": "/ jak-ti-TAY-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "डींग हांकना / शेखी",
    "englishMeaning": "The act of boasting or bragging",
    "trick": "'Jack'+'Station' — Jack रेलवे Station पर खड़ा होकर सबको अपनी शेखी सुनाता है।",
    "synonyms": [
      "Boasting",
      "Brag",
      "Swagger"
    ],
    "antonyms": [
      "Humility",
      "Modesty",
      "Silence"
    ],
    "example": "His constant jactitation about his wealth made him very unpopular.",
    "imageUrl": "/picture-vocab/528-jactitation.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-529-jaded",
    "sno": 529,
    "word": "Jaded",
    "phonetic": "/ JAY-did /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "थका हुआ / ऊबा",
    "englishMeaning": "Tired, bored, or lacking enthusiasm",
    "trick": "'Ja'+'Dead' — \"जा, मैं तो Dead हूँ!\" — इतना थका हुआ।",
    "synonyms": [
      "Wearied",
      "Bored",
      "Exhausted"
    ],
    "antonyms": [
      "Fresh",
      "Enthusiastic",
      "Energetic"
    ],
    "example": "After years of routine work, the clerk felt jaded with his job.",
    "imageUrl": "/picture-vocab/529-jaded.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-530-jaundiced",
    "sno": 530,
    "word": "Jaundiced",
    "phonetic": "/ JAWN-dist /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "ईर्ष्यालु / कड़वी दृष्टि वाला",
    "englishMeaning": "Having a cynical or bitter outlook",
    "trick": "'Jaundice' — पीलिया (Jaundice) जैसी पीली और कड़वी नज़र।",
    "synonyms": [
      "Cynical",
      "Bitter",
      "Prejudiced"
    ],
    "antonyms": [
      "Optimistic",
      "Fair",
      "Unbiased"
    ],
    "example": "A jaundiced view of competitors often blinds a company to its own flaws.",
    "imageUrl": "/picture-vocab/530-jaundiced.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-531-jejune",
    "sno": 531,
    "word": "Jejune",
    "phonetic": "/ ji-JOON /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नीरस / बचकाना / साधारण",
    "englishMeaning": "Dull and lacking substance",
    "trick": "'Je'+'Junior' — Junior बच्चे जैसी बचकानी और फीकी (नीरस) बात।",
    "synonyms": [
      "Dull",
      "Insipid",
      "Banal"
    ],
    "antonyms": [
      "Interesting",
      "Rich",
      "Substantive"
    ],
    "example": "The jejune arguments of the speaker failed to impress the board.",
    "imageUrl": "/picture-vocab/531-jejune.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-532-jeopardize",
    "sno": 532,
    "word": "Jeopardize",
    "phonetic": "/ JEP-er-dahyz /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "खतरे में डालना",
    "englishMeaning": "To put something in danger of harm or failure",
    "trick": "'Jaan'+'Par'+'Die' — ऐसा काम जिससे जान पर बन आए और Die होने का ख़तरा हो।",
    "synonyms": [
      "Endanger",
      "Imperil",
      "Risk"
    ],
    "antonyms": [
      "Protect",
      "Safeguard",
      "Secure"
    ],
    "example": "Ignoring KYC norms can jeopardize the bank's licence.",
    "imageUrl": "/picture-vocab/532-jeopardize.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-533-jettison",
    "sno": 533,
    "word": "Jettison",
    "phonetic": "/ JET-uh-suhn /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "फेंक देना / त्याग देना (बोझ कम करने के लिए)",
    "englishMeaning": "To throw off or discard something unnecessary",
    "trick": "'Jet' — जब Jet प्लेन खतरे में हो तो उसे हल्का करने के लिए फालतू सामान नीचे फेंक दिया जाता है।",
    "synonyms": [
      "Discard",
      "Abandon",
      "Dump"
    ],
    "antonyms": [
      "Retain",
      "Keep",
      "Preserve"
    ],
    "example": "The company decided to jettison its loss-making branches to save costs.",
    "imageUrl": "/picture-vocab/533-jettison.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-534-jingoism",
    "sno": 534,
    "word": "Jingoism",
    "phonetic": "/ JING-goh-iz-uhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अंधराष्ट्रवाद / ज़ोरदार देशभक्ति का दिखावा",
    "englishMeaning": "Extreme, aggressive patriotism",
    "trick": "'Jingle'+'ism' — Jingle की तरह चिल्लाकर देशभक्ति का झूठा दिखावा।",
    "synonyms": [
      "Chauvinism",
      "Nationalism",
      "Warmongering"
    ],
    "antonyms": [
      "Pacifism",
      "Moderation",
      "Globalism"
    ],
    "example": "Economic jingoism can harm trade relations between countries.",
    "imageUrl": "/picture-vocab/534-jingoism.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-535-jocular",
    "sno": 535,
    "word": "Jocular",
    "phonetic": "/ JOK-yuh-ler /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मज़ाकिया / हँसमुख / विनोदप्रिय",
    "englishMeaning": "Cheerful and good-humored",
    "trick": "'Joke' — जो इंसान हर वक्त Joke मारता रहे और माहौल को मज़ाकिया बनाए रखे।",
    "synonyms": [
      "Humorous",
      "Merry",
      "Cheerful"
    ],
    "antonyms": [
      "Serious",
      "Solemn",
      "Gloomy"
    ],
    "example": "The manager's jocular nature kept the branch staff stress-free.",
    "imageUrl": "/picture-vocab/535-jocular.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-536-jostle",
    "sno": 536,
    "word": "Jostle",
    "phonetic": "/ JOS-uhl /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "धक्का-मुक्की करना / टकराना",
    "englishMeaning": "To push or bump roughly",
    "trick": "'Josh'+'Hustle' — मेट्रो में चढ़ने के Josh में Hustle करना, यानी धक्का-मुक्की।",
    "synonyms": [
      "Push",
      "Shove",
      "Bump"
    ],
    "antonyms": [
      "Yield",
      "Retreat",
      "Give way"
    ],
    "example": "The eager fans jostled each other to get a glimpse of the celebrity.",
    "imageUrl": "/picture-vocab/536-jostle.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-537-jovial",
    "sno": 537,
    "word": "Jovial",
    "phonetic": "/ JOH-vee-uhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "हँसमुख / प्रसन्नचित्त",
    "englishMeaning": "Cheerful and friendly",
    "trick": "'Jovial' = 'Jolly' — दोनों J से शुरू, दोनों का मतलब हँसमुख और खुशमिज़ाज।",
    "synonyms": [
      "Cheerful",
      "Merry",
      "Jolly"
    ],
    "antonyms": [
      "Sad",
      "Gloomy",
      "Grumpy"
    ],
    "example": "The jovial branch manager kept the atmosphere light even under pressure.",
    "imageUrl": "/picture-vocab/537-jovial.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-538-jubilant",
    "sno": 538,
    "word": "Jubilant",
    "phonetic": "/ JOO-buh-luhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बेहद खुश / उल्लसित / आनंदित",
    "englishMeaning": "Extremely happy and joyful, especially after a success",
    "trick": "'Jubilee' — जब कंपनी अपनी गोल्डन जुबली मनाती है तो सारे कर्मचारी बेहद खुश होते हैं।",
    "synonyms": [
      "Elated",
      "Thrilled",
      "Overjoyed"
    ],
    "antonyms": [
      "Despondent",
      "Gloomy",
      "Sad"
    ],
    "example": "Jubilant investors celebrated as the Sensex crossed an all-time high.",
    "imageUrl": "/picture-vocab/538-jubilant.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-539-judicious",
    "sno": 539,
    "word": "Judicious",
    "phonetic": "/ joo-DISH-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "विवेकपूर्ण / समझदार",
    "englishMeaning": "Showing good judgment",
    "trick": "'Judge'+'cious' — Judge की तरह सोच-समझकर फैसला लेने वाला।",
    "synonyms": [
      "Wise",
      "Sensible",
      "Prudent"
    ],
    "antonyms": [
      "Foolish",
      "Reckless",
      "Unwise"
    ],
    "example": "A judicious use of resources helps a bank survive a crisis.",
    "imageUrl": "/picture-vocab/539-judicious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-540-juggernaut",
    "sno": 540,
    "word": "Juggernaut",
    "phonetic": "/ JUHG-er-nawt /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अजेय शक्ति / विशाल वाहन",
    "englishMeaning": "A huge, powerful, and overwhelming force",
    "trick": "'Jagannath' — पुरी की जगन्नाथ रथ यात्रा का विशाल रथ, जिसे कोई रोक न सके।",
    "synonyms": [
      "Force",
      "Titan",
      "Colossus"
    ],
    "antonyms": [
      "Weakness",
      "Impotence",
      "Frailty"
    ],
    "example": "The juggernaut of digital payments has transformed India's banking sector.",
    "imageUrl": "/picture-vocab/540-juggernaut.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-541-juvenescent",
    "sno": 541,
    "word": "Juvenescent",
    "phonetic": "/ joo-vuh-NES-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "फिर से जवान होता हुआ",
    "englishMeaning": "Becoming young or youthful again",
    "trick": "'Juvenile'+'escent' — फिर से Juvenile (जवान) होने वाला।",
    "synonyms": [
      "Youthful",
      "Rejuvenating",
      "Young"
    ],
    "antonyms": [
      "Aging",
      "Weary",
      "Elderly"
    ],
    "example": "The new design has a juvenescent appeal that attracts young customers.",
    "imageUrl": "/picture-vocab/541-juvenescent.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-542-juxtapose",
    "sno": 542,
    "word": "Juxtapose",
    "phonetic": "/ JUHK-stuh-pohz /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "पास-पास रखना (तुलना या अंतर दिखाने के लिए)",
    "englishMeaning": "To place side by side for comparison",
    "trick": "'Just'+'Pose' — तुलना करने के लिए दो अलग चीज़ों को बिल्कुल पास-पास रखकर Pose कराना।",
    "synonyms": [
      "Compare",
      "Contrast",
      "Place side by side"
    ],
    "antonyms": [
      "Separate",
      "Isolate",
      "Segregate"
    ],
    "example": "The report juxtaposes the bank's current profits with last year's losses.",
    "imageUrl": "/picture-vocab/542-juxtapose.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-543-kerfuffle",
    "sno": 543,
    "word": "Kerfuffle",
    "phonetic": "/ ker-FUHF-uhl /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "छोटा हंगामा / उपद्रव",
    "englishMeaning": "A commotion or fuss, often over trivial matters",
    "trick": "'Kar'+'Faltu' — छोटी-सी फालतू बात पर हंगामा कर देना।",
    "synonyms": [
      "Commotion",
      "Fuss",
      "Disturbance"
    ],
    "antonyms": [
      "Peace",
      "Calm",
      "Order"
    ],
    "example": "There was a kerfuffle outside the bank when a customer refused to wear a mask.",
    "imageUrl": "/picture-vocab/543-kerfuffle.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-544-kindle",
    "sno": 544,
    "word": "Kindle",
    "phonetic": "/ KIN-dl /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "जलाना / भड़काना / जगाना",
    "englishMeaning": "To light a fire or to arouse a feeling",
    "trick": "'Kindle' = 'Candle' — Candle जलाना यानी आग जलाना; मन में उम्मीद की Candle जलाना यानी भावना जगाना।",
    "synonyms": [
      "Ignite",
      "Spark",
      "Arouse"
    ],
    "antonyms": [
      "Extinguish",
      "Dampen",
      "Suppress"
    ],
    "example": "The teacher's speech kindled a passion for banking in the students.",
    "imageUrl": "/picture-vocab/544-kindle.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-545-kindred",
    "sno": 545,
    "word": "Kindred",
    "phonetic": "/ KIN-drid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सजातीय / समान भावना वाला",
    "englishMeaning": "Similar in kind; related",
    "trick": "'Kin' (परिवार) + 'dred' — परिवार जैसा जुड़ाव।",
    "synonyms": [
      "Similar",
      "Related",
      "Akin"
    ],
    "antonyms": [
      "Different",
      "Unrelated",
      "Unlike"
    ],
    "example": "As a kindred spirit, she immediately understood her new colleague's vision.",
    "imageUrl": "/picture-vocab/545-kindred.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-546-kinetic",
    "sno": 546,
    "word": "Kinetic",
    "phonetic": "/ ki-NET-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "गतिज / गतिशील",
    "englishMeaning": "Relating to or resulting from motion",
    "trick": "'Kinetic Energy' — Physics वाली गतिज ऊर्जा।",
    "synonyms": [
      "Dynamic",
      "Active",
      "Moving"
    ],
    "antonyms": [
      "Static",
      "Still",
      "Inactive"
    ],
    "example": "The kinetic energy of the market shifted after the RBI announcement.",
    "imageUrl": "/picture-vocab/546-kinetic.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-547-kismet",
    "sno": 547,
    "word": "Kismet",
    "phonetic": "/ KIZ-met /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "किस्मत / भाग्य / नसीब",
    "englishMeaning": "Destiny or fate",
    "trick": "'Kiss'+'met' — 'Kiss met' वाली किस्मत की मुलाकात।",
    "synonyms": [
      "Fate",
      "Destiny",
      "Fortune"
    ],
    "antonyms": [
      "Free will",
      "Choice",
      "Determination"
    ],
    "example": "It was pure kismet that he met his future business partner on a delayed flight.",
    "imageUrl": "/picture-vocab/547-kismet.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-548-kleptocracy",
    "sno": 548,
    "word": "Kleptocracy",
    "phonetic": "/ klep-TOK-ruh-see /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "चोरों का राज",
    "englishMeaning": "Government by thieves",
    "trick": "'Klepto' (Steal) + 'Cracy' (Rule) — चोरों का शासन।",
    "synonyms": [
      "Corrupt rule",
      "Thievocracy"
    ],
    "antonyms": [
      "Democracy",
      "Honest rule"
    ],
    "example": "The country suffered under a kleptocracy for decades.",
    "imageUrl": "/picture-vocab/548-kleptocracy.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-549-kleptomania",
    "sno": 549,
    "word": "Kleptomania",
    "phonetic": "/ klep-tuh-MAY-nee-uh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "चोरी का उन्माद",
    "englishMeaning": "An uncontrollable urge to steal",
    "trick": "'Klepto' (Steal) + 'Mania' (Madness) — चोरी करने का पागलपन।",
    "synonyms": [
      "Stealing urge",
      "Compulsive theft"
    ],
    "antonyms": [
      "Honesty",
      "Self-control",
      "Discipline"
    ],
    "example": "The wealthy businessman sought therapy for kleptomania.",
    "imageUrl": "/picture-vocab/549-kleptomania.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-550-knave",
    "sno": 550,
    "word": "Knave",
    "phonetic": "/ NAYV /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "धूर्त / बदमाश / बेईमान",
    "englishMeaning": "A dishonest or unscrupulous man",
    "trick": "'K' silent, 'Nave' = 'Naav' — बीच नदी में नाव रोककर दुगना किराया माँगने वाला बेईमान नाविक।",
    "synonyms": [
      "Rogue",
      "Scoundrel",
      "Villain"
    ],
    "antonyms": [
      "Saint",
      "Gentleman",
      "Hero"
    ],
    "example": "The finance department was wary of the knave who always found loopholes.",
    "imageUrl": "/picture-vocab/550-knave.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-551-knell",
    "sno": 551,
    "word": "Knell",
    "phonetic": "/ NEL /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "मातमी घंटी की आवाज़ / शोक संकेत",
    "englishMeaning": "The sound of a bell, especially for a death or funeral",
    "trick": "'Bell' — Bell (घंटी) की धीमी और मातमी आवाज़।",
    "synonyms": [
      "Toll",
      "Peal",
      "Chime"
    ],
    "antonyms": [
      "Silence",
      "Quiet",
      "Stillness"
    ],
    "example": "The news of the founder's death sounded the knell for an era.",
    "imageUrl": "/picture-vocab/551-knell.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-552-kudos",
    "sno": 552,
    "word": "Kudos",
    "phonetic": "/ KOO-dohs /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "प्रशंसा / बधाई",
    "englishMeaning": "Praise or credit for an achievement",
    "trick": "'Kudos' = 'Kuddo' — इतनी तारीफ मिली कि खुशी से कूदो।",
    "synonyms": [
      "Praise",
      "Credit",
      "Accolades"
    ],
    "antonyms": [
      "Criticism",
      "Blame",
      "Censure"
    ],
    "example": "She received kudos from the CEO for her excellent customer service.",
    "imageUrl": "/picture-vocab/552-kudos.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-553-labyrinth",
    "sno": 553,
    "word": "Labyrinth",
    "phonetic": "/ LAB-uh-rinth /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भूलभुलैया / जटिल रास्ता",
    "englishMeaning": "A complicated network of paths; maze",
    "trick": "'Lab'+'Ring' — Lab के अंदर गोल-गोल Rings जैसे रास्ते, जहाँ से बाहर निकलना मुश्किल।",
    "synonyms": [
      "Maze",
      "Network",
      "Tangle"
    ],
    "antonyms": [
      "Straight path",
      "Simplicity",
      "Clarity"
    ],
    "example": "The bank's loan approval process is a labyrinth of paperwork.",
    "imageUrl": "/picture-vocab/553-labyrinth.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-554-laceration",
    "sno": 554,
    "word": "Laceration",
    "phonetic": "/ las-uh-RAY-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "गहरा घाव / फटन",
    "englishMeaning": "A deep cut or tear in the skin",
    "trick": "'Laser'+'ation' — Laser की तरह फाड़ देने वाला गहरा घाव।",
    "synonyms": [
      "Cut",
      "Tear",
      "Gash"
    ],
    "antonyms": [
      "Healing",
      "Mending",
      "Cure"
    ],
    "example": "The accident left a deep laceration on the driver's arm.",
    "imageUrl": "/picture-vocab/554-laceration.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-555-lachrymose",
    "sno": 555,
    "word": "Lachrymose",
    "phonetic": "/ LAK-ruh-mohs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "रोने वाला / शोक भरा",
    "englishMeaning": "Tearful or inclined to weep",
    "trick": "'Lakh'+'Roz' — जो लाख बार, रोज़ रोता रहे।",
    "synonyms": [
      "Tearful",
      "Weepy",
      "Mournful"
    ],
    "antonyms": [
      "Cheerful",
      "Joyful",
      "Sunny"
    ],
    "example": "The lachrymose farewell speech left many in the audience emotional.",
    "imageUrl": "/picture-vocab/555-lachrymose.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-556-lackluster",
    "sno": 556,
    "word": "Lackluster",
    "phonetic": "/ LAK-luhs-ter /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "फीका / बिना चमक वाला",
    "englishMeaning": "Lacking energy, enthusiasm, or shine",
    "trick": "'Lack'+'Luster' — Luster (चमक) की Lack (कमी) यानी फीका।",
    "synonyms": [
      "Dull",
      "Boring",
      "Lifeless"
    ],
    "antonyms": [
      "Vibrant",
      "Bright",
      "Dynamic"
    ],
    "example": "The bank's lackluster quarterly results disappointed investors.",
    "imageUrl": "/picture-vocab/556-lackluster.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-557-laconic",
    "sno": 557,
    "word": "Laconic",
    "phonetic": "/ luh-KON-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "संक्षिप्त / नपा-तुला (कम शब्दों वाला)",
    "englishMeaning": "Using very few words in speech",
    "trick": "'Lack'+'Vani' — जिसकी वाणी में फालतू शब्द न हों बस दो टूक और संक्षिप्त बात कहे।",
    "synonyms": [
      "Brief",
      "Terse",
      "Concise"
    ],
    "antonyms": [
      "Verbose",
      "Wordy",
      "Loquacious"
    ],
    "example": "His laconic \"No\" ended all hopes of getting a deadline extension.",
    "imageUrl": "/picture-vocab/557-laconic.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-558-lambast",
    "sno": 558,
    "word": "Lambast",
    "phonetic": "/ lam-BAST /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कड़ी आलोचना करना / फटकारना",
    "englishMeaning": "To criticize harshly",
    "trick": "'Lambi'+'Baat' — लंबी-लंबी बातें सुनाकर किसी को बुरी तरह फटकारना।",
    "synonyms": [
      "Criticize",
      "Rebuke",
      "Censure"
    ],
    "antonyms": [
      "Praise",
      "Commend",
      "Laud"
    ],
    "example": "The RBI lambasted commercial banks for poor customer service.",
    "imageUrl": "/picture-vocab/558-lambast.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-559-lament",
    "sno": 559,
    "word": "Lament",
    "phonetic": "/ luh-MENT /",
    "partOfSpeech": "Verb/Noun",
    "hindiMeaning": "विलाप करना / शोक जताना",
    "englishMeaning": "To express deep regret or grief",
    "trick": "'Lost'+'Moment' — खोए पल को याद करके रोना।",
    "synonyms": [
      "Mourn",
      "Grieve",
      "Bewail"
    ],
    "antonyms": [
      "Celebrate",
      "Rejoice",
      "Cheer"
    ],
    "example": "The shareholders lamented the sudden fall in the company's stock price.",
    "imageUrl": "/picture-vocab/559-lament.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-560-languid",
    "sno": 560,
    "word": "Languid",
    "phonetic": "/ LANG-gwid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सुस्त / शिथिल",
    "englishMeaning": "Slow and relaxed, showing little energy",
    "trick": "'Lang'+'Lid' — पलक (Lid) भारी हो जैसे नींद आ रही हो।",
    "synonyms": [
      "Sluggish",
      "Lethargic",
      "Listless"
    ],
    "antonyms": [
      "Energetic",
      "Active",
      "Lively"
    ],
    "example": "The languid pace of the summer afternoon made everyone sleepy.",
    "imageUrl": "/picture-vocab/560-languid.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-561-languish",
    "sno": 561,
    "word": "Languish",
    "phonetic": "/ LANG-gwish /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कमज़ोर होना / बुरी हालत में पड़े रहना / मुरझाना",
    "englishMeaning": "To lose vitality; to be kept in an unpleasant situation",
    "trick": "'Long'+'Wish' — Long (लंबे) समय तक Wish पूरी न हो तो इंसान अंदर से मुरझाने लगता है।",
    "synonyms": [
      "Wither",
      "Weaken",
      "Decline"
    ],
    "antonyms": [
      "Flourish",
      "Thrive",
      "Prosper"
    ],
    "example": "Without fresh funding, the infrastructure project continues to languish.",
    "imageUrl": "/picture-vocab/561-languish.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-562-laodicean",
    "sno": 562,
    "word": "Laodicean",
    "phonetic": "/ lay-od-uh-SEE-uhn /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "उदासीन / धार्मिक रूप से ठंडा",
    "englishMeaning": "Lukewarm or indifferent, especially in religion",
    "trick": "'Lao'+'Dheemi'+'Sun' — न गरम, न ठंडा; उदासीन।",
    "synonyms": [
      "Lukewarm",
      "Indifferent",
      "Apathetic"
    ],
    "antonyms": [
      "Fervent",
      "Devout",
      "Zealous"
    ],
    "example": "His laodicean attitude toward the temple rituals upset his pious parents.",
    "imageUrl": "/picture-vocab/562-laodicean.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-563-largesse",
    "sno": 563,
    "word": "Largesse",
    "phonetic": "/ lahr-JES /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "उदारता / दानशीलता",
    "englishMeaning": "Generosity in giving money or gifts",
    "trick": "'Large'+'Yes' — हर माँगने वाले को Large दिल से \"Yes\" कहना, यानी दानशीलता।",
    "synonyms": [
      "Generosity",
      "Munificence",
      "Bounty"
    ],
    "antonyms": [
      "Miserliness",
      "Stinginess",
      "Selfishness"
    ],
    "example": "The largesse of the philanthropist helped build three rural schools.",
    "imageUrl": "/picture-vocab/563-largesse.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-564-lascivious",
    "sno": 564,
    "word": "Lascivious",
    "phonetic": "/ luh-SIV-ee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कामुक / अश्लील",
    "englishMeaning": "Feeling or showing strong sexual desire",
    "trick": "'Lose'+'Civil' — Civil (सभ्य) व्यवहार Lose कर देना, यानी अश्लील नज़र या टिप्पणी।",
    "synonyms": [
      "Lustful",
      "Lecherous",
      "Lewd"
    ],
    "antonyms": [
      "Chaste",
      "Modest",
      "Pure"
    ],
    "example": "The manager was fired for making lascivious comments to female employees.",
    "imageUrl": "/picture-vocab/564-lascivious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-565-latent",
    "sno": 565,
    "word": "Latent",
    "phonetic": "/ LAYT-nt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "छिपा हुआ / सुप्त",
    "englishMeaning": "Existing but not yet visible or active",
    "trick": "'Late'+'nt' — जो Late (बाद में) अचानक बाहर आए।",
    "synonyms": [
      "Dormant",
      "Hidden",
      "Potential"
    ],
    "antonyms": [
      "Active",
      "Visible",
      "Manifest"
    ],
    "example": "The audit revealed latent fraud that had been building for years.",
    "imageUrl": "/picture-vocab/565-latent.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-566-laud",
    "sno": 566,
    "word": "Laud",
    "phonetic": "/ LAWD /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "प्रशंसा करना / सराहना करना",
    "englishMeaning": "To praise highly",
    "trick": "'Loud'+'Clap' — किसी के शानदार काम पर ज़ोरदार (Loud) ताली बजाकर उसकी प्रशंसा करना।",
    "synonyms": [
      "Praise",
      "Applaud",
      "Extol"
    ],
    "antonyms": [
      "Criticize",
      "Condemn",
      "Denounce"
    ],
    "example": "Global agencies continue to laud India's digital public infrastructure.",
    "imageUrl": "/picture-vocab/566-laud.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-567-laudable",
    "sno": 567,
    "word": "Laudable",
    "phonetic": "/ LAW-duh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "प्रशंसनीय / सराहनीय",
    "englishMeaning": "Deserving praise and commendation",
    "trick": "'Loud'+'Able' — जिसका काम इतना अच्छा कि सब Loud ताली बजाकर प्रशंसा करें।",
    "synonyms": [
      "Praiseworthy",
      "Commendable",
      "Admirable"
    ],
    "antonyms": [
      "Blameworthy",
      "Shameful",
      "Despicable"
    ],
    "example": "The bank's effort to provide loans to poor farmers is laudable.",
    "imageUrl": "/picture-vocab/567-laudable.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-568-lax",
    "sno": 568,
    "word": "Lax",
    "phonetic": "/ LAKS /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "ढीला / लापरवाह",
    "englishMeaning": "Not sufficiently strict or severe; loose",
    "trick": "'Lacks' — जिसमें अनुशासन की Lacks (कमी) हो, वो बहुत ढीला और लापरवाह होता है।",
    "synonyms": [
      "Careless",
      "Negligent",
      "Slack"
    ],
    "antonyms": [
      "Strict",
      "Rigorous",
      "Careful"
    ],
    "example": "The lax security measures led to a major data breach in the bank.",
    "imageUrl": "/picture-vocab/568-lax.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-569-lethargic",
    "sno": 569,
    "word": "Lethargic",
    "phonetic": "/ luh-THAHR-jik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सुस्त / आलसी",
    "englishMeaning": "Lacking energy; sluggish",
    "trick": "'Leta'+'Ji' — जो पूरे दिन बिस्तर पर लेटा रहे वो सुस्त है।",
    "synonyms": [
      "Sluggish",
      "Torpid",
      "Listless"
    ],
    "antonyms": [
      "Energetic",
      "Active",
      "Alert"
    ],
    "example": "The economy showed a lethargic growth rate in the first quarter.",
    "imageUrl": "/picture-vocab/569-lethargic.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-570-lethargy",
    "sno": 570,
    "word": "Lethargy",
    "phonetic": "/ LETH-er-jee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "सुस्ती / आलस्य / निरुत्साह",
    "englishMeaning": "Lack of energy and enthusiasm",
    "trick": "'Leta'+'Ji' — दिन भर बिस्तर पर लेटे रहने की सुस्ती और आलस्य।",
    "synonyms": [
      "Sluggishness",
      "Torpor"
    ],
    "antonyms": [
      "Energy",
      "Vigor",
      "Alertness"
    ],
    "example": "The new CEO shook the department out of its bureaucratic lethargy.",
    "imageUrl": "/picture-vocab/570-lethargy.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-571-levee",
    "sno": 571,
    "word": "Levee",
    "phonetic": "/ LEV-ee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "तटबंध / बांध (बाढ़ रोकने की दीवार)",
    "englishMeaning": "An embankment built to prevent river flooding",
    "trick": "'Level' — नदी के पानी का Level बाहर न आए इसलिए किनारे पर बनाया गया मिट्टी का बाँध।",
    "synonyms": [
      "Embankment",
      "Barrier",
      "Dyke"
    ],
    "antonyms": [
      "Channel",
      "Trench",
      "Ditch"
    ],
    "example": "Heavy rains broke the levee and flooded the nearby agricultural fields.",
    "imageUrl": "/picture-vocab/571-levee.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-572-levity",
    "sno": 572,
    "word": "Levity",
    "phonetic": "/ LEV-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "हल्कापन / हल्का मज़ाक",
    "englishMeaning": "Lack of seriousness, especially in a serious setting",
    "trick": "'Lift'+'ity' — मन को Lift (हल्का) कर देने वाला हल्का मज़ाक।",
    "synonyms": [
      "Frivolity",
      "Humor",
      "Flippancy"
    ],
    "antonyms": [
      "Seriousness",
      "Gravity",
      "Solemnity"
    ],
    "example": "The audience giggled at the levity of the speaker during a serious debate.",
    "imageUrl": "/picture-vocab/572-levity.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-573-limerick",
    "sno": 573,
    "word": "Limerick",
    "phonetic": "/ LIM-er-ik /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "हास्य कविता",
    "englishMeaning": "A humorous five-line poem with a specific rhyme scheme",
    "trick": "'Lime'+'Rick' — Lime (नींबू) और Rick की Funny कविता।",
    "synonyms": [
      "Rhyme",
      "Verse",
      "Poem"
    ],
    "antonyms": [
      "Prose",
      "Novel",
      "Essay"
    ],
    "example": "He entertained the team with a funny limerick about bank audits.",
    "imageUrl": "/picture-vocab/573-limerick.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-574-limnology",
    "sno": 574,
    "word": "Limnology",
    "phonetic": "/ lim-NOL-uh-jee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "झीलों का अध्ययन",
    "englishMeaning": "The study of lakes and other bodies of fresh water",
    "trick": "'L' for 'Lake' — Limnology ≈ Lake-nology, यानी Lake (झील) का अध्ययन।",
    "synonyms": [
      "Study of lakes",
      "Freshwater science"
    ],
    "antonyms": [
      "Oceanography",
      "Marine biology"
    ],
    "example": "Limnology helps us understand the ecology of freshwater lakes.",
    "imageUrl": "/picture-vocab/574-limnology.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-575-limpid",
    "sno": 575,
    "word": "Limpid",
    "phonetic": "/ LIM-pid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बिल्कुल साफ़ / पारदर्शी",
    "englishMeaning": "Perfectly clear and transparent",
    "trick": "'Lamp'+'id' — Lamp की रोशनी में साफ़ दिखने वाला पानी।",
    "synonyms": [
      "Clear",
      "Transparent",
      "Lucid"
    ],
    "antonyms": [
      "Murky",
      "Cloudy",
      "Opaque"
    ],
    "example": "The limpid water of the mountain spring looked drinkable at a glance.",
    "imageUrl": "/picture-vocab/575-limpid.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-576-liquidate",
    "sno": 576,
    "word": "Liquidate",
    "phonetic": "/ LIK-wi-dayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "पैसे में बदलना / बंद करना",
    "englishMeaning": "To convert assets into cash or to close a business",
    "trick": "'Liquid'+'Date' — संपत्ति को Liquid (नकद) में बदलने की Date तय करना।",
    "synonyms": [
      "Convert",
      "Sell off",
      "Dissolve"
    ],
    "antonyms": [
      "Acquire",
      "Invest",
      "Retain"
    ],
    "example": "The bank decided to liquidate its non-performing assets.",
    "imageUrl": "/picture-vocab/576-liquidate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-577-lithe",
    "sno": 577,
    "word": "Lithe",
    "phonetic": "/ LAHYTH /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लचीला / फुर्तीला",
    "englishMeaning": "Thin, supple and graceful in movement",
    "trick": "'Light' — Light (हल्का) और फुर्तीला।",
    "synonyms": [
      "Supple",
      "Flexible",
      "Limber"
    ],
    "antonyms": [
      "Stiff",
      "Clumsy"
    ],
    "example": "The lithe gymnast won the gold medal with a flawless routine.",
    "imageUrl": "/picture-vocab/577-lithe.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-578-loathe",
    "sno": 578,
    "word": "Loathe",
    "phonetic": "/ LOHTH /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "घृणा करना",
    "englishMeaning": "To feel intense dislike or disgust",
    "trick": "'Low'+'Thoo' — किसी को इतना Low समझना कि \"थू\" कर दो, यानी घृणा।",
    "synonyms": [
      "Abhor",
      "Detest",
      "Hate"
    ],
    "antonyms": [
      "Love",
      "Adore",
      "Cherish"
    ],
    "example": "She loathes people who take credit for others' work.",
    "imageUrl": "/picture-vocab/578-loathe.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-579-logorrhea",
    "sno": 579,
    "word": "Logorrhea",
    "phonetic": "/ law-guh-REE-uh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अत्यधिक बातूनीपन / वाचालता",
    "englishMeaning": "Excessive and uncontrollable talkativeness",
    "trick": "'Log'+'orrhea' — Log (शब्दों) की Diarrhea जैसी बहुत ज़्यादा बहना।",
    "synonyms": [
      "Garrulousness",
      "Loquacity"
    ],
    "antonyms": [
      "Silence",
      "Taciturnity",
      "Reticence"
    ],
    "example": "His logorrhea at meetings made colleagues avoid sitting next to him.",
    "imageUrl": "/picture-vocab/579-logorrhea.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-580-logy",
    "sno": 580,
    "word": "Logy",
    "phonetic": "/ LOH-gee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सुस्त / थका / भारी",
    "englishMeaning": "Lacking energy; sluggish",
    "trick": "'Log' (लट्ठा) — लट्ठे की तरह भारी और सुस्त।",
    "synonyms": [
      "Sluggish",
      "Lethargic",
      "Listless"
    ],
    "antonyms": [
      "Energetic",
      "Alert",
      "Active"
    ],
    "example": "The team felt logy after the long and boring presentation.",
    "imageUrl": "/picture-vocab/580-logy.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-581-looming",
    "sno": 581,
    "word": "Looming",
    "phonetic": "/ LOOM-ing /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मंडराता हुआ ख़तरा",
    "englishMeaning": "Appearing as a threatening or ominous event",
    "trick": "'Look'+'Zoom' — Look! ख़तरा Zoom (तेज़ी से पास) होते हुए मंडरा रहा है।",
    "synonyms": [
      "Threatening",
      "Impending",
      "Menacing"
    ],
    "antonyms": [
      "Distant",
      "Fading",
      "Receding"
    ],
    "example": "There is a looming threat of a global economic recession.",
    "imageUrl": "/picture-vocab/581-looming.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-582-loquacious",
    "sno": 582,
    "word": "Loquacious",
    "phonetic": "/ loh-KWAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बातूनी / बहुत बोलने वाला",
    "englishMeaning": "Extremely talkative",
    "trick": "'Log'+'Khwahish' — कुछ लोगों की ख्वाहिश बस दिन-रात बातें करने की होती है।",
    "synonyms": [
      "Talkative",
      "Garrulous",
      "Chatty"
    ],
    "antonyms": [
      "Taciturn",
      "Silent",
      "Reserved"
    ],
    "example": "The loquacious salesman convinced the customer to buy the policy.",
    "imageUrl": "/picture-vocab/582-loquacious.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-583-lucid",
    "sno": 583,
    "word": "Lucid",
    "phonetic": "/ LOO-sid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "स्पष्ट / सरल और सुबोध",
    "englishMeaning": "Clear and easy to understand",
    "trick": "'Lucent' — लूसेंट किताब में सब कुछ सरल और स्पष्ट लिखा होता है।",
    "synonyms": [
      "Clear",
      "Transparent",
      "Coherent"
    ],
    "antonyms": [
      "Confusing",
      "Vague",
      "Obscure"
    ],
    "example": "The advisor explained the mutual fund terms in a lucid manner.",
    "imageUrl": "/picture-vocab/583-lucid.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-584-lucrative",
    "sno": 584,
    "word": "Lucrative",
    "phonetic": "/ LOO-kruh-tiv /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लाभदायक / आकर्षक मुनाफे वाला",
    "englishMeaning": "Producing a great deal of profit",
    "trick": "'Lakh'+'Rate' — जिस व्यापार में लाखों का रिटर्न मिले वह बड़ा लाभदायक होता है।",
    "synonyms": [
      "Profitable",
      "Rewarding",
      "Gainful"
    ],
    "antonyms": [
      "Unprofitable",
      "Loss-making",
      "Unrewarding"
    ],
    "example": "Wealth management has become a lucrative business for private banks.",
    "imageUrl": "/picture-vocab/584-lucrative.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-585-ludicrous",
    "sno": 585,
    "word": "Ludicrous",
    "phonetic": "/ LOO-di-kruhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "हास्यास्पद / बेतुका / मूर्खतापूर्ण",
    "englishMeaning": "So foolish or unreasonable as to be laughable",
    "trick": "'Ludo'+'Crush' — अगर कोई कहे कि उसने लूडो खेलकर करोड़पति बनने का प्लान बनाया है तो यह बात हास्यास्पद है।",
    "synonyms": [
      "Ridiculous",
      "Absurd",
      "Laughable"
    ],
    "antonyms": [
      "Sensible",
      "Reasonable"
    ],
    "example": "He made a ludicrous demand for a 200% salary hike in his first month.",
    "imageUrl": "/picture-vocab/585-ludicrous.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-586-lugubrious",
    "sno": 586,
    "word": "Lugubrious",
    "phonetic": "/ loo-GOO-bree-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "उदास / शोकाकुल / गमगीन",
    "englishMeaning": "Looking or sounding sad and dismal",
    "trick": "'Log'+'Bura' — जब कुछ बुरा हो जाता है तो लोग रोनी सूरत बनाकर उदास बैठ जाते हैं।",
    "synonyms": [
      "Mournful",
      "Gloomy",
      "Sorrowful"
    ],
    "antonyms": [
      "Cheerful",
      "Joyful",
      "Happy"
    ],
    "example": "The manager spoke in a lugubrious tone while announcing the branch closure.",
    "imageUrl": "/picture-vocab/586-lugubrious.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-587-lull",
    "sno": 587,
    "word": "Lull",
    "phonetic": "/ LUHL /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "शांत करना / ठहराव",
    "englishMeaning": "A temporary calm; to soothe",
    "trick": "'Lull' (लोरी) — लोरी गाकर शांत करना।",
    "synonyms": [
      "Calm",
      "Pause",
      "Soothe"
    ],
    "antonyms": [
      "Storm",
      "Agitation",
      "Disturbance"
    ],
    "example": "A brief lull in trading activity preceded the market's sharp rise.",
    "imageUrl": "/picture-vocab/587-lull.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-588-lurid",
    "sno": 588,
    "word": "Lurid",
    "phonetic": "/ LUR-id /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भड़कीला / डरावना",
    "englishMeaning": "Vivid in a shocking or unpleasant way",
    "trick": "'Lal'+'Red' — लाल-लाल (Red) भड़कीले रंग में छपी डरावनी खबरें।",
    "synonyms": [
      "Sensational",
      "Gruesome",
      "Shocking"
    ],
    "antonyms": [
      "Subdued",
      "Pleasant",
      "Tasteful"
    ],
    "example": "The tabloid printed lurid details of the celebrity scandal.",
    "imageUrl": "/picture-vocab/588-lurid.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-589-lycanthropy",
    "sno": 589,
    "word": "Lycanthropy",
    "phonetic": "/ lahy-KAN-thruh-pee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भेड़िया बनने का भ्रम",
    "englishMeaning": "The delusion of being a werewolf",
    "trick": "'Lai'+'Kaan' — रात को लगे कि भेड़िये जैसे लंबे कान (Kaan) निकल आए, यानी भेड़िया बनने का भ्रम।",
    "synonyms": [
      "Werewolf delusion"
    ],
    "antonyms": [
      "Sanity",
      "Humanity"
    ],
    "example": "The patient was treated for lycanthropy in a psychiatric hospital.",
    "imageUrl": "/picture-vocab/589-lycanthropy.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-590-macabre",
    "sno": 590,
    "word": "Macabre",
    "phonetic": "/ muh-KAHB /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भयानक / भयावह / मौत जैसा",
    "englishMeaning": "Disturbing because of involving death or injury",
    "trick": "'Ma'+'Kabr' — कब्र (Kabr) और कब्रिस्तान जैसा डरावना, मौत से जुड़ा माहौल।",
    "synonyms": [
      "Gruesome",
      "Ghastly",
      "Grisly"
    ],
    "antonyms": [
      "Pleasant",
      "Beautiful",
      "Delightful"
    ],
    "example": "The macabre details of the crime scene shocked the investigators.",
    "imageUrl": "/picture-vocab/590-macabre.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-591-macerate",
    "sno": 591,
    "word": "Macerate",
    "phonetic": "/ MAS-uh-rayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "भिगोकर नरम करना",
    "englishMeaning": "To soften by soaking in liquid",
    "trick": "'Masal'+'Raat' — रात भर भिगोओ, फिर मसल दो।",
    "synonyms": [
      "Soak",
      "Soften",
      "Steep"
    ],
    "antonyms": [
      "Harden",
      "Dry",
      "Solidify"
    ],
    "example": "The herbalist macerated the leaves in oil to extract their healing properties.",
    "imageUrl": "/picture-vocab/591-macerate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-592-machination",
    "sno": 592,
    "word": "Machination",
    "phonetic": "/ mak-uh-NAY-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "साजिश / गुप्त षड्यंत्र",
    "englishMeaning": "A plot or scheme, especially a harmful one",
    "trick": "'Machine'+'ation' — Machine जैसी चालाकी से साजिश रचना।",
    "synonyms": [
      "Conspiracy",
      "Plot",
      "Intrigue"
    ],
    "antonyms": [
      "Honesty",
      "Transparency",
      "Openness"
    ],
    "example": "The fraud was the result of a long-running machination by insiders.",
    "imageUrl": "/picture-vocab/592-machination.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-593-maelstrom",
    "sno": 593,
    "word": "Maelstrom",
    "phonetic": "/ MAYL-struhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भंवर / भयंकर उथल-पुथल",
    "englishMeaning": "A powerful whirlpool; a confused or violent situation",
    "trick": "'Mill'+'Storm' — चक्की (Mill) की तरह गोल-गोल घूमता तूफ़ान (Storm), यानी भंवर।",
    "synonyms": [
      "Whirlpool",
      "Vortex",
      "Turmoil"
    ],
    "antonyms": [
      "Calm",
      "Order",
      "Stillness"
    ],
    "example": "The company was caught in a maelstrom of lawsuits and financial losses.",
    "imageUrl": "/picture-vocab/593-maelstrom.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-594-magnanimous",
    "sno": 594,
    "word": "Magnanimous",
    "phonetic": "/ mag-NAN-uh-muhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "उदार / बड़े दिल वाला",
    "englishMeaning": "Generous and forgiving, especially to a rival",
    "trick": "'Mega'+'Mann' — Mega (बहुत बड़ा) मन, यानी बड़े दिल वाला जो दुश्मन को भी माफ़ कर दे।",
    "synonyms": [
      "Generous",
      "Noble",
      "Big-hearted"
    ],
    "antonyms": [
      "Petty",
      "Selfish",
      "Vindictive"
    ],
    "example": "The industrialist made a magnanimous donation to the relief fund.",
    "imageUrl": "/picture-vocab/594-magnanimous.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-595-magnate",
    "sno": 595,
    "word": "Magnate",
    "phonetic": "/ MAG-nayt /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "उद्योगपति / बड़ा व्यापारी",
    "englishMeaning": "A wealthy and influential industrialist",
    "trick": "'Magnet' — जो Magnet की तरह पूरे उद्योग को अपनी तरफ खींच ले वो उद्योगपति है।",
    "synonyms": [
      "Tycoon",
      "Mogul",
      "Industrialist"
    ],
    "antonyms": [
      "Employee",
      "Worker",
      "Pauper"
    ],
    "example": "A steel magnate bought a majority stake in the private bank.",
    "imageUrl": "/picture-vocab/595-magnate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-596-magniloquent",
    "sno": 596,
    "word": "Magniloquent",
    "phonetic": "/ mag-NIL-uh-kwuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बड़बोला / आडंबरपूर्ण",
    "englishMeaning": "Using high-flown, pompous language",
    "trick": "'Mega'+'Lecture' — Mega (बड़े-बड़े) भारी शब्दों वाला Lecture देना, यानी बड़बोलापन।",
    "synonyms": [
      "Pompous",
      "Grandiloquent",
      "Bombastic"
    ],
    "antonyms": [
      "Simple",
      "Humble",
      "Plain"
    ],
    "example": "His magniloquent speech failed to address the actual issues.",
    "imageUrl": "/picture-vocab/596-magniloquent.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-597-malfeasance",
    "sno": 597,
    "word": "Malfeasance",
    "phonetic": "/ mal-FEE-zuhns /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दुराचार / पद का दुरुपयोग",
    "englishMeaning": "Wrongdoing, especially by a public official",
    "trick": "'Mal'+'Fees' — किसी अधिकारी द्वारा गैर-कानूनी तरीके से गलत फीस (रिश्वत) लेना यानी पद का दुरुपयोग।",
    "synonyms": [
      "Wrongdoing",
      "Misconduct",
      "Corruption"
    ],
    "antonyms": [
      "Integrity",
      "Honesty",
      "Propriety"
    ],
    "example": "The director was removed from the board due to financial malfeasance.",
    "imageUrl": "/picture-vocab/597-malfeasance.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-598-malinger",
    "sno": 598,
    "word": "Malinger",
    "phonetic": "/ muh-LING-ger /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बीमारी का बहाना बनाना",
    "englishMeaning": "To pretend to be ill to avoid work",
    "trick": "'Malaria'+'Ginger' — Malaria का झूठा बहाना बनाकर घर पर Ginger (अदरक) वाली चाय पीना।",
    "synonyms": [
      "Shirk",
      "Fake",
      "Feign illness"
    ],
    "antonyms": [
      "Work",
      "Toil",
      "Labor"
    ],
    "example": "He often tries to malinger on Monday mornings to avoid office work.",
    "imageUrl": "/picture-vocab/598-malinger.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-599-malingerer",
    "sno": 599,
    "word": "Malingerer",
    "phonetic": "/ muh-LING-ger-er /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "कामचोर (बीमारी का बहाना बनाने वाला)",
    "englishMeaning": "A person who pretends to be ill to avoid work",
    "trick": "'Mal'+'Bahana' — जो काम से बचने के लिए रोज़ बीमारी का झूठा बहाना बनाए यानी कामचोर।",
    "synonyms": [
      "Shirker",
      "Slacker",
      "Pretender"
    ],
    "antonyms": [
      "Worker",
      "Diligent person",
      "Toiler"
    ],
    "example": "Strict medical certificate rules were introduced to catch malingerers in the office.",
    "imageUrl": "/picture-vocab/599-malingerer.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-600-malleable",
    "sno": 600,
    "word": "Malleable",
    "phonetic": "/ MAL-ee-uh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लचीला / जिसे आसानी से ढाला जा सके",
    "englishMeaning": "Easily shaped or influenced",
    "trick": "'Malai'+'Able' — मलाई की तरह नरम जिसे किसी भी आकार में ढाला जा सके।",
    "synonyms": [
      "Flexible",
      "Pliable",
      "Adaptable"
    ],
    "antonyms": [
      "Rigid",
      "Stiff",
      "Inflexible"
    ],
    "example": "Young trainees are malleable and quickly adapt to bank culture.",
    "imageUrl": "/picture-vocab/600-malleable.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-601-maudlin",
    "sno": 601,
    "word": "Maudlin",
    "phonetic": "/ MAWD-lin /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अति भावुक / रोना-धोना",
    "englishMeaning": "Excessively sentimental, often tearfully",
    "trick": "'Maa'+'Dlin' — Maa के जाने पर रोते-रोते ज़रूरत से ज़्यादा भावुक हो जाना।",
    "synonyms": [
      "Sentimental",
      "Teary",
      "Mawkish"
    ],
    "antonyms": [
      "Stoic",
      "Detached",
      "Unemotional"
    ],
    "example": "His maudlin speech at the farewell made everyone uncomfortable.",
    "imageUrl": "/picture-vocab/601-maudlin.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-602-maverick",
    "sno": 602,
    "word": "Maverick",
    "phonetic": "/ MAV-er-ik /",
    "partOfSpeech": "Noun/Adjective",
    "hindiMeaning": "अपरंपरागत / अलग सोच वाला",
    "englishMeaning": "An independent-minded person",
    "trick": "'मैं वो एक' — \"मैं वो एक हूँ जो भीड़ से अलग, अपनी सोच से चलता है।\"",
    "synonyms": [
      "Nonconformist",
      "Rebel",
      "Independent"
    ],
    "antonyms": [
      "Conformist",
      "Traditionalist",
      "Follower"
    ],
    "example": "Her maverick ideas often surprised the conservative banking board.",
    "imageUrl": "/picture-vocab/602-maverick.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-603-mawkish",
    "sno": 603,
    "word": "Mawkish",
    "phonetic": "/ MAW-kish /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अति-भावुक (दिखावटी या उबाऊ हद तक)",
    "englishMeaning": "Excessively sentimental in a weak or sickly way",
    "trick": "'Maa'+'Kiss' — माँ सबके सामने बार-बार Kiss करे, ऐसा ओवर-ड्रामा वाला नकली लाड़-प्यार।",
    "synonyms": [
      "Sentimental",
      "Saccharine",
      "Overemotional"
    ],
    "antonyms": [
      "Restrained",
      "Emotionless",
      "Controlled"
    ],
    "example": "The advertisement tried to be emotional but ended up looking overly mawkish.",
    "imageUrl": "/picture-vocab/603-mawkish.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-604-mellifluous",
    "sno": 604,
    "word": "Mellifluous",
    "phonetic": "/ muh-LIF-loo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मधुर / सुरीला (कानों को मीठा लगने वाला)",
    "englishMeaning": "Sweet-sounding; pleasing to the ear",
    "trick": "'Melody'+'Flute' — बांसुरी की धुन की तरह जो आवाज़ कानों को बहुत मीठी और मधुर लगे।",
    "synonyms": [
      "Melodious",
      "Sweet",
      "Musical"
    ],
    "antonyms": [
      "Harsh",
      "Discordant",
      "Grating"
    ],
    "example": "Her mellifluous voice made the banking podcast very popular.",
    "imageUrl": "/picture-vocab/604-mellifluous.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-605-menagerie",
    "sno": 605,
    "word": "Menagerie",
    "phonetic": "/ muh-NAJ-uh-ree /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "जानवरों का संग्रह",
    "englishMeaning": "A collection of wild animals kept in captivity",
    "trick": "'Manage'+'rie' — Manage की गई जानवरों की Zoo।",
    "synonyms": [
      "Collection",
      "Zoo",
      "Aviary"
    ],
    "antonyms": [
      "Wilderness",
      "Natural habitat"
    ],
    "example": "The merchant's menagerie contained rare birds and animals from many countries.",
    "imageUrl": "/picture-vocab/605-menagerie.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-606-mendacious",
    "sno": 606,
    "word": "Mendacious",
    "phonetic": "/ men-DAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "झूठा / मिथ्या",
    "englishMeaning": "Not telling the truth; lying",
    "trick": "'Mind'+'Fake' — जिसका Mind हमेशा Fake (झूठा) रहता है।",
    "synonyms": [
      "Dishonest",
      "Untruthful",
      "Deceitful"
    ],
    "antonyms": [
      "Honest",
      "Truthful",
      "Sincere"
    ],
    "example": "The company was fined for making mendacious claims in its ads.",
    "imageUrl": "/picture-vocab/606-mendacious.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-607-mendacity",
    "sno": 607,
    "word": "Mendacity",
    "phonetic": "/ men-DAS-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "झूठ / मिथ्याभाषण / असत्यता",
    "englishMeaning": "The tendency to lie; dishonesty",
    "trick": "'मनगढ़ंत'+'City' — ऐसी City जहाँ हर कोई मनगढ़ंत (झूठी) बातें करे, यानी झूठ बोलने की आदत।",
    "synonyms": [
      "Dishonesty",
      "Deceit",
      "Falsehood"
    ],
    "antonyms": [
      "Honesty",
      "Truthfulness",
      "Integrity"
    ],
    "example": "Politicians are often accused of mendacity during election campaigns.",
    "imageUrl": "/picture-vocab/607-mendacity.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-608-mendicant",
    "sno": 608,
    "word": "Mendicant",
    "phonetic": "/ MEN-di-kuhnt /",
    "partOfSpeech": "Noun/Adjective",
    "hindiMeaning": "भिखारी / भिक्षुक",
    "englishMeaning": "A beggar or a member of a religious order who lives on alms",
    "trick": "'मांग'+'Can' — हाथ में Can (डिब्बा) लेकर भीख मांगने वाला भिखारी।",
    "synonyms": [
      "Beggar",
      "Pauper",
      "Fakir"
    ],
    "antonyms": [
      "Wealthy",
      "Rich"
    ],
    "example": "The mendicant sat outside the temple, accepting whatever was offered.",
    "imageUrl": "/picture-vocab/608-mendicant.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-609-mercenary",
    "sno": 609,
    "word": "Mercenary",
    "phonetic": "/ MUR-suh-ner-ee /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "धन-लोलुप / पैसे के लिए काम करने वाला",
    "englishMeaning": "Motivated solely by money",
    "trick": "'Money'+'sary' — सिर्फ Money के लिए काम करने वाला।",
    "synonyms": [
      "Greedy",
      "Venal",
      "Money-minded"
    ],
    "antonyms": [
      "Altruistic",
      "Selfless",
      "Idealistic"
    ],
    "example": "The mercenary consultant cared only about his fee, not the client's welfare.",
    "imageUrl": "/picture-vocab/609-mercenary.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-610-mercurial",
    "sno": 610,
    "word": "Mercurial",
    "phonetic": "/ mer-KYOOR-ee-uhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चंचल / अस्थिर स्वभाव वाला / पल-पल बदलने वाला",
    "englishMeaning": "Subject to sudden changes of mood or behavior",
    "trick": "'Mercury' (पारा) — थर्मामीटर के पारे की तरह जिसका मूड पल-पल ऊपर-नीचे होता रहे।",
    "synonyms": [
      "Volatile",
      "Erratic",
      "Temperamental"
    ],
    "antonyms": [
      "Stable",
      "Steady",
      "Consistent"
    ],
    "example": "Due to his mercurial temperament, employees never knew when the boss would get angry.",
    "imageUrl": "/picture-vocab/610-mercurial.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-611-meretricious",
    "sno": 611,
    "word": "Meretricious",
    "phonetic": "/ mer-i-TRISH-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दिखावटी / नकली आकर्षण वाला",
    "englishMeaning": "Apparently attractive but having no real value",
    "trick": "'Mere'+'Tricks' — इसमें सिर्फ़ Tricks हैं, असली गुण नहीं, बस दिखावटी चमक। (Meritorious में असली Merit है)",
    "synonyms": [
      "Flashy",
      "Gaudy",
      "Tawdry"
    ],
    "antonyms": [
      "Genuine",
      "Authentic",
      "Real"
    ],
    "example": "The report's meretricious claims were exposed after a detailed audit.",
    "imageUrl": "/picture-vocab/611-meretricious.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-612-meritorious",
    "sno": 612,
    "word": "Meritorious",
    "phonetic": "/ mer-i-TAWR-ee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "योग्यता वाला / सराहनीय",
    "englishMeaning": "Deserving reward or praise",
    "trick": "'Merit' — जो छात्र मेरिट लिस्ट में आता है वो सराहनीय होता है।",
    "synonyms": [
      "Worthy",
      "Praiseworthy",
      "Excellent"
    ],
    "antonyms": [
      "Inferior",
      "Undeserving",
      "Poor"
    ],
    "example": "The bank provides scholarships to meritorious students from poor families.",
    "imageUrl": "/picture-vocab/612-meritorious.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-613-mesmerize",
    "sno": 613,
    "word": "Mesmerize",
    "phonetic": "/ MEZ-muh-rahyz /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "सम्मोहित करना / मंत्रमुग्ध करना",
    "englishMeaning": "To hold the attention of someone to the exclusion of all else",
    "trick": "'मस्त'+'Meri'+'Eyes' — ऐसा जादू कि मेरी Eyes बस उसी पर टिक जाएं, यानी मंत्रमुग्ध हो जाना।",
    "synonyms": [
      "Hypnotize",
      "Captivate",
      "Spellbind"
    ],
    "antonyms": [
      "Bore",
      "Repel",
      "Disgust"
    ],
    "example": "The dancer's performance mesmerized the entire audience.",
    "imageUrl": "/picture-vocab/613-mesmerize.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-614-meticulous",
    "sno": 614,
    "word": "Meticulous",
    "phonetic": "/ muh-TIK-yuh-luhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बारीक / अति सावधान",
    "englishMeaning": "Showing great attention to detail",
    "trick": "'Mitti'+'Kalash' — मिट्टी का कलश बनाते समय कुम्हार बहुत बारीकी से काम करता है।",
    "synonyms": [
      "Careful",
      "Thorough",
      "Precise"
    ],
    "antonyms": [
      "Careless",
      "Sloppy",
      "Negligent"
    ],
    "example": "Accounting requires meticulous attention to every single digit.",
    "imageUrl": "/picture-vocab/614-meticulous.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-615-mettle",
    "sno": 615,
    "word": "Mettle",
    "phonetic": "/ MET-l /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "साहस / दृढ़ता",
    "englishMeaning": "Courage and resilience in difficult situations",
    "trick": "'Metal' — Metal (धातु) की तरह मजबूत साहस।",
    "synonyms": [
      "Courage",
      "Fortitude",
      "Spirit"
    ],
    "antonyms": [
      "Cowardice",
      "Weakness",
      "Timidity"
    ],
    "example": "The team showed its mettle during the toughest quarter of the year.",
    "imageUrl": "/picture-vocab/615-mettle.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-616-minuscule",
    "sno": 616,
    "word": "Minuscule",
    "phonetic": "/ MIN-uh-skyool /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अत्यंत छोटा / सूक्ष्म",
    "englishMeaning": "Extremely small",
    "trick": "'Mini'+'scale' — Mini scale में बहुत छोटा।",
    "synonyms": [
      "Tiny",
      "Minute",
      "Microscopic"
    ],
    "antonyms": [
      "Huge",
      "Enormous",
      "Massive"
    ],
    "example": "The impact of the new policy was minuscule on daily transactions.",
    "imageUrl": "/picture-vocab/616-minuscule.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-617-mirth",
    "sno": 617,
    "word": "Mirth",
    "phonetic": "/ MURTH /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "हँसी / खुशी",
    "englishMeaning": "Amusement or laughter",
    "trick": "'Birth' से Rhyme — घर में बच्चे की Birth होते ही चारों ओर हँसी-खुशी (Mirth) छा जाती है।",
    "synonyms": [
      "Joy",
      "Laughter",
      "Cheer"
    ],
    "antonyms": [
      "Sadness",
      "Gloom",
      "Grief"
    ],
    "example": "The wedding was filled with mirth and celebration all night long.",
    "imageUrl": "/picture-vocab/617-mirth.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-618-misanthrope",
    "sno": 618,
    "word": "Misanthrope",
    "phonetic": "/ MIS-uhn-throhp /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "मानव-द्वेषी",
    "englishMeaning": "A person who dislikes humankind",
    "trick": "'Miss'+'इंसान'+'Throw' — जो इंसानों को खुद से दूर Throw कर दे, यानी इंसानों से नफरत करने वाला।",
    "synonyms": [
      "Cynic",
      "Recluse",
      "Hater"
    ],
    "antonyms": [
      "Philanthropist",
      "Altruist",
      "Lover"
    ],
    "example": "The wealthy misanthrope lived alone in his mansion and met no one.",
    "imageUrl": "/picture-vocab/618-misanthrope.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-619-miscreant",
    "sno": 619,
    "word": "Miscreant",
    "phonetic": "/ MIS-kree-uhnt /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "बदमाश / दुष्ट व्यक्ति",
    "englishMeaning": "A person who has done something wrong",
    "trick": "'Miss'+'create' — जो गलत Create (काम) करे वो बदमाश।",
    "synonyms": [
      "Wrongdoer",
      "Culprit",
      "Villain"
    ],
    "antonyms": [
      "Saint",
      "Innocent",
      "Hero"
    ],
    "example": "The police arrested the miscreants who hacked into the bank's server.",
    "imageUrl": "/picture-vocab/619-miscreant.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-620-misogamy",
    "sno": 620,
    "word": "Misogamy",
    "phonetic": "/ mih-SOG-uh-mee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "विवाह-विरोध / शादी से नफरत",
    "englishMeaning": "Hatred of marriage",
    "trick": "'Miss'+'Game' — \"शादी वाला Game मुझे खेलना ही नहीं!\" यानी शादी से नफरत।",
    "synonyms": [
      "Anti-marriage",
      "Celibacy"
    ],
    "antonyms": [
      "Philogamy",
      "Love of marriage"
    ],
    "example": "His misogamy stemmed from a traumatic childhood experience.",
    "imageUrl": "/picture-vocab/620-misogamy.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-621-mitigate",
    "sno": 621,
    "word": "Mitigate",
    "phonetic": "/ MIT-i-gayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कम करना / घटाना (प्रभाव या दर्द को)",
    "englishMeaning": "To make less severe or serious",
    "trick": "'Mitti'+'Gate' — बाढ़ का पानी रोकने के लिए गेट पर मिट्टी की बोरियां रखकर ख़तरा कम करना।",
    "synonyms": [
      "Reduce",
      "Alleviate",
      "Lessen"
    ],
    "antonyms": [
      "Aggravate",
      "Intensify",
      "Worsen"
    ],
    "example": "Crop insurance helps mitigate the financial loss caused by droughts.",
    "imageUrl": "/picture-vocab/621-mitigate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-622-modest",
    "sno": 622,
    "word": "Modest",
    "phonetic": "/ MOD-ist /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "विनम्र / साधारण / मामूली",
    "englishMeaning": "Humble and not boastful; not excessive",
    "trick": "'Mode' — सिंपल Mode में रहने वाला आदमी हमेशा विनम्र और साधारण होता है।",
    "synonyms": [
      "Humble",
      "Unassuming",
      "Meek"
    ],
    "antonyms": [
      "Arrogant",
      "Boastful",
      "Showy"
    ],
    "example": "Despite clearing the top exam, he remained modest about his achievement.",
    "imageUrl": "/picture-vocab/622-modest.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-623-modicum",
    "sno": 623,
    "word": "Modicum",
    "phonetic": "/ MOD-i-kuhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "थोड़ा सा / अल्प मात्रा",
    "englishMeaning": "A small amount",
    "trick": "'Modi'+'Kam' — बहुत कम (थोड़ी सी) मात्रा।",
    "synonyms": [
      "Bit",
      "Little",
      "Small amount"
    ],
    "antonyms": [
      "Lot",
      "Abundance",
      "Plenty"
    ],
    "example": "Anyone with a modicum of common sense would avoid that scam.",
    "imageUrl": "/picture-vocab/623-modicum.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-624-mollify",
    "sno": 624,
    "word": "Mollify",
    "phonetic": "/ MOL-uh-fahy /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "शांत करना / मनाना",
    "englishMeaning": "To soothe or calm someone's anger",
    "trick": "'Mom'+'Lollipop' — मॉम को लॉलीपॉप (या मॉल में शॉपिंग) करा दो तो उनका गुस्सा तुरंत शांत हो जाता है।",
    "synonyms": [
      "Pacify",
      "Appease",
      "Soothe"
    ],
    "antonyms": [
      "Provoke",
      "Anger",
      "Inflame"
    ],
    "example": "The bank waived the penalty charges to mollify the angry customer.",
    "imageUrl": "/picture-vocab/624-mollify.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-625-monolithic",
    "sno": 625,
    "word": "Monolithic",
    "phonetic": "/ mon-uh-LITH-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "विशाल एकाश्म / अखंड और विशाल",
    "englishMeaning": "Massive and unyielding; consisting of a single unified whole",
    "trick": "'Mono'+'Lith' (एक पत्थर) — एक ही विशाल पत्थर से बना हुआ जिसे बदलना या हिलाना बहुत मुश्किल हो।",
    "synonyms": [
      "Massive",
      "Rigid",
      "Unified"
    ],
    "antonyms": [
      "Flexible",
      "Divided",
      "Modular"
    ],
    "example": "Modern startups move faster than monolithic old corporations.",
    "imageUrl": "/picture-vocab/625-monolithic.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-626-moratorium",
    "sno": 626,
    "word": "Moratorium",
    "phonetic": "/ mor-uh-TOR-ee-uhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "स्थगन / आधिकारिक रोक (भुगतान पर अस्थायी छूट)",
    "englishMeaning": "A temporary suspension of an activity",
    "trick": "'More'+'Time' — EMI भरने के लिए बैंक ने More Time दिया, यानी कुछ समय के लिए आधिकारिक रोक।",
    "synonyms": [
      "Suspension",
      "Delay",
      "Freeze"
    ],
    "antonyms": [
      "Continuation",
      "Resumption",
      "Activity"
    ],
    "example": "The RBI placed the troubled cooperative bank under a six-month moratorium.",
    "imageUrl": "/picture-vocab/626-moratorium.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-627-moribund",
    "sno": 627,
    "word": "Moribund",
    "phonetic": "/ MOR-uh-buhnd /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मरणासन्न / खत्म होने के कगार पर",
    "englishMeaning": "In a state of near death or decline",
    "trick": "'मरी'+'Bound' — हालत 'मरी जैसी' और बंद होने को Bound, यानी मरने या डूबने की कगार पर।",
    "synonyms": [
      "Dying",
      "Declining",
      "Fading"
    ],
    "antonyms": [
      "Thriving",
      "Flourishing",
      "Booming"
    ],
    "example": "The moribund industry was revived with new government policies.",
    "imageUrl": "/picture-vocab/627-moribund.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-628-morose",
    "sno": 628,
    "word": "Morose",
    "phonetic": "/ muh-ROHS /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "उदास / चिड़चिड़ा",
    "englishMeaning": "Gloomy and bad-tempered",
    "trick": "'No'+'Rose' — वेलेंटाइन डे पर कोई Rose नहीं मिला इसलिए उदास है।",
    "synonyms": [
      "Gloomy",
      "Sullen",
      "Glum"
    ],
    "antonyms": [
      "Cheerful",
      "Happy",
      "Joyful"
    ],
    "example": "He became morose after failing to clear the cut-off by one mark.",
    "imageUrl": "/picture-vocab/628-morose.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-629-mountebank",
    "sno": 629,
    "word": "Mountebank",
    "phonetic": "/ MOUN-ti-bangk /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "नीम-हकीम / ठग वैद्य",
    "englishMeaning": "A fake doctor or charlatan",
    "trick": "'Mount'+'Bank' — ढोंगी बाबा जो Mount (मंच) पर चढ़कर भोले लोगों का Bank खाली करा दे, यानी ठग।",
    "synonyms": [
      "Charlatan",
      "Quack",
      "Fraud"
    ],
    "antonyms": [
      "Doctor",
      "Expert",
      "Professional"
    ],
    "example": "The mountebank convinced villagers to buy useless tonics.",
    "imageUrl": "/picture-vocab/629-mountebank.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-630-mumpsimus",
    "sno": 630,
    "word": "Mumpsimus",
    "phonetic": "/ MUMP-suh-muhs /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "पुरानी गलत आदत / ज़िद",
    "englishMeaning": "A traditional custom that is unreasonable but followed anyway",
    "trick": "'Mummy's'+'Must' — \"Mummy ने कहा था, Must है!\" गलत साबित होने पर भी पुरानी आदत न छोड़ना।",
    "synonyms": [
      "Stubbornness",
      "Dogma",
      "Routine"
    ],
    "antonyms": [
      "Flexibility",
      "Innovation",
      "Change"
    ],
    "example": "The mumpsimus of using paper files slowed down the bank's efficiency.",
    "imageUrl": "/picture-vocab/630-mumpsimus.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-631-mundane",
    "sno": 631,
    "word": "Mundane",
    "phonetic": "/ mun-DAYN /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "साधारण / नीरस",
    "englishMeaning": "Lacking interest or excitement; ordinary",
    "trick": "'Monday' — छुट्टी के बाद Monday का दिन रोज़ के काम जैसा साधारण और नीरस लगता है।",
    "synonyms": [
      "Ordinary",
      "Boring",
      "Routine"
    ],
    "antonyms": [
      "Exciting",
      "Extraordinary",
      "Thrilling"
    ],
    "example": "AI tools are freeing bankers from mundane paperwork.",
    "imageUrl": "/picture-vocab/631-mundane.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-632-munificent",
    "sno": 632,
    "word": "Munificent",
    "phonetic": "/ myoo-NIF-uh-suhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अति उदार / दानवीर",
    "englishMeaning": "Extremely generous in giving",
    "trick": "'Money'+'ficient' — Money देने में Efficient यानी बहुत उदार।",
    "synonyms": [
      "Generous",
      "Lavish",
      "Bountiful"
    ],
    "antonyms": [
      "Stingy",
      "Miserly",
      "Selfish"
    ],
    "example": "The munificent donation built a state-of-the-art hospital for the poor.",
    "imageUrl": "/picture-vocab/632-munificent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-633-myriad",
    "sno": 633,
    "word": "Myriad",
    "phonetic": "/ MEER-ee-uhd /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "अनेक / बहुत सारे",
    "englishMeaning": "Countless or extremely great in number",
    "trick": "'Meri'+'Yaad' — मुझे तुम्हारी अनेक यादें आती हैं।",
    "synonyms": [
      "Countless",
      "Innumerable",
      "Numerous"
    ],
    "antonyms": [
      "Few",
      "Limited",
      "Scarce"
    ],
    "example": "The new banking scheme offers a myriad of benefits.",
    "imageUrl": "/picture-vocab/633-myriad.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-634-myrmidon",
    "sno": 634,
    "word": "Myrmidon",
    "phonetic": "/ MUR-mi-don /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "वफादार अनुयायी",
    "englishMeaning": "A faithful follower",
    "trick": "'Mera'+'Don' — \"मेरा Don जो बोले, वही करूँगा!\" यानी आँख मूँदकर हुक्म मानने वाला चेला।",
    "synonyms": [
      "Follower",
      "Servant",
      "Henchman"
    ],
    "antonyms": [
      "Leader",
      "Rebel",
      "Independent"
    ],
    "example": "The CEO was surrounded by his myrmidons who agreed with everything he said.",
    "imageUrl": "/picture-vocab/634-myrmidon.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-635-nacelle",
    "sno": 635,
    "word": "Nacelle",
    "phonetic": "/ nuh-SEL /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "इंजन आवरण / खोल",
    "englishMeaning": "The streamlined enclosure for an aircraft engine",
    "trick": "'Nutshell' — Nutshell जैसा इंजन का Shell (खोल)।",
    "synonyms": [
      "Enclosure",
      "Housing",
      "Pod"
    ],
    "antonyms": [
      "Engine",
      "Wing",
      "Fuselage"
    ],
    "example": "The nacelle of the aircraft was damaged during the emergency landing.",
    "imageUrl": "/picture-vocab/635-nacelle.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-636-nadir",
    "sno": 636,
    "word": "Nadir",
    "phonetic": "/ NAY-der /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "सबसे निचला बिंदु / पतन",
    "englishMeaning": "The lowest point of something",
    "trick": "'नदी' — नदी की तली, यानी किसी चीज़ का सबसे निचला बिंदु। (उल्टा: Zenith = शिखर)",
    "synonyms": [
      "Bottom",
      "Trough",
      "Low point"
    ],
    "antonyms": [
      "Zenith",
      "Peak",
      "Summit"
    ],
    "example": "The bank's reputation reached its nadir after the fraud was exposed.",
    "imageUrl": "/picture-vocab/636-nadir.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-637-namby-pamby",
    "sno": 637,
    "word": "Namby-pamby",
    "phonetic": "/ NAM-bee-PAM-bee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कमज़ोर / भावुक और कमज़ोर इरादे वाला",
    "englishMeaning": "Weakly sentimental or indecisive",
    "trick": "'नरम'+'पोला' — इतना नरम-पोला कि कोई पक्का फैसला ही न ले सके, यानी कमज़ोर और ढुलमुल।",
    "synonyms": [
      "Weak",
      "Sentimental",
      "Wishy-washy"
    ],
    "antonyms": [
      "Strong",
      "Decisive",
      "Firm"
    ],
    "example": "The namby-pamby leadership allowed the fraud to grow unchecked.",
    "imageUrl": "/picture-vocab/637-namby-pamby.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-638-narthex",
    "sno": 638,
    "word": "Narthex",
    "phonetic": "/ NAHR-theks /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "चर्च का बाहरी बरामदा",
    "englishMeaning": "An entrance porch of an early church",
    "trick": "'Near the Exit' — चर्च में Exit के Near वाला बरामदा।",
    "synonyms": [
      "Porch",
      "Vestibule",
      "Entryway"
    ],
    "antonyms": [
      "Altar",
      "Inner sanctum"
    ],
    "example": "The narthex of the ancient church was filled with marble carvings.",
    "imageUrl": "/picture-vocab/638-narthex.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-639-nascent",
    "sno": 639,
    "word": "Nascent",
    "phonetic": "/ NAY-suhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नवजात / नया / उभरता हुआ",
    "englishMeaning": "Just beginning to develop; newly formed",
    "trick": "'Naya'+'Saint' — जो इंडस्ट्री या कंपनी अभी नई-नई जन्मी हो और शुरुआती चरण में हो।",
    "synonyms": [
      "Emerging",
      "Budding",
      "Incipient"
    ],
    "antonyms": [
      "Mature",
      "Established",
      "Developed"
    ],
    "example": "Green hydrogen is still a nascent industry in India.",
    "imageUrl": "/picture-vocab/639-nascent.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-640-nebulous",
    "sno": 640,
    "word": "Nebulous",
    "phonetic": "/ NEB-yuh-luhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "धुंधला / अस्पष्ट",
    "englishMeaning": "Vague and ill-defined",
    "trick": "'Nebula' (धूल का बादल) — कोहरे और बादल जैसा धुंधला और अस्पष्ट।",
    "synonyms": [
      "Vague",
      "Hazy",
      "Unclear"
    ],
    "antonyms": [
      "Clear",
      "Definite",
      "Distinct"
    ],
    "example": "The startup failed because the founders had only a nebulous idea of the market.",
    "imageUrl": "/picture-vocab/640-nebulous.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-641-nefarious",
    "sno": 641,
    "word": "Nefarious",
    "phonetic": "/ ni-FAIR-ee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दुष्ट / बेईमान / अधर्मी",
    "englishMeaning": "Wicked and criminal",
    "trick": "'Na'+'Fair' — जो काम Fair (सही) न हो वो दुष्ट और गैर-कानूनी होता है।",
    "synonyms": [
      "Wicked",
      "Villainous",
      "Sinister"
    ],
    "antonyms": [
      "Noble",
      "Virtuous",
      "Good"
    ],
    "example": "Cyber criminals use nefarious methods to steal credit card details.",
    "imageUrl": "/picture-vocab/641-nefarious.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-642-negligent",
    "sno": 642,
    "word": "Negligent",
    "phonetic": "/ NEG-li-juhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लापरवाह / असावधान",
    "englishMeaning": "Failing to take proper care",
    "trick": "'Neglect' — जो अपने काम को Neglect करे वो लापरवाह है।",
    "synonyms": [
      "Careless",
      "Neglectful",
      "Sloppy"
    ],
    "antonyms": [
      "Careful",
      "Attentive",
      "Diligent"
    ],
    "example": "The bank was found negligent in verifying the borrower's documents.",
    "imageUrl": "/picture-vocab/642-negligent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-643-negligible",
    "sno": 643,
    "word": "Negligible",
    "phonetic": "/ NEG-li-juh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नगण्य / बहुत कम",
    "englishMeaning": "So small that it can be ignored",
    "trick": "'Neglect'+'Able' — जिसे Neglect (नज़रअंदाज़) किया जा सके, इतना कम।",
    "synonyms": [
      "Insignificant",
      "Trivial",
      "Minor"
    ],
    "antonyms": [
      "Significant",
      "Substantial",
      "Considerable"
    ],
    "example": "The processing fee was negligible compared to the loan amount.",
    "imageUrl": "/picture-vocab/643-negligible.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-644-neophyte",
    "sno": 644,
    "word": "Neophyte",
    "phonetic": "/ NEE-uh-fahyt /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "नया सीखने वाला / नौसिखिया",
    "englishMeaning": "A beginner or novice",
    "trick": "'Neo'+'Fight' — जो मैदान में नया-नया Fight करने उतरा हो वो नौसिखिया।",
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
    "example": "As a neophyte in stock trading, he invested only small amounts.",
    "imageUrl": "/picture-vocab/644-neophyte.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-645-nettle",
    "sno": 645,
    "word": "Nettle",
    "phonetic": "/ NET-l /",
    "partOfSpeech": "Verb/Noun",
    "hindiMeaning": "चिढ़ाना / परेशान करना",
    "englishMeaning": "To irritate or annoy",
    "trick": "'Net' — बार-बार Net कटे तो चिढ़ आती है, यानी चिढ़ाना।",
    "synonyms": [
      "Irritate",
      "Annoy",
      "Vex"
    ],
    "antonyms": [
      "Soothe",
      "Comfort",
      "Calm"
    ],
    "example": "The reporter's persistent questions nettled the nervous minister.",
    "imageUrl": "/picture-vocab/645-nettle.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-646-niggardly",
    "sno": 646,
    "word": "Niggardly",
    "phonetic": "/ NIG-erd-lee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कंजूस / बहुत थोड़ा",
    "englishMeaning": "Very stingy; given in small amounts",
    "trick": "'Nigar'+'Guard' — जो अपनी तिजोरी पर Guard बिठाकर रखे और एक रुपया भी खर्च न करे।",
    "synonyms": [
      "Stingy",
      "Miserly",
      "Parsimonious"
    ],
    "antonyms": [
      "Generous",
      "Liberal",
      "Lavish"
    ],
    "example": "The workers went on strike after receiving a niggardly bonus on Diwali.",
    "imageUrl": "/picture-vocab/646-niggardly.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-647-nominal",
    "sno": 647,
    "word": "Nominal",
    "phonetic": "/ NOM-uh-nl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नाममात्र का / बहुत कम",
    "englishMeaning": "Existing in name only; very small",
    "trick": "'No' + 'Money' — जब पैसा No (नहीं) हो, तो सिर्फ नाम का (Nominal) शुल्क लिया जाए।",
    "synonyms": [
      "Token",
      "Minimal",
      "Trifling"
    ],
    "antonyms": [
      "Substantial",
      "Huge",
      "Real"
    ],
    "example": "The bank charged a nominal fee for opening the account.",
    "imageUrl": "/picture-vocab/647-nominal.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-648-nonplus",
    "sno": 648,
    "word": "Nonplus",
    "phonetic": "/ non-PLUHS /",
    "partOfSpeech": "Verb/Noun",
    "hindiMeaning": "हैरान कर देना / असमंजस",
    "englishMeaning": "To surprise and confuse someone completely",
    "trick": "'No'+'Plus Point' — ऐसा सवाल कि कोई Plus Point न सूझे और दिमाग सुन्न हो जाए, यानी हक्का-बक्का।",
    "synonyms": [
      "Baffle",
      "Perplex",
      "Bewilder"
    ],
    "antonyms": [
      "Clarify",
      "Enlighten",
      "Explain"
    ],
    "example": "The sudden resignation of the CEO nonplussed the entire board.",
    "imageUrl": "/picture-vocab/648-nonplus.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-649-nostalgia",
    "sno": 649,
    "word": "Nostalgia",
    "phonetic": "/ nuh-STAL-juh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "पुरानी यादों की तड़प",
    "englishMeaning": "A sentimental longing for the past",
    "trick": "'नौ साल'+'जिया' — गाँव में बचपन के नौ साल जिया, उन्हें याद करके मन भर आना।",
    "synonyms": [
      "Longing",
      "Reminiscence",
      "Homesickness"
    ],
    "antonyms": [
      "Amnesia",
      "Forgetfulness",
      "Indifference"
    ],
    "example": "The retired banker was filled with nostalgia when he saw his old branch.",
    "imageUrl": "/picture-vocab/649-nostalgia.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-650-novice",
    "sno": 650,
    "word": "Novice",
    "phonetic": "/ NOV-is /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "नौसिखिया",
    "englishMeaning": "A person new to an activity",
    "trick": "'नव' (नया)+'Ice' — पहली बार Ice पर फिसलता नया खिलाड़ी, यानी नौसिखिया।",
    "synonyms": [
      "Beginner",
      "Rookie",
      "Learner"
    ],
    "antonyms": [
      "Expert",
      "Veteran",
      "Master"
    ],
    "example": "As a novice trader, he started with very small investments.",
    "imageUrl": "/picture-vocab/650-novice.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-651-noxious",
    "sno": 651,
    "word": "Noxious",
    "phonetic": "/ NOK-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "हानिकारक / विषैला",
    "englishMeaning": "Harmful or poisonous",
    "trick": "'Knock' — फैक्ट्री से निकलने वाली हानिकारक गैस जो सेहत को Knock-out कर दे।",
    "synonyms": [
      "Toxic",
      "Poisonous",
      "Harmful"
    ],
    "antonyms": [
      "Safe",
      "Harmless",
      "Wholesome"
    ],
    "example": "The factory was shut down for releasing noxious fumes into the air.",
    "imageUrl": "/picture-vocab/651-noxious.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-652-nugatory",
    "sno": 652,
    "word": "Nugatory",
    "phonetic": "/ N(Y)OO-guh-tor-ee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बेकार / अप्रभावी",
    "englishMeaning": "Of no value or importance",
    "trick": "'No'+'Get' — जिससे कुछ भी Get (हासिल) न हो, यानी बेकार और मूल्यहीन।",
    "synonyms": [
      "Worthless",
      "Futile",
      "Ineffective"
    ],
    "antonyms": [
      "Valuable",
      "Useful",
      "Effective"
    ],
    "example": "Without proper enforcement, the new law is nugatory.",
    "imageUrl": "/picture-vocab/652-nugatory.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-653-nullify",
    "sno": 653,
    "word": "Nullify",
    "phonetic": "/ NUHL-uh-fahy /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "रद्द करना / शून्य करना",
    "englishMeaning": "To make legally void",
    "trick": "'Null' (शून्य) + 'ify' — किसी चीज़ को शून्य बना देना यानी रद्द करना।",
    "synonyms": [
      "Void",
      "Invalidate",
      "Cancel"
    ],
    "antonyms": [
      "Confirm",
      "Validate",
      "Enforce"
    ],
    "example": "The court nullified the fraudulent loan agreement signed under pressure.",
    "imageUrl": "/picture-vocab/653-nullify.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-654-obdurate",
    "sno": 654,
    "word": "Obdurate",
    "phonetic": "/ OB-duh-rit /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "ज़िद्दी / हठी",
    "englishMeaning": "Stubbornly refusing to change one's opinion",
    "trick": "'Ob'+'Durable' — Durable पत्थर जैसा जो कभी न पिघले, यानी ज़िद्दी और हठी।",
    "synonyms": [
      "Stubborn",
      "Obstinate",
      "Inflexible"
    ],
    "antonyms": [
      "Flexible",
      "Yielding",
      "Compliant"
    ],
    "example": "The defaulter remained obdurate and refused to sell his property to pay the loan.",
    "imageUrl": "/picture-vocab/654-obdurate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-655-obeisance",
    "sno": 655,
    "word": "Obeisance",
    "phonetic": "/ oh-BAY-suhns /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "नमन / आदरपूर्वक झुकना",
    "englishMeaning": "Respectful obedience or deference",
    "trick": "'Obey'+'Sense' — बड़ों को Obey करने की Sense, यानी झुककर प्रणाम और आदर करना।",
    "synonyms": [
      "Bow",
      "Reverence"
    ],
    "antonyms": [
      "Disrespect",
      "Defiance",
      "Insolence"
    ],
    "example": "The courtiers made obeisance before the king upon his entry.",
    "imageUrl": "/picture-vocab/655-obeisance.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-656-obfuscate",
    "sno": 656,
    "word": "Obfuscate",
    "phonetic": "/ OB-fuh-skayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "उलझाना / अस्पष्ट करना / भटकाना",
    "englishMeaning": "To make something unclear or confusing",
    "trick": "'Ob'+'Fuss'+'Gate' — सीधी बात को बड़े-बड़े शब्दों में घुमाया कि सब उलझ गए।",
    "synonyms": [
      "Confuse",
      "Obscure",
      "Cloud"
    ],
    "antonyms": [
      "Clarify",
      "Illuminate",
      "Simplify"
    ],
    "example": "Corrupt companies often use complex accounting tricks to obfuscate their real losses.",
    "imageUrl": "/picture-vocab/656-obfuscate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-657-obituary",
    "sno": 657,
    "word": "Obituary",
    "phonetic": "/ oh-BICH-oo-er-ee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "मृत्यु-सूचना / शोक संदेश",
    "englishMeaning": "A notice of someone's death, often with a brief biography",
    "trick": "'अब'+'इति' — जीवन की 'इति' (अंत) के बाद अख़बार में छपी श्रद्धांजलि वाली ख़बर।",
    "synonyms": [
      "Death notice",
      "Eulogy",
      "Memorial"
    ],
    "antonyms": [
      "Birth announcement",
      "Celebration"
    ],
    "example": "The newspaper published a moving obituary of the bank's founder.",
    "imageUrl": "/picture-vocab/657-obituary.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-658-objective",
    "sno": 658,
    "word": "Objective",
    "phonetic": "/ uhb-JEK-tiv /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "निष्पक्ष / वस्तुनिष्ठ",
    "englishMeaning": "Not influenced by personal feelings; fair",
    "trick": "'Object'+'ive' — Object (लक्ष्य) पर नज़र, भावना से दूर।",
    "synonyms": [
      "Impartial",
      "Unbiased",
      "Neutral"
    ],
    "antonyms": [
      "Subjective",
      "Biased",
      "Partial"
    ],
    "example": "The audit report gave an objective view of the bank's performance.",
    "imageUrl": "/picture-vocab/658-objective.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-659-oblique",
    "sno": 659,
    "word": "Oblique",
    "phonetic": "/ uh-BLEEK /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "तिरछा / अप्रत्यक्ष",
    "englishMeaning": "Indirect; slanting",
    "trick": "'O'+'लीक' — लीक से हटकर, यानी सीधा नहीं बल्कि तिरछा या घुमा-फिराकर।",
    "synonyms": [
      "Indirect",
      "Slanting",
      "Implied"
    ],
    "antonyms": [
      "Direct",
      "Straight",
      "Explicit"
    ],
    "example": "The manager made oblique references to the upcoming layoffs.",
    "imageUrl": "/picture-vocab/659-oblique.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-660-obliterate",
    "sno": 660,
    "word": "Obliterate",
    "phonetic": "/ uh-BLIT-uh-rayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "मिटा देना / पूरी तरह खत्म करना",
    "englishMeaning": "To destroy completely",
    "trick": "'Ob'+'Literal' — किसी चीज़ को Literally खत्म कर देना यानी मिटा देना।",
    "synonyms": [
      "Erase",
      "Annihilate",
      "Wipe out"
    ],
    "antonyms": [
      "Create",
      "Build",
      "Preserve"
    ],
    "example": "The fraud completely obliterated the family's life savings.",
    "imageUrl": "/picture-vocab/660-obliterate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-661-oblivion",
    "sno": 661,
    "word": "Oblivion",
    "phonetic": "/ uh-BLIV-ee-uhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "विस्मृति / भुला दिया जाना",
    "englishMeaning": "The state of being forgotten",
    "trick": "'ओ भूल' — \"ओ, भूल गए!\" यानी पूरी तरह भुला दिया जाना (विस्मृति)।",
    "synonyms": [
      "Forgetfulness",
      "Obscurity",
      "Amnesia"
    ],
    "antonyms": [
      "Awareness",
      "Remembrance",
      "Memory"
    ],
    "example": "Great achievements of the old era have faded into oblivion.",
    "imageUrl": "/picture-vocab/661-oblivion.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-662-obscurum",
    "sno": 662,
    "word": "Obscurum",
    "phonetic": "/ ob-SKYOOR-uhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "गहरा अंधेरा / तिमिर",
    "englishMeaning": "Darkness or obscurity",
    "trick": "'O! Scary Room' — घुप्प अंधेरा कमरा = गहरा अंधकार।",
    "synonyms": [
      "Darkness",
      "Gloom",
      "Obscurity"
    ],
    "antonyms": [
      "Light",
      "Brightness",
      "Clarity"
    ],
    "example": "The obscurum of the cave made exploration dangerous.",
    "imageUrl": "/picture-vocab/662-obscurum.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-663-obsecrate",
    "sno": 663,
    "word": "Obsecrate",
    "phonetic": "/ OB-si-krayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "गिड़गिड़ाकर विनती करना",
    "englishMeaning": "To beg or entreat earnestly",
    "trick": "'Ob'+'Sake' — \"For God's Sake!\" कहकर बार-बार गिड़गिड़ाना, यानी विनती करना।",
    "synonyms": [
      "Beg",
      "Implore",
      "Beseech"
    ],
    "antonyms": [
      "Demand",
      "Command",
      "Refuse"
    ],
    "example": "The farmers obsecrated the bank manager for more time to repay the loan.",
    "imageUrl": "/picture-vocab/663-obsecrate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-664-obsequious",
    "sno": 664,
    "word": "Obsequious",
    "phonetic": "/ uhb-SEE-kwee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चापलूस / जी-हुज़ूरी करने वाला",
    "englishMeaning": "Excessively eager to please; servile",
    "trick": "'Ob'+'See'+'Yes' — बॉस की हर बात पर 'Yes बॉस Yes बॉस' करने वाला चापलूस।",
    "synonyms": [
      "Servile",
      "Fawning",
      "Sycophantic"
    ],
    "antonyms": [
      "Assertive",
      "Independent",
      "Defiant"
    ],
    "example": "He surrounded himself with obsequious assistants who never questioned him.",
    "imageUrl": "/picture-vocab/664-obsequious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-665-obsequy",
    "sno": 665,
    "word": "Obsequy",
    "phonetic": "/ OB-si-kwee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अंतिम संस्कार / शोक समारोह",
    "englishMeaning": "A funeral ceremony",
    "trick": "'Last'+'Sequence' — जीवन का आखिरी Sequence, यानी अंतिम संस्कार। (Obsequious = चापलूस)",
    "synonyms": [
      "Funeral",
      "Burial",
      "Rites"
    ],
    "antonyms": [
      "Birth",
      "Celebration",
      "Festivity"
    ],
    "example": "The obsequies of the founder were attended by top bankers from across India.",
    "imageUrl": "/picture-vocab/665-obsequy.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-666-obsolete",
    "sno": 666,
    "word": "Obsolete",
    "phonetic": "/ ob-suh-LEET /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पुराना / अप्रचलित",
    "englishMeaning": "No longer in use; outdated",
    "trick": "'Ab'+'Sholay' — शोले फिल्म के ज़माने की मशीनें अब पुरानी (अप्रचलित) हो चुकी हैं।",
    "synonyms": [
      "Outdated",
      "Antiquated",
      "Defunct"
    ],
    "antonyms": [
      "Modern",
      "Current",
      "Modernized"
    ],
    "example": "Passbooks are slowly becoming obsolete due to mobile banking apps.",
    "imageUrl": "/picture-vocab/666-obsolete.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-667-obstreperous",
    "sno": 667,
    "word": "Obstreperous",
    "phonetic": "/ uhb-STREP-er-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "उपद्रवी / शोर मचाने वाला",
    "englishMeaning": "Noisy and difficult to control",
    "trick": "'Obstruction'+'Noise' — जो रास्ते में Obstruction करके भारी Noise (शोर) मचाए।",
    "synonyms": [
      "Rowdy",
      "Unruly",
      "Boisterous"
    ],
    "antonyms": [
      "Calm",
      "Obedient",
      "Quiet"
    ],
    "example": "Security was called to remove the obstreperous customer from the branch.",
    "imageUrl": "/picture-vocab/667-obstreperous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-668-obviate",
    "sno": 668,
    "word": "Obviate",
    "phonetic": "/ OB-vee-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "पहले से रोकना / टाल देना",
    "englishMeaning": "To prevent or avoid",
    "trick": "'Avoid it' — मुसीबत को पहले ही Avoid कर देना, ताकि वो आए ही नहीं।",
    "synonyms": [
      "Prevent",
      "Avert",
      "Preclude"
    ],
    "antonyms": [
      "Cause",
      "Provoke",
      "Create"
    ],
    "example": "Proper documentation can obviate the need for lengthy verification.",
    "imageUrl": "/picture-vocab/668-obviate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-669-officious",
    "sno": 669,
    "word": "Officious",
    "phonetic": "/ uh-FISH-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दखलअंदाज़ / हुक्म चलाने वाला",
    "englishMeaning": "Asserting authority in an annoying, meddlesome way",
    "trick": "'Office' — ऑफिस में जो बिना मांगे हर किसी के काम में टांग अड़ाए।",
    "synonyms": [
      "Meddlesome",
      "Intrusive",
      "Interfering"
    ],
    "antonyms": [
      "Helpful",
      "Accommodating",
      "Modest"
    ],
    "example": "Nobody likes an officious colleague who gives unwanted advice.",
    "imageUrl": "/picture-vocab/669-officious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-670-ogle",
    "sno": 670,
    "word": "Ogle",
    "phonetic": "/ OH-guhl /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "घूरना / अशिष्ट रूप से देखना",
    "englishMeaning": "To stare at someone in a lecherous or offensive way",
    "trick": "'O'+गोल — आँखें 'O' जैसी गोल-गोल करके किसी को घूरना।",
    "synonyms": [
      "Stare",
      "Gawk",
      "Leer"
    ],
    "antonyms": [
      "Ignore",
      "Glance",
      "Respect"
    ],
    "example": "It is considered rude to ogle at people in public places.",
    "imageUrl": "/picture-vocab/670-ogle.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-671-onerous",
    "sno": 671,
    "word": "Onerous",
    "phonetic": "/ ON-er-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बोझिल / कठिन",
    "englishMeaning": "Involving a great deal of effort and difficulty",
    "trick": "'Owner' — घर के मालिक के कंधों पर पूरे परिवार के खर्च का भारी बोझ होता है।",
    "synonyms": [
      "Burdensome",
      "Arduous",
      "Demanding"
    ],
    "antonyms": [
      "Easy",
      "Effortless",
      "Light"
    ],
    "example": "Small businesses complained about the onerous compliance rules.",
    "imageUrl": "/picture-vocab/671-onerous.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-672-opaque",
    "sno": 672,
    "word": "Opaque",
    "phonetic": "/ oh-PAYK /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अपारदर्शी / धुंधला",
    "englishMeaning": "Not able to be seen through; not transparent",
    "trick": "'O'+'Pack' — जिसके अंदर कुछ भी दिखे नहीं, बस एक Pack (पैक) जैसा हो।",
    "synonyms": [
      "Cloudy",
      "Murky",
      "Obscure"
    ],
    "antonyms": [
      "Transparent",
      "Clear",
      "Lucid"
    ],
    "example": "The bank's pricing structure was so opaque that customers felt cheated.",
    "imageUrl": "/picture-vocab/672-opaque.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-673-opportune",
    "sno": 673,
    "word": "Opportune",
    "phonetic": "/ op-er-TOON /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "उपयुक्त समय / सही अवसर का",
    "englishMeaning": "Well-timed; favorable",
    "trick": "'Opportunity'+'Tune' — बिल्कुल सही अवसर और उपयुक्त समय पर उठाया गया कदम।",
    "synonyms": [
      "Timely",
      "Favorable",
      "Auspicious"
    ],
    "antonyms": [
      "Inopportune",
      "Untimely",
      "Unfavorable"
    ],
    "example": "The dip in stock prices provided an opportune moment for long-term investors to buy.",
    "imageUrl": "/picture-vocab/673-opportune.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-674-opprobrious",
    "sno": 674,
    "word": "Opprobrious",
    "phonetic": "/ uh-PROH-bree-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अपमानजनक / कलंकित",
    "englishMeaning": "Expressing scorn or criticism",
    "trick": "'Oppose'+'Bribe' — Bribe लेने वाले का Oppose करते हुए कड़ी निंदा।",
    "synonyms": [
      "Disgraceful",
      "Scornful",
      "Infamous"
    ],
    "antonyms": [
      "Honorable",
      "Praiseworthy",
      "Respectable"
    ],
    "example": "The opprobrious comments against the board hurt investor confidence.",
    "imageUrl": "/picture-vocab/674-opprobrious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-675-opprobrium",
    "sno": 675,
    "word": "Opprobrium",
    "phonetic": "/ uh-PROH-bree-uhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "कड़ी निंदा / कलंक / अपमान",
    "englishMeaning": "Harsh criticism and public disgrace",
    "trick": "'Oppose'+'Bribe'+'um' — घोटाला पकड़े जाने पर उस प्रोफेशनल को पूरे समाज में भारी निंदा झेलनी पड़ी।",
    "synonyms": [
      "Disgrace",
      "Infamy",
      "Shame"
    ],
    "antonyms": [
      "Honor",
      "Praise",
      "Respect"
    ],
    "example": "The bank faced public opprobrium for charging hidden fees from poor farmers.",
    "imageUrl": "/picture-vocab/675-opprobrium.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-676-opulent",
    "sno": 676,
    "word": "Opulent",
    "phonetic": "/ OP-yuh-luhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शाही / धनी / भव्य",
    "englishMeaning": "Luxurious and wealthy",
    "trick": "'Oh!'+'Pool' — घर में Swimming Pool देखकर सब बोलें 'Oh!', यानी अमीरी और ठाठ-बाट।",
    "synonyms": [
      "Luxurious",
      "Lavish",
      "Rich"
    ],
    "antonyms": [
      "Poor",
      "Modest",
      "Plain"
    ],
    "example": "The company hosted an opulent dinner for its foreign investors.",
    "imageUrl": "/picture-vocab/676-opulent.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-677-oscillate",
    "sno": 677,
    "word": "Oscillate",
    "phonetic": "/ OS-uh-layt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "डोलना / झूलना / दो विचारों के बीच भटकना",
    "englishMeaning": "To swing back and forth; waver between opinions",
    "trick": "'इस'+'उस'+'Late' — कभी इस तरफ, कभी उस तरफ झूलते रहे और फैसला Late हो गया।",
    "synonyms": [
      "Swing",
      "Fluctuate",
      "Waver"
    ],
    "antonyms": [
      "Stabilize",
      "Steady",
      "Fix"
    ],
    "example": "The rupee continued to oscillate between 83 and 84 against the dollar.",
    "imageUrl": "/picture-vocab/677-oscillate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-678-osculate",
    "sno": 678,
    "word": "Osculate",
    "phonetic": "/ OS-kyuh-layt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "चूमना / चुंबन करना",
    "englishMeaning": "To kiss",
    "trick": "'Oscar' + 'Late' — ऑस्कर जीतने के बाद एक्ट्रेस ने खुशी से एक-दूसरे को किस किया।",
    "synonyms": [
      "Kiss",
      "Smooch",
      "Peck"
    ],
    "antonyms": [
      "Reject",
      "Ignore"
    ],
    "example": "The couple osculated in the park, unaware of the people around.",
    "imageUrl": "/picture-vocab/678-osculate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-679-ostentatious",
    "sno": 679,
    "word": "Ostentatious",
    "phonetic": "/ os-ten-TAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दिखावटी / आडंबरपूर्ण",
    "englishMeaning": "Showy; designed to impress",
    "trick": "'Us'+'Tent' — शादी में इतना महंगा Tent सिर्फ दिखावे के लिए लगाया गया।",
    "synonyms": [
      "Showy",
      "Pretentious",
      "Flashy"
    ],
    "antonyms": [
      "Modest",
      "Understated",
      "Simple"
    ],
    "example": "Despite being a billionaire, he avoids an ostentatious lifestyle.",
    "imageUrl": "/picture-vocab/679-ostentatious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-680-overt",
    "sno": 680,
    "word": "Overt",
    "phonetic": "/ oh-VURT /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "प्रत्यक्ष / खुला हुआ",
    "englishMeaning": "Done or shown openly; not hidden",
    "trick": "'Over'+'Vert' — जो बात छुपी न हो बल्कि Over (ऊपर) से सबको साफ़ दिख रही हो।",
    "synonyms": [
      "Open",
      "Obvious",
      "Visible"
    ],
    "antonyms": [
      "Covert",
      "Hidden",
      "Secret"
    ],
    "example": "There was no overt sign of financial trouble before the company collapsed.",
    "imageUrl": "/picture-vocab/680-overt.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-681-palladian",
    "sno": 681,
    "word": "Palladian",
    "phonetic": "/ puh-LAY-dee-uhn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शास्त्रीय वास्तुकला का",
    "englishMeaning": "Relating to a classical architectural style",
    "trick": "'Palace' — Palace जैसी खंभों वाली शानदार इमारत।",
    "synonyms": [
      "Classical",
      "Elegant",
      "Architectural"
    ],
    "antonyms": [
      "Modern",
      "Simple",
      "Plain"
    ],
    "example": "The bank's Palladian facade attracted heritage lovers from across the city.",
    "imageUrl": "/picture-vocab/681-palladian.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-682-palliate",
    "sno": 682,
    "word": "Palliate",
    "phonetic": "/ PAL-ee-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कम करना / दर्द या लक्षण घटाना",
    "englishMeaning": "To reduce the severity of pain or a problem without curing",
    "trick": "'पल' — दवा जो पल भर दर्द कम करे, जड़ से इलाज नहीं।",
    "synonyms": [
      "Alleviate",
      "Mitigate",
      "Ease"
    ],
    "antonyms": [
      "Aggravate",
      "Worsen",
      "Intensify"
    ],
    "example": "The scheme palliates poverty but does not solve its root cause.",
    "imageUrl": "/picture-vocab/682-palliate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-683-paltry",
    "sno": 683,
    "word": "Paltry",
    "phonetic": "/ PAWL-tree /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "तुच्छ / बहुत कम",
    "englishMeaning": "Small or meager to the point of being insignificant",
    "trick": "'पल्ले'+'Try' — कितनी भी Try करो, पल्ले कुछ न पड़े, यानी बहुत मामूली रकम।",
    "synonyms": [
      "Meager",
      "Insignificant",
      "Trivial"
    ],
    "antonyms": [
      "Substantial",
      "Significant",
      "Considerable"
    ],
    "example": "A paltry fine of ₹500 is no deterrent for large corporate frauds.",
    "imageUrl": "/picture-vocab/683-paltry.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-684-panacea",
    "sno": 684,
    "word": "Panacea",
    "phonetic": "/ pan-uh-SEE-uh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "रामबाण इलाज / सर्वरोगहारी उपाय",
    "englishMeaning": "A remedy for all problems or diseases",
    "trick": "'Pan'+'Cure' — Pan (सब) बीमारियों का Cure (इलाज) करने वाली रामबाण दवा।",
    "synonyms": [
      "Cure-all",
      "Elixir",
      "Remedy"
    ],
    "antonyms": [
      "Poison",
      "Disease",
      "Curse"
    ],
    "example": "Digital payments are not a panacea for all financial inclusion challenges.",
    "imageUrl": "/picture-vocab/684-panacea.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-685-panegyric",
    "sno": 685,
    "word": "Panegyric",
    "phonetic": "/ pan-i-JIR-ik /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "विस्तृत प्रशंसा भाषण",
    "englishMeaning": "A speech or text of elaborate praise",
    "trick": "'Pan'+'e'+'Geet' — सबके (Pan) सामने तारीफ़ के गीत गाना, यानी भव्य प्रशंसा।",
    "synonyms": [
      "Eulogy",
      "Tribute",
      "Encomium"
    ],
    "antonyms": [
      "Criticism",
      "Tirade",
      "Denunciation"
    ],
    "example": "The retiring chairman received a heartfelt panegyric from his successor.",
    "imageUrl": "/picture-vocab/685-panegyric.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-686-paradigm",
    "sno": 686,
    "word": "Paradigm",
    "phonetic": "/ PAR-uh-dahym /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "नमूना / प्रतिमान / आदर्श ढांचा",
    "englishMeaning": "A typical example, pattern, or model",
    "trick": "'Para'+'Design' — सोचने या काम करने का Design (ढांचा)। Paradigm Shift = सोच में बड़ा बदलाव।",
    "synonyms": [
      "Model",
      "Pattern",
      "Framework"
    ],
    "antonyms": [
      "Anomaly",
      "Deviation",
      "Exception"
    ],
    "example": "Mobile banking has brought a paradigm shift in how people manage money.",
    "imageUrl": "/picture-vocab/686-paradigm.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-687-paragon",
    "sno": 687,
    "word": "Paragon",
    "phonetic": "/ PAR-uh-gon /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "आदर्श उदाहरण / सर्वोत्तम नमूना",
    "englishMeaning": "A perfect model of excellence",
    "trick": "'Para'+'Gone' — मज़बूती के मामले में पैरागॉन चप्पल सालों से एक आदर्श उदाहरण रही है।",
    "synonyms": [
      "Epitome",
      "Exemplar",
      "Model"
    ],
    "antonyms": [
      "Failure",
      "Flawed example",
      "Worst"
    ],
    "example": "The former governor was considered a paragon of integrity and wisdom.",
    "imageUrl": "/picture-vocab/687-paragon.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-688-paramount",
    "sno": 688,
    "word": "Paramount",
    "phonetic": "/ PAR-uh-mount /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सर्वोपरि / सबसे महत्वपूर्ण",
    "englishMeaning": "More important than anything else",
    "trick": "'Para'+'Mount' — जो Para (सबसे ऊपर) Mount (पहाड़) की तरह सर्वोच्च हो।",
    "synonyms": [
      "Supreme",
      "Foremost",
      "Chief"
    ],
    "antonyms": [
      "Minor",
      "Inferior",
      "Secondary"
    ],
    "example": "Customer trust is paramount for any banking institution.",
    "imageUrl": "/picture-vocab/688-paramount.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-689-pariah",
    "sno": 689,
    "word": "Pariah",
    "phonetic": "/ puh-RAHY-uh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "बहिष्कृत व्यक्ति / अछूत",
    "englishMeaning": "A social outcast",
    "trick": "'Paraya' — जिसे समाज या ग्रुप ने पराया मानकर बाहर निकाल दिया हो यानी बहिष्कृत।",
    "synonyms": [
      "Outcast",
      "Exile",
      "Reject"
    ],
    "antonyms": [
      "Insider",
      "Accepted",
      "Beloved"
    ],
    "example": "After the massive accounting fraud, the founder became a corporate pariah.",
    "imageUrl": "/picture-vocab/689-pariah.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-690-parsimonious",
    "sno": 690,
    "word": "Parsimonious",
    "phonetic": "/ pahr-suh-MOH-nee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कंजूस / कृपण",
    "englishMeaning": "Extremely unwilling to spend money",
    "trick": "'Purse'+'Money' — जो Purse से Money निकालने में जान दे दे वो महा कंजूस है।",
    "synonyms": [
      "Stingy",
      "Miserly",
      "Tight-fisted"
    ],
    "antonyms": [
      "Generous",
      "Liberal",
      "Extravagant"
    ],
    "example": "The parsimonious businessman refused to upgrade the old office computers.",
    "imageUrl": "/picture-vocab/690-parsimonious.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-691-partisan",
    "sno": 691,
    "word": "Partisan",
    "phonetic": "/ PAR-ti-zuhn /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "पक्षपाती / पूर्वाग्रही",
    "englishMeaning": "Prejudiced in favor of a particular cause",
    "trick": "'Party'+'San' — जो हर बात में अपनी Party (पार्टी) का ही पक्ष ले।",
    "synonyms": [
      "Biased",
      "Prejudiced",
      "One-sided"
    ],
    "antonyms": [
      "Impartial",
      "Neutral",
      "Objective"
    ],
    "example": "A central bank must remain non-partisan and free from political pressure.",
    "imageUrl": "/picture-vocab/691-partisan.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-692-paucity",
    "sno": 692,
    "word": "Paucity",
    "phonetic": "/ PAW-si-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "कमी / अभाव",
    "englishMeaning": "Scarcity; a small quantity",
    "trick": "'Pav'+'City' — पूरी सिटी में सिर्फ पाव भर अनाज बचा है यानी भारी कमी।",
    "synonyms": [
      "Scarcity",
      "Shortage",
      "Dearth"
    ],
    "antonyms": [
      "Abundance",
      "Plenty",
      "Surplus"
    ],
    "example": "Due to a paucity of time, the committee could not discuss all the proposals.",
    "imageUrl": "/picture-vocab/692-paucity.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-693-peculiar",
    "sno": 693,
    "word": "Peculiar",
    "phonetic": "/ pih-KYOOL-yer /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अजीब / विशेष",
    "englishMeaning": "Strange or odd; belonging exclusively to someone",
    "trick": "'Pick'+'Uliar' — हर जगह से Pick करके अलग और अजीब।",
    "synonyms": [
      "Odd",
      "Strange",
      "Unusual"
    ],
    "antonyms": [
      "Normal",
      "Ordinary",
      "Common"
    ],
    "example": "The customer had a peculiar habit of counting coins three times.",
    "imageUrl": "/picture-vocab/693-peculiar.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-694-pejorative",
    "sno": 694,
    "word": "Pejorative",
    "phonetic": "/ pi-JOR-uh-tiv /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अपमानजनक / निंदात्मक",
    "englishMeaning": "Expressing disapproval or insult",
    "trick": "'Page'+'Zero'+'Rate' — किसी के काम को ज़ीरो रेटिंग देकर उसके लिए अपमानजनक शब्द बोलना।",
    "synonyms": [
      "Derogatory",
      "Disparaging",
      "Insulting"
    ],
    "antonyms": [
      "Complimentary",
      "Praise",
      "Respectful"
    ],
    "example": "Avoid using pejorative terms when writing a professional review.",
    "imageUrl": "/picture-vocab/694-pejorative.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-695-pellucid",
    "sno": 695,
    "word": "Pellucid",
    "phonetic": "/ puh-LOO-sid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बिल्कुल स्पष्ट / पारदर्शी",
    "englishMeaning": "Transparently clear",
    "trick": "'Pearl'+'Lucid' — Pearl (मोती) की तरह Lucid (बिल्कुल साफ़) और स्पष्ट।",
    "synonyms": [
      "Transparent",
      "Lucid",
      "Clear"
    ],
    "antonyms": [
      "Opaque",
      "Murky",
      "Vague"
    ],
    "example": "The RBI governor gave a pellucid explanation of the new policy.",
    "imageUrl": "/picture-vocab/695-pellucid.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-696-penchant",
    "sno": 696,
    "word": "Penchant",
    "phonetic": "/ PEN-chuhnt /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "लगाव / विशेष रुचि / झुकाव",
    "englishMeaning": "A strong liking or preference",
    "trick": "'Pen'+'Chant' — Pen से Chant (गीत) लिखने का बड़ा लगाव।",
    "synonyms": [
      "Liking",
      "Fondness",
      "Inclination"
    ],
    "antonyms": [
      "Dislike",
      "Aversion",
      "Disinterest"
    ],
    "example": "She has a penchant for solving complex mathematical puzzles.",
    "imageUrl": "/picture-vocab/696-penchant.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-697-penitent",
    "sno": 697,
    "word": "Penitent",
    "phonetic": "/ PEN-i-tuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पछताने वाला / पश्चातापी",
    "englishMeaning": "Feeling sincere regret for wrongdoing",
    "trick": "'Pain'+'it' — गलती का Pain दिल में हो, यानी सच्चे मन से पछताने वाला।",
    "synonyms": [
      "Remorseful",
      "Repentant",
      "Apologetic"
    ],
    "antonyms": [
      "Unrepentant",
      "Defiant",
      "Shameless"
    ],
    "example": "The penitent defaulter wrote an apology letter to the bank manager.",
    "imageUrl": "/picture-vocab/697-penitent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-698-penurious",
    "sno": 698,
    "word": "Penurious",
    "phonetic": "/ puh-NOOR-ee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अति कंजूस / दरिद्र",
    "englishMeaning": "Extremely poor or stingy",
    "trick": "'Penny'+'urious' — Penny-Penny जोड़कर जीने वाला।",
    "synonyms": [
      "Destitute",
      "Miserly",
      "Indigent"
    ],
    "antonyms": [
      "Wealthy",
      "Generous",
      "Affluent"
    ],
    "example": "The penurious landlord refused to fix the leaking roof for years.",
    "imageUrl": "/picture-vocab/698-penurious.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-699-penury",
    "sno": 699,
    "word": "Penury",
    "phonetic": "/ PEN-yuh-ree /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "गरीबी / दरिद्रता",
    "englishMeaning": "Extreme poverty",
    "trick": "'Pen'+'Nahi' — जिसके पास एक Pen खरीदने तक का पैसा न हो वो घोर गरीबी में है।",
    "synonyms": [
      "Poverty",
      "Destitution",
      "Indigence"
    ],
    "antonyms": [
      "Wealth",
      "Prosperity",
      "Affluence"
    ],
    "example": "Bad investments drove the once-wealthy family into penury.",
    "imageUrl": "/picture-vocab/699-penury.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-700-peremptory",
    "sno": 700,
    "word": "Peremptory",
    "phonetic": "/ puh-REMP-tuh-ree /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "निर्णायक / बिना बहस के हुक्म देने वाला",
    "englishMeaning": "Insisting on immediate attention or obedience",
    "trick": "'Pre'+'Emperor' — Emperor (सम्राट) की तरह तुरंत हुक्म देना, कोई बहस नहीं।",
    "synonyms": [
      "Authoritative",
      "Dictatorial",
      "Imperious"
    ],
    "antonyms": [
      "Humble",
      "Submissive",
      "Yielding"
    ],
    "example": "The peremptory tone of the email offended even senior employees.",
    "imageUrl": "/picture-vocab/700-peremptory.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-701-perennial",
    "sno": 701,
    "word": "Perennial",
    "phonetic": "/ puh-REN-ee-uhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बार-बार होने वाला / चिरस्थायी",
    "englishMeaning": "Lasting or existing for a long time; recurring",
    "trick": "'Per'+'Annual' — जो Per (हर) Annual (साल) खिलता रहे यानी बार-बार होने वाला।",
    "synonyms": [
      "Recurring",
      "Constant",
      "Enduring"
    ],
    "antonyms": [
      "Temporary",
      "Fleeting",
      "Occasional"
    ],
    "example": "Inflation is a perennial problem that central banks constantly battle.",
    "imageUrl": "/picture-vocab/701-perennial.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-702-perfunctory",
    "sno": 702,
    "word": "Perfunctory",
    "phonetic": "/ per-FUHNGK-tuh-ree /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "औपचारिकता मात्र / बेमन से",
    "englishMeaning": "Done routinely with little interest",
    "trick": "'Par'+'Function' — किसी Function में बिना मन के बस हाज़िरी लगाना।",
    "synonyms": [
      "Cursory",
      "Routine",
      "Superficial"
    ],
    "antonyms": [
      "Thorough",
      "Careful",
      "Meticulous"
    ],
    "example": "The guard did a perfunctory check of the bags at the gate.",
    "imageUrl": "/picture-vocab/702-perfunctory.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-703-perilous",
    "sno": 703,
    "word": "Perilous",
    "phonetic": "/ PER-uh-luhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "खतरनाक / संकटपूर्ण",
    "englishMeaning": "Full of danger or risk",
    "trick": "'Per'+'Loose' — पहाड़ पर चलते हुए पैर (Per) Loose हुआ तो बहुत खतरा! यानी खतरनाक।",
    "synonyms": [
      "Dangerous",
      "Risky",
      "Hazardous"
    ],
    "antonyms": [
      "Safe",
      "Secure",
      "Harmless"
    ],
    "example": "Investing in unregulated markets without research is a perilous gamble.",
    "imageUrl": "/picture-vocab/703-perilous.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-704-periphery",
    "sno": 704,
    "word": "Periphery",
    "phonetic": "/ puh-RIF-uh-ree /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "परिधि / बाहरी सीमा / किनारा",
    "englishMeaning": "The outer limits or edge of something",
    "trick": "'Peri'+'Ferry' — Peri (चारों तरफ) Ferry (नाव) घूमती है यानी बाहरी घेरा।",
    "synonyms": [
      "Edge",
      "Boundary",
      "Margin"
    ],
    "antonyms": [
      "Center",
      "Core",
      "Middle"
    ],
    "example": "Small towns on the periphery of metro cities are seeing rapid bank branch expansion.",
    "imageUrl": "/picture-vocab/704-periphery.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-705-permeable",
    "sno": 705,
    "word": "Permeable",
    "phonetic": "/ PUR-mee-uh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पारगम्य / जिससे होकर पानी या हवा पार जा सके",
    "englishMeaning": "Allowing liquids or gases to pass through",
    "trick": "'Paar'+'Me'+'Able' — जिसके पार में पानी जाने में Able हो, जैसे छन्नी यानी पारगम्य।",
    "synonyms": [
      "Porous",
      "Pervious",
      "Penetrable"
    ],
    "antonyms": [
      "Impermeable",
      "Solid",
      "Watertight"
    ],
    "example": "The roof proved to be permeable during heavy monsoon rains.",
    "imageUrl": "/picture-vocab/705-permeable.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-706-permeate",
    "sno": 706,
    "word": "Permeate",
    "phonetic": "/ PUR-mee-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "फैलना / रिसकर अंदर जाना",
    "englishMeaning": "To spread throughout",
    "trick": "'Permit' — परमिट मिलते ही कंपनी का माल पूरे बाज़ार में फैल गया।",
    "synonyms": [
      "Pervade",
      "Infuse",
      "Saturate"
    ],
    "antonyms": [
      "Contain",
      "Restrict",
      "Confine"
    ],
    "example": "Optimism began to permeate the financial markets after the tax cuts.",
    "imageUrl": "/picture-vocab/706-permeate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-707-pernicious",
    "sno": 707,
    "word": "Pernicious",
    "phonetic": "/ per-NISH-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "हानिकारक / घातक / विनाशकारी",
    "englishMeaning": "Having a harmful effect, especially in a gradual way",
    "trick": "'Par'+'Nishan' — चोट का ऐसा निशान जो शरीर के अंदर ही अंदर घातक असर छोड़े।",
    "synonyms": [
      "Harmful",
      "Destructive",
      "Noxious"
    ],
    "antonyms": [
      "Beneficial",
      "Helpful",
      "Wholesome"
    ],
    "example": "Corruption has a pernicious effect on the economic growth of a nation.",
    "imageUrl": "/picture-vocab/707-pernicious.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-708-perpetuate",
    "sno": 708,
    "word": "Perpetuate",
    "phonetic": "/ per-PECH-oo-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बनाए रखना / स्थायी बनाना / जारी रखना",
    "englishMeaning": "To make something continue indefinitely",
    "trick": "'Per'+'Petu'+'Ate' — पेटू हमेशा Ate (खाता) रहता है, कभी रुकता नहीं यानी जारी रखना।",
    "synonyms": [
      "Continue",
      "Sustain",
      "Maintain"
    ],
    "antonyms": [
      "End",
      "Stop",
      "Discontinue"
    ],
    "example": "Such outdated policies only perpetuate inequality in the banking system.",
    "imageUrl": "/picture-vocab/708-perpetuate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-709-perspicacious",
    "sno": 709,
    "word": "Perspicacious",
    "phonetic": "/ pur-spi-KAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "तेज़ बुद्धि वाला / दूरदर्शी",
    "englishMeaning": "Having keen insight and good judgment",
    "trick": "'Par'+'Spy' — Spy की तरह तेज़ नज़र और तेज़ बुद्धि रखने वाला।",
    "synonyms": [
      "Insightful",
      "Shrewd",
      "Perceptive"
    ],
    "antonyms": [
      "Obtuse",
      "Dull",
      "Unperceptive"
    ],
    "example": "A perspicacious investor spotted the market trend before anyone else.",
    "imageUrl": "/picture-vocab/709-perspicacious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-710-pertinent",
    "sno": 710,
    "word": "Pertinent",
    "phonetic": "/ PUR-tn-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "प्रासंगिक / उचित / मुद्दे से जुड़ा हुआ",
    "englishMeaning": "Directly relevant to a matter at hand",
    "trick": "'Per'+'Tika' — जो बात मुद्दे पर टिकी (Tika) रहे, इधर-उधर न भटके यानी प्रासंगिक।",
    "synonyms": [
      "Relevant",
      "Applicable",
      "Related"
    ],
    "antonyms": [
      "Irrelevant",
      "Unrelated",
      "Extraneous"
    ],
    "example": "The manager asked only pertinent questions during the interview.",
    "imageUrl": "/picture-vocab/710-pertinent.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-711-perturb",
    "sno": 711,
    "word": "Perturb",
    "phonetic": "/ per-TURB /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "परेशान करना / बेचैन करना",
    "englishMeaning": "To disturb or trouble greatly",
    "trick": "'Per'+'Turbine' — Turbine अचानक रुक जाए तो पूरा सिस्टम परेशान और बेचैन हो जाता है।",
    "synonyms": [
      "Disturb",
      "Unsettle",
      "Upset"
    ],
    "antonyms": [
      "Calm",
      "Soothe",
      "Comfort"
    ],
    "example": "The sudden rate hike perturbed small borrowers across the country.",
    "imageUrl": "/picture-vocab/711-perturb.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-712-pervade",
    "sno": 712,
    "word": "Pervade",
    "phonetic": "/ per-VAYD /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "फैलना / व्याप्त होना",
    "englishMeaning": "To spread through all parts of something",
    "trick": "'Par'+'Vaidya' — वैद्य जी की जड़ी-बूटियों की खुशबू पूरे घर में फैल गई।",
    "synonyms": [
      "Permeate",
      "Suffuse",
      "Saturate"
    ],
    "antonyms": [
      "Confine",
      "Restrict",
      "Isolate"
    ],
    "example": "A sense of fear pervaded the stock exchange during the crisis.",
    "imageUrl": "/picture-vocab/712-pervade.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-713-petrichor",
    "sno": 713,
    "word": "Petrichor",
    "phonetic": "/ PET-ri-kor /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "बारिश के बाद मिट्टी की सोंधी खुशबू",
    "englishMeaning": "The pleasant smell of earth after rain",
    "trick": "'Pet'+'Ichor' — Pet (पालतू) कुत्ता भी बारिश के बाद मिट्टी की खुशबू सूंघने दौड़ पड़ता है।",
    "synonyms": [
      "Earth-scent",
      "Rain-smell",
      "Fragrance"
    ],
    "antonyms": [
      "Stench",
      "Stink"
    ],
    "example": "The petrichor after the first monsoon shower refreshed the whole town.",
    "imageUrl": "/picture-vocab/713-petrichor.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-714-petulant",
    "sno": 714,
    "word": "Petulant",
    "phonetic": "/ PECH-uh-luhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चिड़चिड़ा / बात-बात पर झल्लाने वाला",
    "englishMeaning": "Childishly sulky or bad-tempered",
    "trick": "'Petty'+'Ulant' — छोटी-छोटी (Petty) बातों पर बच्चों की तरह चिढ़ने वाला।",
    "synonyms": [
      "Irritable",
      "Peevish",
      "Sulky"
    ],
    "antonyms": [
      "Patient",
      "Calm",
      "Easygoing"
    ],
    "example": "The customer service agent calmly handled the petulant complaints of the buyer.",
    "imageUrl": "/picture-vocab/714-petulant.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-715-phenomenon",
    "sno": 715,
    "word": "Phenomenon",
    "phonetic": "/ fi-NOM-uh-non /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "घटना / अद्भुत घटना",
    "englishMeaning": "A fact or situation that is observed to exist or happen",
    "trick": "'Phenomenal' — जो कुछ इतना अद्भुत और असाधारण हो कि वो Phenomenal (गज़ब) लगे।",
    "synonyms": [
      "Event",
      "Occurrence",
      "Marvel"
    ],
    "antonyms": [
      "Normality",
      "Regularity",
      "Ordinary"
    ],
    "example": "The sudden surge in digital payments is a global phenomenon.",
    "imageUrl": "/picture-vocab/715-phenomenon.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-716-phlegmatic",
    "sno": 716,
    "word": "Phlegmatic",
    "phonetic": "/ fleg-MAT-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शांत / आवेगहीन",
    "englishMeaning": "Calm and unemotional, especially in difficult situations",
    "trick": "'Phlegm' (कफ) — जिसे कफ की तरह ठंडा और शांत रहना आता है।",
    "synonyms": [
      "Calm",
      "Composed",
      "Unemotional"
    ],
    "antonyms": [
      "Excitable",
      "Emotional",
      "Agitated"
    ],
    "example": "Even during the bank robbery, the cashier remained remarkably phlegmatic.",
    "imageUrl": "/picture-vocab/716-phlegmatic.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-717-pinnacle",
    "sno": 717,
    "word": "Pinnacle",
    "phonetic": "/ PIN-uh-kuhl /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "शिखर / चरम बिंदु / सर्वोच्च स्थान",
    "englishMeaning": "The highest point of success",
    "trick": "'Pin'+'Nacle' — जो Pin (सुई) की नोक की तरह सबसे ऊपर और शिखर पर हो।",
    "synonyms": [
      "Peak",
      "Summit",
      "Zenith"
    ],
    "antonyms": [
      "Bottom",
      "Nadir",
      "Base"
    ],
    "example": "Winning the banking award was the pinnacle of his long career.",
    "imageUrl": "/picture-vocab/717-pinnacle.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-718-placid",
    "sno": 718,
    "word": "Placid",
    "phonetic": "/ PLAS-id /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शांत / स्थिर",
    "englishMeaning": "Calm and not easily upset",
    "trick": "'Place'+'Aid' — शांत Place पर Aid मिले तो मन शांत रहता है।",
    "synonyms": [
      "Calm",
      "Serene",
      "Tranquil"
    ],
    "antonyms": [
      "Agitated",
      "Turbulent",
      "Stormy"
    ],
    "example": "The placid lake reflected the mountains perfectly.",
    "imageUrl": "/picture-vocab/718-placid.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-719-plaintive",
    "sno": 719,
    "word": "Plaintive",
    "phonetic": "/ PLAYN-tiv /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दुखी / शोकपूर्ण / विलाप भरी (आवाज़)",
    "englishMeaning": "Expressing sadness or sorrow",
    "trick": "'Plain'+'Tive' — Plain (सीधी) और दुख भरी आवाज़ में Complain करना।",
    "synonyms": [
      "Mournful",
      "Sorrowful",
      "Melancholy"
    ],
    "antonyms": [
      "Cheerful",
      "Joyful",
      "Happy"
    ],
    "example": "The plaintive cries of the farmers moved the entire audience.",
    "imageUrl": "/picture-vocab/719-plaintive.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-720-plausible",
    "sno": 720,
    "word": "Plausible",
    "phonetic": "/ PLAW-zuh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "विश्वसनीय / तर्कसंगत / संभव दिखने वाला",
    "englishMeaning": "Seeming reasonable or probable",
    "trick": "'Plaus'+'Able' — बहाना ऐसा हो जो सुनने में बिल्कुल भरोसेमंद और सच लगे।",
    "synonyms": [
      "Believable",
      "Credible",
      "Convincing"
    ],
    "antonyms": [
      "Implausible",
      "Unbelievable",
      "Far-fetched"
    ],
    "example": "He gave a plausible explanation for missing the project deadline.",
    "imageUrl": "/picture-vocab/720-plausible.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-721-pliable",
    "sno": 721,
    "word": "Pliable",
    "phonetic": "/ PLAHY-uh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लचीला / नरम",
    "englishMeaning": "Easily bent or influenced",
    "trick": "'Ply'+'able' — Ply (मोड़ना) आसान हो जिसे।",
    "synonyms": [
      "Flexible",
      "Malleable",
      "Supple"
    ],
    "antonyms": [
      "Rigid",
      "Stiff",
      "Inflexible"
    ],
    "example": "Young minds are pliable and can be shaped with the right education.",
    "imageUrl": "/picture-vocab/721-pliable.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-722-plight",
    "sno": 722,
    "word": "Plight",
    "phonetic": "/ PLAHYT /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दुर्दशा / बुरी हालत",
    "englishMeaning": "A dangerous or difficult situation",
    "trick": "'P'+'Light' — जिसकी Life में P (पैसा) और Light (रोशनी) दोनों खत्म हो जाएं वो दुर्दशा में है।",
    "synonyms": [
      "Predicament",
      "Trouble",
      "Difficulty"
    ],
    "antonyms": [
      "Fortune",
      "Prosperity",
      "Ease"
    ],
    "example": "The farmers were in a terrible plight after the crop failure.",
    "imageUrl": "/picture-vocab/722-plight.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-723-plummet",
    "sno": 723,
    "word": "Plummet",
    "phonetic": "/ PLUHM-it /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "तेज़ी से गिरना",
    "englishMeaning": "To fall very quickly and steeply",
    "trick": "'Plum'+'Met' — Plum धड़ाम से गिरा, ज़मीन से Met।",
    "synonyms": [
      "Plunge",
      "Tumble",
      "Crash"
    ],
    "antonyms": [
      "Soar",
      "Rise",
      "Climb"
    ],
    "example": "The company's shares plummeted by 20% today.",
    "imageUrl": "/picture-vocab/723-plummet.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-724-poignant",
    "sno": 724,
    "word": "Poignant",
    "phonetic": "/ POIN-yuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मार्मिक / हृदयस्पर्शी",
    "englishMeaning": "Deeply affecting; emotionally moving",
    "trick": "'Poison'+'Ant' — Poison (ज़हर) की तरह दिल को चुभने वाला दुख।",
    "synonyms": [
      "Touching",
      "Moving",
      "Heartfelt"
    ],
    "antonyms": [
      "Unmoving",
      "Cold",
      "Emotionless"
    ],
    "example": "The documentary showed a poignant reunion of refugees with their families.",
    "imageUrl": "/picture-vocab/724-poignant.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-725-polyhistor",
    "sno": 725,
    "word": "Polyhistor",
    "phonetic": "/ pol-ee-HIS-ter /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "बहुज्ञ / सर्वज्ञ",
    "englishMeaning": "A person of great and varied learning",
    "trick": "'Poly' (Many) + 'History' — जिसे हर विषय का इतिहास और ज्ञान हो।",
    "synonyms": [
      "Genius",
      "Polymath",
      "Scholar"
    ],
    "antonyms": [
      "Ignoramus",
      "Novice"
    ],
    "example": "The polyhistor was consulted by the government on multiple complex issues.",
    "imageUrl": "/picture-vocab/725-polyhistor.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-726-pompous",
    "sno": 726,
    "word": "Pompous",
    "phonetic": "/ POM-puhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "आडंबरपूर्ण / घमंडी",
    "englishMeaning": "Self-important and arrogant",
    "trick": "'Pump'+'ous' — Pump (पंप) की तरह हवा भरा घमंडी।",
    "synonyms": [
      "Arrogant",
      "Conceited",
      "Grandiose"
    ],
    "antonyms": [
      "Humble",
      "Modest",
      "Simple"
    ],
    "example": "His pompous speeches about his achievements bored everyone.",
    "imageUrl": "/picture-vocab/726-pompous.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-727-ponder",
    "sno": 727,
    "word": "Ponder",
    "phonetic": "/ PON-der /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "गहराई से विचार करना",
    "englishMeaning": "To think about something deeply",
    "trick": "'Pond'+'er' — Pond (तालाब) के किनारे बैठकर गहराई से सोचना।",
    "synonyms": [
      "Contemplate",
      "Consider",
      "Reflect"
    ],
    "antonyms": [
      "Ignore",
      "Dismiss",
      "Overlook"
    ],
    "example": "The RBI is pondering over the impact of rate cuts on inflation.",
    "imageUrl": "/picture-vocab/727-ponder.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-728-pragmatic",
    "sno": 728,
    "word": "Pragmatic",
    "phonetic": "/ prag-MAT-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "व्यावहारिक / यथार्थवादी",
    "englishMeaning": "Dealing with things sensibly and realistically",
    "trick": "'Practical'+'Magic' — सिर्फ Magic नहीं, Practical तरीके से हल निकालना।",
    "synonyms": [
      "Practical",
      "Realistic",
      "Sensible"
    ],
    "antonyms": [
      "Impractical",
      "Unrealistic"
    ],
    "example": "A pragmatic banker focuses on repayment capacity, not just collateral.",
    "imageUrl": "/picture-vocab/728-pragmatic.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-729-preamble",
    "sno": 729,
    "word": "Preamble",
    "phonetic": "/ PREE-am-buhl /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "प्रस्तावना / भूमिका",
    "englishMeaning": "An introductory statement or preliminary part",
    "trick": "'Pre' (पहले) — संविधान की Preamble सबसे पहले आती है यानी प्रस्तावना (GA में भी काम आएगा!)।",
    "synonyms": [
      "Introduction",
      "Preface",
      "Prelude"
    ],
    "antonyms": [
      "Conclusion",
      "Ending",
      "Epilogue"
    ],
    "example": "The preamble of the banking regulation act explains its objectives.",
    "imageUrl": "/picture-vocab/729-preamble.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-730-precarious",
    "sno": 730,
    "word": "Precarious",
    "phonetic": "/ pri-KAIR-ee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अनिश्चित / खतरनाक",
    "englishMeaning": "Not securely held; dangerously unstable",
    "trick": "'Pre'+'Care' — जिस रास्ते पर Pre (पहले से) Care (सावधानी) रखनी पड़े।",
    "synonyms": [
      "Unstable",
      "Risky",
      "Insecure"
    ],
    "antonyms": [
      "Stable",
      "Safe",
      "Secure"
    ],
    "example": "Heavy borrowing put the company in a precarious financial position.",
    "imageUrl": "/picture-vocab/730-precarious.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-731-precedent",
    "sno": 731,
    "word": "Precedent",
    "phonetic": "/ PRES-i-duhnt /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "पूर्व उदाहरण / मिसाल",
    "englishMeaning": "An earlier event serving as an example for future cases",
    "trick": "'President' — President का फैसला हमेशा भविष्य के मुकदमों के लिए पूर्व उदाहरण बनता है।",
    "synonyms": [
      "Example",
      "Model",
      "Prior case"
    ],
    "antonyms": [
      "Exception",
      "Novelty",
      "New case"
    ],
    "example": "The court ruling set a legal precedent for similar banking fraud cases.",
    "imageUrl": "/picture-vocab/731-precedent.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-732-precipitate",
    "sno": 732,
    "word": "Precipitate",
    "phonetic": "/ pri-SIP-i-tayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "जल्दबाज़ी में करना / अचानक तेज़ी से घटाना",
    "englishMeaning": "To cause to happen suddenly or prematurely",
    "trick": "'Pre'+'Sip'+'Tate' — चाय Sip करते ही बिना सोचे-समझे जल्दी से कोई काम हड़बड़ी में कर देना।",
    "synonyms": [
      "Hasten",
      "Trigger",
      "Accelerate"
    ],
    "antonyms": [
      "Delay",
      "Postpone",
      "Prevent"
    ],
    "example": "The sudden rumor could precipitate a panic withdrawal of deposits.",
    "imageUrl": "/picture-vocab/732-precipitate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-733-preclude",
    "sno": 733,
    "word": "Preclude",
    "phonetic": "/ pri-KLOOD /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "रोकना / असंभव बनाना",
    "englishMeaning": "To prevent from happening",
    "trick": "'Pre'+'Include' — Include (शामिल) होने से Pre (पहले) ही रोक देना।",
    "synonyms": [
      "Prevent",
      "Hinder",
      "Prohibit"
    ],
    "antonyms": [
      "Allow",
      "Permit",
      "Enable"
    ],
    "example": "Strict audit rules preclude any possibility of hidden corruption.",
    "imageUrl": "/picture-vocab/733-preclude.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-734-precocious",
    "sno": 734,
    "word": "Precocious",
    "phonetic": "/ pri-KOH-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "समय से पहले विकसित (बौद्धिक रूप से)",
    "englishMeaning": "Mature or developed earlier than usual",
    "trick": "'Pre'+'Conscious' — जो बच्चा उम्र से पहले ही बड़ों जैसी समझदारी दिखाए।",
    "synonyms": [
      "Advanced",
      "Mature",
      "Gifted"
    ],
    "antonyms": [
      "Slow",
      "Backward",
      "Immature"
    ],
    "example": "The precocious ten-year-old boy already understands how the stock market works.",
    "imageUrl": "/picture-vocab/734-precocious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-735-predicament",
    "sno": 735,
    "word": "Predicament",
    "phonetic": "/ pri-DIK-uh-muhnt /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "कठिन स्थिति / संकट / दुविधा",
    "englishMeaning": "A difficult or unpleasant situation",
    "trick": "'Pre'+'Dikkat'+'Ment' — चारों तरफ दिक्कत ही दिक्कत यानी कठिन स्थिति।",
    "synonyms": [
      "Dilemma",
      "Difficulty",
      "Quandary"
    ],
    "antonyms": [
      "Ease",
      "Comfort",
      "Solution"
    ],
    "example": "Losing his wallet put him in a difficult financial predicament.",
    "imageUrl": "/picture-vocab/735-predicament.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-736-predilection",
    "sno": 736,
    "word": "Predilection",
    "phonetic": "/ pred-l-EK-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "झुकाव / विशेष पसंद",
    "englishMeaning": "A preference or special liking for something",
    "trick": "'Pre'+'Dil'+'Election' — आपका दिल पहले से ही जिस चीज़ को चुन ले यानी विशेष झुकाव।",
    "synonyms": [
      "Preference",
      "Liking",
      "Fondness"
    ],
    "antonyms": [
      "Aversion",
      "Dislike",
      "Indifference"
    ],
    "example": "Conservative investors have a strong predilection for gold and fixed deposits.",
    "imageUrl": "/picture-vocab/736-predilection.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-737-preeminent",
    "sno": 737,
    "word": "Preeminent",
    "phonetic": "/ pree-EM-uh-nuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "प्रमुख / सर्वश्रेष्ठ",
    "englishMeaning": "Outstanding; above all others",
    "trick": "'Pre'+'Main' — जो सबसे Pre (आगे) और सबसे Main हो यानी सर्वश्रेष्ठ।",
    "synonyms": [
      "Supreme",
      "Dominant",
      "Outstanding"
    ],
    "antonyms": [
      "Inferior",
      "Minor",
      "Subordinate"
    ],
    "example": "SBI holds a preeminent position in the Indian banking industry.",
    "imageUrl": "/picture-vocab/737-preeminent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-738-prerogative",
    "sno": 738,
    "word": "Prerogative",
    "phonetic": "/ pri-ROG-uh-tiv /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "विशेषाधिकार / पहले से मिला अधिकार",
    "englishMeaning": "A right or privilege exclusive to a particular individual or class",
    "trick": "'Pre' (पहले से) + 'Right' — जो अधिकार जन्म या पद से पहले से ही मिला हो।",
    "synonyms": [
      "Right",
      "Privilege",
      "Entitlement"
    ],
    "antonyms": [
      "Duty",
      "Obligation",
      "Restriction"
    ],
    "example": "It is the manager's prerogative to approve or reject the leave request.",
    "imageUrl": "/picture-vocab/738-prerogative.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-739-prescient",
    "sno": 739,
    "word": "Prescient",
    "phonetic": "/ PRESH-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भविष्य जानने वाला / दूरदर्शी",
    "englishMeaning": "Having foreknowledge of events",
    "trick": "'Pre'+'Science' — जिसे Pre (पहले) ही Science की तरह भविष्य का पता चल जाए।",
    "synonyms": [
      "Foreseeing",
      "Prophetic",
      "Visionary"
    ],
    "antonyms": [
      "Unaware",
      "Myopic",
      "Ignorant"
    ],
    "example": "A prescient analyst predicted the banking crisis months before it occurred.",
    "imageUrl": "/picture-vocab/739-prescient.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-740-prevaricate",
    "sno": 740,
    "word": "Prevaricate",
    "phonetic": "/ pri-VAR-i-kayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "टालना / सच छुपाना / गोलमोल बोलना",
    "englishMeaning": "To speak evasively or avoid telling the truth",
    "trick": "'Pre'+'Variable' — जो बात हर बार Variable (बदलती) रहे वो टालना और सच छुपाना है।",
    "synonyms": [
      "Evade",
      "Equivocate",
      "Dodge"
    ],
    "antonyms": [
      "Confess",
      "Admit",
      "Tell truth"
    ],
    "example": "The witness tried to prevaricate when asked about the money trail.",
    "imageUrl": "/picture-vocab/740-prevaricate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-741-probity",
    "sno": 741,
    "word": "Probity",
    "phonetic": "/ PROH-bi-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "ईमानदारी / सत्यनिष्ठा",
    "englishMeaning": "Complete honesty and integrity",
    "trick": "'Prove'+'Biti' — जिसने हर कसौटी पर अपनी ईमानदारी Prove कर दी हो।",
    "synonyms": [
      "Integrity",
      "Honesty",
      "Rectitude"
    ],
    "antonyms": [
      "Dishonesty",
      "Corruption",
      "Fraud"
    ],
    "example": "Financial probity is the most important quality for a bank officer.",
    "imageUrl": "/picture-vocab/741-probity.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-742-proclivity",
    "sno": 742,
    "word": "Proclivity",
    "phonetic": "/ proh-KLIV-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "झुकाव / प्रवृत्ति",
    "englishMeaning": "A natural tendency to do something",
    "trick": "'Pro'+'Click' — Reels पर बार-बार Click करने की आदत यानी झुकाव / प्रवृत्ति।",
    "synonyms": [
      "Tendency",
      "Inclination",
      "Predisposition"
    ],
    "antonyms": [
      "Aversion",
      "Disinterest",
      "Disinclination"
    ],
    "example": "Successful traders have a natural proclivity for risk management.",
    "imageUrl": "/picture-vocab/742-proclivity.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-743-procrastinate",
    "sno": 743,
    "word": "Procrastinate",
    "phonetic": "/ proh-KRAS-tuh-nayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "टालना / आगे बढ़ाना",
    "englishMeaning": "To delay or postpone action",
    "trick": "'Pro'+'Crash' — हर काम कल पर टाला तो Exam से पहले तैयारी Crash हो गई यानी टालना।",
    "synonyms": [
      "Delay",
      "Postpone",
      "Dawdle"
    ],
    "antonyms": [
      "Act",
      "Begin",
      "Advance"
    ],
    "example": "Students who procrastinate often fail to clear banking exams on time.",
    "imageUrl": "/picture-vocab/743-procrastinate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-744-prodigal",
    "sno": 744,
    "word": "Prodigal",
    "phonetic": "/ PROD-i-guhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "फिज़ूलखर्च / अपव्ययी",
    "englishMeaning": "Wastefully extravagant with money",
    "trick": "'Product'+'Gal' — फालतू Products खरीद कर पैसा पानी की तरह बहाने वाला फिज़ूलखर्च।",
    "synonyms": [
      "Extravagant",
      "Wasteful",
      "Spendthrift"
    ],
    "antonyms": [
      "Frugal",
      "Thrifty",
      "Economical"
    ],
    "example": "His prodigal spending habits quickly emptied his bank account.",
    "imageUrl": "/picture-vocab/744-prodigal.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-745-profligate",
    "sno": 745,
    "word": "Profligate",
    "phonetic": "/ PROF-li-git /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "फिज़ूलखर्च / अपव्ययी",
    "englishMeaning": "Recklessly extravagant with money",
    "trick": "'Profit'+'Gate' — Profit की Gate खोलकर पैसे पानी की तरह फिज़ूलखर्ची में उड़ा दिए।",
    "synonyms": [
      "Extravagant",
      "Spendthrift",
      "Wasteful"
    ],
    "antonyms": [
      "Frugal",
      "Thrifty",
      "Economical"
    ],
    "example": "His profligate lifestyle soon drained his family's generational wealth.",
    "imageUrl": "/picture-vocab/745-profligate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-746-profound",
    "sno": 746,
    "word": "Profound",
    "phonetic": "/ pruh-FOUND /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "गहरा / गंभीर / अगाध",
    "englishMeaning": "Very deep or intense; showing great insight",
    "trick": "'Pro'+'Found' — Professor ने रिसर्च करके बहुत गहरा और गंभीर ज्ञान खोज निकाला।",
    "synonyms": [
      "Deep",
      "Intense",
      "Substantial"
    ],
    "antonyms": [
      "Superficial",
      "Shallow",
      "Trivial"
    ],
    "example": "The digital revolution had a profound impact on traditional banking.",
    "imageUrl": "/picture-vocab/746-profound.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-747-proliferate",
    "sno": 747,
    "word": "Proliferate",
    "phonetic": "/ pruh-LIF-uh-rayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "तेज़ी से फैलना / बहुसंख्या में बढ़ना",
    "englishMeaning": "To increase rapidly in number",
    "trick": "'Pro'+'Life'+'Rate' — जीवन की दर इतनी तेज़ी से बढ़ना कि हर तरफ फैल जाए।",
    "synonyms": [
      "Multiply",
      "Escalate",
      "Mushroom"
    ],
    "antonyms": [
      "Decrease",
      "Decline",
      "Diminish"
    ],
    "example": "UPI-enabled online apps continue to proliferate across small towns.",
    "imageUrl": "/picture-vocab/747-proliferate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-748-prolific",
    "sno": 748,
    "word": "Prolific",
    "phonetic": "/ pruh-LIF-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बहुत उत्पादक / बहुफलदायक",
    "englishMeaning": "Producing a great deal of something",
    "trick": "'Pro'+'Leaf' — जिस पेड़ पर ढेरों Leaf (पत्ते) और फल आएं यानी बहुत उत्पादक।",
    "synonyms": [
      "Productive",
      "Fertile",
      "Fruitful"
    ],
    "antonyms": [
      "Unproductive",
      "Barren",
      "Sterile"
    ],
    "example": "He is a prolific writer who has published twenty books on finance.",
    "imageUrl": "/picture-vocab/748-prolific.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-749-propensity",
    "sno": 749,
    "word": "Propensity",
    "phonetic": "/ pruh-PEN-si-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "प्रवृत्ति / स्वाभाविक झुकाव",
    "englishMeaning": "A natural inclination or tendency",
    "trick": "'Pro'+'Pension' — बैंक की नौकरी चाहने वालों का स्वाभाविक झुकाव Pension की तरफ होता है।",
    "synonyms": [
      "Tendency",
      "Inclination",
      "Leaning"
    ],
    "antonyms": [
      "Aversion",
      "Disinclination",
      "Avoidance"
    ],
    "example": "Indian households have a high propensity to save money in gold.",
    "imageUrl": "/picture-vocab/749-propensity.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-750-proponent",
    "sno": 750,
    "word": "Proponent",
    "phonetic": "/ pruh-POH-nuhnt /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "समर्थक / पैरवी करने वाला",
    "englishMeaning": "A person who advocates for something",
    "trick": "'Pro'+'Component' — जो किसी Component (विचार) के Pro (समर्थन में) हो।",
    "synonyms": [
      "Supporter",
      "Advocate",
      "Champion"
    ],
    "antonyms": [
      "Opponent",
      "Critic",
      "Adversary"
    ],
    "example": "He is a strong proponent of digital currency in India.",
    "imageUrl": "/picture-vocab/750-proponent.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-751-propriety",
    "sno": 751,
    "word": "Propriety",
    "phonetic": "/ pruh-PRAHY-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "मर्यादा / उचितता / शिष्टाचार",
    "englishMeaning": "Conformity to proper behavior and morals",
    "trick": "'Proper'+'Priority' — जो हर काम में Proper तरीका और Priority अपनाए वो उचित आचरण करता है।",
    "synonyms": [
      "Decorum",
      "Correctness",
      "Decency"
    ],
    "antonyms": [
      "Impropriety",
      "Rudeness",
      "Indecency"
    ],
    "example": "Officials must maintain complete propriety in all financial dealings.",
    "imageUrl": "/picture-vocab/751-propriety.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-752-proscribe",
    "sno": 752,
    "word": "Proscribe",
    "phonetic": "/ proh-SKRAHYB /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "प्रतिबंधित करना / मना करना",
    "englishMeaning": "To officially forbid something",
    "trick": "Doctor 'Prescribe' करता है = ये लो; सरकार 'Proscribe' करती है = ये मत लो (Ban)!",
    "synonyms": [
      "Forbid",
      "Ban",
      "Prohibit"
    ],
    "antonyms": [
      "Permit",
      "Allow",
      "Authorize"
    ],
    "example": "The government proscribed the use of certain chemicals in food processing.",
    "imageUrl": "/picture-vocab/752-proscribe.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-753-protean",
    "sno": 753,
    "word": "Protean",
    "phonetic": "/ PROH-tee-uhn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बहुरूपी / तेज़ी से बदलने वाला",
    "englishMeaning": "Readily taking on different forms or roles",
    "trick": "'Pro'+'Teen' — Teenager रोज़ नया रूप बदलता है।",
    "synonyms": [
      "Versatile",
      "Adaptable",
      "Shifting"
    ],
    "antonyms": [
      "Fixed",
      "Rigid",
      "Invariable"
    ],
    "example": "The protean nature of digital banking demands adaptable skills.",
    "imageUrl": "/picture-vocab/753-protean.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-754-prowess",
    "sno": 754,
    "word": "Prowess",
    "phonetic": "/ PROU-is /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "कुशलता / वीरता / महारत",
    "englishMeaning": "Great skill or expertise in a particular activity",
    "trick": "'Pro'+'Wise' — जो Pro की तरह Wise होकर काम करे उसमें कुशलता है।",
    "synonyms": [
      "Skill",
      "Expertise",
      "Mastery"
    ],
    "antonyms": [
      "Ineptitude",
      "Incompetence",
      "Weakness"
    ],
    "example": "The new CEO was hired for his prowess in digital banking.",
    "imageUrl": "/picture-vocab/754-prowess.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-755-proximity",
    "sno": 755,
    "word": "Proximity",
    "phonetic": "/ prok-SIM-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "निकटता / करीबी",
    "englishMeaning": "Nearness in space or time",
    "trick": "'Proxy' — Proxy लगाने वाला दोस्त हमेशा पास बैठता है।",
    "synonyms": [
      "Nearness",
      "Closeness",
      "Adjacency"
    ],
    "antonyms": [
      "Distance",
      "Remoteness",
      "Separation"
    ],
    "example": "The proximity of the new bank branch to the market boosted daily transactions.",
    "imageUrl": "/picture-vocab/755-proximity.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-756-prudent",
    "sno": 756,
    "word": "Prudent",
    "phonetic": "/ PROO-dnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "समझदार",
    "englishMeaning": "Wise and careful in making decisions",
    "trick": "'Prudent' ≈ 'Student' — समझदार Student हर कदम सोच-समझकर उठाता है।",
    "synonyms": [
      "Wise",
      "Cautious",
      "Judicious"
    ],
    "antonyms": [
      "Reckless",
      "Foolish",
      "Imprudent"
    ],
    "example": "It is prudent to invest a portion of your income in fixed deposits.",
    "imageUrl": "/picture-vocab/756-prudent.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-757-psephology",
    "sno": 757,
    "word": "Psephology",
    "phonetic": "/ see-FOL-uh-jee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "चुनाव-विज्ञान",
    "englishMeaning": "The study of elections and voting",
    "trick": "'See'+'Poll'+'Logy' (P silent) — Poll (चुनाव) को See करके Study करना यानी चुनाव-विज्ञान।",
    "synonyms": [
      "Election study",
      "Political"
    ],
    "antonyms": [
      "Apathy",
      "Ignorance"
    ],
    "example": "Psephology helps banks predict economic policies based on election results.",
    "imageUrl": "/picture-vocab/757-psephology.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-758-puerile",
    "sno": 758,
    "word": "Puerile",
    "phonetic": "/ PYOO-er-il /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बचकाना / बच्चों जैसा",
    "englishMeaning": "Childishly silly and immature",
    "trick": "'Pure'+'Child' — बच्चों की Pure (मासूम) और कभी-कभी मूर्खतापूर्ण बातें।",
    "synonyms": [
      "Childish",
      "Immature",
      "Juvenile"
    ],
    "antonyms": [
      "Mature",
      "Adult",
      "Sophisticated"
    ],
    "example": "His puerile arguments failed to convince the bank board.",
    "imageUrl": "/picture-vocab/758-puerile.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-759-pugnacious",
    "sno": 759,
    "word": "Pugnacious",
    "phonetic": "/ puhg-NAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लड़ाकू / झगड़ालू",
    "englishMeaning": "Eager to fight or argue",
    "trick": "'Pug'+'Nacious' — Pug (कुत्ता) की तरह लड़ने को तैयार।",
    "synonyms": [
      "Combative",
      "Bellicose",
      "Aggressive"
    ],
    "antonyms": [
      "Peaceful",
      "Pacifist",
      "Friendly"
    ],
    "example": "His pugnacious attitude often landed him in trouble with management.",
    "imageUrl": "/picture-vocab/759-pugnacious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-760-puissant",
    "sno": 760,
    "word": "Puissant",
    "phonetic": "/ PYOO-uh-suhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शक्तिशाली / प्रबल",
    "englishMeaning": "Having great power or influence",
    "trick": "'Power'+'Sant' — Power से भरा संत यानी शक्तिशाली।",
    "synonyms": [
      "Powerful",
      "Mighty",
      "Strong"
    ],
    "antonyms": [
      "Weak",
      "Feeble",
      "Powerless"
    ],
    "example": "The puissant central bank can move markets with a single statement.",
    "imageUrl": "/picture-vocab/760-puissant.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-761-punctilious",
    "sno": 761,
    "word": "Punctilious",
    "phonetic": "/ puhngk-TIL-ee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नियम-निष्ठ / बारीकी से नियम मानने वाला",
    "englishMeaning": "Showing great attention to detail and correct behavior",
    "trick": "'Punctual'+'ious' — Punctual की तरह हर नियम का पालन।",
    "synonyms": [
      "Meticulous",
      "Scrupulous",
      "Precise"
    ],
    "antonyms": [
      "Careless",
      "Negligent",
      "Sloppy"
    ],
    "example": "The punctilious auditor flagged every minor discrepancy in the report.",
    "imageUrl": "/picture-vocab/761-punctilious.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-762-pungent",
    "sno": 762,
    "word": "Pungent",
    "phonetic": "/ PUHN-juhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "तीखा / कटु (गंध या टिप्पणी)",
    "englishMeaning": "Having a sharply strong taste, smell, or comment",
    "trick": "'Punch'+'Gent' — जिसका Punch (वार) बहुत तीखा हो वो कटु है।",
    "synonyms": [
      "Sharp",
      "Acrid",
      "Caustic"
    ],
    "antonyms": [
      "Mild",
      "Bland",
      "Sweet"
    ],
    "example": "The editorial was full of pungent criticism of the new tax policy.",
    "imageUrl": "/picture-vocab/762-pungent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-763-pusillanimous",
    "sno": 763,
    "word": "Pusillanimous",
    "phonetic": "/ pyoo-suh-LAN-uh-muhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कायर / डरपोक",
    "englishMeaning": "Cowardly; lacking courage",
    "trick": "'Push'+'Lena'+'Mat' — \"मुझे आगे Push मत करना, मुझे डर लगता है\" यानी कायर।",
    "synonyms": [
      "Cowardly",
      "Timid",
      "Fearful"
    ],
    "antonyms": [
      "Brave",
      "Courageous",
      "Bold"
    ],
    "example": "The pusillanimous manager refused to take a stand against corruption.",
    "imageUrl": "/picture-vocab/763-pusillanimous.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-764-quagmire",
    "sno": 764,
    "word": "Quagmire",
    "phonetic": "/ KWAG-mahyuhr /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दलदल / कठिन उलझी स्थिति",
    "englishMeaning": "A difficult, complex, or dangerous situation",
    "trick": "'Quack'+'Mire' — बत्तख कीचड़ के दलदल में फँस गई यानी ऐसी कठिन स्थिति जिससे निकलना मुश्किल।",
    "synonyms": [
      "Mire",
      "Predicament",
      "Mess"
    ],
    "antonyms": [
      "Solution",
      "Clarity",
      "Resolution"
    ],
    "example": "Taking multiple credit cards can trap you in a financial quagmire.",
    "imageUrl": "/picture-vocab/764-quagmire.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-765-quaint",
    "sno": 765,
    "word": "Quaint",
    "phonetic": "/ KWAYNT /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अनोखा / पुराने ज़माने का",
    "englishMeaning": "Attractively unusual or old-fashioned",
    "trick": "'Q'+'Ancient' — पुराना (Ancient) पर प्यारा, अनोखा।",
    "synonyms": [
      "Charming",
      "Old-fashioned",
      "Picturesque"
    ],
    "antonyms": [
      "Modern",
      "Contemporary",
      "Ordinary"
    ],
    "example": "The quaint village bank still used handwritten ledgers.",
    "imageUrl": "/picture-vocab/765-quaint.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-766-quandary",
    "sno": 766,
    "word": "Quandary",
    "phonetic": "/ KWON-duh-ree /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दुविधा / असमंजस",
    "englishMeaning": "A state of uncertainty or confusion",
    "trick": "'Kaun'+'Dairy' — कौन सी Dairy खरीदूँ इसी दुविधा में पड़ गया।",
    "synonyms": [
      "Dilemma",
      "Predicament",
      "Puzzle"
    ],
    "antonyms": [
      "Certainty",
      "Clarity",
      "Resolution"
    ],
    "example": "The board was in a quandary over whether to merge with the rival bank.",
    "imageUrl": "/picture-vocab/766-quandary.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-767-quarantine",
    "sno": 767,
    "word": "Quarantine",
    "phonetic": "/ KWAWR-uhn-teen /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "संगरोध / अलगाव (बीमारी से बचने के लिए)",
    "englishMeaning": "A state of isolation to prevent the spread of disease",
    "trick": "'Quarter' + 'Ensure' — एक Quarter (कमरे) में Ensure (पक्का) करके किसी को अलग रखना।",
    "synonyms": [
      "Isolation",
      "Segregation",
      "Separation"
    ],
    "antonyms": [
      "Integration",
      "Freedom",
      "Interaction"
    ],
    "example": "The travelers were put in quarantine for two weeks after arriving.",
    "imageUrl": "/picture-vocab/767-quarantine.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-768-quash",
    "sno": 768,
    "word": "Quash",
    "phonetic": "/ KWOSH /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "रद्द करना / निरस्त करना / कुचल देना",
    "englishMeaning": "To reject or void, especially a legal decision",
    "trick": "'Squash' — किसी चीज़ को पैर के नीचे दबाकर कुचल देना या कोर्ट द्वारा आदेश रद्द कर देना।",
    "synonyms": [
      "Reject",
      "Annul",
      "Overturn"
    ],
    "antonyms": [
      "Uphold",
      "Approve",
      "Validate"
    ],
    "example": "The High Court decided to quash the fraudulent charges against the employee.",
    "imageUrl": "/picture-vocab/768-quash.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-769-quell",
    "sno": 769,
    "word": "Quell",
    "phonetic": "/ KWEL /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "दबाना / शांत करना",
    "englishMeaning": "To put an end to something, usually by force",
    "trick": "'Cool' — पुलिस ने दंगे को दबाकर Cool कर दिया।",
    "synonyms": [
      "Suppress",
      "Subdue",
      "Crush"
    ],
    "antonyms": [
      "Provoke",
      "Stir",
      "Incite"
    ],
    "example": "The bank issued a statement to quell rumours of insolvency.",
    "imageUrl": "/picture-vocab/769-quell.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-770-querulous",
    "sno": 770,
    "word": "Querulous",
    "phonetic": "/ KWER-uh-luhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शिकायती / चिड़चिड़ा",
    "englishMeaning": "Complaining in a whining manner",
    "trick": "'Query' — जो आदमी हर बात पर सौ Query निकाले और रोना रोए।",
    "synonyms": [
      "Complaining",
      "Peevish",
      "Petulant"
    ],
    "antonyms": [
      "Content",
      "Satisfied",
      "Cheerful"
    ],
    "example": "The customer care executive patiently handled the querulous caller.",
    "imageUrl": "/picture-vocab/770-querulous.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-771-quiescent",
    "sno": 771,
    "word": "Quiescent",
    "phonetic": "/ kwee-ES-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शांत / निष्क्रिय / निश्चल",
    "englishMeaning": "Inactive or dormant; temporarily at rest",
    "trick": "'Quiet'+'Saint' — शांत Saint की तरह जो बिल्कुल स्थिर और निश्चल बैठा हो।",
    "synonyms": [
      "Dormant",
      "Latent",
      "Inactive"
    ],
    "antonyms": [
      "Active",
      "Awake",
      "Dynamic"
    ],
    "example": "The real estate market remained quiescent during the monsoon season.",
    "imageUrl": "/picture-vocab/771-quiescent.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-772-quintessential",
    "sno": 772,
    "word": "Quintessential",
    "phonetic": "/ kwin-tuh-SEN-shuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सर्वोत्कृष्ट उदाहरण",
    "englishMeaning": "The most perfect example of a quality",
    "trick": "'Quint'+'Essential' — Most Essential यानी सबसे Perfect उदाहरण; जैसे Maggi = Quintessential hostel food!",
    "synonyms": [
      "Typical",
      "Ideal",
      "Perfect"
    ],
    "antonyms": [
      "Atypical",
      "Abnormal",
      "Unusual"
    ],
    "example": "The Taj Mahal is the quintessential symbol of Indian architecture.",
    "imageUrl": "/picture-vocab/772-quintessential.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-773-quisling",
    "sno": 773,
    "word": "Quisling",
    "phonetic": "/ KWIZ-ling /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "गद्दार / देशद्रोही",
    "englishMeaning": "A traitor who collaborates with the enemy",
    "trick": "'Quisling' ≈ 'किसलिए?' — \"किसलिए अपना देश बेचा?\" गद्दार से यही पूछा जाता है।",
    "synonyms": [
      "Traitor",
      "Betrayer",
      "Collaborator"
    ],
    "antonyms": [
      "Patriot",
      "Loyalist",
      "Hero"
    ],
    "example": "The quisling leaked the bank's strategic plans to a competitor.",
    "imageUrl": "/picture-vocab/773-quisling.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-774-quiver",
    "sno": 774,
    "word": "Quiver",
    "phonetic": "/ KWIV-er /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कांपना / थरथराना",
    "englishMeaning": "To tremble or shake with a slight rapid motion",
    "trick": "'Quick' + 'Waver' — डर या ठंड से Quick Waver (तेज़ी से कांपना)।",
    "synonyms": [
      "Tremble",
      "Shake",
      "Shudder"
    ],
    "antonyms": [
      "Steady",
      "Still",
      "Calm"
    ],
    "example": "Her voice quivered with emotion as she gave the farewell speech.",
    "imageUrl": "/picture-vocab/774-quiver.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-775-quixotic",
    "sno": 775,
    "word": "Quixotic",
    "phonetic": "/ kwik-SOT-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अव्यावहारिक / ख्याली",
    "englishMeaning": "Impractical and idealistic in an unrealistic way",
    "trick": "'Quick'+'Exotic' — एक Quick दिन में सारे Exotic (विदेशी) देश घूमने का प्लान यानी ख्याली।",
    "synonyms": [
      "Idealistic",
      "Impractical",
      "Utopian"
    ],
    "antonyms": [
      "Realistic",
      "Practical",
      "Pragmatic"
    ],
    "example": "Doubling your money in two days is a quixotic dream.",
    "imageUrl": "/picture-vocab/775-quixotic.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-776-quizzical",
    "sno": 776,
    "word": "Quizzical",
    "phonetic": "/ KWIZ-i-kuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "हैरान / पूछताछ भरा",
    "englishMeaning": "Showing mild confusion or amusement",
    "trick": "'Quiz' — Quiz के सवाल जैसा हैरान करने वाला भाव।",
    "synonyms": [
      "Puzzled",
      "Inquiring",
      "Curious"
    ],
    "antonyms": [
      "Certain",
      "Clear",
      "Understanding"
    ],
    "example": "She gave a quizzical look when told about the strange new policy.",
    "imageUrl": "/picture-vocab/776-quizzical.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-777-quotidian",
    "sno": 777,
    "word": "Quotidian",
    "phonetic": "/ kwoh-TID-ee-uhn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "रोज़मर्रा का / साधारण",
    "englishMeaning": "Occurring every day; ordinary",
    "trick": "'Quote'+'Daily' — Daily Quote होने वाली रोज़मर्रा की बात।",
    "synonyms": [
      "Daily",
      "Everyday",
      "Ordinary"
    ],
    "antonyms": [
      "Rare",
      "Exceptional",
      "Extraordinary"
    ],
    "example": "The quotidian tasks of a bank clerk can become monotonous.",
    "imageUrl": "/picture-vocab/777-quotidian.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-778-rambunctious",
    "sno": 778,
    "word": "Rambunctious",
    "phonetic": "/ ram-BUHNGK-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शरारती / उधमी / उच्छृंखल",
    "englishMeaning": "Uncontrollably exuberant; boisterous",
    "trick": "'Ram'+'Bunk' — Ram ने Class Bunk की और पूरे Hostel में उधम मचाया यानी शरारती।",
    "synonyms": [
      "Boisterous",
      "Rowdy",
      "Unruly"
    ],
    "antonyms": [
      "Calm",
      "Quiet",
      "Orderly"
    ],
    "example": "The rambunctious interns made the workplace lively every morning.",
    "imageUrl": "/picture-vocab/778-rambunctious.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-779-rancor",
    "sno": 779,
    "word": "Rancor",
    "phonetic": "/ RANG-ker /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "द्वेष / कड़वाहट / गहरी नफरत",
    "englishMeaning": "Long-lasting bitterness or hatred",
    "trick": "'Rank' — जब दोस्त की Rank आपसे अच्छी आ जाए तो मन में द्वेष पैदा होता है।",
    "synonyms": [
      "Bitterness",
      "Resentment",
      "Hatred"
    ],
    "antonyms": [
      "Goodwill",
      "Forgiveness",
      "Kindness"
    ],
    "example": "Despite losing the election, he spoke without any rancor toward his opponent.",
    "imageUrl": "/picture-vocab/779-rancor.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-780-rancorous",
    "sno": 780,
    "word": "Rancorous",
    "phonetic": "/ RANG-ker-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "द्वेषपूर्ण / कटुतापूर्ण",
    "englishMeaning": "Characterized by bitterness and hatred",
    "trick": "'Rank'+'Rous' — Rank (ऊंचा) बढ़ने पर Rancour (द्वेष) भी बढ़ता है।",
    "synonyms": [
      "Bitter",
      "Spiteful",
      "Resentful"
    ],
    "antonyms": [
      "Friendly",
      "Cordial",
      "Warm"
    ],
    "example": "Their rancorous divorce battle dragged on for years.",
    "imageUrl": "/picture-vocab/780-rancorous.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-781-rapport",
    "sno": 781,
    "word": "Rapport",
    "phonetic": "/ ra-POR /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "तालमेल / अच्छा संबंध",
    "englishMeaning": "A close and harmonious relationship",
    "trick": "'Rapport' ≈ 'Report' — Boss से अच्छा तालमेल हो तो Report भी अच्छी आती है।",
    "synonyms": [
      "Harmony",
      "Bond",
      "Understanding"
    ],
    "antonyms": [
      "Discord",
      "Rift",
      "Hostility"
    ],
    "example": "The manager built a strong rapport with the branch's rural customers.",
    "imageUrl": "/picture-vocab/781-rapport.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-782-rapscallion",
    "sno": 782,
    "word": "Rapscallion",
    "phonetic": "/ rap-SKAL-yuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "धूर्त बदमाश / शरारती",
    "englishMeaning": "A mischievous or dishonest person",
    "trick": "'Rascal' — Rascal (शरारती) से भी बढ़कर धूर्त बदमाश।",
    "synonyms": [
      "Rogue",
      "Rascal",
      "Scoundrel"
    ],
    "antonyms": [
      "Saint",
      "Gentleman",
      "Hero"
    ],
    "example": "The rapscallion was caught trying to hack the bank's ATM.",
    "imageUrl": "/picture-vocab/782-rapscallion.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-783-ratify",
    "sno": 783,
    "word": "Ratify",
    "phonetic": "/ RAT-uh-fahy /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "पुष्टि करना / औपचारिक मंज़ूरी देना",
    "englishMeaning": "To formally approve or confirm",
    "trick": "'Rate'+'Verify' — जब Rate तय हो जाए तो उसे सबकी मंज़ूरी से Verify और पक्का करना।",
    "synonyms": [
      "Approve",
      "Confirm",
      "Endorse"
    ],
    "antonyms": [
      "Reject",
      "Deny",
      "Veto"
    ],
    "example": "The RBI needs parliament to ratify the new banking amendment.",
    "imageUrl": "/picture-vocab/783-ratify.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-784-ratiocinate",
    "sno": 784,
    "word": "Ratiocinate",
    "phonetic": "/ rash-ee-OS-uh-nayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "तर्क करना / विवेचन करना",
    "englishMeaning": "To reason logically and methodically",
    "trick": "'Ratio' — Quant के Ratio सवाल तर्क से हल करना।",
    "synonyms": [
      "Reason",
      "Think",
      "Deduce"
    ],
    "antonyms": [
      "Guess",
      "Assume",
      "React"
    ],
    "example": "Great leaders ratiocinate before taking any major policy decision.",
    "imageUrl": "/picture-vocab/784-ratiocinate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-785-rationale",
    "sno": 785,
    "word": "Rationale",
    "phonetic": "/ rash-uh-NAL /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "तर्क / मूल कारण / आधार",
    "englishMeaning": "The fundamental reason or justification",
    "trick": "'Ration'+'Analyze' — Ration (हिस्सा) बांटने के पहले सरकार का मुख्य तर्क और आधार क्या है?",
    "synonyms": [
      "Reason",
      "Justification",
      "Basis"
    ],
    "antonyms": [
      "Illogicality",
      "Irrationality",
      "Absurdity"
    ],
    "example": "The finance minister explained the rationale behind the new tax slabs.",
    "imageUrl": "/picture-vocab/785-rationale.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-786-raucous",
    "sno": 786,
    "word": "Raucous",
    "phonetic": "/ RAW-kuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कर्कश / शोर भरा",
    "englishMeaning": "Making a harsh, loud noise",
    "trick": "'Rock'+'ous' — Rock concert का कर्कश शोर।",
    "synonyms": [
      "Harsh",
      "Loud",
      "Strident"
    ],
    "antonyms": [
      "Soft",
      "Quiet",
      "Melodious"
    ],
    "example": "The raucous laughter from the next room kept him awake all night.",
    "imageUrl": "/picture-vocab/786-raucous.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-787-ravenous",
    "sno": 787,
    "word": "Ravenous",
    "phonetic": "/ RAV-uh-nuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बहुत भूखा / लालची",
    "englishMeaning": "Extremely hungry",
    "trick": "'Raven'+'ous' — Raven (कौआ) की तरह हमेशा भूखा।",
    "synonyms": [
      "Starving",
      "Famished",
      "Voracious"
    ],
    "antonyms": [
      "Satisfied",
      "Full",
      "Satiated"
    ],
    "example": "After the long trek, the group was ravenous and devoured the meal.",
    "imageUrl": "/picture-vocab/787-ravenous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-788-rebuff",
    "sno": 788,
    "word": "Rebuff",
    "phonetic": "/ ri-BUHF /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "अस्वीकार करना / झिड़की / साफ़ मना करना",
    "englishMeaning": "An abrupt refusal of an offer or advance",
    "trick": "'Re'+'Buff' — Buff (मज़बूत) दीवार की तरह Re (फिर से) किसी को पीछे धकेल कर मना करना।",
    "synonyms": [
      "Rejection",
      "Snub",
      "Refusal"
    ],
    "antonyms": [
      "Acceptance",
      "Approval",
      "Welcome"
    ],
    "example": "The startup's application for a banking license was rebuffed by the regulator.",
    "imageUrl": "/picture-vocab/788-rebuff.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-789-rebut",
    "sno": 789,
    "word": "Rebut",
    "phonetic": "/ ri-BUHT /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "खंडन करना / जवाब देना",
    "englishMeaning": "To refute or argue against",
    "trick": "'Re'+'But' — 'But' बोलकर विरोध करना।",
    "synonyms": [
      "Refute",
      "Contradict",
      "Disprove"
    ],
    "antonyms": [
      "Confirm",
      "Support",
      "Validate"
    ],
    "example": "The bank issued a statement to rebut the allegations of mis-selling.",
    "imageUrl": "/picture-vocab/789-rebut.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-790-recalcitrant",
    "sno": 790,
    "word": "Recalcitrant",
    "phonetic": "/ ri-KAL-si-truhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "हठीला / आज्ञा न मानने वाला",
    "englishMeaning": "Stubbornly defiant of authority",
    "trick": "'Re'+'Calcium' — Calcium वाली सख्त हड्डी की तरह अकड़ा, किसी के आगे न झुके यानी हठीला।",
    "synonyms": [
      "Defiant",
      "Stubborn",
      "Unruly"
    ],
    "antonyms": [
      "Compliant",
      "Obedient",
      "Docile"
    ],
    "example": "The central bank imposed heavy penalties on recalcitrant banks.",
    "imageUrl": "/picture-vocab/790-recalcitrant.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-791-recession",
    "sno": 791,
    "word": "Recession",
    "phonetic": "/ ri-SESH-uhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "आर्थिक मंदी",
    "englishMeaning": "A period of economic decline",
    "trick": "'Recess' — स्कूल में खेलकूद की छुट्टी (Recess) की तरह मार्केट में आर्थिक मंदी छा जाना।",
    "synonyms": [
      "Downturn",
      "Slump",
      "Depression"
    ],
    "antonyms": [
      "Boom",
      "Growth",
      "Expansion"
    ],
    "example": "Many tech companies laid off workers to prepare for a potential recession.",
    "imageUrl": "/picture-vocab/791-recession.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-792-recidivism",
    "sno": 792,
    "word": "Recidivism",
    "phonetic": "/ ri-SID-uh-viz-uhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अपराध दोहराने की प्रवृत्ति",
    "englishMeaning": "The tendency to relapse into criminal behavior",
    "trick": "'Re'+'CD' — पुरानी CD की तरह अपराधी बार-बार वही अपराध Re-play करे।",
    "synonyms": [
      "Relapse",
      "Recurrence",
      "Backsliding"
    ],
    "antonyms": [
      "Reform",
      "Rehabilitation",
      "Improvement"
    ],
    "example": "Strict laws aim to reduce recidivism among financial fraudsters.",
    "imageUrl": "/picture-vocab/792-recidivism.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-793-reciprocal",
    "sno": 793,
    "word": "Reciprocal",
    "phonetic": "/ ri-SIP-ruh-kuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पारस्परिक / दोनों तरफ का",
    "englishMeaning": "Given or felt by each toward the other; mutual",
    "trick": "'Re' + 'Sip' + 'Proposal' — जब दोनों तरफ से Sip (चाय) पीकर Proposal (समझौता) किया जाए।",
    "synonyms": [
      "Mutual",
      "Shared",
      "Corresponding"
    ],
    "antonyms": [
      "One-sided",
      "Unilateral",
      "Unequal"
    ],
    "example": "The two banks signed a reciprocal agreement to share ATM networks.",
    "imageUrl": "/picture-vocab/793-reciprocal.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-794-reclusive",
    "sno": 794,
    "word": "Reclusive",
    "phonetic": "/ ri-KLOO-siv /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अकेला रहने वाला / एकांतप्रिय",
    "englishMeaning": "Preferring to live alone and avoid company",
    "trick": "'Exclusive' — जो खुद को सबसे अलग (Exclusive) करके अकेले कमरे में बंद रखे।",
    "synonyms": [
      "Solitary",
      "Secluded",
      "Isolated"
    ],
    "antonyms": [
      "Sociable",
      "Outgoing",
      "Gregarious"
    ],
    "example": "The billionaire founder is known for his reclusive lifestyle.",
    "imageUrl": "/picture-vocab/794-reclusive.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-795-recondite",
    "sno": 795,
    "word": "Recondite",
    "phonetic": "/ REK-uhn-dahyt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कठिन / गूढ़ (कम ज्ञात)",
    "englishMeaning": "Difficult to understand; obscure",
    "trick": "'Record'+'Code' — जो बात Code language में Record हो, आम आदमी न समझ पाए यानी गूढ़।",
    "synonyms": [
      "Obscure",
      "Abstruse",
      "Esoteric"
    ],
    "antonyms": [
      "Simple",
      "Obvious",
      "Clear"
    ],
    "example": "The legal document was full of recondite terms that needed a lawyer to explain.",
    "imageUrl": "/picture-vocab/795-recondite.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-796-recourse",
    "sno": 796,
    "word": "Recourse",
    "phonetic": "/ REE-kawrs /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "सहारा / उपाय",
    "englishMeaning": "A source of help in a difficult situation",
    "trick": "'Re'+'Course' — फिर से Course (रास्ता) खोजना।",
    "synonyms": [
      "Resort",
      "Option",
      "Resource"
    ],
    "antonyms": [
      "Abandonment",
      "Helplessness",
      "Despair"
    ],
    "example": "The bank had no recourse but to write off the bad loan.",
    "imageUrl": "/picture-vocab/796-recourse.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-797-recreant",
    "sno": 797,
    "word": "Recreant",
    "phonetic": "/ REK-ree-uhnt /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "कायर / विश्वासघाती",
    "englishMeaning": "Cowardly or disloyal",
    "trick": "'Re'+'Create' — जो फिर से Create (बहादुरी) न कर सके, यानी कायर।",
    "synonyms": [
      "Cowardly",
      "Disloyal",
      "Craven"
    ],
    "antonyms": [
      "Brave",
      "Loyal",
      "Courageous"
    ],
    "example": "The recreant soldier was stripped of his medals for abandoning his troop.",
    "imageUrl": "/picture-vocab/797-recreant.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-798-recrudescence",
    "sno": 798,
    "word": "Recrudescence",
    "phonetic": "/ ree-kroo-DES-uhns /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "बीमारी या समस्या का फिर उभरना",
    "englishMeaning": "The return of something unpleasant after a period of absence",
    "trick": "'Re'+'Crude' — Crude Oil के दाम फिर से (Re) बढ़ गए यानी पुरानी समस्या का फिर उभरना।",
    "synonyms": [
      "Reappearance",
      "Recurrence",
      "Resurgence"
    ],
    "antonyms": [
      "Cure",
      "Resolution",
      "Disappearance"
    ],
    "example": "The recrudescence of inflation worries the RBI.",
    "imageUrl": "/picture-vocab/798-recrudescence.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-799-rectify",
    "sno": 799,
    "word": "Rectify",
    "phonetic": "/ REK-tuh-fahy /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "सुधारना / ठीक करना",
    "englishMeaning": "To correct something wrong",
    "trick": "'Right'+'ify' — जो सही (Right) न हो उसे ठीक करना।",
    "synonyms": [
      "Correct",
      "Fix",
      "Amend"
    ],
    "antonyms": [
      "Worsen",
      "Damage",
      "Corrupt"
    ],
    "example": "The bank promised to rectify the billing error within 24 hours.",
    "imageUrl": "/picture-vocab/799-rectify.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-800-recusant",
    "sno": 800,
    "word": "Recusant",
    "phonetic": "/ REK-yuh-zuhnt /",
    "partOfSpeech": "Adjective/Noun",
    "hindiMeaning": "अवज्ञाकारी / इनकार करने वाला",
    "englishMeaning": "Refusing to submit to authority",
    "trick": "'Refuse'+'Ant' — लाइन में चलने से Refuse करने वाली Ant (चींटी) यानी नियम न मानने वाला।",
    "synonyms": [
      "Defiant",
      "Nonconformist",
      "Dissenting"
    ],
    "antonyms": [
      "Compliant",
      "Obedient",
      "Submissive"
    ],
    "example": "The recusant clerk refused to follow the new banking protocol.",
    "imageUrl": "/picture-vocab/800-recusant.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-801-redundant",
    "sno": 801,
    "word": "Redundant",
    "phonetic": "/ ri-DUHN-duhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अनावश्यक / फालतू / अतिरिक्त",
    "englishMeaning": "Unnecessary because it's already done or replaced",
    "trick": "'Re'+'Done'+'Dent' — जो काम पहले ही Done हो चुका है उसे दोबारा करना फालतू और अनावश्यक है।",
    "synonyms": [
      "Unnecessary",
      "Superfluous",
      "Excess"
    ],
    "antonyms": [
      "Necessary",
      "Essential",
      "Required"
    ],
    "example": "Manual ledger entries have become redundant with core banking systems.",
    "imageUrl": "/picture-vocab/801-redundant.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-802-refulgent",
    "sno": 802,
    "word": "Refulgent",
    "phonetic": "/ ri-FUHL-juhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चमकदार / दमकता हुआ",
    "englishMeaning": "Shining brightly",
    "trick": "'Re'+'Full'+'Gent' — Full चमकता दूल्हा (Gent)!",
    "synonyms": [
      "Radiant",
      "Brilliant",
      "Luminous"
    ],
    "antonyms": [
      "Dull",
      "Dim",
      "Dark"
    ],
    "example": "The refulgent gold coins sparkled under the vault's lights.",
    "imageUrl": "/picture-vocab/802-refulgent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-803-refute",
    "sno": 803,
    "word": "Refute",
    "phonetic": "/ ri-FYOOT /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "खंडन करना / गलत साबित करना",
    "englishMeaning": "To prove something wrong or false",
    "trick": "'Refuse' — सबूत दे कर किसी के झूठे आरोप को Refuse करना यानी खंडन करना।",
    "synonyms": [
      "Disprove",
      "Rebut",
      "Contradict"
    ],
    "antonyms": [
      "Prove",
      "Confirm",
      "Support"
    ],
    "example": "The bank issued a press release to refute the rumors of a data leak.",
    "imageUrl": "/picture-vocab/803-refute.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-804-relegate",
    "sno": 804,
    "word": "Relegate",
    "phonetic": "/ REL-i-gayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "नीचे धकेलना / कम महत्व का पद",
    "englishMeaning": "To assign to a lower position or rank",
    "trick": "'Rail'+'Gate' — उसे बड़े ऑफिस से हटाकर रेलवे गेट पर ड्यूटी दे दी (दर्जा घटाना)।",
    "synonyms": [
      "Downgrade",
      "Demote",
      "Delegate"
    ],
    "antonyms": [
      "Promote",
      "Elevate",
      "Upgrade"
    ],
    "example": "After the poor performance, he was relegated to a junior role.",
    "imageUrl": "/picture-vocab/804-relegate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-805-relentless",
    "sno": 805,
    "word": "Relentless",
    "phonetic": "/ ri-LENT-lis /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लगातार / अथक / कठोर",
    "englishMeaning": "Continuing in a determined way without stopping",
    "trick": "'Relentless' ≈ 'Rest-less' — बिना Rest किए लगातार मेहनत करना यानी अथक।",
    "synonyms": [
      "Persistent",
      "Tireless",
      "Unremitting"
    ],
    "antonyms": [
      "Yielding",
      "Merciful",
      "Relenting"
    ],
    "example": "The team's relentless effort resulted in clearing the banking exam on the first try.",
    "imageUrl": "/picture-vocab/805-relentless.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-806-relevant",
    "sno": 806,
    "word": "Relevant",
    "phonetic": "/ REL-uh-vuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "प्रासंगिक / संबंधित",
    "englishMeaning": "Closely connected to the matter at hand",
    "trick": "'Related' — जो बात मुद्दे से Related हो।",
    "synonyms": [
      "Pertinent",
      "Applicable",
      "Related"
    ],
    "antonyms": [
      "Irrelevant",
      "Unrelated",
      "Extraneous"
    ],
    "example": "Only relevant documents should be attached to the loan application.",
    "imageUrl": "/picture-vocab/806-relevant.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-807-relinquish",
    "sno": 807,
    "word": "Relinquish",
    "phonetic": "/ ri-LING-kwish /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "त्यागना / छोड़ देना",
    "englishMeaning": "To voluntarily give up something",
    "trick": "'Re'+'Link'+'Quit' — Link तोड़कर Quit कर देना।",
    "synonyms": [
      "Surrender",
      "Yield",
      "Abandon"
    ],
    "antonyms": [
      "Retain",
      "Keep",
      "Hold"
    ],
    "example": "The director was forced to relinquish his post after the scandal.",
    "imageUrl": "/picture-vocab/807-relinquish.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-808-remediation",
    "sno": 808,
    "word": "Remediation",
    "phonetic": "/ ri-mee-dee-AY-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "सुधार / उपचार",
    "englishMeaning": "The process of correcting or improving something",
    "trick": "'Remedy'+'ation' — Remedy (इलाज) की प्रक्रिया।",
    "synonyms": [
      "Correction",
      "Rectification",
      "Repair"
    ],
    "antonyms": [
      "Worsening",
      "Damage",
      "Deterioration"
    ],
    "example": "The bank began remediation of its faulty loan records after the audit.",
    "imageUrl": "/picture-vocab/808-remediation.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-809-remiss",
    "sno": 809,
    "word": "Remiss",
    "phonetic": "/ ri-MIS /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लापरवाह / कर्तव्यच्युत",
    "englishMeaning": "Negligent in the performance of duty",
    "trick": "'Re'+'Miss' — काम को Miss करके लापरवाह होना।",
    "synonyms": [
      "Negligent",
      "Careless",
      "Lax"
    ],
    "antonyms": [
      "Diligent",
      "Attentive",
      "Responsible"
    ],
    "example": "The auditor was found remiss in checking the high-value transactions.",
    "imageUrl": "/picture-vocab/809-remiss.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-810-remonstrate",
    "sno": 810,
    "word": "Remonstrate",
    "phonetic": "/ ri-MON-strayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "विरोध करना / आपत्ति जताना",
    "englishMeaning": "To protest or complain against something",
    "trick": "'Re'+'Monster' — Monster जैसी गुस्से से आपत्ति जताना।",
    "synonyms": [
      "Protest",
      "Object",
      "Complain"
    ],
    "antonyms": [
      "Agree",
      "Approve",
      "Accept"
    ],
    "example": "The employees remonstrated against the sudden change in working hours.",
    "imageUrl": "/picture-vocab/810-remonstrate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-811-repentant",
    "sno": 811,
    "word": "Repentant",
    "phonetic": "/ ri-PEN-tnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पछताने वाला / पश्चातापी",
    "englishMeaning": "Feeling sincere regret for wrongdoing",
    "trick": "'Re'+'Pen' — Pen से गलती की, अब पछता रहा है।",
    "synonyms": [
      "Remorseful",
      "Contrite",
      "Apologetic"
    ],
    "antonyms": [
      "Unrepentant",
      "Defiant",
      "Shameless"
    ],
    "example": "The repentant defaulter wrote an apology letter to the bank manager.",
    "imageUrl": "/picture-vocab/811-repentant.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-812-repercussion",
    "sno": 812,
    "word": "Repercussion",
    "phonetic": "/ ree-per-KUHSH-uhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "परिणाम / नतीजा",
    "englishMeaning": "An unintended consequence of an event or action",
    "trick": "'Re'+'Cushion' — गेंद Cushion पर मारो तो Re (वापस) उछलकर आती है यानी किए का नतीजा।",
    "synonyms": [
      "Consequence",
      "Aftermath",
      "Fallout"
    ],
    "antonyms": [
      "Cause",
      "Origin",
      "Source"
    ],
    "example": "Defaulting on a loan has serious financial repercussions.",
    "imageUrl": "/picture-vocab/812-repercussion.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-813-replete",
    "sno": 813,
    "word": "Replete",
    "phonetic": "/ ri-PLEET /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भरा हुआ / भरपूर",
    "englishMeaning": "Full or well-supplied with something",
    "trick": "'Re'+'Complete' — पूरी तरह Complete भरा हुआ।",
    "synonyms": [
      "Full",
      "Abundant",
      "Filled"
    ],
    "antonyms": [
      "Empty",
      "Devoid",
      "Lacking"
    ],
    "example": "The bank's vault was replete with gold reserves during the festive season.",
    "imageUrl": "/picture-vocab/813-replete.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-814-reprieve",
    "sno": 814,
    "word": "Reprieve",
    "phonetic": "/ ri-PREEV /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "राहत",
    "englishMeaning": "A temporary relief from pain or trouble",
    "trick": "'Re'+'Pray' — फिर से प्रार्थना करने पर मन को राहत मिलती है।",
    "synonyms": [
      "Relief",
      "Respite",
      "Break"
    ],
    "antonyms": [
      "Burden",
      "Punishment",
      "Worsening"
    ],
    "example": "The tax cut offered a brief reprieve to small businesses.",
    "imageUrl": "/picture-vocab/814-reprieve.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-815-reproach",
    "sno": 815,
    "word": "Reproach",
    "phonetic": "/ ri-PROHCH /",
    "partOfSpeech": "Verb/Noun",
    "hindiMeaning": "डांट / फटकार / निंदा करना",
    "englishMeaning": "To express disappointment or blame",
    "trick": "'Re'+'Approach' — गलत तरीके से काम Approach करोगे तो बॉस से फटकार मिलेगी।",
    "synonyms": [
      "Blame",
      "Rebuke",
      "Censure"
    ],
    "antonyms": [
      "Praise",
      "Applaud",
      "Approve"
    ],
    "example": "His conduct at the bank has always been beyond reproach.",
    "imageUrl": "/picture-vocab/815-reproach.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-816-repudiate",
    "sno": 816,
    "word": "Repudiate",
    "phonetic": "/ ri-PYOO-dee-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अस्वीकार करना / इनकार करना",
    "englishMeaning": "To reject or refuse to accept",
    "trick": "'Re'+'पूड़ी' — फिर से पूड़ी दी तो साफ़ मना कर दिया।",
    "synonyms": [
      "Reject",
      "Deny",
      "Disown"
    ],
    "antonyms": [
      "Accept",
      "Acknowledge",
      "Admit"
    ],
    "example": "The company repudiated all responsibility for the data breach.",
    "imageUrl": "/picture-vocab/816-repudiate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-817-rescind",
    "sno": 817,
    "word": "Rescind",
    "phonetic": "/ ri-SIND /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "रद्द करना / वापस लेना",
    "englishMeaning": "To officially cancel or revoke",
    "trick": "'Re'+'Send' — ऑडिट खराब निकला तो वापस Send कर दिया और डील रद्द कर दी।",
    "synonyms": [
      "Cancel",
      "Revoke",
      "Annul"
    ],
    "antonyms": [
      "Enact",
      "Approve",
      "Validate"
    ],
    "example": "The government decided to rescind the controversial tax law.",
    "imageUrl": "/picture-vocab/817-rescind.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-818-resilient",
    "sno": 818,
    "word": "Resilient",
    "phonetic": "/ ri-ZIL-yuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मज़बूत / लचीला",
    "englishMeaning": "Able to recover quickly from difficulties",
    "trick": "'Re'+'Silent' — Fail होकर रोना नहीं, चुपचाप (Silent) फिर से (Re) तैयारी में लग जाना यानी मज़बूत।",
    "synonyms": [
      "Tough",
      "Adaptable",
      "Buoyant"
    ],
    "antonyms": [
      "Fragile",
      "Vulnerable",
      "Weak"
    ],
    "example": "The Indian banking sector proved resilient during the global crisis.",
    "imageUrl": "/picture-vocab/818-resilient.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-819-resolute",
    "sno": 819,
    "word": "Resolute",
    "phonetic": "/ REZ-uh-loot /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दृढ़ / पक्के इरादे वाला",
    "englishMeaning": "Firm and determined in purpose",
    "trick": "'Resolution' — नए साल का Resolution लेने के बाद वो इरादे पर दृढ़ है।",
    "synonyms": [
      "Determined",
      "Firm",
      "Steadfast"
    ],
    "antonyms": [
      "Irresolute",
      "Hesitant",
      "Weak"
    ],
    "example": "The RBI remained resolute in its fight against inflation.",
    "imageUrl": "/picture-vocab/819-resolute.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-820-resonant",
    "sno": 820,
    "word": "Resonant",
    "phonetic": "/ REZ-uh-nuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "गूंजने वाला / प्रतिध्वनि भरा",
    "englishMeaning": "Deep and full in sound",
    "trick": "'Re'+'Sound' — मंदिर की घंटी का Sound बार-बार (Re) गूंजता है यानी गूंजने वाला।",
    "synonyms": [
      "Echoing",
      "Reverberating",
      "Deep"
    ],
    "antonyms": [
      "Silent",
      "Muffled",
      "Mute"
    ],
    "example": "The chairman's resonant voice commanded attention in every meeting.",
    "imageUrl": "/picture-vocab/820-resonant.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-821-respite",
    "sno": 821,
    "word": "Respite",
    "phonetic": "/ RES-pit /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "राहत / अस्थायी विश्राम",
    "englishMeaning": "A short period of rest or relief",
    "trick": "'Rest'+'pite' — Rest (आराम) की छोटी सी घड़ी।",
    "synonyms": [
      "Break",
      "Reprieve",
      "Relief"
    ],
    "antonyms": [
      "Continuation",
      "Strain",
      "Pressure"
    ],
    "example": "The interest rate cut provided some respite to small borrowers.",
    "imageUrl": "/picture-vocab/821-respite.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-822-resurgence",
    "sno": 822,
    "word": "Resurgence",
    "phonetic": "/ ri-SUR-juhns /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "पुनरुत्थान / फिर से उठना",
    "englishMeaning": "A renewed rise or revival",
    "trick": "'Re'+'Surge' — किसी चीज़ का फिर से Surge (उछाल) मारकर उठ खड़ा होना।",
    "synonyms": [
      "Revival",
      "Rebirth",
      "Comeback"
    ],
    "antonyms": [
      "Decline",
      "Collapse",
      "Extinction"
    ],
    "example": "There is a strong resurgence in digital lending startups this year.",
    "imageUrl": "/picture-vocab/822-resurgence.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-823-retaliate",
    "sno": 823,
    "word": "Retaliate",
    "phonetic": "/ ri-TAL-ee-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बदला लेना",
    "englishMeaning": "To fight back or take revenge",
    "trick": "'Re'+'Tally' — हिसाब Tally (बराबर) करना: उसने मारा, मैंने वापस मारा यानी बदला लेना।",
    "synonyms": [
      "Avenge",
      "Strike back",
      "Counterattack"
    ],
    "antonyms": [
      "Forgive",
      "Overlook",
      "Surrender"
    ],
    "example": "The country threatened to retaliate against the new trade tariffs.",
    "imageUrl": "/picture-vocab/823-retaliate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-824-reticent",
    "sno": 824,
    "word": "Reticent",
    "phonetic": "/ RET-uh-suhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कम बोलने वाला / अल्पभाषी",
    "englishMeaning": "Not revealing thoughts or feelings readily",
    "trick": "'Rati'+'Sent' — जो भावनाएं रत्ती भर भी बाहर न भेजे यानी कम बोलने वाला।",
    "synonyms": [
      "Reserved",
      "Taciturn",
      "Silent"
    ],
    "antonyms": [
      "Talkative",
      "Frank",
      "Communicative"
    ],
    "example": "The finance minister was reticent about the upcoming budget plans.",
    "imageUrl": "/picture-vocab/824-reticent.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-825-retrench",
    "sno": 825,
    "word": "Retrench",
    "phonetic": "/ ri-TRENCH /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "खर्च घटाना / छंटनी करना",
    "englishMeaning": "To reduce costs or staff",
    "trick": "'Re'+'Trim' — कंपनी ने खर्च और स्टाफ को Trim (काट-छांट) कर दिया यानी छंटनी।",
    "synonyms": [
      "Cut back",
      "Reduce",
      "Downsize"
    ],
    "antonyms": [
      "Expand",
      "Hire",
      "Increase"
    ],
    "example": "The bank decided to retrench 200 employees to cut operating costs.",
    "imageUrl": "/picture-vocab/825-retrench.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-826-revamp",
    "sno": 826,
    "word": "Revamp",
    "phonetic": "/ ree-VAMP /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "सुधार / नया रूप देना",
    "englishMeaning": "To give something a new and improved form",
    "trick": "'Re'+'Camp' — पुराने कैंप को सुधार कर नया रूप दिया।",
    "synonyms": [
      "Renovate",
      "Overhaul",
      "Redesign"
    ],
    "antonyms": [
      "Deteriorate",
      "Ruin",
      "Neglect"
    ],
    "example": "The bank plans to revamp its mobile application completely.",
    "imageUrl": "/picture-vocab/826-revamp.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-827-reverent",
    "sno": 827,
    "word": "Reverent",
    "phonetic": "/ REV-er-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सम्मानपूर्ण / श्रद्धालु",
    "englishMeaning": "Feeling deep respect and awe",
    "trick": "'River' — गंगा नदी के प्रति लोग सम्मानपूर्ण भाव रखते हैं।",
    "synonyms": [
      "Respectful",
      "Devout",
      "Worshipful"
    ],
    "antonyms": [
      "Disrespectful",
      "Irreverent",
      "Insolent"
    ],
    "example": "The employees listened in reverent silence as the founder spoke.",
    "imageUrl": "/picture-vocab/827-reverent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-828-ribald",
    "sno": 828,
    "word": "Ribald",
    "phonetic": "/ RIB-uhld /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अश्लील / भद्दा मज़ाक करने वाला",
    "englishMeaning": "Referring to something in an offensive, vulgar manner",
    "trick": "'Rib'+'Bald' — Rib (पसली) और Bald (गंजा) पर भद्दा मज़ाक।",
    "synonyms": [
      "Vulgar",
      "Crude",
      "Obscene"
    ],
    "antonyms": [
      "Polite",
      "Decent",
      "Refined"
    ],
    "example": "The comedian's ribald jokes offended several guests at the formal event.",
    "imageUrl": "/picture-vocab/828-ribald.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-829-rife",
    "sno": 829,
    "word": "Rife",
    "phonetic": "/ RAHYF /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "फैला हुआ / व्यापक",
    "englishMeaning": "Widespread or common, especially of something bad",
    "trick": "'Rife' ≈ 'Wi-Fi' — Wi-Fi की तरह हर कोने में फैला हुआ (अक्सर बुरी चीज़ें: Corruption is rife)!",
    "synonyms": [
      "Widespread",
      "Prevalent",
      "Rampant"
    ],
    "antonyms": [
      "Rare",
      "Scarce",
      "Uncommon"
    ],
    "example": "The industry is rife with rumors of upcoming mergers.",
    "imageUrl": "/picture-vocab/829-rife.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-830-robust",
    "sno": 830,
    "word": "Robust",
    "phonetic": "/ roh-BUHST /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मज़बूत",
    "englishMeaning": "Strong, healthy, and vigorous",
    "trick": "'Robot' — रोबोट शरीर से मज़बूत होते हैं।",
    "synonyms": [
      "Strong",
      "Sturdy",
      "Vigorous"
    ],
    "antonyms": [
      "Weak",
      "Frail",
      "Feeble"
    ],
    "example": "The economy is showing robust recovery after the pandemic.",
    "imageUrl": "/picture-vocab/830-robust.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-831-rudimentary",
    "sno": 831,
    "word": "Rudimentary",
    "phonetic": "/ roo-duh-MEN-tuh-ree /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "प्रारंभिक / बुनियादी",
    "englishMeaning": "Involving or limited to basic principles",
    "trick": "'Rude' + 'Mentary' — जो बिल्कुल शुरुआती और Rude (कच्चा) हो।",
    "synonyms": [
      "Basic",
      "Elementary",
      "Fundamental"
    ],
    "antonyms": [
      "Advanced",
      "Complex",
      "Sophisticated"
    ],
    "example": "He has only a rudimentary understanding of the stock market.",
    "imageUrl": "/picture-vocab/831-rudimentary.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-832-rueful",
    "sno": 832,
    "word": "Rueful",
    "phonetic": "/ ROO-fuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "उदास / पछतावा भरा",
    "englishMeaning": "Expressing regret or sorrow",
    "trick": "'रो'+'Full' — आँखें रोने से Full, यानी पछतावे से भरा।",
    "synonyms": [
      "Regretful",
      "Sorrowful",
      "Remorseful"
    ],
    "antonyms": [
      "Cheerful",
      "Content",
      "Satisfied"
    ],
    "example": "He gave a rueful smile when reminded of his missed opportunity.",
    "imageUrl": "/picture-vocab/832-rueful.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-833-ruminate",
    "sno": 833,
    "word": "Ruminate",
    "phonetic": "/ ROO-muh-nayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "गहराई से सोचना / मनन करना",
    "englishMeaning": "To think deeply about something",
    "trick": "'Rumi'+'Nate' — Rumi की शायरी की तरह गहराई से सोचना।",
    "synonyms": [
      "Ponder",
      "Contemplate",
      "Meditate"
    ],
    "antonyms": [
      "Ignore",
      "Dismiss",
      "Overlook"
    ],
    "example": "The CEO ruminated on the merger proposal for weeks before deciding.",
    "imageUrl": "/picture-vocab/833-ruminate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-834-ruse",
    "sno": 834,
    "word": "Ruse",
    "phonetic": "/ ROOZ /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "चाल / युक्ति",
    "englishMeaning": "A clever trick or stratagem",
    "trick": "'Ruse' ≈ 'रोज़' — चालाक लोमड़ी रोज़ नई चाल चलकर धोखा देती है यानी चाल / युक्ति।",
    "synonyms": [
      "Trick",
      "Stratagem",
      "Ploy"
    ],
    "antonyms": [
      "Honesty",
      "Candor",
      "Frankness"
    ],
    "example": "The fraudster used a clever ruse to obtain the customer's OTP.",
    "imageUrl": "/picture-vocab/834-ruse.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-835-saccharine",
    "sno": 835,
    "word": "Saccharine",
    "phonetic": "/ SAK-uh-rin /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अति मधुर / नकली मिठास भरा",
    "englishMeaning": "Excessively sweet or sentimental",
    "trick": "'Sugar'+'ine' — Sugar जैसी चीनी में डूबी झूठी मिठास।",
    "synonyms": [
      "Overly sweet",
      "Sentimental",
      "Cloying"
    ],
    "antonyms": [
      "Bitter",
      "Sour",
      "Genuine"
    ],
    "example": "Her saccharine comments felt fake to the experienced team.",
    "imageUrl": "/picture-vocab/835-saccharine.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-836-sacrilege",
    "sno": 836,
    "word": "Sacrilege",
    "phonetic": "/ SAK-ruh-lij /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "पवित्रता का अपमान / अपवित्रता",
    "englishMeaning": "Violation of something sacred",
    "trick": "'Sacred'+'lie' — Sacred (पवित्र) चीज़ पर Lie (झूठ) यानी अपवित्रता।",
    "synonyms": [
      "Desecration",
      "Blasphemy",
      "Violation"
    ],
    "antonyms": [
      "Respect",
      "Sanctity",
      "Reverence"
    ],
    "example": "Stealing from a temple donation box is considered a sacrilege.",
    "imageUrl": "/picture-vocab/836-sacrilege.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-837-sagacious",
    "sno": 837,
    "word": "Sagacious",
    "phonetic": "/ suh-GAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बुद्धिमान / समझदार / दूरदर्शी",
    "englishMeaning": "Wise and insightful, especially in practical matters",
    "trick": "'Sage' — साधु-संत बहुत बुद्धिमान और दूरदर्शी होते हैं।",
    "synonyms": [
      "Wise",
      "Insightful",
      "Shrewd"
    ],
    "antonyms": [
      "Foolish",
      "Unwise",
      "Ignorant"
    ],
    "example": "A sagacious leader always prepares the company for future crises.",
    "imageUrl": "/picture-vocab/837-sagacious.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-838-salient",
    "sno": 838,
    "word": "Salient",
    "phonetic": "/ SAY-lee-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मुख्य / प्रमुख",
    "englishMeaning": "Most noticeable or important",
    "trick": "'Sail'+'ent' — Sail (नाव) की तरह सबसे ऊपर उभरी हुई बात।",
    "synonyms": [
      "Prominent",
      "Key",
      "Notable"
    ],
    "antonyms": [
      "Minor",
      "Trivial",
      "Insignificant"
    ],
    "example": "The report highlighted the salient features of the new banking policy.",
    "imageUrl": "/picture-vocab/838-salient.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-839-salubrious",
    "sno": 839,
    "word": "Salubrious",
    "phonetic": "/ suh-LOO-bree-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "स्वास्थ्यप्रद / सेहतमंद",
    "englishMeaning": "Health-giving; promoting well-being",
    "trick": "'Sallu' — सल्लू भाई की तरह फिट रहने के लिए स्वास्थ्यप्रद हवा चाहिए।",
    "synonyms": [
      "Healthy",
      "Wholesome",
      "Beneficial"
    ],
    "antonyms": [
      "Unhealthy",
      "Harmful",
      "Noxious"
    ],
    "example": "He moved to the hills to enjoy the salubrious climate.",
    "imageUrl": "/picture-vocab/839-salubrious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-840-sanctimonious",
    "sno": 840,
    "word": "Sanctimonious",
    "phonetic": "/ sangk-tuh-MOH-nee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पाखंडी / दिखावटी धर्मी",
    "englishMeaning": "Making a show of being morally superior",
    "trick": "'Saint'+'Money' — Saint जैसे दिखकर Money के पीछे भागने वाला पाखंडी।",
    "synonyms": [
      "Hypocritical",
      "Self-righteous",
      "Pretentious"
    ],
    "antonyms": [
      "Sincere",
      "Genuine",
      "Humble"
    ],
    "example": "His sanctimonious speeches about integrity ring hollow given his scandals.",
    "imageUrl": "/picture-vocab/840-sanctimonious.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-841-sanguine",
    "sno": 841,
    "word": "Sanguine",
    "phonetic": "/ SANG-gwin /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "आशावादी / उम्मीद से भरा",
    "englishMeaning": "Optimistic and positive",
    "trick": "'Sang'+'Win' — सब लोग Sang (साथ) हैं तो ज़रूर Win करेंगे ऐसी आशावादी सोच।",
    "synonyms": [
      "Optimistic",
      "Hopeful",
      "Positive"
    ],
    "antonyms": [
      "Pessimistic",
      "Hopeless",
      "Gloomy"
    ],
    "example": "Economists are sanguine about India's GDP growth this year.",
    "imageUrl": "/picture-vocab/841-sanguine.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-842-sardonic",
    "sno": 842,
    "word": "Sardonic",
    "phonetic": "/ sahr-DON-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "व्यंग्यात्मक / ताने से भरा",
    "englishMeaning": "Mocking and cynical in a bitter way",
    "trick": "'Sir'+'Tonic' — बॉस ने काम बिगड़ने पर कड़वे ताने (व्यंग्य) का टॉनिक पिलाया।",
    "synonyms": [
      "Mocking",
      "Sarcastic",
      "Cynical"
    ],
    "antonyms": [
      "Sincere",
      "Genuine",
      "Earnest"
    ],
    "example": "He gave a sardonic smile when told that the project was delayed again.",
    "imageUrl": "/picture-vocab/842-sardonic.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-843-sartorial",
    "sno": 843,
    "word": "Sartorial",
    "phonetic": "/ sahr-TAWR-ee-uhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दर्ज़ी संबंधी / सिलाई का",
    "englishMeaning": "Related to tailoring or style of dress",
    "trick": "'Sir'+'torial' — Sir की तरह Tailored (सिले हुए) बेहतरीन कपड़े।",
    "synonyms": [
      "Tailored",
      "Stylish",
      "Well-dressed"
    ],
    "antonyms": [
      "Sloppy",
      "Unfashionable",
      "Untidy"
    ],
    "example": "His sartorial elegance made him stand out at the corporate event.",
    "imageUrl": "/picture-vocab/843-sartorial.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-844-satiate",
    "sno": 844,
    "word": "Satiate",
    "phonetic": "/ SAY-shee-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "तृप्त करना / पूरी तरह संतुष्ट करना",
    "englishMeaning": "To satisfy fully or to excess",
    "trick": "'Saat'+'Ate' — सात रोटियां खा लीं अब पेट पूरी तरह तृप्त हो गया।",
    "synonyms": [
      "Satisfy",
      "Fulfill",
      "Gratify"
    ],
    "antonyms": [
      "Starve",
      "Deprive",
      "Crave"
    ],
    "example": "The company increased production to satiate the growing market demand.",
    "imageUrl": "/picture-vocab/844-satiate.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-845-saturnine",
    "sno": 845,
    "word": "Saturnine",
    "phonetic": "/ SAT-er-nahyn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "उदास / चिड़चिड़ा / गंभीर",
    "englishMeaning": "Gloomy or morose in temperament",
    "trick": "'Saturday'+'ine' — Saturday की थकान जैसी उदास और चिड़चिड़ी शक्ल।",
    "synonyms": [
      "Gloomy",
      "Morose",
      "Sullen"
    ],
    "antonyms": [
      "Cheerful",
      "Jovial",
      "Sunny"
    ],
    "example": "His saturnine expression made everyone nervous before the audit.",
    "imageUrl": "/picture-vocab/845-saturnine.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-846-scatology",
    "sno": 846,
    "word": "Scatology",
    "phonetic": "/ skuh-TOL-uh-jee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "गंदी बातों का अध्ययन",
    "englishMeaning": "The study of excrement or obscene literature",
    "trick": "'Scatter'+'Logy' — इधर-उधर Scattered (बिखरी) गंदगी का अध्ययन।",
    "synonyms": [
      "Study of excrement",
      "Obscenity"
    ],
    "antonyms": [
      "Decorum",
      "Purity"
    ],
    "example": "The researcher's interest in scatology was considered very weird by his friends.",
    "imageUrl": "/picture-vocab/846-scatology.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-847-sciolist",
    "sno": 847,
    "word": "Sciolist",
    "phonetic": "/ SAHY-uh-list /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अल्पज्ञ / सतही ज्ञानी",
    "englishMeaning": "A person with superficial knowledge",
    "trick": "'Science'+'List' — जिसे Science के बस नामों की List याद हो, समझ ज़ीरो यानी सतही ज्ञानी।",
    "synonyms": [
      "Smatterer",
      "Show-off",
      "Pretender"
    ],
    "antonyms": [
      "Expert",
      "Scholar",
      "Sage"
    ],
    "example": "His sciolism was exposed during the detailed policy discussion.",
    "imageUrl": "/picture-vocab/847-sciolist.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-848-scrutinize",
    "sno": 848,
    "word": "Scrutinize",
    "phonetic": "/ SKROOT-n-ahyz /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बारीकी से जांचना",
    "englishMeaning": "To examine very closely",
    "trick": "'Screw'+'Tiny' — Screw जैसी छोटी चीज़ भी Tiny से Tiny जांचना।",
    "synonyms": [
      "Inspect",
      "Examine",
      "Analyze"
    ],
    "antonyms": [
      "Ignore",
      "Overlook",
      "Glance"
    ],
    "example": "Auditors scrutinize every transaction above ten lakh rupees.",
    "imageUrl": "/picture-vocab/848-scrutinize.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-849-scurrilous",
    "sno": 849,
    "word": "Scurrilous",
    "phonetic": "/ SKUR-uh-luhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अपमानजनक / बदनाम करने वाला",
    "englishMeaning": "Making or spreading scandalous claims to damage a reputation",
    "trick": "'Scary'+'Lies' — डरावने (Scary) झूठ (Lies) फैलाकर किसी को बदनाम करना।",
    "synonyms": [
      "Defamatory",
      "Slanderous",
      "Abusive"
    ],
    "antonyms": [
      "Respectful",
      "Complimentary",
      "Praising"
    ],
    "example": "The politician sued the magazine for publishing scurrilous rumors about him.",
    "imageUrl": "/picture-vocab/849-scurrilous.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-850-sedentary",
    "sno": 850,
    "word": "Sedentary",
    "phonetic": "/ SED-n-ter-ee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बैठे रहने वाला / निष्क्रिय",
    "englishMeaning": "Involving much sitting and little physical activity",
    "trick": "'Sit'+'entry' — दिन भर Sit (बैठे) रहने वाला।",
    "synonyms": [
      "Inactive",
      "Stationary",
      "Desk-bound"
    ],
    "antonyms": [
      "Active",
      "Mobile",
      "Energetic"
    ],
    "example": "A sedentary lifestyle is a major cause of lifestyle diseases.",
    "imageUrl": "/picture-vocab/850-sedentary.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-851-seditious",
    "sno": 851,
    "word": "Seditious",
    "phonetic": "/ si-DISH-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "राजद्रोही / भड़काऊ",
    "englishMeaning": "Inciting rebellion against authority",
    "trick": "'Desh'+'Dishoom' — जो अपने देश की सरकार से ढिशूम-ढिशूम (बगावत) करे वो राजद्रोही है।",
    "synonyms": [
      "Rebellious",
      "Insurgent",
      "Subversive"
    ],
    "antonyms": [
      "Loyal",
      "Patriotic",
      "Compliant"
    ],
    "example": "He was arrested for spreading seditious messages on social media.",
    "imageUrl": "/picture-vocab/851-seditious.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-852-sedulous",
    "sno": 852,
    "word": "Sedulous",
    "phonetic": "/ SEJ-uh-luhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "परिश्रमी / लगन से काम करने वाला",
    "englishMeaning": "Showing dedication and diligence",
    "trick": "'Sedu' (सदा) + 'Lous' — सदा लगन से पढ़ने वाला Aspirant यानी परिश्रमी।",
    "synonyms": [
      "Diligent",
      "Assiduous",
      "Industrious"
    ],
    "antonyms": [
      "Lazy",
      "Negligent",
      "Careless"
    ],
    "example": "Her sedulous efforts finally paid off when she cleared the RBI Grade B exam.",
    "imageUrl": "/picture-vocab/852-sedulous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-853-sequester",
    "sno": 853,
    "word": "Sequester",
    "phonetic": "/ si-KWES-ter /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अलग करना / ज़ब्त करना",
    "englishMeaning": "To isolate or take away for safekeeping",
    "trick": "'Seize'+'Quarter' — सामान Seize (ज़ब्त) करके अलग Quarter में रख दिया।",
    "synonyms": [
      "Isolate",
      "Seclude",
      "Confiscate"
    ],
    "antonyms": [
      "Include",
      "Release",
      "Return"
    ],
    "example": "The court ordered the assets to be sequestered during the trial.",
    "imageUrl": "/picture-vocab/853-sequester.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-854-serendipity",
    "sno": 854,
    "word": "Serendipity",
    "phonetic": "/ ser-uhn-DIP-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भाग्यवश खोज / सुखद संयोग",
    "englishMeaning": "The occurrence of happy events by chance",
    "trick": "'Serene'+'Dip'+'ity' — Serene मन से Dip करते हुए अचानक कुछ खोज लेना।",
    "synonyms": [
      "Chance",
      "Luck",
      "Fluke"
    ],
    "antonyms": [
      "Misfortune",
      "Bad luck",
      "Design"
    ],
    "example": "Meeting her future business partner on a delayed flight was pure serendipity.",
    "imageUrl": "/picture-vocab/854-serendipity.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-855-serene",
    "sno": 855,
    "word": "Serene",
    "phonetic": "/ suh-REEN /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शांत / निर्मल",
    "englishMeaning": "Calm, peaceful, and untroubled",
    "trick": "'Sea'+'Rene' — Sea (समुद्र) की तरह शांत और निर्मल।",
    "synonyms": [
      "Calm",
      "Peaceful",
      "Tranquil"
    ],
    "antonyms": [
      "Agitated",
      "Chaotic",
      "Disturbed"
    ],
    "example": "Her serene expression calmed the nervous team before the audit.",
    "imageUrl": "/picture-vocab/855-serene.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-856-sesquipedalian",
    "sno": 856,
    "word": "Sesquipedalian",
    "phonetic": "/ ses-kwi-pi-DAY-lee-uhn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लंबे-लंबे शब्दों वाला",
    "englishMeaning": "Using very long words; long-winded",
    "trick": "'Pedal' — यह शब्द खुद इतना लंबा है कि बोलने में Cycle के Pedal जितनी मेहनत लगे यानी लंबे शब्दों वाला।",
    "synonyms": [
      "Verbose",
      "Pompous",
      "Long-winded"
    ],
    "antonyms": [
      "Concise",
      "Plain",
      "Brief"
    ],
    "example": "The sesquipedalian circular confused even senior officers.",
    "imageUrl": "/picture-vocab/856-sesquipedalian.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-857-shrewd",
    "sno": 857,
    "word": "Shrewd",
    "phonetic": "/ SHROOD /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चतुर / तेज़ दिमाग",
    "englishMeaning": "Having sharp judgment; clever and practical",
    "trick": "'Shr' (शेर) — शेर जैसा तेज़ और चालाक दिमाग।",
    "synonyms": [
      "Astute",
      "Cunning",
      "Clever"
    ],
    "antonyms": [
      "Naive",
      "Foolish",
      "Simple"
    ],
    "example": "A shrewd investor knows when to buy and when to sell.",
    "imageUrl": "/picture-vocab/857-shrewd.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-858-simper",
    "sno": 858,
    "word": "Simper",
    "phonetic": "/ SIM-per /",
    "partOfSpeech": "Verb/Noun",
    "hindiMeaning": "बनावटी मुस्कान",
    "englishMeaning": "To smile in a silly or coy way",
    "trick": "'Simple'+'Smile' — झूठी Simple Smile बनाकर बात करना।",
    "synonyms": [
      "Smirk",
      "Smile affectedly",
      "Grin"
    ],
    "antonyms": [
      "Frown",
      "Scowl",
      "Glare"
    ],
    "example": "The salesman simpered while trying to push a useless product.",
    "imageUrl": "/picture-vocab/858-simper.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-859-sinuous",
    "sno": 859,
    "word": "Sinuous",
    "phonetic": "/ SIN-yoo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "टेढ़ा-मेढ़ा / घुमावदार",
    "englishMeaning": "Having many curves and turns",
    "trick": "'S'+'inuous' — 'S' अक्षर की तरह मुड़ा हुआ, जैसे सांप या पहाड़ी सड़क यानी टेढ़ा-मेढ़ा।",
    "synonyms": [
      "Winding",
      "Curvy",
      "Meandering"
    ],
    "antonyms": [
      "Straight",
      "Direct",
      "Linear"
    ],
    "example": "A sinuous mountain road led to the remote hill town.",
    "imageUrl": "/picture-vocab/859-sinuous.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-860-slough",
    "sno": 860,
    "word": "Slough",
    "phonetic": "/ SLUHF /",
    "partOfSpeech": "Verb/Noun",
    "hindiMeaning": "झड़ना / पुरानी खाल उतारना",
    "englishMeaning": "To shed or cast off",
    "trick": "'Slow'+'F' — पुरानी Skin को Slow Slow करके झाड़ना।",
    "synonyms": [
      "Shed",
      "Cast off",
      "Discard"
    ],
    "antonyms": [
      "Retain",
      "Keep",
      "Preserve"
    ],
    "example": "The company sloughed off its unprofitable divisions during the restructuring.",
    "imageUrl": "/picture-vocab/860-slough.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-861-slump",
    "sno": 861,
    "word": "Slump",
    "phonetic": "/ SLUHMP /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "गिरावट",
    "englishMeaning": "A sudden, sharp decline in value or performance",
    "trick": "'Slip'+'Jump' — स्लिप होकर जंप किया तो गिरावट हुई।",
    "synonyms": [
      "Decline",
      "Drop",
      "Downturn"
    ],
    "antonyms": [
      "Rise",
      "Boom",
      "Surge"
    ],
    "example": "The housing market is experiencing a severe slump.",
    "imageUrl": "/picture-vocab/861-slump.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-862-solicitous",
    "sno": 862,
    "word": "Solicitous",
    "phonetic": "/ suh-LIS-i-tuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चिंतित / परवाह करने वाला",
    "englishMeaning": "Showing attentive care or concern",
    "trick": "'Saloni'+'Tension' — माँ बच्चों की भलाई को लेकर हमेशा चिंतित रहती है।",
    "synonyms": [
      "Concerned",
      "Caring",
      "Attentive"
    ],
    "antonyms": [
      "Indifferent",
      "Careless",
      "Negligent"
    ],
    "example": "The bank manager was very solicitous about the senior citizen's comfort.",
    "imageUrl": "/picture-vocab/862-solicitous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-863-solvent",
    "sno": 863,
    "word": "Solvent",
    "phonetic": "/ SOL-vuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कर्ज़ चुकाने में सक्षम",
    "englishMeaning": "Having enough money to pay all debts",
    "trick": "'Solve'+'Rent' — जो Rent और Loan Solve कर सके वो financially सक्षम है।",
    "synonyms": [
      "Financially stable",
      "Creditworthy",
      "Sound"
    ],
    "antonyms": [
      "Bankrupt",
      "Insolvent",
      "Broke"
    ],
    "example": "The company remained solvent even during the economic downturn.",
    "imageUrl": "/picture-vocab/863-solvent.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-864-somnolent",
    "sno": 864,
    "word": "Somnolent",
    "phonetic": "/ SOM-nuh-luhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "निद्रालु / नींद लाने वाला",
    "englishMeaning": "Sleepy or causing sleep",
    "trick": "'Sleep'+'olent' — Sleep आने वाला, नींद से भरा।",
    "synonyms": [
      "Sleepy",
      "Drowsy"
    ],
    "antonyms": [
      "Alert",
      "Awake",
      "Energetic"
    ],
    "example": "The soporific lecture left the audience somnolent by the end.",
    "imageUrl": "/picture-vocab/864-somnolent.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-865-soporific",
    "sno": 865,
    "word": "Soporific",
    "phonetic": "/ sop-uh-RIF-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नींद लाने वाला / उबाऊ",
    "englishMeaning": "Tending to induce sleep",
    "trick": "'So'+'Fikar' — बिना Fikar के So जाओ क्योंकि ये लेक्चर नींद लाने वाला है।",
    "synonyms": [
      "Sleep-inducing",
      "Sedative",
      "Boring"
    ],
    "antonyms": [
      "Stimulating",
      "Exciting",
      "Invigorating"
    ],
    "example": "The long presentation after lunch had a soporific effect on the audience.",
    "imageUrl": "/picture-vocab/865-soporific.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-866-sordid",
    "sno": 866,
    "word": "Sordid",
    "phonetic": "/ SAWR-did /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "गंदा / घिनौना / अनैतिक",
    "englishMeaning": "Dirty, filthy, or morally degraded",
    "trick": "'Sada' — सड़ा हुआ और गंदा काम (अनैतिक या घिनौना)।",
    "synonyms": [
      "Filthy",
      "Squalid",
      "Vile"
    ],
    "antonyms": [
      "Clean",
      "Pure",
      "Noble"
    ],
    "example": "The investigation revealed the sordid details of the money laundering scam.",
    "imageUrl": "/picture-vocab/866-sordid.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-867-specious",
    "sno": 867,
    "word": "Specious",
    "phonetic": "/ SPEE-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दिखावे में सही (पर वास्तव में गलत) / भ्रामक",
    "englishMeaning": "Apparently plausible but actually misleading",
    "trick": "'Special'+'Show' — Special Show करके जो ऊपर से सही दिखे पर अंदर से गलत हो।",
    "synonyms": [
      "Misleading",
      "Deceptive",
      "Plausible"
    ],
    "antonyms": [
      "Genuine",
      "Accurate",
      "Truthful"
    ],
    "example": "The fraudster used specious arguments to trap innocent investors.",
    "imageUrl": "/picture-vocab/867-specious.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-868-sporadic",
    "sno": 868,
    "word": "Sporadic",
    "phonetic": "/ spuh-RAD-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "छिटपुट / अनियमित / कभी-कभार",
    "englishMeaning": "Occurring at irregular intervals",
    "trick": "'Spot'+'Radical' — कभी-कभार Spot पर कुछ Radical (अचानक) हो जाए यानी छिटपुट।",
    "synonyms": [
      "Occasional",
      "Irregular",
      "Intermittent"
    ],
    "antonyms": [
      "Frequent",
      "Constant",
      "Continuous"
    ],
    "example": "Sporadic internet issues disrupted the online banking services today.",
    "imageUrl": "/picture-vocab/868-sporadic.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-869-spurious",
    "sno": 869,
    "word": "Spurious",
    "phonetic": "/ SPYOOR-ee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नकली / जाली / खोटा",
    "englishMeaning": "False or fake; not genuine",
    "trick": "'Spoon'+'Real' — Spoon में Real चांदी नहीं है बल्कि Spurious (नकली) है।",
    "synonyms": [
      "Fake",
      "Counterfeit",
      "Bogus"
    ],
    "antonyms": [
      "Genuine",
      "Authentic",
      "Real"
    ],
    "example": "Customers must beware of spurious calls asking for OTPs.",
    "imageUrl": "/picture-vocab/869-spurious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-870-stagnant",
    "sno": 870,
    "word": "Stagnant",
    "phonetic": "/ STAG-nuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "रुका हुआ",
    "englishMeaning": "Not moving, flowing, or developing",
    "trick": "'Stag' (Stuck) — गड्ढे में Stuck (अटका) हुआ पानी।",
    "synonyms": [
      "Motionless",
      "Static",
      "Inactive"
    ],
    "antonyms": [
      "Flowing",
      "Dynamic",
      "Growing"
    ],
    "example": "Wage growth has been stagnant over the last five years.",
    "imageUrl": "/picture-vocab/870-stagnant.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-871-stagnation",
    "sno": 871,
    "word": "Stagnation",
    "phonetic": "/ stag-NAY-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "ठहराव / मंदी (विकास रुक जाना)",
    "englishMeaning": "Lack of activity, growth, or development",
    "trick": "'Stuck'+'Nation' — जब पूरे Nation की Economy Stuck हो जाए यानी ठहराव / मंदी।",
    "synonyms": [
      "Inactivity",
      "Sluggishness",
      "Standstill"
    ],
    "antonyms": [
      "Growth",
      "Progress",
      "Development"
    ],
    "example": "Economic stagnation worries policymakers more than moderate inflation.",
    "imageUrl": "/picture-vocab/871-stagnation.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-872-staid",
    "sno": 872,
    "word": "Staid",
    "phonetic": "/ STAYD /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "गंभीर / शांत और पारंपरिक",
    "englishMeaning": "Serious, quiet, and rather old-fashioned",
    "trick": "'Stay' — जो एक जगह स्थिर Stay करे उछल-कूद न करे वो गंभीर और शांत होता है।",
    "synonyms": [
      "Serious",
      "Traditional",
      "Sober"
    ],
    "antonyms": [
      "Lively",
      "Exciting",
      "Modern"
    ],
    "example": "Banking is traditionally seen as a staid and serious profession.",
    "imageUrl": "/picture-vocab/872-staid.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-873-stalwart",
    "sno": 873,
    "word": "Stalwart",
    "phonetic": "/ STAWL-wert /",
    "partOfSpeech": "Noun/Adjective",
    "hindiMeaning": "मज़बूत समर्थक / दिग्गज",
    "englishMeaning": "A loyal, reliable, and hardworking supporter",
    "trick": "'Stall'+'War' — जो हर War (मुसीबत) में आपकी Stall (दुकान/पार्टी) के आगे चट्टान की तरह खड़ा रहे।",
    "synonyms": [
      "Loyalist",
      "Supporter",
      "Pillar"
    ],
    "antonyms": [
      "Traitor",
      "Weakling",
      "Opponent"
    ],
    "example": "Ratan Tata was a stalwart of the Indian corporate world.",
    "imageUrl": "/picture-vocab/873-stalwart.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-874-stance",
    "sno": 874,
    "word": "Stance",
    "phonetic": "/ STANS /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "रुख / रवैया",
    "englishMeaning": "A publicly stated attitude or position on an issue",
    "trick": "'Stand' — इस मुद्दे पर आपका स्टैंड (रुख) क्या है?",
    "synonyms": [
      "Position",
      "Attitude",
      "Posture"
    ],
    "antonyms": [
      "Ambiguity",
      "Indecision",
      "Vagueness"
    ],
    "example": "The Monetary Policy Committee kept a neutral stance on rates.",
    "imageUrl": "/picture-vocab/874-stance.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-875-stellar",
    "sno": 875,
    "word": "Stellar",
    "phonetic": "/ STEL-er /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शानदार / सितारे जैसा",
    "englishMeaning": "Outstanding; exceptionally good",
    "trick": "'Star' — Star जैसा चमकदार और शानदार।",
    "synonyms": [
      "Outstanding",
      "Brilliant",
      "Exceptional"
    ],
    "antonyms": [
      "Poor",
      "Mediocre",
      "Ordinary"
    ],
    "example": "The bank posted stellar profits this quarter despite global headwinds.",
    "imageUrl": "/picture-vocab/875-stellar.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-876-stimulus",
    "sno": 876,
    "word": "Stimulus",
    "phonetic": "/ STIM-yuh-luhs /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "प्रोत्साहन / बढ़ावा / आर्थिक पैकेज",
    "englishMeaning": "Something that encourages activity or growth",
    "trick": "'Steam' — गाड़ी में स्टीम देकर उसे आगे बढ़ाने के लिए प्रोत्साहन और बूस्टर देना।",
    "synonyms": [
      "Boost",
      "Incentive",
      "Spur"
    ],
    "antonyms": [
      "Deterrent",
      "Discouragement",
      "Hindrance"
    ],
    "example": "The government announced a financial stimulus package for small industries.",
    "imageUrl": "/picture-vocab/876-stimulus.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-877-stochastic",
    "sno": 877,
    "word": "Stochastic",
    "phonetic": "/ stuh-KAS-tik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "यादृच्छिक / रैंडम",
    "englishMeaning": "Randomly determined; involving chance",
    "trick": "'Stock'+'Astic' — Stock Market के भाव Random ऊपर-नीचे होते हैं यानी यादृच्छिक।",
    "synonyms": [
      "Random",
      "Probabilistic",
      "Chance"
    ],
    "antonyms": [
      "Deterministic",
      "Predictable"
    ],
    "example": "The stock market is highly stochastic and hard to predict.",
    "imageUrl": "/picture-vocab/877-stochastic.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-878-stolid",
    "sno": 878,
    "word": "Stolid",
    "phonetic": "/ STOL-id /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भावनाहीन / आवेगहीन",
    "englishMeaning": "Showing little emotion or reaction",
    "trick": "'Stone'+'Solid' — पत्थर जैसा Solid दिल जिस पर सुख-दुख का असर न दिखे।",
    "synonyms": [
      "Unemotional",
      "Impassive",
      "Expressionless"
    ],
    "antonyms": [
      "Emotional",
      "Expressive",
      "Sensitive"
    ],
    "example": "The accused remained stolid as the judge read out the verdict.",
    "imageUrl": "/picture-vocab/878-stolid.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-879-stratagem",
    "sno": 879,
    "word": "Stratagem",
    "phonetic": "/ STRAT-uh-juhm /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "चाल / युक्ति / सैन्य चाल",
    "englishMeaning": "A clever plan to achieve something",
    "trick": "'Strategy'+'Gem' — Strategy का Gem (रत्न) यानी चालाकी से बनाई योजना।",
    "synonyms": [
      "Trick",
      "Ploy",
      "Scheme"
    ],
    "antonyms": [
      "Honesty",
      "Frankness",
      "Candidness"
    ],
    "example": "The company used a clever stratagem to win the market share.",
    "imageUrl": "/picture-vocab/879-stratagem.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-880-strident",
    "sno": 880,
    "word": "Strident",
    "phonetic": "/ STRAHYD-nt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "तेज़ और कर्कश आवाज़ वाला / तीखा",
    "englishMeaning": "Loud, harsh, and grating",
    "trick": "'Strike'+'Student' — जब Students हड़ताल पर बैठते हैं तो तेज़ और कर्कश नारे लगाते हैं।",
    "synonyms": [
      "Harsh",
      "Loud",
      "Raucous"
    ],
    "antonyms": [
      "Soft",
      "Gentle",
      "Mellifluous"
    ],
    "example": "The opposition raised strident objections to the privatization bill.",
    "imageUrl": "/picture-vocab/880-strident.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-881-stringent",
    "sno": 881,
    "word": "Stringent",
    "phonetic": "/ STRIN-juhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सख्त नियम",
    "englishMeaning": "Strict and precise; rules that must be followed",
    "trick": "'Strict'+'Gent' — जो Gentleman बहुत strict हो, वो सख्त नियमों में रहता है।",
    "synonyms": [
      "Strict",
      "Rigorous",
      "Severe"
    ],
    "antonyms": [
      "Lenient",
      "Flexible",
      "Relaxed"
    ],
    "example": "The RBI has introduced stringent rules for loan approvals.",
    "imageUrl": "/picture-vocab/881-stringent.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-882-subsidize",
    "sno": 882,
    "word": "Subsidize",
    "phonetic": "/ SUHB-si-dahyz /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "आर्थिक सहायता देना",
    "englishMeaning": "To support financially, usually to reduce cost",
    "trick": "'Sub'+'Sidha' — Sub (कम) कीमत पर Sidha (सीधा) लाभ देने के लिए subsidize करते हैं।",
    "synonyms": [
      "Support",
      "Fund",
      "Finance"
    ],
    "antonyms": [
      "Tax",
      "Charge",
      "Penalize"
    ],
    "example": "The government decided to subsidize electric vehicles to boost adoption.",
    "imageUrl": "/picture-vocab/882-subsidize.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-883-subterfuge",
    "sno": 883,
    "word": "Subterfuge",
    "phonetic": "/ SUHB-ter-fyooj /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "चाल / छल / धोखा",
    "englishMeaning": "Deception used to achieve a goal",
    "trick": "'Sab'+'Tar'+'Fuse' — कमरे के सब Tar Fuse कर दिए ताकि अंधेरे में चाल चलकर भाग सके।",
    "synonyms": [
      "Deception",
      "Trickery",
      "Ruse"
    ],
    "antonyms": [
      "Honesty",
      "Candor",
      "Transparency"
    ],
    "example": "The journalist used subterfuge to gain entry into the secret meeting.",
    "imageUrl": "/picture-vocab/883-subterfuge.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-884-subtle",
    "sno": 884,
    "word": "Subtle",
    "phonetic": "/ SUHT-l /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सूक्ष्म / बारीक / चालाक",
    "englishMeaning": "So delicate or precise as to be difficult to analyze",
    "trick": "'Sub' (नीचे) + 'Tle' — जो चीज़ नीचे छिपी हो और आसानी से समझ न आए।",
    "synonyms": [
      "Delicate",
      "Nuanced",
      "Faint"
    ],
    "antonyms": [
      "Obvious",
      "Blatant",
      "Strong"
    ],
    "example": "The difference between the two banking policies is very subtle.",
    "imageUrl": "/picture-vocab/884-subtle.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-885-surfeit",
    "sno": 885,
    "word": "Surfeit",
    "phonetic": "/ SUR-fit /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अति मात्रा / ज़रूरत से ज़्यादा",
    "englishMeaning": "An excessive amount of something",
    "trick": "'Sur'+'Feet' — इतना खाना कि सिर से Feet (पैर) तक भर जाए यानी ज़रूरत से ज्यादा।",
    "synonyms": [
      "Excess",
      "Surplus",
      "Glut"
    ],
    "antonyms": [
      "Deficiency",
      "Shortage",
      "Scarcity"
    ],
    "example": "A surfeit of cheap loans led to a bubble in real estate.",
    "imageUrl": "/picture-vocab/885-surfeit.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-886-surge",
    "sno": 886,
    "word": "Surge",
    "phonetic": "/ SURJ /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "तेज़ी से बढ़ना",
    "englishMeaning": "A sudden, powerful forward or upward movement",
    "trick": "'Surgeon' — Surgeon की fees हर साल Surge (तेज़ बढ़ोतरी) होती है।",
    "synonyms": [
      "Soar",
      "Rise sharply",
      "Skyrocket"
    ],
    "antonyms": [
      "Plummet",
      "Decline",
      "Fall"
    ],
    "example": "There was a sudden surge in digital payments this month.",
    "imageUrl": "/picture-vocab/886-surge.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-887-surreptitious",
    "sno": 887,
    "word": "Surreptitious",
    "phonetic": "/ sur-uhp-TISH-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चोरी-छिपे / गुप्त",
    "englishMeaning": "Done secretly to avoid attention",
    "trick": "'Surprise'+'Suspicious' — चोरी-छिपे कुछ Suspicious करना।",
    "synonyms": [
      "Stealthy",
      "Clandestine",
      "Furtive"
    ],
    "antonyms": [
      "Open",
      "Overt",
      "Transparent"
    ],
    "example": "The employee made surreptitious attempts to steal confidential data.",
    "imageUrl": "/picture-vocab/887-surreptitious.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-888-sustained",
    "sno": 888,
    "word": "Sustained",
    "phonetic": "/ suh-STAYND /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लगातार / निरंतर / बरकरार",
    "englishMeaning": "Continuing for an extended period",
    "trick": "'Sus'+'Ten' — जो लगातार बिना रुके Ten (दस) सालों तक टिके रहकर चले।",
    "synonyms": [
      "Continuous",
      "Prolonged",
      "Persistent"
    ],
    "antonyms": [
      "Brief",
      "Intermittent",
      "Temporary"
    ],
    "example": "India needs sustained double-digit growth to become a developed nation.",
    "imageUrl": "/picture-vocab/888-sustained.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-889-susurrus",
    "sno": 889,
    "word": "Susurrus",
    "phonetic": "/ soo-SUR-uhs /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "धीमी फुसफुसाहट / सरसराहट",
    "englishMeaning": "A whispering or rustling sound",
    "trick": "'सुसुर-सुसुर' — कान में धीमी फुसफुसाहट की आवाज़।",
    "synonyms": [
      "Whisper",
      "Murmur",
      "Rustle"
    ],
    "antonyms": [
      "Roar",
      "Shout",
      "Clamor"
    ],
    "example": "The susurrus of the river calmed the anxious traders.",
    "imageUrl": "/picture-vocab/889-susurrus.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-890-sycophant",
    "sno": 890,
    "word": "Sycophant",
    "phonetic": "/ SIK-uh-fuhnt /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "चापलूस",
    "englishMeaning": "A person who flatters to gain advantage",
    "trick": "'Sick'+'Funt' — Sick कर देने वाली Fun की झूठी तारीफ करने वाला।",
    "synonyms": [
      "Flatterer",
      "Bootlicker",
      "Toady"
    ],
    "antonyms": [
      "Critic",
      "Rebel",
      "Independent"
    ],
    "example": "The sycophant at the office always agreed with the boss, even when wrong.",
    "imageUrl": "/picture-vocab/890-sycophant.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-891-tacit",
    "sno": 891,
    "word": "Tacit",
    "phonetic": "/ TAS-it /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मौन / अनकहा",
    "englishMeaning": "Understood without being stated",
    "trick": "'Take'+'it' — 'बस Take it' कहे बिना ही बात मान लेना।",
    "synonyms": [
      "Implied",
      "Unspoken",
      "Silent"
    ],
    "antonyms": [
      "Explicit",
      "Stated",
      "Direct"
    ],
    "example": "There was a tacit agreement between the two partners on the merger.",
    "imageUrl": "/picture-vocab/891-tacit.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-892-taciturn",
    "sno": 892,
    "word": "Taciturn",
    "phonetic": "/ TAS-i-turn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कम बोलने वाला / चुप्पा",
    "englishMeaning": "Habitually silent or uncommunicative",
    "trick": "'Taxi'+'Turn' — टैक्सी ड्राइवर चुपचाप Taxi Turn करता रहा पूरे रास्ते एक शब्द नहीं बोला।",
    "synonyms": [
      "Silent",
      "Reserved",
      "Reticent"
    ],
    "antonyms": [
      "Talkative",
      "Garrulous",
      "Chatty"
    ],
    "example": "My new manager is a taciturn man who speaks only when necessary.",
    "imageUrl": "/picture-vocab/892-taciturn.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-893-talisman",
    "sno": 893,
    "word": "Talisman",
    "phonetic": "/ TAL-is-muhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "ताबीज़ / मंत्रमुग्ध करने वाली वस्तु",
    "englishMeaning": "An object thought to bring good luck",
    "trick": "'Talis'+'Man' — वो चीज़ जो Man को Lucky बनाए, जैसे Exam वाला Lucky Pen यानी ताबीज़।",
    "synonyms": [
      "Amulet",
      "Charm",
      "Lucky piece"
    ],
    "antonyms": [
      "Curse",
      "Jinx",
      "Bad omen"
    ],
    "example": "The old merchant believed his ring was a talisman of good fortune.",
    "imageUrl": "/picture-vocab/893-talisman.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-894-tantamount",
    "sno": 894,
    "word": "Tantamount",
    "phonetic": "/ TAN-tuh-mount /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बराबर / समान (महत्व में)",
    "englishMeaning": "Equivalent in seriousness to; virtually the same as",
    "trick": "'Tanta'+'Amount' — उतना ही Amount यानी बराबर: Paper Leak करना = Cheating के बराबर।",
    "synonyms": [
      "Equivalent",
      "Equal",
      "Commensurate"
    ],
    "antonyms": [
      "Different",
      "Unequal",
      "Dissimilar"
    ],
    "example": "Refusing to sign the audit report is tantamount to admitting guilt.",
    "imageUrl": "/picture-vocab/894-tantamount.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-895-taper",
    "sno": 895,
    "word": "Taper",
    "phonetic": "/ TAY-per /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कम करना",
    "englishMeaning": "To gradually reduce something in amount",
    "trick": "'Tape' — Tape का रोल इस्तेमाल करते-करते धीरे-धीरे पतला होता जाता है यानी कम होना।",
    "synonyms": [
      "Reduce",
      "Diminish",
      "Decrease"
    ],
    "antonyms": [
      "Increase",
      "Amplify",
      "Boost"
    ],
    "example": "The central bank decided to taper its bond purchases.",
    "imageUrl": "/picture-vocab/895-taper.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-896-tardy",
    "sno": 896,
    "word": "Tardy",
    "phonetic": "/ TAHR-dee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "देर से आने वाला",
    "englishMeaning": "Delayed; slow to act",
    "trick": "'Turtle'+'Lady' — कछुए जैसी Lady, सदा लेट।",
    "synonyms": [
      "Late",
      "Slow",
      "Delayed"
    ],
    "antonyms": [
      "Punctual",
      "Prompt",
      "Timely"
    ],
    "example": "A tardy reply to the customer's complaint worsened the issue.",
    "imageUrl": "/picture-vocab/896-tardy.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-897-tarnished",
    "sno": 897,
    "word": "Tarnished",
    "phonetic": "/ TAHR-nisht /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कलंकित / धूमिल",
    "englishMeaning": "Losing shine or reputation",
    "trick": "'Tar'+'Nish' — चांदी पर Tar लगा तो धूमिल हो गई।",
    "synonyms": [
      "Stained",
      "Sullied",
      "Tainted"
    ],
    "antonyms": [
      "Shiny",
      "Pristine",
      "Untarnished"
    ],
    "example": "The bank's tarnished reputation made customers wary of it.",
    "imageUrl": "/picture-vocab/897-tarnished.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-898-temerarious",
    "sno": 898,
    "word": "Temerarious",
    "phonetic": "/ tem-uh-RAIR-ee-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "दुस्साहसी / अत्यंत जोखिम भरा",
    "englishMeaning": "Recklessly bold or daring",
    "trick": "'Tame'+'various' — Tame (शांत) न रहकर Various जोखिम लेने वाला।",
    "synonyms": [
      "Reckless",
      "Daring",
      "Rash"
    ],
    "antonyms": [
      "Cautious",
      "Timid",
      "Careful"
    ],
    "example": "Investing all savings in one stock was a temerarious decision.",
    "imageUrl": "/picture-vocab/898-temerarious.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-899-temerity",
    "sno": 899,
    "word": "Temerity",
    "phonetic": "/ tuh-MER-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दुस्साहस / ढिठाई",
    "englishMeaning": "Excessive confidence or boldness",
    "trick": "'Time'+'Rity' — Time के सामने भी न डरने वाली ढिठाई।",
    "synonyms": [
      "Audacity",
      "Nerve",
      "Boldness"
    ],
    "antonyms": [
      "Timidity",
      "Caution",
      "Fear"
    ],
    "example": "He had the temerity to question the chairman's decision in public.",
    "imageUrl": "/picture-vocab/899-temerity.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-900-tenable",
    "sno": 900,
    "word": "Tenable",
    "phonetic": "/ TEN-uh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "टिकाऊ / तर्कसंगत",
    "englishMeaning": "Defensible and reasonable",
    "trick": "'Tenant' — जिस पर Tenant टिक सके, यानी जो टिक सके।",
    "synonyms": [
      "Defensible",
      "Viable",
      "Reasonable"
    ],
    "antonyms": [
      "Untenable",
      "Unreasonable",
      "Unjustifiable"
    ],
    "example": "The theory is tenable only if the data is interpreted correctly.",
    "imageUrl": "/picture-vocab/900-tenable.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-901-tenacious",
    "sno": 901,
    "word": "Tenacious",
    "phonetic": "/ tuh-NAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पक्के इरादे वाला / दृढ़ / अटल",
    "englishMeaning": "Holding firmly; persistent and determined",
    "trick": "'Teen'+'Rassi' — तीन रस्सियों से बंधी गांठ की तरह जो लक्ष्य को मज़बूती से पकड़े।",
    "synonyms": [
      "Persistent",
      "Determined",
      "Dogged"
    ],
    "antonyms": [
      "Weak",
      "Yielding",
      "Irresolute"
    ],
    "example": "Only tenacious aspirants succeed in clearing competitive exams.",
    "imageUrl": "/picture-vocab/901-tenacious.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-902-tenacity",
    "sno": 902,
    "word": "Tenacity",
    "phonetic": "/ tuh-NAS-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दृढ़ता / अटल पकड़",
    "englishMeaning": "The quality of holding firmly; persistence",
    "trick": "'Ten'+'acity' — Ten (दस) गुना मज़बूती से पकड़े रहने का भाव।",
    "synonyms": [
      "Persistence",
      "Determination",
      "Grit"
    ],
    "antonyms": [
      "Weakness",
      "Irresolution",
      "Yielding"
    ],
    "example": "Her tenacity helped her crack the RBI Grade B exam after four attempts.",
    "imageUrl": "/picture-vocab/902-tenacity.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-903-tenuous",
    "sno": 903,
    "word": "Tenuous",
    "phonetic": "/ TEN-yoo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कमज़ोर / पतला",
    "englishMeaning": "Very weak or slight",
    "trick": "'Thin'+'uous' — Thin (पतला) धागा = कमज़ोर।",
    "synonyms": [
      "Weak",
      "Flimsy",
      "Fragile"
    ],
    "antonyms": [
      "Strong",
      "Solid",
      "Robust"
    ],
    "example": "The connection between the two events is tenuous at best.",
    "imageUrl": "/picture-vocab/903-tenuous.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-904-timorous",
    "sno": 904,
    "word": "Timorous",
    "phonetic": "/ TIM-er-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "डरपोक / भीरु",
    "englishMeaning": "Showing or suffering from nervousness or fear",
    "trick": "'Timid'+'ous' — बहुत ज्यादा Timid (डरपोक)।",
    "synonyms": [
      "Timid",
      "Fearful",
      "Apprehensive"
    ],
    "antonyms": [
      "Bold",
      "Brave",
      "Courageous"
    ],
    "example": "The timorous clerk refused to speak up in the heated meeting.",
    "imageUrl": "/picture-vocab/904-timorous.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-905-titillate",
    "sno": 905,
    "word": "Titillate",
    "phonetic": "/ TIT-l-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "उत्तेजित करना / गुदगुदाना",
    "englishMeaning": "To excite or arouse mildly, often in a superficial way",
    "trick": "'Tickle'+'late' — Tickle (गुदगुदी) से उत्तेजित करना।",
    "synonyms": [
      "Excite",
      "Tantalize",
      "Arouse"
    ],
    "antonyms": [
      "Bore",
      "Repel",
      "Deaden"
    ],
    "example": "The gossip columns are designed to titillate readers with scandalous details.",
    "imageUrl": "/picture-vocab/905-titillate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-906-torpid",
    "sno": 906,
    "word": "Torpid",
    "phonetic": "/ TOR-pid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सुस्त / जड़ / निष्क्रिय",
    "englishMeaning": "Lacking energy or alertness; sluggish",
    "trick": "'तोड़'+'पड़ा' — थककर टूटा पड़ा = सुस्त, निष्क्रिय।",
    "synonyms": [
      "Sluggish",
      "Lethargic",
      "Inert"
    ],
    "antonyms": [
      "Active",
      "Alert",
      "Energetic"
    ],
    "example": "The torpid market showed no movement even during trading hours.",
    "imageUrl": "/picture-vocab/906-torpid.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-907-tortuous",
    "sno": 907,
    "word": "Tortuous",
    "phonetic": "/ TOR-choo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "टेढ़ा-मेढ़ा / कठिनाई भरा",
    "englishMeaning": "Full of twists and turns; complex",
    "trick": "'Torture'+'ous' — Torture (यातना) देने वाला घुमावदार रास्ता।",
    "synonyms": [
      "Winding",
      "Convoluted",
      "Complex"
    ],
    "antonyms": [
      "Straight",
      "Simple",
      "Direct"
    ],
    "example": "The tortuous legal process frustrated the small investor.",
    "imageUrl": "/picture-vocab/907-tortuous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-908-trajectory",
    "sno": 908,
    "word": "Trajectory",
    "phonetic": "/ truh-JEK-tuh-ree /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "रास्ता / मार्ग",
    "englishMeaning": "The path followed by an object, or the development curve of something",
    "trick": "'Tractor' — ट्रैक्टर खेत में अपना रास्ता बनाता है।",
    "synonyms": [
      "Path",
      "Course",
      "Route"
    ],
    "antonyms": [
      "Standstill",
      "Stagnation"
    ],
    "example": "The country's growth trajectory looks highly positive.",
    "imageUrl": "/picture-vocab/908-trajectory.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-909-transient",
    "sno": 909,
    "word": "Transient",
    "phonetic": "/ TRAN-zee-uhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "क्षणिक / अस्थायी",
    "englishMeaning": "Lasting only a short time; temporary",
    "trick": "'Train'+'Saint' — ट्रेन और साधु स्टेशन पर थोड़ी देर के लिए ही रुकते हैं।",
    "synonyms": [
      "Temporary",
      "Fleeting",
      "Ephemeral"
    ],
    "antonyms": [
      "Permanent",
      "Lasting",
      "Enduring"
    ],
    "example": "The central bank believes the current spike in food prices is transient.",
    "imageUrl": "/picture-vocab/909-transient.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-910-trenchant",
    "sno": 910,
    "word": "Trenchant",
    "phonetic": "/ TREN-chuhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "तीखा / प्रभावशाली",
    "englishMeaning": "Vigorous and incisive in expression",
    "trick": "'Trench'+'Ant' — Trench (गहरा गड्ढा) खोदने वाली तीखी बात।",
    "synonyms": [
      "Incisive",
      "Cutting",
      "Forceful"
    ],
    "antonyms": [
      "Vague",
      "Weak",
      "Dull"
    ],
    "example": "The editorial offered a trenchant critique of the bank's lending policy.",
    "imageUrl": "/picture-vocab/910-trenchant.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-911-trepidation",
    "sno": 911,
    "word": "Trepidation",
    "phonetic": "/ trep-i-DAY-shuhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "घबराहट / भय",
    "englishMeaning": "A feeling of fear or agitation about something that may happen",
    "trick": "'Trip'+'Date'+'ion' — Date पर Trip करने से पहले की घबराहट।",
    "synonyms": [
      "Apprehension",
      "Anxiety",
      "Unease"
    ],
    "antonyms": [
      "Confidence",
      "Calm",
      "Assurance"
    ],
    "example": "She waited for the final exam result with trepidation.",
    "imageUrl": "/picture-vocab/911-trepidation.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-912-truculent",
    "sno": 912,
    "word": "Truculent",
    "phonetic": "/ TRUHK-yuh-luhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "झगड़ालू / लड़ाकू / उग्र",
    "englishMeaning": "Eager to argue or fight; aggressively defiant",
    "trick": "'Truck'+'Ulta' — सड़क पर ट्रक उल्टा हो गया तो ड्राइवर झगड़ा करने पर उतारू हो गया।",
    "synonyms": [
      "Aggressive",
      "Hostile",
      "Combative"
    ],
    "antonyms": [
      "Peaceful",
      "Friendly",
      "Amicable"
    ],
    "example": "His truculent attitude during negotiations ruined the business deal.",
    "imageUrl": "/picture-vocab/912-truculent.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-913-truncate",
    "sno": 913,
    "word": "Truncate",
    "phonetic": "/ TRUHNG-kayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "काटना / छोटा करना",
    "englishMeaning": "To shorten by cutting off a part",
    "trick": "'Trunk'+'Cut' — Trunk (तना) को Cut करके छोटा कर देना।",
    "synonyms": [
      "Shorten",
      "Abridge",
      "Curtail"
    ],
    "antonyms": [
      "Extend",
      "Lengthen",
      "Prolong"
    ],
    "example": "The report had to be truncated to fit within presentation time.",
    "imageUrl": "/picture-vocab/913-truncate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-914-tumultuous",
    "sno": 914,
    "word": "Tumultuous",
    "phonetic": "/ too-MUHL-choo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अशांत / उथल-पुथल भरा / कोलाहलपूर्ण",
    "englishMeaning": "Full of confusion or disorder",
    "trick": "'Tu'+'Multi' — तू-तू मैं-मैं और Multiple लोगों का शोर = उथल-पुथल।",
    "synonyms": [
      "Chaotic",
      "Turbulent",
      "Stormy"
    ],
    "antonyms": [
      "Calm",
      "Peaceful",
      "Orderly"
    ],
    "example": "The banking sector experienced a tumultuous year due to global rate hikes.",
    "imageUrl": "/picture-vocab/914-tumultuous.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-915-turgid",
    "sno": 915,
    "word": "Turgid",
    "phonetic": "/ TUR-jid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "फूला हुआ / बोझिल (भाषा)",
    "englishMeaning": "Swollen; pompous or overblown in style",
    "trick": "'Tyre'+'gid' — हवा भरकर फूला Tyre; वैसी ही फूली-भारी, बोझिल भाषा।",
    "synonyms": [
      "Swollen",
      "Pompous",
      "Inflated"
    ],
    "antonyms": [
      "Simple",
      "Concise",
      "Plain"
    ],
    "example": "The speech was so turgid that half the audience lost interest.",
    "imageUrl": "/picture-vocab/915-turgid.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-916-turpitude",
    "sno": 916,
    "word": "Turpitude",
    "phonetic": "/ TUR-pi-tood /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दुराचार / नीचता",
    "englishMeaning": "Wicked or corrupt behavior",
    "trick": "'Tur'+'Pit'+'ude' — Pit (गड्ढा) में गिराने वाला बुरा काम।",
    "synonyms": [
      "Depravity",
      "Wickedness",
      "Corruption"
    ],
    "antonyms": [
      "Virtue",
      "Morality",
      "Integrity"
    ],
    "example": "Moral turpitude is a valid ground for immediate dismissal from bank service.",
    "imageUrl": "/picture-vocab/916-turpitude.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-917-tutelage",
    "sno": 917,
    "word": "Tutelage",
    "phonetic": "/ TOOT-l-ij /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "संरक्षण / मार्गदर्शन",
    "englishMeaning": "Protection of or authority over someone; instruction",
    "trick": "'Tutor'+'Age' — Tutor की देखरेख वाली Age, यानी मार्गदर्शन और संरक्षण।",
    "synonyms": [
      "Guidance",
      "Mentorship",
      "Guardianship"
    ],
    "antonyms": [
      "Neglect",
      "Abandonment",
      "Independence"
    ],
    "example": "Under the tutelage of the senior manager, she quickly learned the ropes.",
    "imageUrl": "/picture-vocab/917-tutelage.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-918-ubiquitous",
    "sno": 918,
    "word": "Ubiquitous",
    "phonetic": "/ yoo-BIK-wi-tuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सर्वव्यापी",
    "englishMeaning": "Present everywhere at the same time",
    "trick": "'Uber' — Uber की गाड़ियां हर जगह मिलती हैं।",
    "synonyms": [
      "Omnipresent",
      "Universal",
      "Pervasive"
    ],
    "antonyms": [
      "Rare",
      "Scarce",
      "Limited"
    ],
    "example": "UPI payments have become ubiquitous in India.",
    "imageUrl": "/picture-vocab/918-ubiquitous.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-919-ucalegon",
    "sno": 919,
    "word": "Ucalegon",
    "phonetic": "/ yoo-KAL-uh-gon /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "पड़ोसी (जिसका घर जल रहा हो)",
    "englishMeaning": "A neighbor whose house is on fire",
    "trick": "'You' + 'Call' + 'Gone' — आपके पड़ोसी का घर जल गया, अब आपको बुला रहा है।",
    "synonyms": [
      "Neighbor",
      "Fire victim"
    ],
    "antonyms": [
      "Stranger",
      "Enemy"
    ],
    "example": "The ucalegon frantically knocked on the doors to warn everyone about the fire.",
    "imageUrl": "/picture-vocab/919-ucalegon.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-920-ullage",
    "sno": 920,
    "word": "Ullage",
    "phonetic": "/ UHL-ij /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "खाली जगह (बर्तन या टैंक में)",
    "englishMeaning": "The amount by which a container is empty",
    "trick": "'Hollow'+'age' — टैंक या बोतल का Hollow (खाली) हिस्सा।",
    "synonyms": [
      "Empty space",
      "Vacancy"
    ],
    "antonyms": [
      "Fullness",
      "Capacity"
    ],
    "example": "The ullage in the tank was measured before filling it with fuel.",
    "imageUrl": "/picture-vocab/920-ullage.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-921-ulterior",
    "sno": 921,
    "word": "Ulterior",
    "phonetic": "/ uhl-TEER-ee-er /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "छिपा हुआ / गुप्त उद्देश्य",
    "englishMeaning": "Existing beyond what is obvious; hidden",
    "trick": "'Ultra'+'erior' — Ultra (आगे) क्या छिपा है, वो छुपा इरादा।",
    "synonyms": [
      "Hidden",
      "Concealed",
      "Secret"
    ],
    "antonyms": [
      "Open",
      "Obvious",
      "Stated"
    ],
    "example": "He suspected that his colleague had an ulterior motive behind the help.",
    "imageUrl": "/picture-vocab/921-ulterior.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-922-umbra",
    "sno": 922,
    "word": "Umbra",
    "phonetic": "/ UHM-bruh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "छाया / गहरा अंधेरा / पूर्ण छाया",
    "englishMeaning": "The darkest part of a shadow",
    "trick": "'Umbrella' — Umbrella की छाया जैसा गहरा अंधेरा।",
    "synonyms": [
      "Shadow",
      "Shade",
      "Darkness"
    ],
    "antonyms": [
      "Light",
      "Brightness",
      "Illumination"
    ],
    "example": "The lunar eclipse showed the umbra of the earth covering the moon completely.",
    "imageUrl": "/picture-vocab/922-umbra.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-923-umbrage",
    "sno": 923,
    "word": "Umbrage",
    "phonetic": "/ UHM-brij /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "नाराज़गी / अपमान का भाव",
    "englishMeaning": "Offense or annoyance at something perceived as insulting",
    "trick": "'Umbrella'+'Rage' — किसी ने मेरा Umbrella छीना तो मुझे Rage (नाराज़गी) आ गई।",
    "synonyms": [
      "Offense",
      "Resentment",
      "Annoyance"
    ],
    "antonyms": [
      "Pleasure",
      "Delight",
      "Approval"
    ],
    "example": "She took umbrage at the manager's rude remarks during the audit.",
    "imageUrl": "/picture-vocab/923-umbrage.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-924-unabated",
    "sno": 924,
    "word": "Unabated",
    "phonetic": "/ uhn-uh-BAY-tid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "बिना रुके / लगातार / तीव्र गति से जारी",
    "englishMeaning": "Continuing without any reduction in intensity",
    "trick": "'Un'+'A-bait' (बैठ) — जो कभी बैठे/थमे नहीं, बिना रुके लगातार जारी रहे।",
    "synonyms": [
      "Uninterrupted",
      "Ceaseless",
      "Relentless"
    ],
    "antonyms": [
      "Stopped",
      "Eased",
      "Abated"
    ],
    "example": "Demand for luxury housing continued unabated despite higher interest rates.",
    "imageUrl": "/picture-vocab/924-unabated.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-925-uncanny",
    "sno": 925,
    "word": "Uncanny",
    "phonetic": "/ uhn-KAN-ee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अजीब / असाधारण",
    "englishMeaning": "Strange or mysterious in an unsettling way",
    "trick": "'Un'+'Can' — जिसे Explain न कर Can, ऐसा अजीब और रहस्यमय।",
    "synonyms": [
      "Eerie",
      "Strange",
      "Bizarre"
    ],
    "antonyms": [
      "Normal",
      "Ordinary",
      "Common"
    ],
    "example": "She has an uncanny ability to predict market trends.",
    "imageUrl": "/picture-vocab/925-uncanny.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-926-unconscionable",
    "sno": 926,
    "word": "Unconscionable",
    "phonetic": "/ uhn-KON-shuh-nuh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अविवेकपूर्ण / अनैतिक",
    "englishMeaning": "Unreasonably excessive or morally wrong",
    "trick": "'Un'+'Conscience' — जिसका कोई Conscience (ज़मीर) न हो।",
    "synonyms": [
      "Excessive",
      "Unethical",
      "Outrageous"
    ],
    "antonyms": [
      "Reasonable",
      "Fair",
      "Ethical"
    ],
    "example": "Charging 80% interest on a small loan is an unconscionable practice.",
    "imageUrl": "/picture-vocab/926-unconscionable.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-927-unctuous",
    "sno": 927,
    "word": "Unctuous",
    "phonetic": "/ UHNGK-choo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चापलूसी वाला / चिकनी-चुपड़ी बातें करने वाला",
    "englishMeaning": "Insincerely flattering; oily in manner",
    "trick": "'Uncle'+'Chai' — जो अंकल को बार-बार चाय पिलाकर मक्खन लगाए वो चापलूस है।",
    "synonyms": [
      "Sycophantic",
      "Fawning",
      "Insincere"
    ],
    "antonyms": [
      "Genuine",
      "Sincere",
      "Blunt"
    ],
    "example": "The salesman made an unctuous attempt to win the client's favor.",
    "imageUrl": "/picture-vocab/927-unctuous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-928-underpin",
    "sno": 928,
    "word": "Underpin",
    "phonetic": "/ uhn-der-PIN /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "आधार बनना / सहारा देना",
    "englishMeaning": "To support or strengthen from below",
    "trick": "'Under'+'Pin' — नीचे से Pin लगाकर किसी चीज़ को मज़बूत सहारा देना।",
    "synonyms": [
      "Support",
      "Reinforce",
      "Bolster"
    ],
    "antonyms": [
      "Undermine",
      "Weaken",
      "Destabilize"
    ],
    "example": "Strong agricultural output helps underpin the rural economy.",
    "imageUrl": "/picture-vocab/928-underpin.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-929-underwrite",
    "sno": 929,
    "word": "Underwrite",
    "phonetic": "/ UHN-der-rahyt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "गारंटी लेना / बीमा करना",
    "englishMeaning": "To guarantee financial support or insurance",
    "trick": "'Under'+'Write' — पर्ची के Under अपना नाम Write करके गारंटी देना।",
    "synonyms": [
      "Guarantee",
      "Insure",
      "Finance"
    ],
    "antonyms": [
      "Refuse",
      "Reject",
      "Deny"
    ],
    "example": "The bank agreed to underwrite the new bond issue.",
    "imageUrl": "/picture-vocab/929-underwrite.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-930-undulate",
    "sno": 930,
    "word": "Undulate",
    "phonetic": "/ UHN-juh-layt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "लहराना / ऊपर-नीचे होना",
    "englishMeaning": "To move in a wave-like pattern",
    "trick": "'उड़ेल'+'ate' — पानी उड़ेलो तो लहरें ऊपर-नीचे लहराती हैं।",
    "synonyms": [
      "Wave",
      "Ripple",
      "Sway"
    ],
    "antonyms": [
      "Freeze",
      "Flatten"
    ],
    "example": "The price of gold undulated throughout the trading day.",
    "imageUrl": "/picture-vocab/930-undulate.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-931-unequivocal",
    "sno": 931,
    "word": "Unequivocal",
    "phonetic": "/ uhn-i-KWIV-uh-kuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "स्पष्ट / बिना किसी शंका वाला",
    "englishMeaning": "Leaving no doubt; completely clear",
    "trick": "'Un'+'Equi' (बराबर) +'Vocal' (आवाज़) — दो आवाज़ें नहीं, बस एक साफ़ आवाज़।",
    "synonyms": [
      "Unambiguous",
      "Clear",
      "Definite"
    ],
    "antonyms": [
      "Ambiguous",
      "Vague",
      "Uncertain"
    ],
    "example": "The court's ruling was unequivocal: the merger was illegal.",
    "imageUrl": "/picture-vocab/931-unequivocal.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-932-ungainly",
    "sno": 932,
    "word": "Ungainly",
    "phonetic": "/ uhn-GAYN-lee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भद्दा / बेढंगा",
    "englishMeaning": "Awkward and clumsy in appearance or movement",
    "trick": "'Un'+'गैंडा' — गैंडे की तरह भद्दा और बेढंगा चलना।",
    "synonyms": [
      "Clumsy",
      "Awkward",
      "Graceless"
    ],
    "antonyms": [
      "Graceful",
      "Elegant",
      "Poised"
    ],
    "example": "His ungainly walk drew amused glances in the formal hall.",
    "imageUrl": "/picture-vocab/932-ungainly.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-933-unison",
    "sno": 933,
    "word": "Unison",
    "phonetic": "/ YOO-nuh-suhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "एक साथ / सामंजस्य",
    "englishMeaning": "Simultaneous action or singing together",
    "trick": "'Union' — Union बनकर सबने साथ में गाया।",
    "synonyms": [
      "Harmony",
      "Accord",
      "Agreement"
    ],
    "antonyms": [
      "Discord",
      "Chaos",
      "Dissonance"
    ],
    "example": "The staff spoke in unison against the sudden policy change.",
    "imageUrl": "/picture-vocab/933-unison.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-934-unmitigated",
    "sno": 934,
    "word": "Unmitigated",
    "phonetic": "/ uhn-MIT-i-gay-tid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पूर्ण / बिना कमी का",
    "englishMeaning": "Absolute; not lessened in any way",
    "trick": "'Un'+'मिटा'+'gated' — जो ज़रा भी मिटा न हो, पूरा का पूरा।",
    "synonyms": [
      "Absolute",
      "Utter",
      "Complete"
    ],
    "antonyms": [
      "Partial",
      "Mitigated",
      "Moderate"
    ],
    "example": "The launch was an unmitigated disaster from start to finish.",
    "imageUrl": "/picture-vocab/934-unmitigated.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-935-unprecedented",
    "sno": 935,
    "word": "Unprecedented",
    "phonetic": "/ uhn-PRES-i-den-tid /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अभूतपूर्व",
    "englishMeaning": "Never done or seen before",
    "trick": "'Un'+'President' — ऐसा President पहले कभी नहीं बना।",
    "synonyms": [
      "Unparalleled",
      "Novel",
      "Unheard-of"
    ],
    "antonyms": [
      "Common",
      "Routine",
      "Familiar"
    ],
    "example": "The central bank took unprecedented measures to save the economy.",
    "imageUrl": "/picture-vocab/935-unprecedented.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-936-untenable",
    "sno": 936,
    "word": "Untenable",
    "phonetic": "/ uhn-TEN-uh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "असमर्थनीय / जो टिक न सके / तर्कहीन",
    "englishMeaning": "Not able to be maintained or defended",
    "trick": "'Un'+'Tenant' — जिस घर में Tenant (किराएदार) ही न टिके वो घर अनुपयोगी और असमर्थनीय है।",
    "synonyms": [
      "Indefensible",
      "Unjustifiable",
      "Unsustainable"
    ],
    "antonyms": [
      "Defensible",
      "Sustainable",
      "Justifiable"
    ],
    "example": "Continuing with the old software system became technically untenable.",
    "imageUrl": "/picture-vocab/936-untenable.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-937-unwieldy",
    "sno": 937,
    "word": "Unwieldy",
    "phonetic": "/ uhn-WEEL-dee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भारी / संभालने में मुश्किल",
    "englishMeaning": "Difficult to move or manage because of size or shape",
    "trick": "'Un'+'Wield' — Wield (चलाना) मुश्किल हो जिसे।",
    "synonyms": [
      "Cumbersome",
      "Clumsy",
      "Bulky"
    ],
    "antonyms": [
      "Manageable",
      "Handy",
      "Portable"
    ],
    "example": "The unwieldy legacy software slowed down every banking transaction.",
    "imageUrl": "/picture-vocab/937-unwieldy.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-938-upbraid",
    "sno": 938,
    "word": "Upbraid",
    "phonetic": "/ uhp-BRAYD /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "कड़ी डांट लगाना",
    "englishMeaning": "To scold or criticize severely",
    "trick": "'Up'+'Braid' — Up (ऊपर) से Braid (बाल खींचकर) डांटना।",
    "synonyms": [
      "Reprimand",
      "Rebuke",
      "Censure"
    ],
    "antonyms": [
      "Praise",
      "Applaud",
      "Compliment"
    ],
    "example": "The auditor upbraided the clerk for repeatedly making the same error.",
    "imageUrl": "/picture-vocab/938-upbraid.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-939-urbane",
    "sno": 939,
    "word": "Urbane",
    "phonetic": "/ ur-BAYN /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सभ्य / शिष्ट",
    "englishMeaning": "Suave and sophisticated in manner",
    "trick": "'Urban' — Urban शहर के लोग ज़्यादा सभ्य और शिष्ट होते हैं।",
    "synonyms": [
      "Sophisticated",
      "Suave",
      "Polished"
    ],
    "antonyms": [
      "Rustic",
      "Rude",
      "Unrefined"
    ],
    "example": "The urbane diplomat handled the tense situation with grace.",
    "imageUrl": "/picture-vocab/939-urbane.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-940-utopia",
    "sno": 940,
    "word": "Utopia",
    "phonetic": "/ yoo-TOH-pee-uh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "आदर्श लोक / काल्पनिक स्वर्ग",
    "englishMeaning": "An imagined place or state of things in which everything is perfect",
    "trick": "'U' + 'Top' + 'ia' — जहाँ सब कुछ Top (सर्वश्रेष्ठ) और आदर्श हो।",
    "synonyms": [
      "Paradise",
      "Heaven",
      "Eden"
    ],
    "antonyms": [
      "Dystopia",
      "Hell",
      "Chaos"
    ],
    "example": "The idea of a cashless economy is a utopia for some but a nightmare for others.",
    "imageUrl": "/picture-vocab/940-utopia.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-941-vacillate",
    "sno": 941,
    "word": "Vacillate",
    "phonetic": "/ VAS-uh-layt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "डोलना / दुविधा में रहना",
    "englishMeaning": "To keep changing one's mind",
    "trick": "'Vaccine'+'late' — Vaccine लगवाऊँ या नहीं, सोचते-सोचते Late हो गया।",
    "synonyms": [
      "Waver",
      "Hesitate",
      "Fluctuate"
    ],
    "antonyms": [
      "Decide",
      "Commit",
      "Resolve"
    ],
    "example": "The government continues to vacillate on the much-needed tax reforms.",
    "imageUrl": "/picture-vocab/941-vacillate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-942-vacuous",
    "sno": 942,
    "word": "Vacuous",
    "phonetic": "/ VAK-yoo-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "खाली / बुद्धिहीन / अर्थहीन",
    "englishMeaning": "Showing no thought or intelligence; empty",
    "trick": "'Vacuum' — जिसका दिमाग वैक्यूम की तरह बिल्कुल खाली और विचारहीन हो।",
    "synonyms": [
      "Empty",
      "Blank",
      "Mindless"
    ],
    "antonyms": [
      "Thoughtful",
      "Intelligent",
      "Meaningful"
    ],
    "example": "He gave a vacuous smile when asked about the complex balance sheet.",
    "imageUrl": "/picture-vocab/942-vacuous.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-943-vagary",
    "sno": 943,
    "word": "Vagary",
    "phonetic": "/ VAY-guh-ree /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "मनमौजी बदलाव / अनिश्चितता",
    "englishMeaning": "An unexpected and inexplicable change",
    "trick": "'Vague'+'ary' — Vague (अस्पष्ट) होकर कभी यह कभी वह।",
    "synonyms": [
      "Caprice",
      "Whim",
      "Fluctuation"
    ],
    "antonyms": [
      "Consistency",
      "Stability",
      "Constancy"
    ],
    "example": "The vagaries of the monsoon make agricultural lending risky.",
    "imageUrl": "/picture-vocab/943-vagary.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-944-vagrant",
    "sno": 944,
    "word": "Vagrant",
    "phonetic": "/ VAY-gruhnt /",
    "partOfSpeech": "Noun/Adjective",
    "hindiMeaning": "बंजारा / भटकने वाला",
    "englishMeaning": "A person without a settled home or job",
    "trick": "'वेग'+'No Rent' — Rent का घर नहीं, वेग से इधर-उधर घूमता बंजारा।",
    "synonyms": [
      "Wanderer",
      "Tramp",
      "Nomad"
    ],
    "antonyms": [
      "Settler",
      "Resident",
      "Dweller"
    ],
    "example": "The vagrant was questioned by the bank's security for loitering near the ATM.",
    "imageUrl": "/picture-vocab/944-vagrant.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-945-vapid",
    "sno": 945,
    "word": "Vapid",
    "phonetic": "/ VAP-id /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "नीरस / बेस्वाद / उबाऊ",
    "englishMeaning": "Lacking flavor, interest, or liveliness",
    "trick": "'Vapas'+'Idli' — इडली इतनी बेस्वाद थी कि हमने दुकानदार को वापस कर दी।",
    "synonyms": [
      "Bland",
      "Dull",
      "Insipid"
    ],
    "antonyms": [
      "Lively",
      "Interesting",
      "Flavorful"
    ],
    "example": "The presentation was so vapid that half the board members fell asleep.",
    "imageUrl": "/picture-vocab/945-vapid.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-946-vaticinate",
    "sno": 946,
    "word": "Vaticinate",
    "phonetic": "/ vuh-TIS-uh-nayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "भविष्यवाणी करना",
    "englishMeaning": "To prophesy or predict",
    "trick": "'Vati' (वाणी) + 'cinate' — आगे की बात बताना, यानी भविष्य-वाणी करना।",
    "synonyms": [
      "Prophesy",
      "Predict",
      "Foresee"
    ],
    "antonyms": [
      "Ignore",
      "Doubt"
    ],
    "example": "The economists vaticinated a recession if the inflation wasn't controlled.",
    "imageUrl": "/picture-vocab/946-vaticinate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-947-vehement",
    "sno": 947,
    "word": "Vehement",
    "phonetic": "/ VEE-uh-muhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "तीव्र / उग्र भावना",
    "englishMeaning": "Showing strong, forceful feeling",
    "trick": "'वही'+'मेंट' — \"वही मैं कह रहा हूँ\" — ज़ोर देकर, तीव्र भावना से बोलना।",
    "synonyms": [
      "Fierce",
      "Intense",
      "Passionate"
    ],
    "antonyms": [
      "Mild",
      "Gentle",
      "Apathetic"
    ],
    "example": "She made a vehement denial of all the allegations against her.",
    "imageUrl": "/picture-vocab/947-vehement.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-948-velleity",
    "sno": 948,
    "word": "Velleity",
    "phonetic": "/ vuh-LEE-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "हल्की इच्छा / कमज़ोर मनोरथ",
    "englishMeaning": "A wish or inclination not strong enough to lead to action",
    "trick": "'Vella' (निठल्ला) — वेल्ला आदमी की बस हल्की-सी इच्छा, Action ज़ीरो।",
    "synonyms": [
      "Whim",
      "Inclination",
      "Fancy"
    ],
    "antonyms": [
      "Determination",
      "Commitment",
      "Resolve"
    ],
    "example": "His velleity to start a business never turned into actual action.",
    "imageUrl": "/picture-vocab/948-velleity.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-949-venal",
    "sno": 949,
    "word": "Venal",
    "phonetic": "/ VEE-nuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "भ्रष्ट / रिश्वतखोर",
    "englishMeaning": "Open to bribery; corruptible",
    "trick": "'Vend' (बेचना, जैसे Vending Machine) — जो पैसे लेकर अपना ईमान बेच दे।",
    "synonyms": [
      "Corrupt",
      "Bribable",
      "Dishonest"
    ],
    "antonyms": [
      "Honest",
      "Incorruptible",
      "Upright"
    ],
    "example": "Venal officials often leak confidential tender information for money.",
    "imageUrl": "/picture-vocab/949-venal.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-950-vendetta",
    "sno": 950,
    "word": "Vendetta",
    "phonetic": "/ ven-DET-uh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "लंबी दुश्मनी / बदले की भावना",
    "englishMeaning": "A prolonged bitter feud or campaign of revenge",
    "trick": "'बैर'+'देता' — पीढ़ियों तक बैर देता रहे, यानी लंबी दुश्मनी।",
    "synonyms": [
      "Feud",
      "Revenge",
      "Blood feud"
    ],
    "antonyms": [
      "Forgiveness",
      "Reconciliation",
      "Truce"
    ],
    "example": "The family vendetta continued for three generations over a business dispute.",
    "imageUrl": "/picture-vocab/950-vendetta.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-951-venerable",
    "sno": 951,
    "word": "Venerable",
    "phonetic": "/ VEN-er-uh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "श्रद्धेय / आदरणीय",
    "englishMeaning": "Commanding respect due to age or character",
    "trick": "'वंदे'+'able' — वंदना करने लायक = आदरणीय।",
    "synonyms": [
      "Revered",
      "Honorable",
      "Esteemed"
    ],
    "antonyms": [
      "Disreputable",
      "Despised",
      "Disgraceful"
    ],
    "example": "The venerable chairman was invited to inaugurate the new branch.",
    "imageUrl": "/picture-vocab/951-venerable.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-952-venerate",
    "sno": 952,
    "word": "Venerate",
    "phonetic": "/ VEN-uh-rayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "सम्मान करना / पूजना",
    "englishMeaning": "To regard with great respect",
    "trick": "'वंदे'+'rate' — वंदे मातरम् की तरह वंदना करना।",
    "synonyms": [
      "Revere",
      "Honor",
      "Worship"
    ],
    "antonyms": [
      "Despise",
      "Disrespect",
      "Scorn"
    ],
    "example": "Indians venerate their elders and teachers with deep devotion.",
    "imageUrl": "/picture-vocab/952-venerate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-953-verbose",
    "sno": 953,
    "word": "Verbose",
    "phonetic": "/ ver-BOHS /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शब्दों से भरा हुआ / वाचाल",
    "englishMeaning": "Using more words than necessary",
    "trick": "'Verbs'+'Bojh' — अपनी बात में ज़रूरत से ज्यादा Verbs (शब्दों) का बोझ डाल देना।",
    "synonyms": [
      "Wordy",
      "Long-winded",
      "Prolix"
    ],
    "antonyms": [
      "Concise",
      "Brief",
      "Succinct"
    ],
    "example": "Legal contracts are often too verbose for common people to understand.",
    "imageUrl": "/picture-vocab/953-verbose.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-954-verdant",
    "sno": 954,
    "word": "Verdant",
    "phonetic": "/ VUR-dnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "हरा-भरा",
    "englishMeaning": "Green with lush vegetation",
    "trick": "'Vardaan' (वरदान) — हरियाली प्रकृति का वरदान।",
    "synonyms": [
      "Lush",
      "Green",
      "Grassy"
    ],
    "antonyms": [
      "Barren",
      "Dry"
    ],
    "example": "The verdant hills around the village attract many tourists every year.",
    "imageUrl": "/picture-vocab/954-verdant.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-955-verisimilitude",
    "sno": 955,
    "word": "Verisimilitude",
    "phonetic": "/ ver-uh-si-MIL-i-tood /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "सत्याभास / सच जैसा लगना",
    "englishMeaning": "The appearance of being true or real",
    "trick": "'Very' + 'Similar' + 'Attitude' — जो दिखने और लगने में सच्चाई जैसा (Similar to reality) हो।",
    "synonyms": [
      "Realism",
      "Authenticity",
      "Plausibility"
    ],
    "antonyms": [
      "Implausibility",
      "Falsehood"
    ],
    "example": "The novel's verisimilitude made it hard to believe it was a work of fiction.",
    "imageUrl": "/picture-vocab/955-verisimilitude.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-956-vernacular",
    "sno": 956,
    "word": "Vernacular",
    "phonetic": "/ ver-NAK-yuh-ler /",
    "partOfSpeech": "Noun/Adjective",
    "hindiMeaning": "स्थानीय भाषा / देसी भाषा",
    "englishMeaning": "The language or dialect spoken by ordinary people in a particular region",
    "trick": "'Very'+'Local'+'ar' — बहुत Local (स्थानीय) बोली, यानी देसी भाषा।",
    "synonyms": [
      "Dialect",
      "Slang",
      "Local tongue"
    ],
    "antonyms": [
      "Formal language",
      "Standard",
      "Literary"
    ],
    "example": "The bank printed its brochures in the vernacular to reach rural customers.",
    "imageUrl": "/picture-vocab/956-vernacular.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-957-vestige",
    "sno": 957,
    "word": "Vestige",
    "phonetic": "/ VES-tij /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अवशेष / निशान",
    "englishMeaning": "A small remaining trace of something",
    "trick": "'Vest'+'Age' — पुराने Age के Vest (कपड़े) का बचा निशान।",
    "synonyms": [
      "Trace",
      "Remnant",
      "Relic"
    ],
    "antonyms": [
      "Whole",
      "Entirety",
      "Complete"
    ],
    "example": "The old currency notes are now just vestiges of a bygone era.",
    "imageUrl": "/picture-vocab/957-vestige.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-958-vex",
    "sno": 958,
    "word": "Vex",
    "phonetic": "/ VEKS /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "परेशान करना / तंग करना / चिढ़ाना",
    "englishMeaning": "To annoy or worry someone",
    "trick": "'Vicks' — जब सर्दी-जुकाम बहुत परेशान करे तब विक्स लगानी पड़ती है।",
    "synonyms": [
      "Annoy",
      "Irritate",
      "Bother"
    ],
    "antonyms": [
      "Soothe",
      "Comfort",
      "Please"
    ],
    "example": "Frequent server crashes continue to vex online banking customers.",
    "imageUrl": "/picture-vocab/958-vex.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-959-vexatious",
    "sno": 959,
    "word": "Vexatious",
    "phonetic": "/ vek-SAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "परेशान करने वाला / झमेलेवाला",
    "englishMeaning": "Causing annoyance or worry",
    "trick": "'Vex' (परेशान) + 'atious' — परेशान करने वाला मुकदमा।",
    "synonyms": [
      "Annoying",
      "Troublesome",
      "Bothersome"
    ],
    "antonyms": [
      "Pleasant",
      "Comforting",
      "Helpful"
    ],
    "example": "The vexatious litigation dragged on for years without resolution.",
    "imageUrl": "/picture-vocab/959-vexatious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-960-vigilant",
    "sno": 960,
    "word": "Vigilant",
    "phonetic": "/ VIJ-uh-luhnt /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "सतर्क / चौकस / सावधान",
    "englishMeaning": "Keenly watchful to detect danger",
    "trick": "'Vigilance' — बैंक का विजिलेंस ऑफिसर हर फ्रॉड पकड़ने के लिए सतर्क रहता है।",
    "synonyms": [
      "Alert",
      "Watchful",
      "Attentive"
    ],
    "antonyms": [
      "Careless",
      "Negligent",
      "Inattentive"
    ],
    "example": "Customers must remain vigilant against phishing emails and fake links.",
    "imageUrl": "/picture-vocab/960-vigilant.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-961-vilify",
    "sno": 961,
    "word": "Vilify",
    "phonetic": "/ VIL-uh-fahy /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "बदनाम करना / कलंक लगाना",
    "englishMeaning": "To speak or write about someone in an abusively disparaging way",
    "trick": "'Villain' — किसी भले आदमी को समाज के सामने Villain बनाकर पेश करना।",
    "synonyms": [
      "Defame",
      "Slander",
      "Malign"
    ],
    "antonyms": [
      "Praise",
      "Honor",
      "Glorify"
    ],
    "example": "Rival companies tried to vilify the startup's reputation on social media.",
    "imageUrl": "/picture-vocab/961-vilify.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-962-vindicate",
    "sno": 962,
    "word": "Vindicate",
    "phonetic": "/ VIN-di-kayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "सही साबित करना / दोषमुक्त करना",
    "englishMeaning": "To clear of blame or prove to be right",
    "trick": "'Win'+'Dictate' — कोर्ट में केस Win करके खुद को बेकसूर साबित करना।",
    "synonyms": [
      "Justify",
      "Absolve",
      "Exonerate"
    ],
    "antonyms": [
      "Accuse",
      "Blame",
      "Convict"
    ],
    "example": "The strong quarterly profits helped vindicate the CEO's risky strategy.",
    "imageUrl": "/picture-vocab/962-vindicate.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-963-vindictive",
    "sno": 963,
    "word": "Vindictive",
    "phonetic": "/ vin-DIK-tiv /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "प्रतिशोधी / बदला लेने वाला",
    "englishMeaning": "Having a strong desire for revenge",
    "trick": "'बिन'+'दिखे' — बिना दिखे छुपकर बदला लेने वाला। (Vindicate = केस Win करना)",
    "synonyms": [
      "Vengeful",
      "Spiteful",
      "Revengeful"
    ],
    "antonyms": [
      "Forgiving",
      "Merciful",
      "Magnanimous"
    ],
    "example": "The vindictive supervisor blocked his rival's promotion.",
    "imageUrl": "/picture-vocab/963-vindictive.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-964-virtuoso",
    "sno": 964,
    "word": "Virtuoso",
    "phonetic": "/ vur-choo-OH-soh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "माहिर कलाकार / उस्ताद",
    "englishMeaning": "A person highly skilled in a particular art",
    "trick": "'Virtue' — जिसके अंदर किसी कला का सर्वोच्च गुण हो वो उस्ताद कलाकार है।",
    "synonyms": [
      "Master",
      "Expert",
      "Maestro"
    ],
    "antonyms": [
      "Amateur",
      "Novice",
      "Beginner"
    ],
    "example": "He is considered a virtuoso in managing distressed financial assets.",
    "imageUrl": "/picture-vocab/964-virtuoso.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-965-viscous",
    "sno": 965,
    "word": "Viscous",
    "phonetic": "/ VIS-kuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चिपचिपा / गाढ़ा",
    "englishMeaning": "Thick and sticky in consistency",
    "trick": "'Bees'+'Cup' — Bees के Cup में गाढ़ा-चिपचिपा शहद।",
    "synonyms": [
      "Thick",
      "Sticky",
      "Gooey"
    ],
    "antonyms": [
      "Thin",
      "Runny",
      "Watery"
    ],
    "example": "The viscous liquid was difficult to pour from the narrow bottle.",
    "imageUrl": "/picture-vocab/965-viscous.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-966-vitiate",
    "sno": 966,
    "word": "Vitiate",
    "phonetic": "/ VISH-ee-ayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "दूषित करना / बिगाड़ना",
    "englishMeaning": "To spoil or impair the quality of",
    "trick": "'Virus'+'Ate' — Virus ने खाकर सब दूषित कर दिया।",
    "synonyms": [
      "Spoil",
      "Corrupt",
      "Impair"
    ],
    "antonyms": [
      "Purify",
      "Cleanse",
      "Improve"
    ],
    "example": "Political interference can vitiate the independence of the central bank.",
    "imageUrl": "/picture-vocab/966-vitiate.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-967-vitriolic",
    "sno": 967,
    "word": "Vitriolic",
    "phonetic": "/ vi-tree-OL-ik /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "कड़वा / कटु / ज़हरीला",
    "englishMeaning": "Filled with bitter criticism or malice",
    "trick": "'Bheetar'+'Oli' — जिसके भीतर ज़हर भरा हो और गोली जैसी कड़वी बातें बोले।",
    "synonyms": [
      "Caustic",
      "Bitter",
      "Scathing"
    ],
    "antonyms": [
      "Kind",
      "Gentle",
      "Praising"
    ],
    "example": "The newspaper published a vitriolic attack on the central bank's policies.",
    "imageUrl": "/picture-vocab/967-vitriolic.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-968-vituperate",
    "sno": 968,
    "word": "Vituperate",
    "phonetic": "/ vahy-TOO-puh-rayt /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "गाली देना / कड़ी निंदा करना",
    "englishMeaning": "To blame or insult harshly in abusive language",
    "trick": "'Bitter'+'Pirate' — कड़वा Pirate सबको गालियाँ देता है।",
    "synonyms": [
      "Berate",
      "Revile",
      "Condemn"
    ],
    "antonyms": [
      "Praise",
      "Extol",
      "Compliment"
    ],
    "example": "The angry shareholder vituperated against the board for its failures.",
    "imageUrl": "/picture-vocab/968-vituperate.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-969-vivacious",
    "sno": 969,
    "word": "Vivacious",
    "phonetic": "/ vi-VAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "ज़िंदादिल / फुर्तीला",
    "englishMeaning": "Attractively lively and animated",
    "trick": "'Viva'+'cious' — Viva (ज़िंदा) और जोश से भरा।",
    "synonyms": [
      "Lively",
      "Spirited",
      "Animated"
    ],
    "antonyms": [
      "Dull",
      "Lifeless",
      "Listless"
    ],
    "example": "Her vivacious personality lit up the entire office.",
    "imageUrl": "/picture-vocab/969-vivacious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-970-vociferous",
    "sno": 970,
    "word": "Vociferous",
    "phonetic": "/ voh-SIF-er-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मुखर / ज़ोरदार आवाज़ वाला",
    "englishMeaning": "Expressing opinions loudly and forcefully",
    "trick": "'Voice'+'ferous' — Voice को ज़ोरदार तरीके से बाहर निकालना।",
    "synonyms": [
      "Loud",
      "Vocal",
      "Outspoken"
    ],
    "antonyms": [
      "Silent",
      "Quiet",
      "Subdued"
    ],
    "example": "The vociferous minority can sometimes dominate the boardroom discussion.",
    "imageUrl": "/picture-vocab/970-vociferous.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-971-volatile",
    "sno": 971,
    "word": "Volatile",
    "phonetic": "/ VOL-uh-tl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अस्थिर",
    "englishMeaning": "Likely to change rapidly and unpredictably",
    "trick": "'OLA'+'Tile' — OLA कैब के रेट्स हमेशा बदलते रहते हैं।",
    "synonyms": [
      "Unstable",
      "Erratic",
      "Fickle"
    ],
    "antonyms": [
      "Stable",
      "Steady",
      "Constant"
    ],
    "example": "The cryptocurrency market is highly volatile right now.",
    "imageUrl": "/picture-vocab/971-volatile.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-972-volatility",
    "sno": 972,
    "word": "Volatility",
    "phonetic": "/ vol-uh-TIL-i-tee /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "अस्थिरता / उतार-चढ़ाव",
    "englishMeaning": "The quality of changing rapidly and unpredictably",
    "trick": "'Volt'+'Ability' — बिजली के Volt की तरह कभी ऊपर कभी नीचे होना।",
    "synonyms": [
      "Instability",
      "Fluctuation",
      "Erraticness"
    ],
    "antonyms": [
      "Stability",
      "Steadiness",
      "Consistency"
    ],
    "example": "Investors should prepare for currency volatility during global trade disputes.",
    "imageUrl": "/picture-vocab/972-volatility.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-973-volition",
    "sno": 973,
    "word": "Volition",
    "phonetic": "/ voh-LISH-uhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "इच्छा / स्वेच्छा",
    "englishMeaning": "The power to make one's own choices",
    "trick": "'Voluntary' जैसा — अपनी मर्जी से खुद चुनना, यानी स्वेच्छा।",
    "synonyms": [
      "Will",
      "Choice",
      "Free will"
    ],
    "antonyms": [
      "Coercion",
      "Compulsion",
      "Force"
    ],
    "example": "She left the corporate job of her own volition to start an NGO.",
    "imageUrl": "/picture-vocab/973-volition.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-974-voracious",
    "sno": 974,
    "word": "Voracious",
    "phonetic": "/ vaw-RAY-shuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "लालची / पेटू / अत्यंत उत्सुक",
    "englishMeaning": "Having a huge appetite or eagerness",
    "trick": "'Woh'+'Rakshas' — वो राक्षस की तरह भूखा है हर चीज़ लालची होकर निगल जाता है।",
    "synonyms": [
      "Insatiable",
      "Greedy",
      "Eager"
    ],
    "antonyms": [
      "Satisfied",
      "Content",
      "Indifferent"
    ],
    "example": "Successful officers are often voracious readers of financial newspapers.",
    "imageUrl": "/picture-vocab/974-voracious.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-975-vulnerable",
    "sno": 975,
    "word": "Vulnerable",
    "phonetic": "/ VUHL-ner-uh-buhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "असुरक्षित / कमज़ोर",
    "englishMeaning": "Exposed to the possibility of being attacked or harmed",
    "trick": "'Vul' + 'Near' + 'Able' — जिसके Near (पास) कोई भी Able (समर्थ) दुश्मन आसानी से हमला कर सके।",
    "synonyms": [
      "Exposed",
      "Susceptible",
      "Defenseless"
    ],
    "antonyms": [
      "Protected",
      "Secure",
      "Invulnerable"
    ],
    "example": "Old software systems make the bank vulnerable to cyber attacks.",
    "imageUrl": "/picture-vocab/975-vulnerable.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-976-vulpine",
    "sno": 976,
    "word": "Vulpine",
    "phonetic": "/ VUHL-pahyn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "चालाक / लोमड़ी जैसा",
    "englishMeaning": "Cunning or crafty like a fox",
    "trick": "'Fool'+'pine' — सबको Fool बनाने वाली लोमड़ी।",
    "synonyms": [
      "Cunning",
      "Crafty",
      "Sly"
    ],
    "antonyms": [
      "Honest",
      "Naive",
      "Guileless"
    ],
    "example": "His vulpine smile hinted that he knew far more than he was letting on.",
    "imageUrl": "/picture-vocab/976-vulpine.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-977-waggish",
    "sno": 977,
    "word": "Waggish",
    "phonetic": "/ WAG-ish /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "शरारती / मज़ाकिया",
    "englishMeaning": "Humorous in a playful or mischievous way",
    "trick": "'Wag'+'gish' — कुत्ते की पूँछ Wag करती तरह शरारती।",
    "synonyms": [
      "Playful",
      "Mischievous",
      "Witty"
    ],
    "antonyms": [
      "Serious",
      "Somber",
      "Solemn"
    ],
    "example": "His waggish remarks lightened the tense meeting.",
    "imageUrl": "/picture-vocab/977-waggish.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-978-walloon",
    "sno": 978,
    "word": "Walloon",
    "phonetic": "/ wah-LOON /",
    "partOfSpeech": "Noun/Adjective",
    "hindiMeaning": "बेल्जियम की फ्रेंच भाषी जनता",
    "englishMeaning": "A French-speaking people in Belgium",
    "trick": "'Walloon' = 'वालों' — बेल्जियम वालों में French बोलने वाले लोग।",
    "synonyms": [
      "Belgian French"
    ],
    "antonyms": [
      "Flemish",
      "Dutch"
    ],
    "example": "The Walloon region of Belgium is known for its beautiful castles.",
    "imageUrl": "/picture-vocab/978-walloon.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-979-wanderlust",
    "sno": 979,
    "word": "Wanderlust",
    "phonetic": "/ WON-der-luhst /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "घूमने की तीव्र इच्छा",
    "englishMeaning": "A strong desire to travel",
    "trick": "'Wander' (घूमना) + 'Lust' (तीव्र इच्छा) — घूमने की ज़बरदस्त इच्छा।",
    "synonyms": [
      "Travel bug",
      "Wanderliness"
    ],
    "antonyms": [
      "Homebody",
      "Settledness",
      "Stability"
    ],
    "example": "The bank's new travel loan targets young people with wanderlust.",
    "imageUrl": "/picture-vocab/979-wanderlust.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-980-wane",
    "sno": 980,
    "word": "Wane",
    "phonetic": "/ WAYN /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "घटना / कम होना / क्षीण होना",
    "englishMeaning": "To decrease gradually in size or intensity",
    "trick": "'Vanish' — चाँद धीरे-धीरे घटकर Vanish होने लगता है, यानी कम होना।",
    "synonyms": [
      "Decline",
      "Diminish",
      "Fade"
    ],
    "antonyms": [
      "Wax",
      "Grow",
      "Increase"
    ],
    "example": "Consumer enthusiasm for the product began to wane after a few months.",
    "imageUrl": "/picture-vocab/980-wane.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-981-wanton",
    "sno": 981,
    "word": "Wanton",
    "phonetic": "/ WON-tn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "अकारण / बेतुका / अनैतिक",
    "englishMeaning": "Done deliberately without reason; reckless",
    "trick": "'Want'+'On' — जो Want (इच्छा) के On होने पर बिना सोचे बुरा काम करे।",
    "synonyms": [
      "Reckless",
      "Deliberate",
      "Gratuitous"
    ],
    "antonyms": [
      "Justified",
      "Reasoned",
      "Careful"
    ],
    "example": "The report criticized the wanton destruction of public property.",
    "imageUrl": "/picture-vocab/981-wanton.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-982-weltanschauung",
    "sno": 982,
    "word": "Weltanschauung",
    "phonetic": "/ VELT-ahn-shou-oong /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "विश्व-दृष्टि / नज़रिया",
    "englishMeaning": "A comprehensive worldview",
    "trick": "'Welt' (World) + 'Anschau' (आँख से सोच) — दुनिया को देखने-सोचने का नज़रिया।",
    "synonyms": [
      "Worldview",
      "Perspective",
      "Philosophy"
    ],
    "antonyms": [
      "Narrow view",
      "Tunnel vision",
      "Confusion"
    ],
    "example": "The bank's weltanschauung shifted toward digital-first banking.",
    "imageUrl": "/picture-vocab/982-weltanschauung.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-983-welter",
    "sno": 983,
    "word": "Welter",
    "phonetic": "/ WEL-ter /",
    "partOfSpeech": "Noun/Verb",
    "hindiMeaning": "उलझन / खलबली / भारी अव्यवस्था",
    "englishMeaning": "A state of confusion or disorder",
    "trick": "'Well'+'ter' — Well (कुएं) में गिरकर उलझ जाना।",
    "synonyms": [
      "Confusion",
      "Turmoil",
      "Chaos"
    ],
    "antonyms": [
      "Order",
      "Calm",
      "Clarity"
    ],
    "example": "A welter of conflicting reports confused the investors.",
    "imageUrl": "/picture-vocab/983-welter.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-984-whet",
    "sno": 984,
    "word": "Whet",
    "phonetic": "/ WET /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "धार तेज़ करना / उत्तेजित करना",
    "englishMeaning": "To sharpen or stimulate",
    "trick": "'Wet' — चाकू को Wet करके और धारदार बनाना।",
    "synonyms": [
      "Sharpen",
      "Stimulate",
      "Arouse"
    ],
    "antonyms": [
      "Blunt",
      "Dull",
      "Discourage"
    ],
    "example": "A good appetizer can whet your appetite for the main course.",
    "imageUrl": "/picture-vocab/984-whet.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-985-whimsical",
    "sno": 985,
    "word": "Whimsical",
    "phonetic": "/ WIM-zi-kuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मनमौजी / अजीबोगरीब",
    "englishMeaning": "Playfully quaint or fanciful",
    "trick": "'वहम'+'Musical' — वहम पर चलने वाला मनमौजी, कभी कुछ कभी कुछ।",
    "synonyms": [
      "Fanciful",
      "Quirky",
      "Capricious"
    ],
    "antonyms": [
      "Serious",
      "Predictable",
      "Ordinary"
    ],
    "example": "The whimsical design of the bank's mascot charmed the children.",
    "imageUrl": "/picture-vocab/985-whimsical.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-986-wield",
    "sno": 986,
    "word": "Wield",
    "phonetic": "/ WEELD /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "अधिकार या शक्ति का प्रयोग करना / चलाना",
    "englishMeaning": "To hold and use power or influence",
    "trick": "'Wheel' — जिसके हाथ में Wheel (स्टीयरिंग), ताकत भी उसी के हाथ।",
    "synonyms": [
      "Exercise",
      "Exert",
      "Employ"
    ],
    "antonyms": [
      "Surrender",
      "Relinquish",
      "Yield"
    ],
    "example": "The RBI wields enormous influence over the country's monetary policy.",
    "imageUrl": "/picture-vocab/986-wield.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-987-winsome",
    "sno": 987,
    "word": "Winsome",
    "phonetic": "/ WIN-suhm /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "आकर्षक / मनोहर / दिलकश",
    "englishMeaning": "Charming and attractive in a childlike way",
    "trick": "'Win'+'Some' — जो अपनी मासूम मुस्कान से सबका दिल Win कर ले वो आकर्षक है।",
    "synonyms": [
      "Charming",
      "Endearing",
      "Attractive"
    ],
    "antonyms": [
      "Repellent",
      "Unattractive",
      "Off-putting"
    ],
    "example": "Her winsome personality made her the best relationship manager in the branch.",
    "imageUrl": "/picture-vocab/987-winsome.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-988-wistful",
    "sno": 988,
    "word": "Wistful",
    "phonetic": "/ WIST-fuhl /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "उदास यादों से भरा / ललक या टीस वाला",
    "englishMeaning": "Having a feeling of vague or regretful longing",
    "trick": "'Wish'+'Full' — जब पुरानी Wish पूरी न हो पाए तो उदास यादें आती हैं।",
    "synonyms": [
      "Nostalgic",
      "Yearning",
      "Melancholy"
    ],
    "antonyms": [
      "Cheerful",
      "Content",
      "Satisfied"
    ],
    "example": "The retired banker gave a wistful look at his old cabin.",
    "imageUrl": "/picture-vocab/988-wistful.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-989-wither",
    "sno": 989,
    "word": "Wither",
    "phonetic": "/ WITH-er /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "मुरझाना / सूख जाना",
    "englishMeaning": "To become dry and shriveled; to fade away",
    "trick": "'Weather' — खराब Weather में पौधा मुरझाना।",
    "synonyms": [
      "Wilt",
      "Fade",
      "Shrivel"
    ],
    "antonyms": [
      "Bloom",
      "Flourish",
      "Thrive"
    ],
    "example": "Without proper support, the small business began to wither within months.",
    "imageUrl": "/picture-vocab/989-wither.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-990-withstand",
    "sno": 990,
    "word": "Withstand",
    "phonetic": "/ with-STAND /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "सहना / डटकर मुकाबला करना",
    "englishMeaning": "To endure or resist successfully",
    "trick": "'With'+'Stand' — किसी भारी मुसीबत के With (साथ) मज़बूती से Stand करना यानी सहना।",
    "synonyms": [
      "Endure",
      "Resist",
      "Bear"
    ],
    "antonyms": [
      "Yield",
      "Surrender",
      "Give in"
    ],
    "example": "The new earthquake-resistant bank building can withstand severe tremors.",
    "imageUrl": "/picture-vocab/990-withstand.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-991-woe",
    "sno": 991,
    "word": "Woe",
    "phonetic": "/ WOH /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "दुख / संकट",
    "englishMeaning": "Great sorrow or distress",
    "trick": "'Wow' का उल्टा — जहाँ Wow (खुशी) न हो, बल्कि गम और दुख हो।",
    "synonyms": [
      "Sorrow",
      "Misery",
      "Distress"
    ],
    "antonyms": [
      "Joy",
      "Happiness",
      "Delight"
    ],
    "example": "The country faced economic woe after the sudden collapse of its currency.",
    "imageUrl": "/picture-vocab/991-woe.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-992-woolgathering",
    "sno": 992,
    "word": "Woolgathering",
    "phonetic": "/ WUL-gath-er-ing /",
    "partOfSpeech": "Noun/Adjective",
    "hindiMeaning": "ख्याली पुलाव पकाना / दिवास्वप्न",
    "englishMeaning": "Indulgence in aimless thought; daydreaming",
    "trick": "'Wool' (ऊन) + 'Gathering' (इकट्ठा) — बादलों की ऊन इकट्ठा करने जैसे ख्याली सपने देखना।",
    "synonyms": [
      "Daydreaming",
      "Absent-mindedness"
    ],
    "antonyms": [
      "Focus",
      "Concentration"
    ],
    "example": "His woolgathering during the meeting made him miss the important instructions.",
    "imageUrl": "/picture-vocab/992-woolgathering.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-993-wraith",
    "sno": 993,
    "word": "Wraith",
    "phonetic": "/ RAYTH /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "भूत / प्रेतात्मा",
    "englishMeaning": "A ghost or specter",
    "trick": "'Wrecked' — Wrecked (टूटी हुई) परछाई जैसी भूतिया आकृति।",
    "synonyms": [
      "Ghost",
      "Phantom",
      "Specter"
    ],
    "antonyms": [
      "Living being",
      "Reality"
    ],
    "example": "A wraith-like figure was spotted near the abandoned bank building.",
    "imageUrl": "/picture-vocab/993-wraith.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-994-wrath",
    "sno": 994,
    "word": "Wrath",
    "phonetic": "/ RATH /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "क्रोध / तीव्र गुस्सा",
    "englishMeaning": "Extreme anger",
    "trick": "'Rath'+'W' — Rath (रथ) की तरह टकराने वाला गुस्सा।",
    "synonyms": [
      "Anger",
      "Fury",
      "Rage"
    ],
    "antonyms": [
      "Calm",
      "Peace",
      "Serenity"
    ],
    "example": "The chairman's wrath fell on the manager who leaked confidential data.",
    "imageUrl": "/picture-vocab/994-wrath.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-995-wry",
    "sno": 995,
    "word": "Wry",
    "phonetic": "/ RAHY /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "व्यंग्यपूर्ण / तिरछा",
    "englishMeaning": "Using dry humor to show irony",
    "trick": "'Wire' — टेढ़े Wire जैसी तिरछी, व्यंग्य भरी मुस्कान।",
    "synonyms": [
      "Ironic",
      "Sardonic",
      "Dryly humorous"
    ],
    "antonyms": [
      "Straightforward",
      "Earnest",
      "Sincere"
    ],
    "example": "He gave a wry smile when asked about the impossible deadline.",
    "imageUrl": "/picture-vocab/995-wry.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-996-xanthous",
    "sno": 996,
    "word": "Xanthous",
    "phonetic": "/ ZAN-thuhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "पीले बालों वाला / पीलापन लिए",
    "englishMeaning": "Yellow or yellowish",
    "trick": "'ज़र्दा' — ज़र्दा (पीले मीठे चावल) जैसा पीला।",
    "synonyms": [
      "Yellowish",
      "Golden",
      "Blonde"
    ],
    "antonyms": [
      "Black",
      "Dark",
      "Brown"
    ],
    "example": "The xanthous fields of mustard flowers stretched for miles.",
    "imageUrl": "/picture-vocab/996-xanthous.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-997-xenophile",
    "sno": 997,
    "word": "Xenophile",
    "phonetic": "/ ZEN-uh-fahyl /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "विदेश-प्रेमी",
    "englishMeaning": "A person who is attracted to foreign peoples or cultures",
    "trick": "'Xeno' (Foreigner) + 'Phile' (Lover) — विदेशियों को प्यार करने वाला।",
    "synonyms": [
      "Cosmopolitan",
      "Globalist",
      "Foreign-lover"
    ],
    "antonyms": [
      "Xenophobe",
      "Bigot",
      "Prejudiced"
    ],
    "example": "As a xenophile, she collected art and stories from every country she visited.",
    "imageUrl": "/picture-vocab/997-xenophile.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-998-xenophobia",
    "sno": 998,
    "word": "Xenophobia",
    "phonetic": "/ zen-uh-FOH-bee-uh /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "विदेशी डर / परदेशी भय",
    "englishMeaning": "An intense fear or dislike of foreigners",
    "trick": "'Xeno' (Foreigner) + 'Phobia' (Fear) — विदेशियों से डर।",
    "synonyms": [
      "Racism",
      "Bigotry",
      "Prejudice"
    ],
    "antonyms": [
      "Xenophilia",
      "Tolerance",
      "Acceptance"
    ],
    "example": "Xenophobia can damage a country's reputation as a welcoming destination.",
    "imageUrl": "/picture-vocab/998-xenophobia.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-999-xylophone",
    "sno": 999,
    "word": "Xylophone",
    "phonetic": "/ ZAHY-luh-fohn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "लकड़ी की सुरीली वाद्य",
    "englishMeaning": "A musical instrument with wooden bars struck by mallets",
    "trick": "'Xylo' (Wood) + 'Phone' (Sound) — लकड़ी से सुरीली आवाज़।",
    "synonyms": [
      "Musical instrument",
      "Marimba",
      "Vibraphone"
    ],
    "antonyms": [
      "Silence",
      "Noise"
    ],
    "example": "The school band's xylophone solo was the highlight of the annual function.",
    "imageUrl": "/picture-vocab/999-xylophone.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-1000-yearn",
    "sno": 1000,
    "word": "Yearn",
    "phonetic": "/ YURN /",
    "partOfSpeech": "Verb",
    "hindiMeaning": "तरसना / ललकना",
    "englishMeaning": "To have an intense longing for something",
    "trick": "'Year'+'n' — पूरे Year भर इंतज़ार करते हुए तरसना।",
    "synonyms": [
      "Long",
      "Crave",
      "Pine"
    ],
    "antonyms": [
      "Reject",
      "Dislike",
      "Repel"
    ],
    "example": "Many young professionals yearn for a stable government job.",
    "imageUrl": "/picture-vocab/1000-yearn.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-1001-yearning",
    "sno": 1001,
    "word": "Yearning",
    "phonetic": "/ YUR-ning /",
    "partOfSpeech": "Noun/Adjective",
    "hindiMeaning": "ललक / तीव्र इच्छा",
    "englishMeaning": "An intense longing for something",
    "trick": "'Year'+'ning' — पूरे Year भर इंतज़ार करते हुए तरसना।",
    "synonyms": [
      "Longing",
      "Craving",
      "Desire"
    ],
    "antonyms": [
      "Apathy",
      "Indifference",
      "Disinterest"
    ],
    "example": "The yearning for a stable government job drives millions of aspirants.",
    "imageUrl": "/picture-vocab/1001-yearning.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-1002-yeoman",
    "sno": 1002,
    "word": "Yeoman",
    "phonetic": "/ YOH-muhn /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "स्वतंत्र छोटा किसान / स्वेच्छा सेवक",
    "englishMeaning": "A small independent farmer or a dependable worker",
    "trick": "'You'+'Man' — You Man जैसा छोटा लेकिन बहुत स्वतंत्र किसान।",
    "synonyms": [
      "Freeholder",
      "Smallholder",
      "Peasant"
    ],
    "antonyms": [
      "Landlord",
      "Tenant",
      "Serf"
    ],
    "example": "The yeoman tilled his own land with pride and independence.",
    "imageUrl": "/picture-vocab/1002-yeoman.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-1003-yield",
    "sno": 1003,
    "word": "Yield",
    "phonetic": "/ YEELD /",
    "partOfSpeech": "Verb/Noun",
    "hindiMeaning": "उत्पन्न करना / झुकना",
    "englishMeaning": "To produce or provide; to surrender",
    "trick": "'Field' — जब खेत (Field) फसल से भर जाए और अच्छा मुनाफा दे।",
    "synonyms": [
      "Produce",
      "Give way",
      "Surrender"
    ],
    "antonyms": [
      "Resist",
      "Withhold",
      "Deny"
    ],
    "example": "The new investment strategy yielded high returns for the bank.",
    "imageUrl": "/picture-vocab/1003-yield.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-1004-yoke",
    "sno": 1004,
    "word": "Yoke",
    "phonetic": "/ YOHK /",
    "partOfSpeech": "Verb/Noun",
    "hindiMeaning": "जुए में जोतना / गुलामी",
    "englishMeaning": "To burden someone; to join together",
    "trick": "'Yo'+'ke' — गर्दन पर बैल की तरह Yoke (जुआ) डालना।",
    "synonyms": [
      "Enslave",
      "Burden",
      "Bind"
    ],
    "antonyms": [
      "Free",
      "Liberate",
      "Release"
    ],
    "example": "The villagers were yoked to moneylenders' debts for generations.",
    "imageUrl": "/picture-vocab/1004-yoke.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-1005-yokel",
    "sno": 1005,
    "word": "Yokel",
    "phonetic": "/ YOH-kuhl /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "गँवार / अनपढ़ ग्रामीण",
    "englishMeaning": "An uneducated and naive country person",
    "trick": "'Yoke'+'L' — Yoke (जुआ) बाँधने वाला भोला ग्रामीण।",
    "synonyms": [
      "Bumpkin",
      "Rustic",
      "Peasant"
    ],
    "antonyms": [
      "Sophisticate",
      "Urbanite",
      "Cosmopolitan"
    ],
    "example": "The city banker smiled kindly at the yokel who was amazed by digital banking.",
    "imageUrl": "/picture-vocab/1005-yokel.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-1006-yonder",
    "sno": 1006,
    "word": "Yonder",
    "phonetic": "/ YON-der /",
    "partOfSpeech": "Adverb/Adjective",
    "hindiMeaning": "वहाँ दूर / उधर",
    "englishMeaning": "At some distance in the direction indicated",
    "trick": "'Wonder' — दूर पहाड़ के उस पार एक Wonder है।",
    "synonyms": [
      "Distant",
      "Farther",
      "Beyond"
    ],
    "antonyms": [
      "Near",
      "Close",
      "Here"
    ],
    "example": "The village lies yonder, beyond those green hills.",
    "imageUrl": "/picture-vocab/1006-yonder.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-1007-yore",
    "sno": 1007,
    "word": "Yore",
    "phonetic": "/ YAWR /",
    "partOfSpeech": "Noun/Adverb",
    "hindiMeaning": "पुराने ज़माने में / पहले",
    "englishMeaning": "Of long ago; in the past",
    "trick": "'Your'+'e' — Your (तुम्हारे) पुराने ज़माने की बातें।",
    "synonyms": [
      "Past",
      "Antiquity",
      "Olden days"
    ],
    "antonyms": [
      "Present",
      "Future",
      "Now"
    ],
    "example": "In days of yore, bankers kept ledgers handwritten in thick books.",
    "imageUrl": "/picture-vocab/1007-yore.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-1008-zany",
    "sno": 1008,
    "word": "Zany",
    "phonetic": "/ ZAY-nee /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "मज़ाकिया / विचित्र",
    "englishMeaning": "Amusingly unconventional and idiosyncratic",
    "trick": "'Zany' ~ 'सनकी' — सनकी, अजीब और मज़ाकिया।",
    "synonyms": [
      "Crazy",
      "Wacky",
      "Whimsical"
    ],
    "antonyms": [
      "Serious",
      "Normal",
      "Sensible"
    ],
    "example": "His zany antics at the office party kept everyone in splits.",
    "imageUrl": "/picture-vocab/1008-zany.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-1009-zeal",
    "sno": 1009,
    "word": "Zeal",
    "phonetic": "/ ZEEL /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "जोश / उत्साह / उमंग",
    "englishMeaning": "Great energy or enthusiasm for a cause",
    "trick": "'Jail' — देश के लिए जेल जाने का गज़ब का जोश और उत्साह।",
    "synonyms": [
      "Enthusiasm",
      "Passion",
      "Fervor"
    ],
    "antonyms": [
      "Apathy",
      "Indifference",
      "Lethargy"
    ],
    "example": "He started his new job at the bank with unmatched zeal and energy.",
    "imageUrl": "/picture-vocab/1009-zeal.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-1010-zealot",
    "sno": 1010,
    "word": "Zealot",
    "phonetic": "/ ZEL-uht /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "कट्टर / धर्मांध / अति उत्साही",
    "englishMeaning": "A person who is fanatical about a cause",
    "trick": "'Zeal' — जो धुन के पक्के जोशीले इंसान से भी बढ़कर हो।",
    "synonyms": [
      "Fanatic",
      "Extremist",
      "Radical"
    ],
    "antonyms": [
      "Moderate",
      "Skeptic",
      "Apathist"
    ],
    "example": "The zealot refused to listen to any view other than his own.",
    "imageUrl": "/picture-vocab/1010-zealot.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-1011-zealous",
    "sno": 1011,
    "word": "Zealous",
    "phonetic": "/ ZEL-uhs /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "जोशीला / उत्साही",
    "englishMeaning": "Filled with great energy and enthusiasm",
    "trick": "'Zeal' — जो अपने काम को लेकर पूरे जोश और उत्साह से भरा हो।",
    "synonyms": [
      "Enthusiastic",
      "Passionate",
      "Fervent"
    ],
    "antonyms": [
      "Apathetic",
      "Indifferent",
      "Half-hearted"
    ],
    "example": "The zealous new recruits completed their training targets ahead of time.",
    "imageUrl": "/picture-vocab/1011-zealous.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-1012-zeitgeist",
    "sno": 1012,
    "word": "Zeitgeist",
    "phonetic": "/ ZAHYT-gahyst /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "युग-चेतना / समय की भावना",
    "englishMeaning": "The dominant spirit or mood of a period",
    "trick": "'Time'+'Ghost' — समय का Ghost यानी उस ज़माने की आत्मा।",
    "synonyms": [
      "Spirit of the age",
      "Mood",
      "Climate"
    ],
    "antonyms": [
      "Anachronism",
      "Outdatedness",
      "Relic"
    ],
    "example": "The app captured the zeitgeist of the digital age perfectly.",
    "imageUrl": "/picture-vocab/1012-zeitgeist.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-1013-zenith",
    "sno": 1013,
    "word": "Zenith",
    "phonetic": "/ ZEE-nith /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "शिखर / चरम बिंदु",
    "englishMeaning": "The highest point of something",
    "trick": "'ज़ीना' (सीढ़ी) — ज़ीने की सबसे ऊपरी सीढ़ी = शिखर।",
    "synonyms": [
      "Peak",
      "Summit",
      "Acme"
    ],
    "antonyms": [
      "Nadir",
      "Bottom",
      "Trough"
    ],
    "example": "His career reached its zenith when he became the RBI Governor.",
    "imageUrl": "/picture-vocab/1013-zenith.webp",
    "accentColor": "amber"
  },
  {
    "id": "pv-1014-zephyr",
    "sno": 1014,
    "word": "Zephyr",
    "phonetic": "/ ZEF-er /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "हल्की शीतल हवा / पछुआ",
    "englishMeaning": "A soft gentle breeze",
    "trick": "'ज़रा फिर' — ज़रा फिर से वो हल्की ठंडी हवा चलाओ!",
    "synonyms": [
      "Breeze",
      "Gust",
      "Draft"
    ],
    "antonyms": [
      "Storm",
      "Gale",
      "Hurricane"
    ],
    "example": "The zephyr of reform brought fresh hope to the banking sector.",
    "imageUrl": "/picture-vocab/1014-zephyr.webp",
    "accentColor": "rose"
  },
  {
    "id": "pv-1015-zephyrean",
    "sno": 1015,
    "word": "Zephyrean",
    "phonetic": "/ ze-FIR-ee-uhn /",
    "partOfSpeech": "Adjective",
    "hindiMeaning": "हल्की और सुहावनी (हवा)",
    "englishMeaning": "Relating to a gentle breeze",
    "trick": "'Zephyr' (हल्की हवा) — Zephyr जैसी मुलायम और सुहावनी।",
    "synonyms": [
      "Breezy",
      "Gentle",
      "Airy"
    ],
    "antonyms": [
      "Still",
      "Stagnant",
      "Harsh"
    ],
    "example": "The zephyrean evening breeze made the lakeside walk unforgettable.",
    "imageUrl": "/picture-vocab/1015-zephyrean.webp",
    "accentColor": "teal"
  },
  {
    "id": "pv-1016-zeppelin",
    "sno": 1016,
    "word": "Zeppelin",
    "phonetic": "/ ZEP-uh-lin /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "हवाई जहाज़ (गुब्बारानुमा)",
    "englishMeaning": "A large dirigible airship",
    "trick": "'Zip'+'Balloon' — Zip वाला बहुत बड़ा Balloon जो हवा में उड़े।",
    "synonyms": [
      "Airship",
      "Dirigible",
      "Blimp"
    ],
    "antonyms": [
      "Airplane",
      "Helicopter",
      "Jet"
    ],
    "example": "The zeppelin offered a luxurious but slow way to travel across the ocean.",
    "imageUrl": "/picture-vocab/1016-zeppelin.webp",
    "accentColor": "indigo"
  },
  {
    "id": "pv-1017-ziggurat",
    "sno": 1017,
    "word": "Ziggurat",
    "phonetic": "/ ZIG-uh-rat /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "प्राचीन मंदिर / सीढ़ीनुमा मीनार",
    "englishMeaning": "An ancient Mesopotamian temple tower",
    "trick": "'Zig'+'gurat' — Zigzag सीढ़ियों वाला विशाल प्राचीन मंदिर।",
    "synonyms": [
      "Pyramid",
      "Temple",
      "Tower"
    ],
    "antonyms": [
      "Pit",
      "Cave",
      "Valley"
    ],
    "example": "The ancient ziggurat remains one of the most impressive archaeological sites.",
    "imageUrl": "/picture-vocab/1017-ziggurat.webp",
    "accentColor": "purple"
  },
  {
    "id": "pv-1018-zoophyte",
    "sno": 1018,
    "word": "Zoophyte",
    "phonetic": "/ ZOH-uh-fahyt /",
    "partOfSpeech": "Noun",
    "hindiMeaning": "जानवर-पौधा (समुद्री जीव)",
    "englishMeaning": "An animal that resembles a plant, like a coral",
    "trick": "'Zoo' (जानवर) + 'Phyte' (पौधा) — जो दिखे पौधे जैसा पर असल में जानवर हो।",
    "synonyms": [
      "Coral",
      "Sea anemone",
      "Polyp"
    ],
    "antonyms": [
      "Predator",
      "Land animal",
      "Mammal"
    ],
    "example": "Corals are zoophytes that support entire underwater ecosystems.",
    "imageUrl": "/picture-vocab/1018-zoophyte.webp",
    "accentColor": "amber"
  }
];
