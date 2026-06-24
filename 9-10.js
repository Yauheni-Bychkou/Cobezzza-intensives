// Необходимо создать класс KVStorage, который реализует базовый CRUD API для работы с локальным хранилищем.
// Конструктор класса должен принимать первым параметром "движок" или "стратегию", определяющую, где именно хранить данные.
// Движки следует хранить как статические свойства класса.
// Методы класса должны возвращать Promise.Следует реализовать два движка: localStorage и IndexedDB.

class KVStorage {
  static localStorage = window.localStorage

  constructor(storage) {
    this.storage = storage
  }

  async set (key, value) {
    this.storage.setItem(key, JSON.stringify(value))
  }

  async read (key) {
    return JSON.parse(this.storage.getItem(key)) ?? null
  }

  async update (key, value) {
    this.storage.setItem(key, JSON.stringify(value))
  }

  async delete (key) {
    this.storage.removeItem(key)
  }
}

const storage = new KVStorage(KVStorage.localStorage);

console.log(storage.set('foo', { bla: 1 }));

