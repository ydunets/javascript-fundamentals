// EN: Iterator Pattern in OOP - Complete Example
// RU: Паттерн Итератор в ООП - Полный Пример

// ============================================
// EN: 1. Iterator Interface
// RU: 1. Интерфейс Итератора
// ============================================

// EN: Generic Iterator interface that defines the contract for all iterators
// RU: Общий интерфейс Итератора, который определяет контракт для всех итераторов
interface Iterator<T> {
  // EN: Returns the next element in the collection
  // RU: Возвращает следующий элемент в коллекции
  next(): IteratorResult<T>;

  // EN: Checks if there are more elements to iterate
  // RU: Проверяет, есть ли еще элементы для итерации
  hasNext(): boolean;

  // EN: Resets the iterator to the beginning
  // RU: Сбрасывает итератор к началу
  reset(): void;
}

// EN: Result of iteration containing value and done flag
// RU: Результат итерации, содержащий значение и флаг завершения
interface IteratorResult<T> {
  value: T | undefined;
  done: boolean;
}

// ============================================
// EN: 2. Collection Interface
// RU: 2. Интерфейс Коллекции
// ============================================

// EN: Iterable collection interface - any collection that can be iterated
// RU: Интерфейс итерируемой коллекции - любая коллекция, которую можно перебрать
interface IterableCollection<T> {
  // EN: Creates and returns an iterator for this collection
  // RU: Создает и возвращает итератор для этой коллекции
  createIterator(): Iterator<T>;
}

// ============================================
// EN: 3. Concrete Iterator Implementation
// RU: 3. Конкретная Реализация Итератора
// ============================================

// EN: Array Iterator - iterates over an array in forward direction
// RU: Итератор Массива - перебирает массив в прямом направлении
class ArrayIterator<T> implements Iterator<T> {
  private position: number = 0;
  private collection: T[];

  constructor(collection: T[]) {
    this.collection = collection;
  }

  next(): IteratorResult<T> {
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

  hasNext(): boolean {
    return this.position < this.collection.length;
  }

  reset(): void {
    this.position = 0;
  }

  // EN: Additional method - get current position
  // RU: Дополнительный метод - получить текущую позицию
  getCurrentPosition(): number {
    return this.position;
  }
}

// EN: Reverse Iterator - iterates over an array in backward direction
// RU: Обратный Итератор - перебирает массив в обратном направлении
class ReverseArrayIterator<T> implements Iterator<T> {
  private position: number;
  private collection: T[];

  constructor(collection: T[]) {
    this.collection = collection;
    this.position = collection.length - 1;
  }

  next(): IteratorResult<T> {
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

  hasNext(): boolean {
    return this.position >= 0;
  }

  reset(): void {
    this.position = this.collection.length - 1;
  }
}

// ============================================
// EN: 4. Concrete Collection Implementation
// RU: 4. Конкретная Реализация Коллекции
// ============================================

// EN: Book class - represents a single book
// RU: Класс Книга - представляет одну книгу
class Book {
  constructor(
    public title: string,
    public author: string,
    public year: number,
    public isbn: string
  ) {}

  toString(): string {
    return `📚 "${this.title}" by ${this.author} (${this.year})`;
  }
}

// EN: BookCollection - collection of books with multiple iteration strategies
// RU: Коллекция Книг - коллекция книг с различными стратегиями итерации
class BookCollection implements IterableCollection<Book> {
  private books: Book[] = [];

  // EN: Add a book to the collection
  // RU: Добавить книгу в коллекцию
  addBook(book: Book): void {
    this.books.push(book);
  }

  // EN: Remove a book by ISBN
  // RU: Удалить книгу по ISBN
  removeBook(isbn: string): boolean {
    const index = this.books.findIndex((book) => book.isbn === isbn);
    if (index !== -1) {
      this.books.splice(index, 1);
      return true;
    }
    return false;
  }

  // EN: Get number of books
  // RU: Получить количество книг
  getCount(): number {
    return this.books.length;
  }

  // EN: Default iterator - forward iteration
  // RU: Итератор по умолчанию - прямая итерация
  createIterator(): Iterator<Book> {
    return new ArrayIterator<Book>(this.books);
  }

  // EN: Create reverse iterator
  // RU: Создать обратный итератор
  createReverseIterator(): Iterator<Book> {
    return new ReverseArrayIterator<Book>(this.books);
  }

  // EN: Create filtered iterator - only books by specific author
  // RU: Создать фильтрующий итератор - только книги конкретного автора
  createAuthorIterator(author: string): Iterator<Book> {
    const filteredBooks = this.books.filter((book) => book.author === author);
    return new ArrayIterator<Book>(filteredBooks);
  }

  // EN: Create filtered iterator - only books from specific year range
  // RU: Создать фильтрующий итератор - только книги из определенного диапазона лет
  createYearRangeIterator(startYear: number, endYear: number): Iterator<Book> {
    const filteredBooks = this.books.filter(
      (book) => book.year >= startYear && book.year <= endYear
    );
    return new ArrayIterator<Book>(filteredBooks);
  }
}

// ============================================
// EN: 5. Advanced Iterator - Step Iterator
// RU: 5. Продвинутый Итератор - Шаговый Итератор
// ============================================

// EN: Step Iterator - iterates with a custom step size
// RU: Шаговый Итератор - перебирает с заданным размером шага
class StepIterator<T> implements Iterator<T> {
  private position: number = 0;
  private collection: T[];
  private step: number;

  constructor(collection: T[], step: number = 1) {
    this.collection = collection;
    this.step = step;
  }

  next(): IteratorResult<T> {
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

  hasNext(): boolean {
    return this.position < this.collection.length;
  }

  reset(): void {
    this.position = 0;
  }
}

// ============================================
// EN: 6. Complex Example - Playlist
// RU: 6. Сложный Пример - Плейлист
// ============================================

// EN: Song class
// RU: Класс Песня
class Song {
  constructor(
    public title: string,
    public artist: string,
    public duration: number, // in seconds
    public genre: string
  ) {}

  toString(): string {
    const minutes = Math.floor(this.duration / 60);
    const seconds = this.duration % 60;
    return `🎵 "${this.title}" - ${this.artist} [${minutes}:${seconds.toString().padStart(2, "0")}]`;
  }
}

// EN: Shuffle Iterator - iterates in random order
// RU: Случайный Итератор - перебирает в случайном порядке
class ShuffleIterator<T> implements Iterator<T> {
  private indices: number[];
  private position: number = 0;
  private collection: T[];

  constructor(collection: T[]) {
    this.collection = collection;
    this.indices = this.shuffleIndices(collection.length);
  }

  private shuffleIndices(length: number): number[] {
    const indices = Array.from({ length }, (_, i) => i);
    // Fisher-Yates shuffle algorithm
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices;
  }

  next(): IteratorResult<T> {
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

  hasNext(): boolean {
    return this.position < this.indices.length;
  }

  reset(): void {
    this.position = 0;
    this.indices = this.shuffleIndices(this.collection.length);
  }
}

// EN: Playlist Collection
// RU: Коллекция Плейлиста
class Playlist implements IterableCollection<Song> {
  private songs: Song[] = [];
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  addSong(song: Song): void {
    this.songs.push(song);
  }

  removeSong(title: string): boolean {
    const index = this.songs.findIndex((song) => song.title === title);
    if (index !== -1) {
      this.songs.splice(index, 1);
      return true;
    }
    return false;
  }

  getCount(): number {
    return this.songs.length;
  }

  // EN: Default iterator - normal playback
  // RU: Итератор по умолчанию - обычное воспроизведение
  createIterator(): Iterator<Song> {
    return new ArrayIterator<Song>(this.songs);
  }

  // EN: Shuffle mode iterator
  // RU: Итератор режима перемешивания
  createShuffleIterator(): Iterator<Song> {
    return new ShuffleIterator<Song>(this.songs);
  }

  // EN: Genre filter iterator
  // RU: Итератор с фильтром по жанру
  createGenreIterator(genre: string): Iterator<Song> {
    const filtered = this.songs.filter((song) => song.genre === genre);
    return new ArrayIterator<Song>(filtered);
  }

  getName(): string {
    return this.name;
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
  new Book(
    "Refactoring",
    "Martin Fowler",
    1999,
    "978-0201485677"
  )
);
library.addBook(
  new Book("Code Complete", "Steve McConnell", 2004, "978-0735619678")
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

console.log("\n=== 🎯 STEP ITERATOR EXAMPLE ===\n");

// EN: Create array of numbers and iterate with step
// RU: Создаем массив чисел и перебираем с шагом
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]");

console.log("\nEvery 2nd number:");
const step2Iterator = new StepIterator(numbers, 2);
while (step2Iterator.hasNext()) {
  const result = step2Iterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

console.log("\nEvery 3rd number:");
const step3Iterator = new StepIterator(numbers, 3);
while (step3Iterator.hasNext()) {
  const result = step3Iterator.next();
  if (!result.done) {
    console.log(`  ${result.value}`);
  }
}

// ============================================
// EN: 8. Benefits of Iterator Pattern
// RU: 8. Преимущества Паттерна Итератор
// ============================================

/*
EN: BENEFITS:
1. ✅ Single Responsibility - separates traversal logic from collection
2. ✅ Open/Closed Principle - can add new iterators without changing collection
3. ✅ Multiple iterations - can iterate same collection in different ways simultaneously
4. ✅ Uniform interface - same way to traverse different collections
5. ✅ Encapsulation - hides internal structure of collection
6. ✅ Lazy evaluation - can iterate large collections efficiently

RU: ПРЕИМУЩЕСТВА:
1. ✅ Единственная ответственность - отделяет логику обхода от коллекции
2. ✅ Принцип открытости/закрытости - можно добавлять новые итераторы без изменения коллекции
3. ✅ Множественные итерации - можно одновременно перебирать одну коллекцию разными способами
4. ✅ Единообразный интерфейс - одинаковый способ обхода разных коллекций
5. ✅ Инкапсуляция - скрывает внутреннюю структуру коллекции
6. ✅ Ленивые вычисления - можно эффективно перебирать большие коллекции
*/
