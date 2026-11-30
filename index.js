import { OnlineOrder } from './onlineOrder.js';

const orders = [
  new OnlineOrder(1500, "Иван", true, "ул. Ленина, д. 10"),
  new OnlineOrder(3200, "Анна", false, "пр. Мира, д. 25")
];

orders[0].show();
orders[1].show();
