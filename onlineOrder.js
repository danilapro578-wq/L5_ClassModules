import { Order } from './order.js';

export class OnlineOrder extends Order {
  #deliveryAddress;

  constructor(totalPrice = 0, customerName = "Гость", isPaid = false, deliveryAddress = "Самовывоз") {
    super(totalPrice, customerName, isPaid);
    this.#deliveryAddress = deliveryAddress;
  }

  get deliveryAddress() {
    return this.#deliveryAddress;
  }

  set deliveryAddress(value) {
    this.#deliveryAddress = value;
  }

  show() {
    super.show();
    console.log("Адрес доставки:", this.#deliveryAddress);
  }

  delete() {
    this.#deliveryAddress = null;
    super.delete();
  }

  static clone(order) {
    return new OnlineOrder(
      order.totalPrice,
      order.customerName,
      order.isPaid,
      order.deliveryAddress
    );
  }
}
