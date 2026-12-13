const { pathToFileURL } = require('node:url');
const path = require('node:path');
const url = pathToFileURL(path.resolve(__dirname, '../demo/checkout.html')).href;

class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.name = page.getByLabel('Имя');
    this.email = page.getByLabel('Email');
    this.phone = page.getByLabel('Телефон');
    this.city = page.getByLabel('Город');
    this.promo = page.getByLabel('Промокод');
    this.agreement = page.getByLabel('Согласен с условиями');
    this.button = page.getByRole('button', { name: 'Оформить заказ' });
    this.errors = page.getByRole('alert');
    this.result = page.getByRole('status');
  }
  async open() { await this.page.goto(url); }
  async fill({name, email, phone, city, promo, delivery}) {
    await this.name.fill(name);
    await this.email.fill(email);
    await this.phone.fill(phone);
    await this.city.selectOption({label: city});
    await this.page.getByRole('radio', {name: delivery}).check();
    await this.promo.fill(promo);
    await this.agreement.check();
  }
  async submit() { await this.button.click(); }
}
module.exports = { CheckoutPage };
