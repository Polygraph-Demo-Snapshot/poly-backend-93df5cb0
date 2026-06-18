import { describe, it, expect } from 'vitest';
import { AppInfoRepository } from './repository.js';

describe('AppInfoRepository', () => {
  it('getTitle returns the default title', () => {
    const repo = new AppInfoRepository();
    expect(repo.getTitle()).toBe('PolyShopping');
  });
});
