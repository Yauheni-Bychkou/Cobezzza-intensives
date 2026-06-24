// Необходимо написать аналог `Object.create` с использованием ключевого слова`__proto__`.
// objectCreate({a: 1});


function objectCreate (obj) {
  return {
    __proto__: obj
  }
}

// Необходимо написать аналог `Object.create` с использованием`Object.setPrototypeOf`.


function objectCreate2 (obj) {
  const result = {}
  Object.setPrototypeOf(result, obj)

  return result
}


// Необходимо написать аналог `Object.create` с использованием`new function`.

function objectCreate3 (obj) {
  function F () {}
  F.prototype = obj
  
  return new F() 
}
