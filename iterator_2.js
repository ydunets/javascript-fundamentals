const arr = [1, 2, 3];

// EN: arrayForEach now accepts an array parameter instead of using the global arr
// RU: arrayForEach теперь принимает массив как параметр вместо использования глобального arr
function arrayForEach(array) {
  let index = 0;

  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      // EN: Use the passed array parameter, not the global arr variable
      // RU: Используем переданный параметр array, а не глобальную переменную arr
      const done = index >= array.length;
      if (done) {
        return { value: undefined, done: true };
      }

      return {
        // EN: Return values from the parameter array, not global arr
        // RU: Возвращаем значения из параметра array, а не из глобального arr
        value: array[index++],
        done: false,
      };
    },
  };
}

// console.log(...[1, 2, 3]);

// const interableObject = {
//   [Symbol.iterator]() {
//     return arrayForEach(arr);
//   },
// };

// for (const element of interableObject) {
//   console.log(element);
// }

function fn(a, b, c) {}

fn[Symbol.iterator] = function () {
  console.log(this.toString());
  return arrayForEach(
    this.toString()
      .match(/function\s*(?:[^(]+)?\s*\(([^)]*)\)/)[1]
      .split(/\s*,\s*/),
  );
};

for (const el of fn) {
  console.log(el);
}

console.log(...fn);
console.log(...arrayForEach(arr));
