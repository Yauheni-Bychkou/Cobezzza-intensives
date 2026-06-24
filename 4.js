// Необходимо создать функцию - конструктор, которая создает пользователя с заданным именем(имя и фамилия) и возрастом.
// А также, необходимо определить функции, `sayName`(возвращает полное имя) и`has18`(true, если есть 18)
//   ```js
// const user = new User('Andrey', 'Kobets', 35);

// // true
// user.has18();

// // 'Andrey Kobets'
// user.sayName(); 
// ```
//   ```js
// const user = new User({
//   fname: 'Andrey',
//   lname: 'Kobets',
//   age: 35
// });


// // true
// user.has18();

// // 'Andrey Kobets'
// user.sayName();
// ```

function User ({fname, lname, age}) {
  this.age = age
  this.lname = lname
  this.fname = fname

  this.has18 = function () {
    return this.age >= 18
  }

  this.sayName = function () {
    return `${this.fname} ${this.lname}`
  }
}