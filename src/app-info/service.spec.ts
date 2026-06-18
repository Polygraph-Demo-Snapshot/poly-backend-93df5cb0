import { describe, it, expect } from 'vitest';
import { AppInfoService } from './service.js';
import { AppInfoRepository } from './repository.js';

describe('AppInfoService', () => {
  it('getInfo returns the title from the repository', () => {
    const stubRepo = {
      getTitle: () => 'Stubbed Title',
    } as AppInfoRepository;
    const service = new AppInfoService(stubRepo);
    expect(service.getInfo()).toEqual({ title: 'Stubbed Title' });
  });
});
