// EN: IterableIterator is both an iterator and iterable - has next() method and [Symbol.iterator]()
// RU: IterableIterator это и итератор, и итерируемый объект - имеет метод next() и [Symbol.iterator]()
const a: IterableIterator<number> = [1, 2, 3].values();

// console.log(a.next().value);

// for (const value of a) {
//   console.log(value);
// }
// EN: Strings are iterable in JavaScript - they have built-in [Symbol.iterator]()
// RU: Строки итерируемые в JavaScript - они имеют встроенный [Symbol.iterator]()
const listEmoji = "🤦🤦🤦🤦🤦🤦";
// EN: Get the iterator from the string to iterate over each emoji character
// RU: Получаем итератор из строки для перебора каждого символа эмодзи
const iterator = listEmoji[Symbol.iterator]();
// console.log(iterator.next().value);
// console.log(iterator.next().value);
// console.log(iterator.next().value);
// console.log(iterator.next().value);
// console.log(iterator.next().value);
// console.log(iterator.next().value);
// console.log(iterator.next().value);

// EN: Function accepts any iterable object (arrays, strings, sets, custom objects with [Symbol.iterator])
// RU: Функция принимает любой итерируемый объект (массивы, строки, множества, пользовательские объекты с [Symbol.iterator])
function log(iterableObject: Iterable<any>) {
  for (const char of iterableObject) {
    console.log(char);
  }
}

// log(listEmoji[Symbol.iterator]());
// log([1, 2, 3]);
// log(new Set([1, 2, 3, 4]));
// EN: Custom iterable object - implements [Symbol.iterator]() that returns an iterator with next() method
// RU: Пользовательский итерируемый объект - реализует [Symbol.iterator](), который возвращает итератор с методом next()
// log({
//   [Symbol.iterator]() {
//     let index = 0;
//     const values = ["👋", "✋", "👌"];
//     return {
//       // EN: Iterator protocol: next() must return {value, done} object
//       // RU: Протокол итератора: next() должен возвращать объект {value, done}
//       next() {
//         if (index < values.length) {
//           // EN: done: false means there are more values to iterate
//           // RU: done: false означает, что есть еще значения для перебора
//           return { value: values[index++], done: false };
//         }
//         // EN: done: true signals the end of iteration
//         // RU: done: true сигнализирует о завершении итерации
//         return { value: undefined, done: true };
//       },
//     };
//   },
// });

// RU: Итератор проходит только один раз по значениям
// EN: Iterator goes through the values only one time
// Example with fix the issue

var b = iterate([1, 2, 3]);

function iterate(iterable: any[]) {
  let i = 0;
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      const done = i >= iterable.length;

      if (done) {
        i = 0;
        return { value: undefined, done: true };
      }

      return { value: iterable[i++], done };
    },
  };
}

for (const value of b) {
  console.log(value);
}
console.log("---");
for (const value of b) {
  console.log(value);
}
