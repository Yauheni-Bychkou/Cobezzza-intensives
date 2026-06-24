// Необходимо добавить всем строкам в JavaScript метод`capitalize`, который делает первую букву в строке заглавной.
// "foo".capitalize() // Foo

String.prototype.capitalize = function() {
  if (this.length === 0) {
    return this
  }
  
  return this[0].toUpperCase() + this.slice(1)
}