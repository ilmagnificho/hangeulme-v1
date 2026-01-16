import Hangul from 'hangul-js';
import { getKoreanName } from './nameDatabase';
import { decomposeToJamo, decomposeBySyllable, getRomanization } from './decompose';

export interface ConversionResult {
    original: string;
    korean: string;
    jamo: string[];
    syllables: string[][];
    romanization: string;
    isFromDatabase: boolean;
}

// Enhanced phonetic mapping for syllables
const syllableMap: Record<string, string> = {
    // Common syllables
    'ba': '바', 'be': '베', 'bi': '비', 'bo': '보', 'bu': '부',
    'ca': '카', 'ce': '세', 'ci': '시', 'co': '코', 'cu': '쿠',
    'da': '다', 'de': '데', 'di': '디', 'do': '도', 'du': '두',
    'fa': '파', 'fe': '페', 'fi': '피', 'fo': '포', 'fu': '푸',
    'ga': '가', 'ge': '게', 'gi': '기', 'go': '고', 'gu': '구',
    'ha': '하', 'he': '헤', 'hi': '히', 'ho': '호', 'hu': '후',
    'ja': '자', 'je': '제', 'ji': '지', 'jo': '조', 'ju': '주',
    'ka': '카', 'ke': '케', 'ki': '키', 'ko': '코', 'ku': '쿠',
    'la': '라', 'le': '레', 'li': '리', 'lo': '로', 'lu': '루',
    'ma': '마', 'me': '메', 'mi': '미', 'mo': '모', 'mu': '무',
    'na': '나', 'ne': '네', 'ni': '니', 'no': '노', 'nu': '누',
    'pa': '파', 'pe': '페', 'pi': '피', 'po': '포', 'pu': '푸',
    'ra': '라', 're': '레', 'ri': '리', 'ro': '로', 'ru': '루',
    'sa': '사', 'se': '세', 'si': '시', 'so': '소', 'su': '수',
    'ta': '타', 'te': '테', 'ti': '티', 'to': '토', 'tu': '투',
    'va': '바', 've': '베', 'vi': '비', 'vo': '보', 'vu': '부',
    'wa': '와', 'we': '웨', 'wi': '위', 'wo': '워', 'wu': '우',
    'xa': '자', 'xe': '제', 'xi': '지', 'xo': '조', 'xu': '주',
    'ya': '야', 'ye': '예', 'yi': '이', 'yo': '요', 'yu': '유',
    'za': '자', 'ze': '제', 'zi': '지', 'zo': '조', 'zu': '주',

    // Common patterns
    'cha': '차', 'che': '체', 'chi': '치', 'cho': '초', 'chu': '추',
    'sha': '샤', 'she': '셰', 'shi': '시', 'sho': '쇼', 'shu': '슈',
    'tha': '다', 'the': '더', 'thi': '디', 'tho': '도', 'thu': '두',
    'wha': '와', 'whe': '웨', 'whi': '위', 'who': '후', 'whu': '우',

    // With final consonants
    'ter': '터', 'per': '퍼', 'ber': '버', 'der': '더', 'ner': '너',
    'ton': '턴', 'son': '슨', 'don': '던', 'non': '논', 'mon': '먼',
    'man': '맨', 'dan': '댄', 'ran': '란', 'van': '밴', 'san': '산',
    'tion': '션', 'sion': '전',

    // Single consonants at end
    'n': 'ㄴ', 'm': 'ㅁ', 'ng': 'ㅇ', 'l': 'ㄹ', 'r': 'ㄹ',
    'k': 'ㄱ', 'p': 'ㅂ', 't': 'ㅅ', 's': 'ㅅ',
};

// Single consonant to jamo mapping
const consonantToJamo: Record<string, string> = {
    'b': 'ㅂ', 'c': 'ㅋ', 'd': 'ㄷ', 'f': 'ㅍ', 'g': 'ㄱ',
    'h': 'ㅎ', 'j': 'ㅈ', 'k': 'ㅋ', 'l': 'ㄹ', 'm': 'ㅁ',
    'n': 'ㄴ', 'p': 'ㅍ', 'q': 'ㅋ', 'r': 'ㄹ', 's': 'ㅅ',
    't': 'ㅌ', 'v': 'ㅂ', 'w': 'ㅜ', 'x': 'ㅋㅅ', 'y': 'ㅇ', 'z': 'ㅈ',
};

// Single vowel to jamo mapping
const vowelToJamo: Record<string, string> = {
    'a': 'ㅏ', 'e': 'ㅔ', 'i': 'ㅣ', 'o': 'ㅗ', 'u': 'ㅜ',
};

/**
 * Convert a single English word to Korean using rules
 * This is a fallback when the word is not in the database
 */
function convertWordByRules(word: string): string {
    // Remove apostrophes for processing
    const lower = word.toLowerCase().replace(/'/g, '');

    if (!lower) return '';

    let result: string[] = [];
    let i = 0;

    // Helper to check if character is a vowel
    const isVowel = (c: string) => 'aeiou'.includes(c);

    // If word starts with vowel, prepend ㅇ (silent placeholder)
    if (isVowel(lower[0])) {
        result.push('ㅇ');
    }

    while (i < lower.length) {
        let matched = false;

        // Try to match longer patterns first (4, 3, 2 chars)
        for (let len = 4; len >= 2; len--) {
            if (i + len <= lower.length) {
                const chunk = lower.substring(i, i + len);
                if (syllableMap[chunk]) {
                    result.push(syllableMap[chunk]);
                    i += len;
                    matched = true;
                    break;
                }
            }
        }

        // If no multi-char match, try single character
        if (!matched) {
            const char = lower[i];
            const nextChar = lower[i + 1];

            if (consonantToJamo[char]) {
                // Check if this is a word-ending consonant
                const isLastChar = i === lower.length - 1;
                const nextIsConsonant = nextChar && consonantToJamo[nextChar] && !isVowel(nextChar);

                // If consonant is at end or followed by another consonant, may need buffer
                if (isLastChar) {
                    // Word ends with consonant - add as final consonant or with 으
                    // For common endings like s, n, m - just add the jamo (it will be a batchim)
                    result.push(consonantToJamo[char]);
                } else if (nextIsConsonant) {
                    // Two consonants in a row - add 으 buffer between them
                    result.push(consonantToJamo[char]);
                    result.push('ㅡ'); // 으 buffer vowel
                } else {
                    result.push(consonantToJamo[char]);
                }
            } else if (vowelToJamo[char]) {
                // If vowel appears after another vowel in result, need ㅇ placeholder
                const lastResult = result[result.length - 1];
                if (lastResult && 'ㅏㅔㅣㅗㅜ'.includes(lastResult)) {
                    result.push('ㅇ');
                }
                result.push(vowelToJamo[char]);
            } else if (char === 'y') {
                // Handle 'y' specially
                const isLastChar = i === lower.length - 1;
                const prevChar = lower[i - 1];

                if (isLastChar && prevChar && !isVowel(prevChar)) {
                    // y at end after consonant = 이 sound
                    result.push('ㅣ');
                } else if (nextChar && isVowel(nextChar)) {
                    // y before vowel - combine into compound vowel or skip
                    // ya=야, ye=예, yi=이, yo=요, yu=유
                    const yVowel: Record<string, string> = {
                        'a': 'ㅑ', 'e': 'ㅖ', 'i': 'ㅣ', 'o': 'ㅛ', 'u': 'ㅠ'
                    };
                    if (yVowel[nextChar]) {
                        result.push(yVowel[nextChar]);
                        i++; // Skip the vowel since we combined it
                    }
                } else {
                    // Otherwise treat as vowel ㅣ
                    result.push('ㅣ');
                }
            }
            // Skip unknown characters
            i++;
        }
    }

    // Assemble jamos into syllables
    const assembled = Hangul.assemble(result.join('').split(''));
    return assembled;
}

/**
 * Convert English name/text to Korean (Hangul) phonetically
 * Handles multi-word names like "Michael Jackson"
 */
export function englishToKorean(text: string): ConversionResult {
    const original = text;
    const trimmed = text.trim();

    if (!trimmed) {
        return {
            original,
            korean: '',
            jamo: [],
            syllables: [],
            romanization: '',
            isFromDatabase: false,
        };
    }

    // Split by spaces for multi-word names
    const words = trimmed.split(/\s+/);
    const koreanWords: string[] = [];
    let allFromDatabase = true;

    for (const word of words) {
        // First check the database
        const dbResult = getKoreanName(word);

        if (dbResult) {
            koreanWords.push(dbResult);
        } else {
            // Fallback to rule-based conversion
            allFromDatabase = false;
            const converted = convertWordByRules(word);
            koreanWords.push(converted);
        }
    }

    // Join with space
    const korean = koreanWords.join(' ');

    // Decompose for display
    const decomposedJamo = decomposeToJamo(korean);
    const syllables = decomposeBySyllable(korean);
    const romanization = getRomanization(decomposedJamo);

    return {
        original,
        korean,
        jamo: decomposedJamo,
        syllables,
        romanization,
        isFromDatabase: allFromDatabase,
    };
}

/**
 * Get display-friendly jamo breakdown for a Korean text
 */
export function getJamoDisplay(korean: string): string {
    const syllables = decomposeBySyllable(korean);
    return syllables.map(s => s.join('')).join(' ');
}

/**
 * Split Korean text into individual syllables for grid display
 */
export function splitToSyllables(korean: string): string[] {
    return korean.split('').filter(char => char !== ' ');
}

// Re-export utilities
export { decomposeToJamo, decomposeBySyllable, getRomanization };
