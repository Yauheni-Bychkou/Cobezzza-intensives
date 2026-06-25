// Необходимо написать полифил для класса ошибок AggregateError.

class AggregateError {
  constructor (arrErrors, message) {
    super(message);
        
    this.name = 'AgregateError'
    this.message = message
    this.errors = arrErrors
  }
}

// }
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