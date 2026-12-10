import { isValidCpf, maskCpf, sanitizeCpf } from './cpf.util';

describe('CPF Utility', () => {
  describe('sanitizeCpf', () => {
    it('should remove dots, hyphens, and surrounding whitespace', () => {
      expect(sanitizeCpf(' 529.982.247-25 ')).toBe('52998224725');
    });
  });

  describe('isValidCpf', () => {
    it('should accept valid CPFs with or without mask', () => {
      // Covers both check-digit rules: standard (11 - remainder) and zero (remainder < 2)
      expect(isValidCpf('52998224725')).toBe(true);
      expect(isValidCpf('111.444.777-35')).toBe(true);
      expect(isValidCpf('145.382.206-20')).toBe(true);
    });

    it('should reject CPFs with all identical digits', () => {
      expect(isValidCpf('11111111111')).toBe(false);
      expect(isValidCpf('000.000.000-00')).toBe(false);
    });

    it('should reject CPFs with invalid length', () => {
      expect(isValidCpf('123456789')).toBe(false);
      expect(isValidCpf('529982247250')).toBe(false);
    });

    it('should reject CPFs with invalid check digits', () => {
      expect(isValidCpf('52998224735')).toBe(false); // Wrong first check digit
      expect(isValidCpf('52998224726')).toBe(false); // Wrong second check digit
    });

    it('should reject CPFs containing letters or unsupported symbols', () => {
      expect(isValidCpf('529.982.247-2a')).toBe(false);
      expect(isValidCpf('529/982/247-25')).toBe(false);
    });

    it('should reject empty, null, or undefined values', () => {
      expect(isValidCpf('')).toBe(false);
      expect(isValidCpf(null)).toBe(false);
      expect(isValidCpf(undefined)).toBe(false);
    });
  });

  describe('maskCpf', () => {
    it('should mask a clean 11-digit CPF in LGPD format', () => {
      expect(maskCpf('52998224725')).toBe('***.982.247-**');
    });

    it('should mask a formatted CPF with dots and hyphen', () => {
      expect(maskCpf('529.982.247-25')).toBe('***.982.247-**');
    });

    it('should return a fully masked fallback when input length is invalid', () => {
      expect(maskCpf('12345')).toBe('***.***.***-**');
    });
  });
});
