// Необходимо создать класс Деньги, у которого входным параметром будет количество средств.
// Также следует создать классы для Доллара, Евро и Рубля, которые наследуются от Деньги.
// Конструктор Доллара будет принимать в качестве параметра не только число, но и экземпляр другого дочернего класса от Деньги; 
// в таком случае вторым параметром можно передать курс конвертации.
// Курс конвертации можно изменять с помощью метода.Задание нужно выполнить двумя способами: с использованием классов ES6 и с помощью функций.


// 

// // 1.3
// dollar.get(); 

// // Надо сделать так, чтобы метод setMod можно было "чейнить"
// dollar.setMod(80).get(); // 1.2

class Money {
  constructor (countMoney) {
    this.countMoney = countMoney
  }
}

class Dollar {
  constructor (currency, course) {
    this.currency = currency
    this.course = course
  }

  get() {
    return (this.currency.countMoney / this.course).toFixed(2)
  }

  setMod(course) {
    this.course = course

    return this
  }
}

class Rub extends Money {
  constructor (countMoney) {
    super(countMoney)
  }

  get() {
    return this.countMoney
  }
}

class Euro extends Money {
  constructor(countMoney) {
    super(countMoney)
  }

  get () {
    return this.countMoney
  }
}

const rub = new Rub(100);

const dollar = new Dollar(rub, 75);
console.log(dollar.get());

// ---
function Money1 (countMoney) {
  this.countMoney = countMoney
}

function Rub1 (countMoney) {
  Money1.call(this, countMoney)
  this.get = function () {
    return this.countMoney
  }
}

function Dollar1 (currency, course) {
  this.currency = currency
  this.course = course
  
  this.get = function () {
    return (this.currency.countMoney / this.course).toFixed(2)
  }

  this.setMod = function (course) {
    this.course = course

    return this
  }
}

Rub1.prototype = Object.create(Money1.prototype)
Rub1.prototype.constructor = Rub1



