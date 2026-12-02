// ============================================================================
// PICTURE VOCABULARY DATA (VISUAL MNEMONIC DICTIONARY)
// Extracted from E:\picture vocabulary\picture vocab.pdf (Initial 5 Words)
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
    id: 'pv-001-abash',
    sno: 1,
    word: 'Abash',
    phonetic: '/ uh-BASH /',
    partOfSpeech: 'Verb',
    hindiMeaning: 'शर्मिंदा करना',
    englishMeaning: 'To make someone feel embarrassed or ashamed',
    trick: "'A'+'Bash' — सामने Bash (पीट) पड़े तो इंसान शर्मिंदा हो जाता है।",
    synonyms: ['Embarrass', 'Humiliate', 'Shame'],
    antonyms: ['Encourage', 'Comfort', 'Reassure'],
    example: 'His sharp comment abashed the young intern in front of the whole team.',
    imageUrl: '/picture-vocab/01-abash.webp',
    accentColor: 'indigo'
  },
  {
    id: 'pv-002-abate',
    sno: 2,
    word: 'Abate',
    phonetic: '/ uh-BAYT /',
    partOfSpeech: 'Verb',
    hindiMeaning: 'कम होना',
    englishMeaning: 'To become less intense or widespread',
    trick: "'Ate' — बहुत खाना खा लिया तो भूख कम हो गई।",
    synonyms: ['Subside', 'Diminish', 'Decrease'],
    antonyms: ['Intensify', 'Increase', 'Escalate'],
    example: 'The economic crisis shows no signs of abating anytime soon.',
    imageUrl: '/picture-vocab/02-abate.webp',
    accentColor: 'purple'
  },
  {
    id: 'pv-003-abdicate',
    sno: 3,
    word: 'Abdicate',
    phonetic: '/ AB-di-kayt /',
    partOfSpeech: 'Verb',
    hindiMeaning: 'त्यागना / छोड़ देना',
    englishMeaning: 'To give up a position, right, or power formally',
    trick: "'Ab'+'Dicate' — अब राजकाज संभालने में दिक्कत हो रही है इसलिए कुर्सी छोड़ दी।",
    synonyms: ['Renounce', 'Relinquish', 'Surrender'],
    antonyms: ['Claim', 'Seize', 'Retain'],
    example: 'The CEO was forced to abdicate his position after the scandal.',
    imageUrl: '/picture-vocab/03-abdicate.webp',
    accentColor: 'amber'
  },
  {
    id: 'pv-004-abduct',
    sno: 4,
    word: 'Abduct',
    phonetic: '/ ab-DUHKT /',
    partOfSpeech: 'Verb',
    hindiMeaning: 'अपहरण करना',
    englishMeaning: 'To take someone away illegally by force',
    trick: "'Ab'+'Duct' — किसी को Duct (खींचकर) Ab (दूर) ले जाना।",
    synonyms: ['Kidnap', 'Seize', 'Snatch'],
    antonyms: ['Release', 'Rescue', 'Free'],
    example: 'The fraudster tried to abduct the key witness before the trial.',
    imageUrl: '/picture-vocab/04-abduct.webp',
    accentColor: 'rose'
  },
  {
    id: 'pv-005-abecedarian',
    sno: 5,
    word: 'Abecedarian',
    phonetic: '/ ay-bee-see-DAIR-ee-uhn /',
    partOfSpeech: 'Noun/Adjective',
    hindiMeaning: 'नौसिखिया / बुनियादी',
    englishMeaning: 'A beginner learning the basics',
    trick: "'ABC' + 'Darian' — ABC सीखने वाला यानी बिल्कुल शुरुआती या नौसिखिया।",
    synonyms: ['Novice', 'Beginner', 'Rookie'],
    antonyms: ['Expert', 'Veteran', 'Master'],
    example: 'Every expert was once an abecedarian in the banking field.',
    imageUrl: '/picture-vocab/05-abecedarian.webp',
    accentColor: 'teal'
  }
];
