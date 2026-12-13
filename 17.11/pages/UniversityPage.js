class UniversityPage {
  constructor(page) {
    this.page = page;
    const link = name => page.getByRole('link', {name, exact: true});
    this.news = link('Все новости');
    this.announcements = link('Все анонсы');
    this.heading = page.getByRole('heading', {level: 1});
    this.search = link('Поиск');
    this.input = page.getByRole('textbox', {name: 'Начните поиск'});
    this.close = page.getByRole('button', {name: 'Закрыть', exact: true});
  }
  async open() {
    // Баннеры и видео не участвуют в проверке навигации.
    await this.page.route('**/*', route =>
      ['media', 'image', 'font'].includes(route.request().resourceType())
        ? route.abort() : route.continue());
    await this.page.goto('https://www.vvsu.ru/', {waitUntil:'domcontentloaded'});
  }
  async openNews() { await this.news.click(); }
  async openAnnouncements() { await this.announcements.click(); }
  async openSearch() { await this.search.click(); }
  async closeSearch() { await this.close.click(); }
}
module.exports = { UniversityPage };
