// Необходимо создать собственный класс ошибки, который будет представлять единый интерфейс для любых ошибок,
//  но будет поддерживать возможность получения "оригинальной" ошибки, если таковая имеется.


class MyError extends Error {
  constructor (textError, originalError) {
    super(textError)
    
    this.name = 'MyError'
    this.cause = originalError
  }
}

const err1 = new MyError('Simple error');
const err2 = new MyError('Wrapped error', new TypeError('Indalid data type'));

console.log(err2.cause.message === 'Indalid data type');
