export class Order 
{
  #totalPrice;
  #customerName;
  #isPaid;

  constructor(totalPrice = 0, customerName = "Гость", isPaid = false) 
  {
    this.#totalPrice = totalPrice;
    this.#customerName = customerName;
    this.#isPaid = isPaid;
  }

  get totalPrice() 
  {
    return this.#totalPrice;
  }

  set totalPrice(value) 
  {
    if (value >= 0) {
      this.#totalPrice = value;
    } else {
      console.log("Цена не может быть меньше нуля");
    }
  }

  get customerName() {
    return this.#customerName;
  }

  set customerName(value) {
    this.#customerName = value;
  }

  get isPaid() {
    return this.#isPaid;
  }

  set isPaid(value) {
    this.#isPaid = value;
  }

  #applyDiscount() {
    this.#totalPrice = this.#totalPrice * 0.9;
  }

  makeDiscount() {
    this.#applyDiscount();
  }

  show() {
    console.log("Заказчик:", this.#customerName);
    console.log("Сумма заказа:", this.#totalPrice);
    console.log("Оплачен:", this.#isPaid);
  }

  delete() {
    this.#totalPrice = null;
    this.#customerName = null;
    this.#isPaid = null;
    Object.freeze(this);
    console.log("Заказ удален");
  }

  copy() {
    return this;
  }

  static clone(order) {
    return new Order(order.totalPrice, order.customerName, order.isPaid);
  }
}
