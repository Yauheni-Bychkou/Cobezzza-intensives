// Необходимо реализовать класс Option, который представляет собой обёртку над данными, которые могут отсутствовать.
// У контейнера также должен быть метод`unwrap`, который либо просто возвращает данные, либо выбрасывает исключение, если данных нет.
// Контейнер должен реализовывать интерфейс`Thenable`.


class Option {
  static None = Symbol('None')

  constructor(data) {
    this.isNone = data === Option.None
    this.value = this.isNone ? null : data
  }

  unwrap () {
    if(this.isNone) {
      throw new Error('The container has no data')
    }

    return this.value
  }

  then (cb) {
    if(!this.isNone) {
      const result = cb ? cb(this.value) : this.value
  
      return result instanceof Option ? result : new Option(result)
    }

    return new Option(Option.None);
  }

  or (alternativeOption) {
    if (!this.isNone) {
      return this
    }

    if(alternativeOption instanceof Option) {
      return alternativeOption
    }

    return new Option(alternativeOption);
  }
}


// Данных нет
const data1 = new Option(Option.None);

console.log(data.isNone); // true

try {
  data1.unwrap();

} catch (err) {
  console.log(err.message === 'The container has no data');
}

data1
  .then(console.log) // Не вызовется
  .or(new Option('Данные есть'))
  .then(console.log) // Данные есть