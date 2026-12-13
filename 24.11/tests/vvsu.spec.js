const { test, expect } = require('@playwright/test');
const { UniversityPage } = require('../pages/UniversityPage');

test('В1. Все новости ведут в архив новостей', async ({page}) => {
  const site = new UniversityPage(page);
  await site.open();
  await site.openNews();
  await expect(page).toHaveURL(/^https:\/\/www\.vvsu\.ru\/news\//);
  await expect(site.heading).toHaveText('Новости');
});

test('В2. Все анонсы ведут к списку анонсов', async ({page}) => {
  const site = new UniversityPage(page);
  await site.open();
  await site.openAnnouncements();
  await expect(page).toHaveURL(/^https:\/\/www\.vvsu\.ru\/announcements\//);
  await expect(site.heading).toHaveText('Анонсы');
});

test('В3. Поиск открывается и закрывается на главной', async ({page}) => {
  const site = new UniversityPage(page);
  await site.open();
  await site.openSearch();
  await expect(site.input).toBeInViewport();
  await site.closeSearch();
  await expect(site.input).not.toBeInViewport();
  await expect(page).toHaveURL(/^https:\/\/www\.vvsu\.ru\/#?$/);
});
