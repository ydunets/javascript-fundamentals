// Плюсы итератора:
// 1. Итераторы позволяют перебирать элементы коллекции без необходимости знать ее внутреннюю структуру.
// 2. Итераторы могут быть использованы для реализации различных алгоритмов и структур данных.

// Минусы итератора:
// 1. Итераторы могут быть сложными для реализации и поддержки.
// 2. Итераторы могут быть неэффективными для больших коллекций.

// function foo(a, b, c) {
//   return a + b + c;
// }

// console.log(..."abc");
//
const set = new Set([{ a: 1 }, { a: 2 }, { a: 3 }]);
const setStrings = new Set("abc");

for (const value of set) {
  console.log(value);
}
console.log("---");
for (const value of setStrings) {
  console.log(value);
}

Promise.all("123").then(console.log);

// RU decorated iterator
// Example with fix the issue

function getRandom() {
  return {
    [Symbol.iterator]() {
      return {
        next() {
          return {
            value: parseInt(Math.random() * 10),
            done: false,
          };
        },
      };
    },
  };
}

// EN: Decorator function that limits the number of iterations
// RU: Функция-декоратор, которая ограничивает количество итераций
function limit(iter, limitCount) {
  const iterator = iter[Symbol.iterator]();
  let count = 0; // EN: Track the number of iterations | RU: Отслеживаем количество итераций

  return {
    [Symbol.iterator]() {
      return {
        next() {
          // EN: Check if we've reached the limit | RU: Проверяем, достигли ли мы лимита
          if (count < limitCount) {
            count++; // EN: Increment counter | RU: Увеличиваем счетчик
            return {
              value: iterator.next().value,
              done: false,
            };
          }
          return {
            value: undefined,
            done: true,
          };
        },
      };
    },
  };
}

console.log(...limit(getRandom(), 10));

const verBigArray = Array.from(
  {
    length: 1e7,
  },
  () => Math.random() * 1000,
);

// EN: INEFFICIENT WAY: Array methods process ALL 10 million elements before limiting
// RU: НЕЭФФЕКТИВНЫЙ СПОСОБ: Методы массива обрабатывают ВСЕ 10 миллионов элементов перед ограничением
console.log(
  "\n=== ❌ INEFFICIENT: Array Methods (processes all 10,000,000 elements) ===",
);
console.time("array-methods");
console.log(
  ...verBigArray
    .map((value) => parseInt(value))
    .filter((value) => value > 20)
    .slice(0, 10), // EN: Only need 10, but processed all 10M! | RU: Нужно только 10, но обработали все 10М!
);
console.timeEnd("array-methods");

// EN: EFFICIENT WAY: Using Iterator.take() - stops after finding 10 elements
// RU: ЭФФЕКТИВНЫЙ СПОСОБ: Используя Iterator.take() - останавливается после нахождения 10 элементов
console.log(
  "\n=== ✅ EFFICIENT: Iterator.take() (stops after 10 elements) ===",
);
console.time("iterator-take");
console.log(
  ...verBigArray
    .values() // EN: Convert array to iterator | RU: Конвертируем массив в итератор
    .map((value) => parseInt(value)) // EN: Iterator.map() is lazy | RU: Iterator.map() ленивый
    .filter((value) => value > 20) // EN: Iterator.filter() is lazy | RU: Iterator.filter() ленивый
    .take(10), // EN: Stop after 10 elements! | RU: Останавливаемся после 10 элементов!
);
console.timeEnd("iterator-take");

// EN: Performance difference is HUGE! Iterators are lazy - they only process what's needed
// RU: Разница в производительности ОГРОМНАЯ! Итераторы ленивые - обрабатывают только необходимое

Array.from(new Set([1, 2, 3, 4, 5]))
  .reverse()
  .values()
  .take(3);
