const orders = [
  {
    id: 1,
    customer: "Jhon",
    items: [
      { name: "Ноутбук", price: 50000, quantity: 1 },
      { name: "Мышь", price: 1500, quantity: 2 }
    ]
  },
  {
    id: 2,
    customer: "Alan",
    items: [
      { name: "Телефон", price: 30000, quantity: 1 },
      { name: "Чехол", price: 1000, quantity: 3 }
    ]
  },
  {
    id: 3,
    customer: "Jane",
    items: [
      { name: "Клавиатура", price: 2500, quantity: 1 },
      { name: "Монитор", price: 12000, quantity: 1 }
    ]
  }
];


const ordersWithTotal = orders.map(order => {
  const total = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  console.log(`Заказ #${order.id} (${order.customer}): ${total} руб.`);
  return { ...order, total };
});


const totalRevenue = ordersWithTotal.reduce((sum, order) => sum + order.total, 0);
console.log(`\nОбщий доход магазина: ${totalRevenue} руб.`);

const topCustomer = ordersWithTotal.reduce((prev, curr) => (prev.total > curr.total) ? prev : curr);
console.log(`Самый дорогой заказ сделал(а): ${topCustomer.customer} (${topCustomer.total} руб.)`);



const inventory = {};

orders.forEach(order => {
  order.items.forEach(item => {
    if (inventory[item.name]) {
      inventory[item.name] += item.quantity;
    } else {
      inventory[item.name] = item.quantity;
    }
  });
});


console.log("\nСписок всех проданных товаров:");
for (let name in inventory) {
  console.log(`${name}: ${inventory[name]} шт.`);
}


const popularItemName = Object.keys(inventory).reduce((a, b) => inventory[a] > inventory[b] ? a : b);
console.log(`\nСамый популярный товар: ${popularItemName} (${inventory[popularItemName]} шт.)`);
