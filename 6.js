// Необходимо написать реализовать Result, который представляет собой обёртку над данными, которые могут содержать ошибку.
// У контейнера также должен быть метод`unwrap`, который либо просто возвращает данные, либо выбрасывает исключение, если есть ошибка.
// Контейнер должен реализовывать интерфейс`Thenable`.


class Result {
  constructor(data) {
    this.data = data
    this.isError = data instanceof Error
  }

  unwrap () {
    if (this.isError) {
      throw Error(this.data.message)
    }

    return this.data
  }

  then(cb) {
    if(!this.isError && cb) {
      return new Result(cb(this.data))
    }

    return this
  }

  catch (cb) {
    if (this.isError) {
      try {
        const result = cb(this.data)
        return result instanceof Result ? result : new Result(result)
      } catch (err) {
        return new Result(err) // ✅ Превращаем ошибку в Result
      }
    }

    return this
  }
}

// Данных нет
const data1 = new Result(new Error('Boom!'));

console.log(data.isError); // true

try {
  data1.unwrap();

} catch (err) {
  console.log(err.message === 'Boom!');
}

data1
  .then(console.log) // Не вызовется
  .catch((err) => `${ err.message } больше не ошибка`)
  .then(console.log) // Boom! больше не ошибка