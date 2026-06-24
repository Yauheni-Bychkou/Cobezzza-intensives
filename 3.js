// Необходимо реализовать конкретному массиву метод`toString`, который возвращает`$первыйЭлемент..$последнийЭлемент`.
// 1..4

Array.prototype.toString = function() {
  if (this.length === 0) {
    return ''
  }

  return `${this[0]}...${this[this.length - 1]}`
}

// addToString([1, 2, 3, 4]).toString()