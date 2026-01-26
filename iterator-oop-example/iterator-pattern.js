// EN: Iterator Pattern in OOP - Complete Example (JavaScript)
// RU: Паттерн Итератор в ООП - Полный Пример (JavaScript)

// ============================================
// EN: 1. Base Iterator Class
// RU: 1. Базовый Класс Итератора
// ============================================

// EN: Base Iterator class that defines the contract for all iterators
// RU: Базовый класс Итератора, который определяет контракт для всех итераторов
class BaseIterator {
  // EN: Returns the next element in the collection
  // RU: Возвращает следующий элемент в коллекции
  next() {
    throw new Error("Method next() must be implemented");
  }

  // EN: Checks if there are more elements to iterate
  // RU: Проверяет, есть ли еще элементы для итерации
  hasNext() {
    throw new Error("Method hasNext() must be implemented");
  }

  // EN: Resets the iterator to the beginning
  // RU: Сбрасывает итератор к началу
  reset() {
    throw new Error("Method reset() must be implemented");
  }
}

// ============================================
// EN: 2. Concrete Iterator Implementations
// RU: 2. Конкретные Реализации Итератора
// ============================================

// EN: Array Iterator - iterates over an array in forward direction
// RU: Итератор Массива - перебирает массив в прямом направлении
class ArrayIterator extends BaseIterator {
  constructor(collection) {
    super();
    this.collection = collection;
    this.position = 0;
  }

  next() {
    if (this.hasNext()) {
      return {
        value: this.collection[this.position++],
        done: false,
      };
    }
    return {
      value: undefined,
      done: true,
    };
  }

  hasNext() {
    return this.position < this.collection.length;
  }

  reset() {
    this.position = 0;
  }

  // EN: Additional method - get current position
  // RU: Дополнительный метод - получить текущую позицию
  getCurrentPosition() {
    return this.position;
  }
}

// EN: Reverse Iterator - iterates over an array in backward direction
// RU: Обратный Итератор - перебирает массив в обратном направлении
class ReverseArrayIterator extends BaseIterator {
  constructor(collection) {
    super();
    this.collection = collection;
    this.position = collection.length - 1;
  }

  next() {
    if (this.hasNext()) {
      return {
        value: this.collection[this.position--],
        done: false,
      };
    }
    return {
      value: undefined,
      done: true,
    };
  }

  hasNext() {
    return this.position >= 0;
  }

  reset() {
    this.position = this.collection.length - 1;
  }
}

// EN: Step Iterator - iterates with a custom step size
// RU: Шаговый Итератор - перебирает с заданным размером шага
class StepIterator extends BaseIterator {
  constructor(collection, step = 1) {
    super();
    this.collection = collection;
    this.step = step;
    this.position = 0;
  }

  next() {
    if (this.hasNext()) {
      const value = this.collection[this.position];
      this.position += this.step;
      return {
        value,
        done: false,
      };
    }
    return {
      value: undefined,
      done: true,
    };
  }

  hasNext() {
    return this.position < this.collection.length;
  }

  reset() {
    this.position = 0;
  }
}

// EN: Shuffle Iterator - iterates in random order
// RU: Случайный Итератор - перебирает в случайном порядке
class ShuffleIterator extends BaseIterator {
  constructor(collection) {
    super();
    this.collection = collection;
    this.indices = this.shuffleIndices(collection.length);
    this.position = 0;
  }

  shuffleIndices(length) {
    const indices = Array.from({ length }, (_, i) => i);
    // Fisher-Yates shuffle algorithm
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices;
  }

  next() {
    if (this.hasNext()) {
      return {
        value: this.collection[this.indices[this.position++]],
        done: false,
      };
    }
    return {
      value: undefined,
      done: true,
    };
  }

  hasNext() {
    return this.position < this.indices.length;
  }

  reset() {
    this.position = 0;
    this.indices = this.shuffleIndices(this.collection.length);
  }
}

// ============================================
// EN: 3. Base Collection Class
// RU: 3. Базовый Класс Коллекции
// ============================================

// EN: Base collection class - any collection that can be iterated
// RU: Базовый класс коллекции - любая коллекция, которую можно перебрать
class BaseCollection {
  // EN: Creates and returns an iterator for this collection
  // RU: Создает и возвращает итератор для этой коллекции
  createIterator() {
    throw new Error("Method createIterator() must be implemented");
  }
}

// ============================================
// EN: 4. Book Example - Library System
// RU: 4. Пример с Книгами - Библиотечная Система
// ============================================

// EN: Book class - represents a single book
// RU: Класс Книга - представляет одну книгу
class Book {
  constructor(title, author, year, isbn) {
    this.title = title;
    this.author = author;
    this.year = year;
    this.isbn = isbn;
  }

  toString() {
    return `📚 "${this.title}" by ${this.author} (${this.year})`;
  }
}

// EN: BookCollection - collection of books with multiple iteration strategies
// RU: Коллекция Книг - коллекция книг с различными стратегиями итерации
class BookCollection extends BaseCollection {
  constructor() {
    super();
    this.books = [];
  }

  // EN: Add a book to the collection
  // RU: Добавить книгу в коллекцию
  addBook(book) {
    this.books.push(book);
  }

  // EN: Remove a book by ISBN
  // RU: Удалить книгу по ISBN
  removeBook(isbn) {
    const index = this.books.findIndex((book) => book.isbn === isbn);
    if (index !== -1) {
      this.books.splice(index, 1);
      return true;
    }
    return false;
  }

  // EN: Get number of books
  // RU: Получить количество книг
  getCount() {
    return this.books.length;
  }

  // EN: Default iterator - forward iteration
  // RU: Итератор по умолчанию - прямая итерация
  createIterator() {
    return new ArrayIterator(this.books);
  }

  // EN: Create reverse iterator
  // RU: Создать обратный итератор
  createReverseIterator() {
    return new ReverseArrayIterator(this.books);
  }

  // EN: Create filtered iterator - only books by specific author
  // RU: Создать фильтрующий итератор - только книги конкретного автора
  createAuthorIterator(author) {
    const filteredBooks = this.books.filter((book) => book.author === author);
    return new ArrayIterator(filteredBooks);
  }

  // EN: Create filtered iterator - only books from specific year range
  // RU: Создать фильтрующий итератор - только книги из определенного диапазона лет
  createYearRangeIterator(startYear, endYear) {
    const filteredBooks = this.books.filter(
      (book) => book.year >= startYear && book.year <= endYear
    );
    return new ArrayIterator(filteredBooks);
  }
}

// ============================================
// EN: 5. Music Example - Playlist System
// RU: 5. Пример с Музыкой - Система Плейлиста
// ============================================

// EN: Song class - represents a single song
// RU: Класс Песня - представляет одну песню
class Song {
  constructor(title, artist, duration, genre) {
    this.title = title;
    this.artist = artist;
    this.duration = duration; // in seconds
    this.genre = genre;
  }

  toString() {
    const minutes = Math.floor(this.duration / 60);
    const seconds = this.duration % 60;
    return `🎵 "${this.title}" - ${this.artist} [${minutes}:${seconds.toString().padStart(2, "0")}]`;
  }
}

// EN: Playlist Collection - collection of songs
// RU: Коллекция Плейлиста - коллекция песен
class Playlist extends BaseCollection {
  constructor(name) {
    super();
    this.name = name;
    this.songs = [];
  }

  addSong(song) {
    this.songs.push(song);
  }

  removeSong(title) {
    const index = this.songs.findIndex((song) => song.title === title);
    if (index !== -1) {
      this.songs.splice(index, 1);
      return true;
    }
    return false;
  }

  getCount() {
    return this.songs.length;
  }

  getName() {
    return this.name;
  }

  // EN: Default iterator - normal playback
  // RU: Итератор по умолчанию - обычное воспроизведение
  createIterator() {
    return new ArrayIterator(this.songs);
  }

  // EN: Shuffle mode iterator
  // RU: Итератор режима перемешивания
  createShuffleIterator() {
    return new ShuffleIterator(this.songs);
  }

  // EN: Genre filter iterator
  // RU: Итератор с фильтром по жанру
  createGenreIterator(genre) {
    const filtered = this.songs.filter((song) => song.genre === genre);
    return new ArrayIterator(filtered);
  }

  // EN: Artist filter iterator
  // RU: Итератор с фильтром по исполнителю
  createArtistIterator(artist) {
    const filtered = this.songs.filter((song) => song.artist === artist);
    return new ArrayIterator(filtered);
  }
}

// ============================================
// EN: 6. Advanced Example - Employee Database
// RU: 6. Продвинутый Пример - База Данных Сотрудников
// ============================================

// EN: Employee class
// RU: Класс Сотрудник
class Employee {
  constructor(id, name, department, salary, position) {
    this.id = id;
    this.name = name;
    this.department = department;
    this.salary = salary;
    this.position = position;
  }

  toString() {
    return `👤 ${this.name} (${this.position}) - ${this.department} - $${this.salary}`;
  }
}

// EN: Department Iterator - iterates by department groups
// RU: Итератор по Отделам - перебирает по группам отделов
class DepartmentIterator extends BaseIterator {
  constructor(employees, department) {
    super();
    this.employees = employees.filter((emp) => emp.department === department);
    this.position = 0;
  }

  next() {
    if (this.hasNext()) {
      return {
        value: this.employees[this.position++],
        done: false,
      };
    }
    return {
      value: undefined,
      done: true,
    };
  }

  hasNext() {
    return this.position < this.employees.length;
  }

  reset() {
    this.position = 0;
  }
}

// EN: Salary Range Iterator - iterates by salary range
// RU: Итератор по Диапазону Зарплат - перебирает по диапазону зарплат
class SalaryRangeIterator extends BaseIterator {
  constructor(employees, minSalary, maxSalary) {
    super();
    this.employees = employees.filter(
      (emp) => emp.salary >= minSalary && emp.salary <= maxSalary
    );
    this.position = 0;
  }

  next() {
    if (this.hasNext()) {
      return {
        value: this.employees[this.position++],
        done: false,
      };
    }
    return {
      value: undefined,
      done: true,
    };
  }

  hasNext() {
    return this.position < this.employees.length;
  }

  reset() {
    this.position = 0;
  }
}

// EN: Employee Database Collection
// RU: Коллекция База Данных Сотрудников
class EmployeeDatabase extends BaseCollection {
  constructor() {
    super();
    this.employees = [];
  }

  addEmployee(employee) {
    this.employees.push(employee);
  }

  removeEmployee(id) {
    const index = this.employees.findIndex((emp) => emp.id === id);
    if (index !== -1) {
      this.employees.splice(index, 1);
      return true;
    }
    return false;
  }

  getCount() {
    return this.employees.length;
  }

  createIterator() {
    return new ArrayIterator(this.employees);
  }

  createDepartmentIterator(department) {
    return new DepartmentIterator(this.employees, department);
  }

  createSalaryRangeIterator(minSalary, maxSalary) {
    return new SalaryRangeIterator(this.employees, minSalary, maxSalary);
  }

  createPositionIterator(position) {
    const filtered = this.employees.filter((emp) => emp.position === position);
    return new ArrayIterator(filtered);
  }
}

// ============================================
// EN: 7. Usage Examples
// RU: 7. Примеры Использования
// ============================================

console.log("=== 📚 BOOK COLLECTION EXAMPLE ===\n");

// EN: Create book collection
// RU: Создаем коллекцию книг
const library = new BookCollection();

library.addBook(
  new Book("Clean Code", "Robert C. Martin", 2008, "978-0132350884")
);
library.addBook(
  new Book("The Pragmatic Programmer", "Andy Hunt", 1999, "978-0201616224")
);
library.addBook(
  new Book("Design Patterns", "Gang of Four", 1994, "978-0201633610")
);
library.addBook(
  new Book("Refactoring", "Martin Fowler", 1999, "978-0201485677")
);
library.addBook(
  new Book("Code Complete", "Steve McConnell", 2004, "978-0735619678")
);
library.addBook(
  new Book("JavaScript: The Good Parts", "Douglas Crockford", 2008, "978-0596517748")
);

// EN: Forward iteration
// RU: Прямая итерация
console.log("📖 Forward iteration:");
const forwardIterator = library.createIterator();
while (forwardIterator.hasNext()) {
  const result = forwardIterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

// EN: Reverse iteration
// RU: Обратная итерация
console.log("\n📖 Reverse iteration:");
const reverseIterator = library.createReverseIterator();
while (reverseIterator.hasNext()) {
  const result = reverseIterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

// EN: Filter by year range
// RU: Фильтр по диапазону лет
console.log("\n📖 Books from 1990-2000:");
const yearIterator = library.createYearRangeIterator(1990, 2000);
while (yearIterator.hasNext()) {
  const result = yearIterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

// EN: Filter by author
// RU: Фильтр по автору
console.log("\n📖 Books by Robert C. Martin:");
const authorIterator = library.createAuthorIterator("Robert C. Martin");
while (authorIterator.hasNext()) {
  const result = authorIterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

console.log("\n=== 🎵 PLAYLIST EXAMPLE ===\n");

// EN: Create playlist
// RU: Создаем плейлист
const myPlaylist = new Playlist("My Coding Playlist");

myPlaylist.addSong(new Song("Bohemian Rhapsody", "Queen", 354, "Rock"));
myPlaylist.addSong(new Song("Stairway to Heaven", "Led Zeppelin", 482, "Rock"));
myPlaylist.addSong(new Song("Billie Jean", "Michael Jackson", 294, "Pop"));
myPlaylist.addSong(new Song("Hotel California", "Eagles", 391, "Rock"));
myPlaylist.addSong(new Song("Smells Like Teen Spirit", "Nirvana", 301, "Rock"));
myPlaylist.addSong(new Song("Thriller", "Michael Jackson", 357, "Pop"));
myPlaylist.addSong(new Song("Sweet Child O' Mine", "Guns N' Roses", 356, "Rock"));

// EN: Normal playback
// RU: Обычное воспроизведение
console.log(`🎧 Playing "${myPlaylist.getName()}" (Normal):`);
const normalIterator = myPlaylist.createIterator();
while (normalIterator.hasNext()) {
  const result = normalIterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

// EN: Shuffle mode
// RU: Режим перемешивания
console.log(`\n🔀 Playing "${myPlaylist.getName()}" (Shuffle):`);
const shuffleIterator = myPlaylist.createShuffleIterator();
while (shuffleIterator.hasNext()) {
  const result = shuffleIterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

// EN: Filter by genre
// RU: Фильтр по жанру
console.log(`\n🎸 Playing only Rock songs:`);
const rockIterator = myPlaylist.createGenreIterator("Rock");
while (rockIterator.hasNext()) {
  const result = rockIterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

// EN: Filter by artist
// RU: Фильтр по исполнителю
console.log(`\n👑 Playing only Michael Jackson songs:`);
const mjIterator = myPlaylist.createArtistIterator("Michael Jackson");
while (mjIterator.hasNext()) {
  const result = mjIterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

console.log("\n=== 🎯 STEP ITERATOR EXAMPLE ===\n");

// EN: Create array of numbers and iterate with step
// RU: Создаем массив чисел и перебираем с шагом
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]");

console.log("\n➡️ Every 2nd number:");
const step2Iterator = new StepIterator(numbers, 2);
while (step2Iterator.hasNext()) {
  const result = step2Iterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

console.log("\n➡️ Every 3rd number:");
const step3Iterator = new StepIterator(numbers, 3);
while (step3Iterator.hasNext()) {
  const result = step3Iterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

console.log("\n=== 👥 EMPLOYEE DATABASE EXAMPLE ===\n");

// EN: Create employee database
// RU: Создаем базу данных сотрудников
const company = new EmployeeDatabase();

company.addEmployee(new Employee(1, "Alice Johnson", "Engineering", 95000, "Senior Developer"));
company.addEmployee(new Employee(2, "Bob Smith", "Engineering", 75000, "Developer"));
company.addEmployee(new Employee(3, "Carol Williams", "Marketing", 65000, "Marketing Manager"));
company.addEmployee(new Employee(4, "David Brown", "Engineering", 85000, "Tech Lead"));
company.addEmployee(new Employee(5, "Eve Davis", "Sales", 70000, "Sales Representative"));
company.addEmployee(new Employee(6, "Frank Miller", "Marketing", 60000, "Content Writer"));
company.addEmployee(new Employee(7, "Grace Wilson", "Engineering", 120000, "Engineering Manager"));
company.addEmployee(new Employee(8, "Henry Moore", "Sales", 90000, "Sales Manager"));

// EN: All employees
// RU: Все сотрудники
console.log("👥 All Employees:");
const allEmployees = company.createIterator();
while (allEmployees.hasNext()) {
  const result = allEmployees.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

// EN: Filter by department
// RU: Фильтр по отделу
console.log("\n💻 Engineering Department:");
const engineeringIterator = company.createDepartmentIterator("Engineering");
while (engineeringIterator.hasNext()) {
  const result = engineeringIterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

// EN: Filter by salary range
// RU: Фильтр по диапазону зарплат
console.log("\n💰 Employees earning $80,000 - $100,000:");
const salaryIterator = company.createSalaryRangeIterator(80000, 100000);
while (salaryIterator.hasNext()) {
  const result = salaryIterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

// EN: Filter by position
// RU: Фильтр по должности
console.log("\n👨‍💼 All Managers:");
const managersIterator = company.createPositionIterator("Engineering Manager");
const salesManagersIterator = company.createPositionIterator("Sales Manager");
const marketingManagersIterator = company.createPositionIterator("Marketing Manager");

while (managersIterator.hasNext()) {
  const result = managersIterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}
while (salesManagersIterator.hasNext()) {
  const result = salesManagersIterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}
while (marketingManagersIterator.hasNext()) {
  const result = marketingManagersIterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

// ============================================
// EN: 8. Benefits of Iterator Pattern
// RU: 8. Преимущества Паттерна Итератор
// ============================================

console.log("\n=== 📋 ITERATOR PATTERN BENEFITS ===\n");

console.log(`
EN: BENEFITS:
✅ Single Responsibility - separates traversal logic from collection
✅ Open/Closed Principle - can add new iterators without changing collection
✅ Multiple iterations - can iterate same collection in different ways simultaneously
✅ Uniform interface - same way to traverse different collections
✅ Encapsulation - hides internal structure of collection
✅ Lazy evaluation - can iterate large collections efficiently
✅ Custom iteration - can create complex iteration logic (filter, reverse, shuffle, etc.)

RU: ПРЕИМУЩЕСТВА:
✅ Единственная ответственность - отделяет логику обхода от коллекции
✅ Принцип открытости/закрытости - можно добавлять новые итераторы без изменения коллекции
✅ Множественные итерации - можно одновременно перебирать одну коллекцию разными способами
✅ Единообразный интерфейс - одинаковый способ обхода разных коллекций
✅ Инкапсуляция - скрывает внутреннюю структуру коллекции
✅ Ленивые вычисления - можно эффективно перебирать большие коллекции
✅ Пользовательская итерация - можно создавать сложную логику обхода (фильтр, обратный порядок, случайный, и т.д.)
`);
