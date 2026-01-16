import Hangul from 'hangul-js';

/**
 * Decompose Korean text into individual jamo (자모)
 * Example: "한글" → ["ㅎ", "ㅏ", "ㄴ", "ㄱ", "ㅡ", "ㄹ"]
 */
export function decomposeToJamo(text: string): string[] {
    return Hangul.disassemble(text);
}

/**
 * Decompose Korean text but group by syllable
 * Example: "한글" → [["ㅎ", "ㅏ", "ㄴ"], ["ㄱ", "ㅡ", "ㄹ"]]
 */
export function decomposeBySyllable(text: string): string[][] {
    return Hangul.disassemble(text, true);
}

/**
 * Get pronunciation guide for Korean text
 * Example: "제시카" → "je-si-ka"
 */
export function getRomanization(syllables: string[]): string {
    // Simple romanization mapping
    const romanMap: Record<string, string> = {
        // Initial consonants
        'ㄱ': 'g', 'ㄲ': 'kk', 'ㄴ': 'n', 'ㄷ': 'd', 'ㄸ': 'tt',
        'ㄹ': 'r', 'ㅁ': 'm', 'ㅂ': 'b', 'ㅃ': 'pp', 'ㅅ': 's',
        'ㅆ': 'ss', 'ㅇ': '', 'ㅈ': 'j', 'ㅉ': 'jj', 'ㅊ': 'ch',
        'ㅋ': 'k', 'ㅌ': 't', 'ㅍ': 'p', 'ㅎ': 'h',
        // Vowels
        'ㅏ': 'a', 'ㅐ': 'ae', 'ㅑ': 'ya', 'ㅒ': 'yae', 'ㅓ': 'eo',
        'ㅔ': 'e', 'ㅕ': 'yeo', 'ㅖ': 'ye', 'ㅗ': 'o', 'ㅘ': 'wa',
        'ㅙ': 'wae', 'ㅚ': 'oe', 'ㅛ': 'yo', 'ㅜ': 'u', 'ㅝ': 'wo',
        'ㅞ': 'we', 'ㅟ': 'wi', 'ㅠ': 'yu', 'ㅡ': 'eu', 'ㅢ': 'ui', 'ㅣ': 'i',
    };

    const result: string[] = [];
    let currentSyllable = '';

    for (const char of syllables) {
        const roman = romanMap[char] || char;
        currentSyllable += roman;

        // Check if this is a vowel (end of syllable for simple cases)
        if ('ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'.includes(char)) {
            result.push(currentSyllable);
            currentSyllable = '';
        }
    }

    if (currentSyllable) {
        result.push(currentSyllable);
    }

    return result.join('-');
}

/**
 * Check if a character is a Korean syllable
 */
export function isKoreanSyllable(char: string): boolean {
    const code = char.charCodeAt(0);
    return code >= 0xAC00 && code <= 0xD7A3;
}

/**
 * Check if a character is a Korean jamo
 */
export function isKoreanJamo(char: string): boolean {
    const code = char.charCodeAt(0);
    return (code >= 0x1100 && code <= 0x11FF) ||
        (code >= 0x3130 && code <= 0x318F);
}
