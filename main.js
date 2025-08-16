//problem 1

/*var num = window.prompt("Enter number");

let digit = 0;
let finalnum = 0;
while (num > 0) {
  digit = num % 10;
  finalnum = finalnum * 10 + digit;
  num = Math.floor(num / 10);
}
console.log(finalnum);*/

//Problem 2

/*var input = window.prompt("Enter number");
input.toString;
let sum = 0;
for (let i = 0; i < input.length; ++i) {
  sum += Number(input[i]);
}
console.log(sum);*/

//Problem 3

/*let num = window.prompt("Enter number");

if (num % 2 == 0) {
  console.log("even");
} else {
  console.log("odd");
}
*/

//Problem 4
/*
let nums = [];
let input;
for (let i = 0; i < 3; ++i) {
  input = window.prompt("Enter a number");
  nums.push(input);
}
let maximumNum = nums[1];
for (let i = 0; i < 3; ++i) {
  maximumNum = Math.max(maximumNum, nums[i]);
}
console.log(maximumNum);
*/

//problem 5

/*let input = window.prompt("Enter input");
let reversedInput = "";
for (let i = 0; i < input.length; ++i) {
  reversedInput += input[input.length - 1 - i];
}
console.log(reversedInput);*/

//problem 6
/*let nums = [];
let input;
for (let i = 0; i < 3; ++i) {
  input = Number(window.prompt("enter input"));
  nums.push(input);
}

let maxCount = 0;
let mostFrequentNum = nums[0];

for (let i = 0; i < 3; ++i) {
  let currentCount = 1;
  for (let j = i + 1; j < 3; ++j) {
    if (nums[i] === nums[j]) {
      currentCount++;
    }
  }
  if (currentCount > maxCount) {
    maxCount = currentCount;
    mostFrequentNum = nums[i];
  }
}

console.log(mostFrequentNum);
*/
//problem 7

/*let nums = [];
let input;
for (let i = 0; i < 3; i++) {
  input = Number(window.prompt("Enter input"));
  nums.push(input);
}
let filteredNums = [...new Set(nums)];

console.log(filteredNums);*/

//problem8

/*let input = window.prompt("Enter sentence");
let arr = input.split(" ");
let reversed = "";
for (let i = arr.length - 1; i >= 0; i--) {
  reversed += arr[i] + " ";
}

console.log(reversed);
*/
//problem 9

/*let num = window.prompt("Enter input");
function isPrime(number) {
  if (num < 2) {
    return false;
  }

  for (let i = 2; i < number; ++i) {
    if (number % i == 0) {
      return false;
    }
  }
  return true;
}

console.log(isPrime(num));
*/

//problem number 10
/*const inputt = [1, [2, 3], [4, [5]]];
const flattened = inputt.flat(Infinity);
let sum = 0;
for (let i = 0; i < flattened.length; ++i) {
  sum += flattened[i];
}
console.log(sum);
*/

//problem number 11
/*
let n = Number(window.prompt("Enter a number"));

for (let i = 1; i < 10; ++i) {
  console.log(`${n} * ${i}  =  ${n * i}`);
}*/

//problem 12 

/*const user = [];
const count = window.prompt("How many user do you want to add?");

for (let i = 0; i < count; i++) {
  const name = window.prompt(`Enter user ${i + 1} name:`);
  const age = window.prompt(`Enter user ${i + 1} age`);

  user.push({ name, age });
}

user.sort((a, b) => b.age - a.age);
console.log(user);*/
//PROBLEM 13 

/*function factoryOperations(type, num1, num2) {
switch (type.toLowerCase()) {
  case 'add':
    return num1 + num2;

  case 'sub':
    return num1 - num2;

  case 'mul':
    return num1 * num2;

  case 'div':
    if (num2 === 0) {
      console.log("Can't divide by zero");
      return -1;
    }
    return num1 / num2;

  default:
    console.log("Unknown operator");
    return NaN;
}
}*/



//problem 14 

/*let input = window.prompt("Enter a number")
let number = 1;

for (let i = Number(input); i >= 1; --i) {
  number *= i;
}
console.log(number);*/