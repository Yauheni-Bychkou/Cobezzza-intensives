// Необходимо создать класс, реализующий функционал логирования ошибок.
// Все глобальные исключения и необработанные Promise должны логироваться автоматически.
// Класс должен предоставлять декоратор для функций, который добавляет логирование при возникновении ошибок(при этом исключения не должны блокироваться).

class ErrorLogger {
  constructor () {
    this.init()
  }

  init () {
    process.on('uncaughtException', (error) => {
      // this.log(error);
      console.log('uncaughtException', error);
      
    });

    process.on('unhandledRejection', (error) => {
      // this.log(error);
      console.log('unhandledRejection', error);
    });
  }

  decorate(fn) {
    return (...args)=> {
      try {
        return fn(...args)
      } catch (err) {
        console.log('decorate err');
        
        throw err;
      }
    }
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