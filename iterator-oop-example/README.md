# Iterator Pattern in OOP - Complete Guide

## 📚 EN: Overview | RU: Обзор

**EN:** The Iterator pattern is a behavioral design pattern that allows sequential traversal through a complex data structure without exposing its internal representation. It provides a standard way to loop through a collection of objects.

**RU:** Паттерн Итератор - это поведенческий паттерн проектирования, который позволяет последовательно обходить сложную структуру данных, не раскрывая её внутреннее представление. Он предоставляет стандартный способ перебора коллекции объектов.

---

## 🎯 EN: Key Concepts | RU: Ключевые Концепции

### EN: Core Components
1. **Iterator Interface** - defines methods for traversal (`next()`, `hasNext()`, `reset()`)
2. **Concrete Iterator** - implements the iterator interface for specific collection types
3. **Collection Interface** - defines method to create an iterator
4. **Concrete Collection** - implements the collection and returns appropriate iterators

### RU: Основные Компоненты
1. **Интерфейс Итератора** - определяет методы для обхода (`next()`, `hasNext()`, `reset()`)
2. **Конкретный Итератор** - реализует интерфейс итератора для конкретных типов коллекций
3. **Интерфейс Коллекции** - определяет метод создания итератора
4. **Конкретная Коллекция** - реализует коллекцию и возвращает соответствующие итераторы

---

## 📁 Files Included

- **`iterator-pattern.ts`** - TypeScript implementation with type safety
- **`iterator-pattern.js`** - JavaScript implementation (ES6+ classes)
- **`README.md`** - This documentation file

---

## 🚀 EN: How to Run | RU: Как Запустить

### TypeScript Version:
```bash
# Compile and run
npx ts-node iterator-pattern.ts

# Or compile first
tsc iterator-pattern.ts
node iterator-pattern.js
```

### JavaScript Version:
```bash
node iterator-pattern.js
```

---

## 💡 EN: Examples Included | RU: Включенные Примеры

### 1. 📚 Book Collection (Library System)
**EN:** Demonstrates iterating through a collection of books with multiple strategies:
- Forward iteration
- Reverse iteration
- Filter by author
- Filter by year range

**RU:** Демонстрирует перебор коллекции книг с различными стратегиями:
- Прямая итерация
- Обратная итерация
- Фильтр по автору
- Фильтр по диапазону лет

```javascript
const library = new BookCollection();
library.addBook(new Book("Clean Code", "Robert C. Martin", 2008, "978-0132350884"));

// Forward iteration
const iterator = library.createIterator();
while (iterator.hasNext()) {
  console.log(iterator.next().value);
}

// Year range filter
const yearIterator = library.createYearRangeIterator(1990, 2000);
```

### 2. 🎵 Playlist (Music Player System)
**EN:** Shows how to iterate through songs with different playback modes:
- Normal playback
- Shuffle mode
- Filter by genre
- Filter by artist

**RU:** Показывает перебор песен с различными режимами воспроизведения:
- Обычное воспроизведение
- Режим перемешивания
- Фильтр по жанру
- Фильтр по исполнителю

```javascript
const playlist = new Playlist("My Coding Playlist");
playlist.addSong(new Song("Bohemian Rhapsody", "Queen", 354, "Rock"));

// Shuffle playback
const shuffleIterator = playlist.createShuffleIterator();

// Genre filter
const rockIterator = playlist.createGenreIterator("Rock");
```

### 3. 🎯 Step Iterator
**EN:** Iterates through a collection with a custom step size (every 2nd, 3rd element, etc.)

**RU:** Перебирает коллекцию с заданным размером шага (каждый 2-й, 3-й элемент и т.д.)

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Every 2nd element: 1, 3, 5, 7, 9
const step2Iterator = new StepIterator(numbers, 2);

// Every 3rd element: 1, 4, 7, 10
const step3Iterator = new StepIterator(numbers, 3);
```

### 4. 👥 Employee Database
**EN:** Complex example showing filtering employees by:
- Department
- Salary range
- Position

**RU:** Сложный пример с фильтрацией сотрудников по:
- Отделу
- Диапазону зарплат
- Должности

```javascript
const company = new EmployeeDatabase();
company.addEmployee(new Employee(1, "Alice", "Engineering", 95000, "Senior Developer"));

// Filter by department
const engineeringIterator = company.createDepartmentIterator("Engineering");

// Filter by salary range
const salaryIterator = company.createSalaryRangeIterator(80000, 100000);
```

---

## 🏗️ EN: Iterator Types Implemented | RU: Реализованные Типы Итераторов

| Iterator Type | EN Description | RU Описание |
|---------------|----------------|-------------|
| **ArrayIterator** | Forward iteration through array | Прямая итерация по массиву |
| **ReverseArrayIterator** | Backward iteration through array | Обратная итерация по массиву |
| **StepIterator** | Iteration with custom step size | Итерация с заданным шагом |
| **ShuffleIterator** | Random order iteration (Fisher-Yates) | Итерация в случайном порядке |
| **DepartmentIterator** | Filter by department | Фильтр по отделу |
| **SalaryRangeIterator** | Filter by salary range | Фильтр по диапазону зарплат |

---

## ✅ EN: Benefits of Iterator Pattern | RU: Преимущества Паттерна Итератор

### EN: Advantages
1. ✅ **Single Responsibility Principle** - Separates traversal logic from collection
2. ✅ **Open/Closed Principle** - Can add new iterators without changing collection
3. ✅ **Multiple Iterations** - Can iterate same collection in different ways simultaneously
4. ✅ **Uniform Interface** - Same way to traverse different collections
5. ✅ **Encapsulation** - Hides internal structure of collection
6. ✅ **Lazy Evaluation** - Can iterate large collections efficiently
7. ✅ **Custom Iteration Logic** - Easy to implement complex traversal (filter, reverse, shuffle)

### RU: Преимущества
1. ✅ **Принцип единственной ответственности** - Отделяет логику обхода от коллекции
2. ✅ **Принцип открытости/закрытости** - Можно добавлять новые итераторы без изменения коллекции
3. ✅ **Множественные итерации** - Можно одновременно перебирать одну коллекцию разными способами
4. ✅ **Единообразный интерфейс** - Одинаковый способ обхода разных коллекций
5. ✅ **Инкапсуляция** - Скрывает внутреннюю структуру коллекции
6. ✅ **Ленивые вычисления** - Можно эффективно перебирать большие коллекции
7. ✅ **Пользовательская логика** - Легко реализовать сложный обход (фильтр, обратный порядок, случайный)

---

## 🎓 EN: When to Use | RU: Когда Использовать

### EN: Use Iterator Pattern When:
- ✓ You need to traverse a complex collection without exposing its structure
- ✓ You want to provide multiple traversal algorithms for a collection
- ✓ You need to iterate over different data structures in a uniform way
- ✓ You want to support multiple simultaneous iterations
- ✓ You need lazy loading or streaming of large datasets

### RU: Используйте Паттерн Итератор Когда:
- ✓ Нужно обойти сложную коллекцию, не раскрывая её структуру
- ✓ Хотите предоставить несколько алгоритмов обхода коллекции
- ✓ Нужно единообразно перебирать разные структуры данных
- ✓ Требуется поддержка нескольких одновременных итераций
- ✓ Нужна ленивая загрузка или потоковая обработка больших наборов данных

---

## 🔧 EN: UML Diagram | RU: UML Диаграмма

```
┌─────────────────────┐
│    <<interface>>    │
│      Iterator       │
├─────────────────────┤
│ + next()           │
│ + hasNext()        │
│ + reset()          │
└─────────────────────┘
          △
          │ implements
          │
┌─────────────────────┐
│  ArrayIterator      │
├─────────────────────┤
│ - position: number  │
│ - collection: T[]   │
├─────────────────────┤
│ + next()           │
│ + hasNext()        │
│ + reset()          │
└─────────────────────┘

┌─────────────────────┐
│    <<interface>>    │
│    Collection       │
├─────────────────────┤
│ + createIterator() │
└─────────────────────┘
          △
          │ implements
          │
┌─────────────────────┐
│  BookCollection     │
├─────────────────────┤
│ - books: Book[]     │
├─────────────────────┤
│ + addBook()        │
│ + removeBook()     │
│ + createIterator() │
└─────────────────────┘
```

---

## 📝 EN: Code Structure | RU: Структура Кода

### EN: Main Components

```javascript
// 1. Base Iterator
class BaseIterator {
  next()     // Returns { value, done }
  hasNext()  // Returns boolean
  reset()    // Resets to start
}

// 2. Concrete Iterator
class ArrayIterator extends BaseIterator {
  // Implements iterator logic
}

// 3. Collection
class BookCollection {
  createIterator()         // Returns default iterator
  createReverseIterator()  // Returns reverse iterator
  createAuthorIterator()   // Returns filtered iterator
}
```

### RU: Основные Компоненты

```javascript
// 1. Базовый Итератор
class BaseIterator {
  next()     // Возвращает { value, done }
  hasNext()  // Возвращает boolean
  reset()    // Сбрасывает к началу
}

// 2. Конкретный Итератор
class ArrayIterator extends BaseIterator {
  // Реализует логику итератора
}

// 3. Коллекция
class BookCollection {
  createIterator()         // Возвращает итератор по умолчанию
  createReverseIterator()  // Возвращает обратный итератор
  createAuthorIterator()   // Возвращает фильтрующий итератор
}
```

---

## 🎨 EN: Real-World Use Cases | RU: Реальные Примеры Использования

### EN:
1. **File System Traversal** - Iterating through directories and files
2. **Database Cursors** - Iterating through query results
3. **Music Players** - Different playback modes (normal, shuffle, repeat)
4. **Social Media Feeds** - Scrolling through posts with infinite scroll
5. **Tree/Graph Traversal** - DFS, BFS algorithms
6. **Pagination** - Iterating through paginated API responses

### RU:
1. **Обход Файловой Системы** - Перебор директорий и файлов
2. **Курсоры Баз Данных** - Перебор результатов запросов
3. **Музыкальные Плееры** - Различные режимы воспроизведения
4. **Ленты Соцсетей** - Прокрутка постов с бесконечной загрузкой
5. **Обход Деревьев/Графов** - Алгоритмы DFS, BFS
6. **Пагинация** - Перебор страниц API ответов

---

## 🌟 EN: Advanced Features | RU: Продвинутые Возможности

### EN: Featured Iterators
- **Shuffle Iterator** - Uses Fisher-Yates algorithm for true randomization
- **Step Iterator** - Skip elements with custom step size
- **Filtered Iterators** - Apply filters without modifying original collection
- **Chained Iterators** - Combine multiple iteration strategies

### RU: Особые Итераторы
- **Случайный Итератор** - Использует алгоритм Фишера-Йетса для истинной рандомизации
- **Шаговый Итератор** - Пропускает элементы с заданным шагом
- **Фильтрующие Итераторы** - Применяет фильтры без изменения оригинальной коллекции
- **Цепочка Итераторов** - Комбинирует несколько стратегий итерации

---

## 📖 EN: Further Reading | RU: Дополнительное Чтение

### EN: Resources
- [Design Patterns: Elements of Reusable Object-Oriented Software](https://en.wikipedia.org/wiki/Design_Patterns) by Gang of Four
- [JavaScript Iterator Protocol](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols)
- [TypeScript Iterators and Generators](https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html)

### RU: Ресурсы
- [Паттерны проектирования](https://refactoring.guru/ru/design-patterns/iterator) - Refactoring Guru
- [Итераторы в JavaScript](https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Iteration_protocols)
- [Книга "Приёмы объектно-ориентированного проектирования"](https://ru.wikipedia.org/wiki/Design_Patterns) - Банда четырёх

---

## 🤝 EN: Contributing | RU: Вклад в Проект

**EN:** Feel free to extend these examples with your own iterator implementations! Some ideas:
- Binary tree iterator (in-order, pre-order, post-order)
- Matrix iterator (row-wise, column-wise, diagonal)
- Circular iterator (loops back to start)
- Concurrent iterator (thread-safe)

**RU:** Не стесняйтесь расширять эти примеры своими реализациями итераторов! Идеи:
- Итератор бинарного дерева (in-order, pre-order, post-order)
- Итератор матрицы (по строкам, столбцам, диагонали)
- Циклический итератор (возвращается к началу)
- Конкурентный итератор (потокобезопасный)

---

## 📄 License

MIT License - Feel free to use this code for learning and projects!

---

**EN:** Happy coding! 🚀

**RU:** Приятного программирования! 🚀