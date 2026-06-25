# Cobezzza-intensives
ДЗ №1
Необходимо создать собственный класс ошибки, который будет представлять единый интерфейс для любых ошибок, но будет поддерживать возможность получения "оригинальной" ошибки, если таковая имеется.
```js
const err1 = new MyError('Simple error');
const err2 = new MyError('Wrapped error', new TypeError('Indalid data type'));
console.log(err2.cause.message === 'Indalid data type');
```
ДЗ №2
Необходимо написать полифил для класса ошибок AggregateError.
```js
try {
  throw new AggregateError([
    new Error("some error"),
  ], 'Hello');

} catch (e) {
  console.log(e instanceof AggregateError); // true
  console.log(e.message);                   // "Hello"
  console.log(e.name);                      // "AggregateError"
  console.log(e.errors);                    // [ Error: "some error" ]
}
```
ДЗ №3
Необходимо создать класс, реализующий функционал логирования ошибок.
Все глобальные исключения и необработанные Promise должны логироваться автоматически. Класс должен предоставлять декоратор для функций, который добавляет логирование при возникновении ошибок (при этом исключения не должны блокироваться).
```js
class ErrorLogger {
  decorate() {
  }
}

const logger = new ErrorLogger();

Promise.reject('haha'); // logger перехватит и выведет в консоль

setTimeout(() => {
  throw 'boom!'; // logger перехватит и выведет в консоль
}, 100);

const wrappedFn = logger.decorate(function () {
  throw 'bla!'; // logger перехватит и выведет в консоль
});

try {
  wrappedFn();

} catch (err) {
  console.log(err === 'bla!'); // true
}
```
ДЗ №4
Необходимо написать функцию, которая принимает iterable объектов и функцию callback. В случае возникновения исключения во время работы callback, а также после его успешного выполнения, у каждого из переданных объектов должен вызываться метод destructor. При этом исключение всё равно должно быть проброшено наверх. Если в момент вызова метода destructor будет выброшено ещё одно исключение, оно не должно блокировать вызовы остальных деструкторов.
```js
const resource1 = (() => {
  const cb = () => {
    console.log('Clicked!');
  };

  document.addEventListener('click', cb);

  return {
    destroyed: false,

    destructor() {
      this.destroyed = true;
      throw 'Oops!';
      document.removeEventListener('click', cb);
    }
  };
})();

const resource2 = (() => {
  const cb = () => {
    console.log('Clicked again!');
  };

  document.addEventListener('click', cb);

  return {
    destroyed: false,

    destructor() {
      this.destroyed = true;
      document.removeEventListener('click', cb);
    }
  };
})();

try {
  tryWith([resource1, resource2], (resource1, resource2) => {
    throw 'Bam!'
  })
} catch (err) {
  console.log(err === 'Bam!'); // true
  console.log(resource1.destroyed); // true
  console.log(resource2.destroyed); // true
}
```
ДЗ №5
Необходимо реализовать класс Option, который представляет собой обёртку над данными, которые могут отсутствовать. У контейнера также должен быть метод `unwrap`, который либо просто возвращает данные, либо выбрасывает исключение, если данных нет. Контейнер должен реализовывать интерфейс `Thenable`.
```js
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
```
ДЗ №6
Необходимо написать реализовать Result, который представляет собой обёртку над данными, которые могут содержать ошибку. У контейнера также должен быть метод `unwrap`, который либо просто возвращает данные, либо выбрасывает исключение, если есть ошибка. Контейнер должен реализовывать интерфейс `Thenable`.
```js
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
  .catch((err) => `${err.message} больше не ошибка`)
  .then(console.log) // Boom! больше не ошибка
```
ДЗ №7
Необходимо реализовать класс EventEmitter, который реализует следующую семантику: если испускается событие, у которого данные представляют собой наследник класса Error, и при этом у него нет слушателей, то должно быть сгенерировано исключение.
```js
class EventEmitter {
  on() {

  }

  off() {

  }

  emit() {

  }
}

const ee = new EventEmitter();

try {
  ee.emit('error', new Error('Ooops'));

} catch (err) {
  console.log(err.message === 'Ooops'); // true
}

try {
  ee.emit('haha', new TypeError('Ooops'));

} catch (err) {
  console.log(err.message === 'Ooops'); // true
}

try {
  ee.emit('error', 'Ooops');

} catch (err) {
  console.log(err.message === 'Ooops'); // Этот код никогда не вызовется
}

try {
  ee.on('error', (err) => {
    console.log('Gotcha!', err);
  });

  ee.emit('error', new Error('Ooops'));

} catch (err) {
  console.log(err.message === 'Ooops'); // Этот код никогда не вызовется
}
```
ДЗ №8
Необходимо расширить класс из предыдущего задания, добавив в него возможность "всплытия" ошибки до другого EventEmitter. Если ошибка не обрабатывается в текущем EventEmitter, то она должна всплыть до родителя (если таковой имеется), а если родителя нет, то должно быть выброшено исключение.
```js
const parent = new EventEmitter();

const ee = new EventEmitter(parent);

parent.on('error', (err) => {
  console.log(err.message);
});

ee.emit('error', new Error('Boom!'));

try {
  ee.emit('error2', new Error('Boom2!'));

} catch (err) {
  console.log(err.message === 'Boom2!'); // true
}
```
ДЗ №9
Необходимо расширить класс из предыдущего задания, добавив в него возможность предоставления потока событий в виде AsyncIterable. Для обычных событий и ошибок должны быть предоставлены отдельные потоки.
```js
const ee = new EventEmitter();

(async () => {
  for await (const err of ee.errors()) {
    console.log(err);
  }
})();

(async () => {
  for await (const err of ee) {
    console.log(err);
  }
})();

ee.emit('error', new Error('Boom!'));
ee.emit('not-error', 'some data');
```
ДЗ №10
Необходимо расширить класс из предыдущего задания, добавив в него возможность уничтожать созданные потоки событий. При уничтожении потока внутри циклов обработчиков должно быть сгенерировано исключение.
```js
const ee = new EventEmitter();

(async () => {
  try {
    for await (const err of ee.errors()) {
      console.log(err);
    }
  } catch (err) {
    console.log(err.message === 'The emitter was destroyed');
  }
})();

ee.emit('error', new Error('Boom!'));

ee.destroy();
```