const title = process.env.APP_TITLE ?? 'PolyShopping';

export class AppInfoRepository {
  getTitle(): string {
    return title;
  }
}

export const appInfoRepository = new AppInfoRepository();
