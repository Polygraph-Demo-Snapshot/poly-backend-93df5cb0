import { AppInfo } from './types.js';
import { AppInfoRepository, appInfoRepository } from './repository.js';

export class AppInfoService {
  constructor(private repo: AppInfoRepository = appInfoRepository) {}

  getInfo(): AppInfo {
    return { title: this.repo.getTitle() };
  }
}

export const appInfoService = new AppInfoService();
