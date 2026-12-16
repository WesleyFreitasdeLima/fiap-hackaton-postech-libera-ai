/**
 * CPF validation algorithm (Receita Federal rule):
 *
 * A CPF has 11 numeric digits: 9 base digits followed by 2 check digits.
 * 1. Format check: remove dots/hyphens and ensure exactly 11 numeric digits.
 * 2. Repeated digits: reject sequences where all 11 digits are equal (e.g. 11111111111),
 *    since they pass the math formula but are officially invalid.
 * 3. First check digit: multiply the first 9 digits by decreasing weights (10 down to 2),
 *    sum the results, and compute (sum % 11). If the remainder is less than 2, the digit is 0;
 *    otherwise, the digit is (11 - remainder).
 * 4. Second check digit: append the first check digit to the 9 base digits (10 digits total)
 *    and repeat the same weighted sum using weights from 11 down to 2.
 * 5. Final check: the CPF is valid if its last 2 digits match both calculated check digits.
 */

const CPF_BASE_DIGITS_LENGTH = 9;
const MODULO_DIVISOR = 11;
const MIN_REMAINDER_FOR_SUBTRACTION = 2;

const EXACTLY_ELEVEN_DIGITS_PATTERN = /^\d{11}$/;
const ALL_IDENTICAL_DIGITS_PATTERN = /^(\d)\1{10}$/;

const CPF_EXPECTED_LENGTH = 11;
const CPF_MIDDLE_FIRST_START = 3;
const CPF_MIDDLE_FIRST_END = 6;
const CPF_MIDDLE_SECOND_START = 6;
const CPF_MIDDLE_SECOND_END = 9;
const FALLBACK_MASKED_CPF = '***.***.***-**';

// Mask CPF following the LGPD standard format (***.XXX.XXX-**)
export function maskCpf(cpf: string): string {
  const sanitizedCpf = sanitizeCpf(cpf);

  if (sanitizedCpf.length !== CPF_EXPECTED_LENGTH) {
    return FALLBACK_MASKED_CPF;
  }

  const firstVisibleBlock = sanitizedCpf.slice(
    CPF_MIDDLE_FIRST_START,
    CPF_MIDDLE_FIRST_END,
  );
  const secondVisibleBlock = sanitizedCpf.slice(
    CPF_MIDDLE_SECOND_START,
    CPF_MIDDLE_SECOND_END,
  );

  return `***.${firstVisibleBlock}.${secondVisibleBlock}-**`;
}

// Remove standard CPF mask characters (dots, hyphens, and surrounding spaces)
export function sanitizeCpf(cpf: string): string {
  return cpf.trim().replace(/[.-]/g, '');
}

// Calculate one check digit by multiplying each digit by decreasing weights down to 2
function calculateCheckDigit(baseDigits: string): number {
  const initialWeight = baseDigits.length + 1;
  let weightedSum = 0;

  for (let position = 0; position < baseDigits.length; position++) {
    const currentDigit = Number(baseDigits[position]);
    const weight = initialWeight - position;
    weightedSum += currentDigit * weight;
  }

  const remainder = weightedSum % MODULO_DIVISOR;

  if (remainder < MIN_REMAINDER_FOR_SUBTRACTION) {
    return 0;
  }

  return MODULO_DIVISOR - remainder;
}

// Validate a Brazilian CPF by checking format, repeated digits, and both check digits
export function isValidCpf(cpf: string | null | undefined): boolean {
  if (typeof cpf !== 'string') {
    return false;
  }

  const cleanCpf = sanitizeCpf(cpf);

  if (!EXACTLY_ELEVEN_DIGITS_PATTERN.test(cleanCpf)) {
    return false;
  }

  if (ALL_IDENTICAL_DIGITS_PATTERN.test(cleanCpf)) {
    return false;
  }

  const baseDigits = cleanCpf.slice(0, CPF_BASE_DIGITS_LENGTH);
  const firstCheckDigit = calculateCheckDigit(baseDigits);
  const secondCheckDigit = calculateCheckDigit(
    `${baseDigits}${firstCheckDigit}`,
  );

  const expectedCheckDigits = `${firstCheckDigit}${secondCheckDigit}`;
  return cleanCpf.endsWith(expectedCheckDigits);
}
