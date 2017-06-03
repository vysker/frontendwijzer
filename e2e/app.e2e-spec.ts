import { FrontendwijzerPage } from './app.po';

describe('frontendwijzer App', () => {
  let page: FrontendwijzerPage;

  beforeEach(() => {
    page = new FrontendwijzerPage();
  });

  it('should display message saying app works', () => {
    page.navigateTo();
    expect(page.getParagraphText()).toEqual('app works!');
  });
});
