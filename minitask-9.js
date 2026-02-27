function processArray (arr, processor) {
  let newArr = []
  for (let i = 0; i < arr.length; i++) {
    newArr[i]= processor(arr[i])
  }

  return newArr
}

// Callback functions
const showNumber = num => `Number: ${num}`;
const makeDollar = num => `$${num}`;
const addFive = num => num + 5;

const numbers = [1, 2, 3, 4, 5];

console.log(processArray (numbers, showNumber));
// Output: ["Number: 1", "Number: 2", "Number: 3", "Number: 4", "Number: 5"]
console.log(processArray (numbers, makeDollar));
// Output: ["$1", "$2", "$3", "$4", "$5"]
console.log(processArray (numbers, addFive));
// Output: [6, 7, 8, 9, 10]

// console.log([1,2,3,4]);
