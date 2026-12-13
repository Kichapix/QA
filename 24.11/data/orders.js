const order = {
  name: 'Ян', email: 'qa@example.org', phone: '70000000000',
  city: 'Пермь', delivery: 'Курьером', promo: ''
};
const prices = [
  { id: 'К1', promo: '', total: 1580 },
  { id: 'К2', promo: 'KEDR10', total: 1422 },
  { id: 'К3', promo: 'KEDR15', total: 1343 }
];
module.exports = { order, prices };
