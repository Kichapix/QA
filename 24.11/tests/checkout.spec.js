const { test, expect } = require('@playwright/test');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { order, prices } = require('../data/orders');

for (const { id, promo, total } of prices) {
  test(id + '. ' + (promo || 'Без скидки') + ' — итог ' + total + ' ₽', async ({page}) => {
    const checkout = new CheckoutPage(page);
    await checkout.open();
    await checkout.fill({ ...order, promo });
    await checkout.submit();
    await expect(checkout.result).toHaveText('Заказ K-1001 принят: ' + total + ' ₽, курьером, Пермь');
  });
}

test('К4. Ошибка в почте блокирует заказ', async ({page}) => {
  const checkout = new CheckoutPage(page);
  await checkout.open();
  await checkout.fill({ ...order, email: 'qa.example.org' });
  await checkout.submit();
  await expect(checkout.errors).toContainText(['Проверьте адрес почты']);
  await expect(checkout.result).toBeEmpty();
});

test('К5. Имя из одного символа отклоняется, из двух проходит', async ({page}) => {
  const checkout = new CheckoutPage(page);
  await checkout.open();
  await checkout.fill({ ...order, name: 'Я' });
  await checkout.submit();
  await expect(checkout.name).toBeFocused();
  await expect(checkout.errors).toContainText(['Введите хотя бы два символа']);
  await expect(checkout.result).toBeEmpty();
  await checkout.fill(order);
  await checkout.submit();
  await expect(checkout.result).toContainText('Заказ K-1001 принят');
});
