// Необходимо написать функцию, которая принимает iterable объектов и функцию callback.
// В случае возникновения исключения во время работы callback,
//  а также после его успешного выполнения, у каждого из переданных объектов должен вызываться метод destructor.
// При этом исключение всё равно должно быть проброшено наверх.
// Если в момент вызова метода destructor будет выброшено ещё одно исключение, оно не должно блокировать вызовы остальных деструкторов.


function tryWith(arrIter, cb) {
  let originalError = null

  try {
    cb(...arrIter)
  } catch (err) {
    originalError = err
  } finally {
    for(const item of arrIter) {
      try {
        item.destructor()
      } catch(destructorErr) {
        console.log('err', destructorErr);
      }
    }
  }

  if(originalError !== null) {
    throw originalError
  }
}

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