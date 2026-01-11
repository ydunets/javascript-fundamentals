// 1. Linked List
// const linkedList = {
//   value: 1,
//   next: {
//     value: 2,
//     next: {
//       value: 3,
//       next: null,
//     },
//   },
// };

// for (let i = linkedList; i != null ; i = i.next) {
//   const currentNode = i.value;
//   console.log(currentNode);
// }

// let i = linkedList;

// RU explanation: Цикл for был заменен на цикл while для обхода связанного списка.
// while (i != null) {
//   const currentNode = i.value;
//   console.log(currentNode);
//   i = i.next;
// }

// 2. HashMap
// const hashMap = {
//   buffer: [
//     null,
//     null,
//     {
//       value: ['key', 'value'],
//       next: null,
//     },
//     null,

//     {
//       value: ['key', 'value'],
//       next: null,
//     },
//   ]
// }


// for (let key in hashMap.buffer) {
//   if (hashMap.buffer[key] !== null) {
//     const currentNode = hashMap.buffer[key];
//     console.log(currentNode);
//   }
// }

// 3. Object
// const a = {
//   a: 1,
//   b: 2,
//   c: 3,
// }
// // 4. Array
// const b = [1, 2, 3];

// // 5. Function
// const c = function() {}

// c.a = 1;

// for (let key in a) {
//   console.log("Object", key, a[key]);
// }

// for (let key in b) {
//   console.log("Array", key, b[key]);
// }

// for (let key in c) {
//   console.log("Function", key, c[key]);
// }

// // string
// const d = "Hello:emojis: 😊, 😂, 😍, 😘, 😙, 😇, 😈";

// // НЕПРАВИЛЬНО: обход по индексу разбивает эмодзи (суррогатные пары)
// console.log("=== НЕПРАВИЛЬНО: обход по индексу ===");
// for (let i = 0; i < d.length; i++) {
//   console.log("String", i, d[i]);
// }

// // ПРАВИЛЬНО: метод 1 - for...of (обрабатывает суррогатные пары корректно)
// console.log("\n=== ПРАВИЛЬНО: for...of ===");
// for (const char of d) {
//   console.log("String", char);
// }

// // ПРАВИЛЬНО: метод 2 - Array.from() или spread operator
// console.log("\n=== ПРАВИЛЬНО: Array.from() ===");
// Array.from(d).forEach((char, index) => {
//   console.log("String", index, char);
// });

// // ПРАВИЛЬНО: метод 3 - spread operator
// console.log("\n=== ПРАВИЛЬНО: spread operator ===");
// [...d].forEach((char, index) => {
//   console.log("String", index, char);
// });

// // ПРАВИЛЬНО: метод 4 - итерация по code points (для более точного контроля)
// console.log("\n=== ПРАВИЛЬНО: итерация по code points ===");
// for (let i = 0; i < d.length; i++) {
//   const code = d.charCodeAt(i);
//   // Проверяем, является ли текущий символ высоким суррогатом (0xD800-0xDBFF)
//   if (code >= 0xD800 && code <= 0xDBFF && i + 1 < d.length) {
//     // Это суррогатная пара - получаем полный code point
//     const codePoint = d.codePointAt(i);
//     const char = String.fromCodePoint(codePoint);
//     console.log("String", i, char, `(code point: ${codePoint.toString(16)})`);
//     i++; // Пропускаем низкий суррогат
//   } else {
//     // Обычный символ
//     const char = String.fromCodePoint(code);
//     console.log("String", i, char, `(code point: ${code.toString(16)})`);
//   }
// }

// 6. forEach
// function forEach(array, callback, i = 0) {
//   if(i >= array.length) {
//     return;
//   }
//   console.log(array[i], i);
  
//   callback(array[i], i);
//   forEach(array, callback, i + 1);
// }

// forEach([1, 2, 3, 4, 5], (item, index) => {
// });

// RU: Каждая структура данных имеет свой способ обхода.

// const iteratorExample = iterator([1, 2, 3, 4, 5]);
// console.log(iteratorExample.next());
// console.log(iteratorExample.next());


// const newSet = new Set([1, 2, 3, 4, 5]);

// newSet.forEach(console.log);

// const newMap = new Map([[1, 2], [3, 4], [5, 6]]);
// newMap.forEach(console.log);
// Steps:
// 1. Create a generator function
// 2. Use the yield keyword to yield the value
// 3. Use the next() method to get the value
// 4. Use the for...of loop to iterate over the values
// 5. Use the spread operator to iterate over the values
// 6. Use the Array.from() method to iterate over the values
// 7. Use the ... operator to iterate over the values
// 8. Use the iterator protocol to iterate over the values
// 9. Use the iterator protocol to iterate over the values
// 10. Use the iterator protocol to iterate over the values


// RU: минусы foreach method:
// 1. мы не можем остановить цикл используя break
// 2. мы не можем использовать return в цикле
// 3. если нужно выполнить несколько колбеков, то мы не можем использовать foreach
// 4. при написании async код мы не можем использовать foreach

// const urls = new Array(10);

// urls.forEach(console.log);
// not working

// Pattern: Iterator
// function arrayForEach(array) {
//   let i = 0;
  
//   return {
//     next() {
//       const done = i >= array.length;

//       if(done) {
//         return { value: undefined, done: true };
//       }

//       const value = array[i++];
//       return { value, done };
//     },
//   };
// }

// const arr = [1, 2, 3, 4, 5];

// const arrayIterator = arrayForEach(arr);

// for (arrayIterator, next = arrayIterator.next(); !next.done; next = arrayIterator.next()) {
//   console.log(next.value);
// }

// RU: for loop:
// for (initialization; condition; afterthought) {
//   statement
// }

// RU: while loop:
// while (condition) {
//   statement
// }

// RU: do while loop:
// do {
//   statement
// } while (condition);

// ArrayForEach is a iterator pattern implementation for arrays.
// Steps implementation:
// 1. Create a function that returns an object with a next method
// 2. The next method returns an object with a value and done property
// 3. The value property is the current value of the array
// 4. The done property is a boolean that is true if the end of the array is reached
// 5. The next method is called in a loop until the end of the array is reached
// 6. The loop is controlled by the done property
// 7. The loop is controlled by the iterator object
// 8. The loop is controlled by the next method
// 9. The loop is controlled by the arrayForEach function


// linkedListForEach is a iterator pattern implementation for linked lists.

// const linkedList = {
//   value: 1,
//   next: {
//     value: 2,
//     next: {
//       value: 3,
//       next: null,
//     },
//   },
// };

// function linkedListForEach(linkedList) {
//   let currentNode = linkedList;
//   return {
//     next() {
//       // 1. check if the end of the linked list is reached
//       const done = currentNode === null;
      
//       if (done) {
//         // 2. return undefined if the end of the linked list is reached
//         return { value: undefined, done: true };
//       }
      
//       // 3. return the value of the current node
//       const value = currentNode.value;
//       // 4. move to the next node
//       currentNode = currentNode.next;
//       // 5. return the value and done property
//       return { value, done };
//     },
//   };
// }

// const linkedListIterator = linkedListForEach(linkedList);

// for (linkedListIterator, next = linkedListIterator.next(); !next.done; next = linkedListIterator.next()) {
//   console.log(next.value);
// }

// fizzbuzz forEach implementation
// function fizzbuzzForEach(limit) {
//   let i = 1;
  
//   return {
//     next() {
//       if (i > limit) {
//         return { value: undefined, done: true };
//       }
      
//       // RU: определяем значение по правилам FizzBuzz
//       const fizz = i % 3 === 0;
//       // RU: определяем значение по правилам Buzz
//       const buzz = i % 5 === 0;
//       // RU: определяем значение по правилам FizzBuzz
//       const fizzbuzz = fizz && buzz;
//       // RU: определяем значение по правилам FizzBuzz
//       const value = fizzbuzz ? 'FizzBuzz' : fizz ? 'Fizz' : buzz ? 'Buzz' : i;
//       // RU: увеличиваем i на 1
//       i++;
//       // RU: возвращаем значение и done property
//       return { value, done: false };
//     },
//   };
// }

// const fizzbuzzIterator = fizzbuzzForEach(15);

// for (fizzbuzzIterator, next = fizzbuzzIterator.next(); !next.done; next = fizzbuzzIterator.next()) {
//   console.log(next.value);
// }


// Iterator pattern:

// methods:
// next()
// return { value, done }
// value is the current value of the iterator
// done is a boolean that is true if the end of the iterator is reached
// done is false if the end of the iterator is not reached
// done is true if the end of the iterator is reached


// function createReverseArrayIterator(array) {
//   let index = array.length - 1;
//   return {
//     next() {
//       if (index < 0) {
//         return { value: undefined, done: true };
//       }
//       return { value: array[index--], done: false };
//     },
//   };
// }

// const reverseIterator = createReverseArrayIterator(numbers);

// for (reverseIterator, result = reverseIterator.next(); !result.done; result = reverseIterator.next()) {
//   console.log(result.value);
// }

// function createOddOrEvenNumbersIterator(array) {
//   let index = 0;

//   return {
//     next() {

//       // EN: check if the end of the array is reached
//       if (index >= array.length) {
//         // EN: return done: true if the end of the array is reached
//         return { value: undefined, done: true };
//       }
      
//       // EN: check if the number is odd or even
//       const value = array[index] % 2 !== 0 ? 'odd' : 'even';
//       // EN: increment the index
//       index++;
//       // EN: return the value and done: false
//       return { value, done: false };
//     },
//   };
// }

// const numbers = [10, 1, 3, 6];
// const oddOrEvenNumbersIterator = createOddOrEvenNumbersIterator(numbers);

// logger(oddOrEvenNumbersIterator);
