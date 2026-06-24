// Необходимо добавить всем массивам в JavaScript метод`filterMap`, который принимает 2 функции: `filter` и`map`.
// [9, 16]

Array.prototype.filterMap = function(filterCb, mapCb) {
  if (this.length === 0) {
    return this
  }

  const result = []

  for(const item of this) {
    if (filterCb(item)) {
      result.push(mapCb(item))
    }
  }
  
  return result
}

[1, 2, 3, 4].filterMap((el) => el > 2, (el) => el ** 2);