// question_1:

const moltiplyByThree = num => num * 3

console.log(moltiplyByThree(3))

// question_2:

const returnLength = (word) => word.length

console.log(returnLength("word"))

// question_3:

function isItNegativeOrZeroOrPositive(num) {
  return num > 0 ? "positive" : num < 0 ? "negative" :  "the number is zero" 
}

console.log(isItNegativeOrZeroOrPositive(2))
console.log(isItNegativeOrZeroOrPositive(-1))
console.log(isItNegativeOrZeroOrPositive(0))

// question_4:

function theBiggerOne(a, b) {
  return a === b ? `a = ${a}, b = ${b} are equel to one another` : a > b ? `a = ${a} is greater than b ={b} `: `b = ${b} is greater than a = ${a}`
}

console.log(theBiggerOne(1,2))
console.log(theBiggerOne(3,2))
console.log(theBiggerOne(2, 2))

// question_5:

const returnNumberOfItem = (...args) => args.length

console.log(returnNumberOfItem(1, 2, 3, 4, 5))

// question_6:

let a = 3;

function test() {

a = 7;

}

test();

console.log(a);

// the output will be 7 because the function goes out of the scope of the function because a does not defined in the function so it goes outside ok.


// question_7:

// function test() {

// let b = 5;

// }

// test();

// console.log(b);

//The output will be error because b does not defined out of the scope of the function only inside of the function scope.

// question_8:

let x = 10;

function change() {

let x = 20;

}

console.log(x);

// It is not a bug but you will not want a function to change a variable outside of the function even if it works it is not a clean code.


// question_9:

let num = 1;

function first() {

num++;

}

function second() {

num = num + 2;

}

first();

second();

console.log(num);

// The output will be four because first num = 1 than the function raise it by one than the other function raise it by two so it becomes 4 ok!


// question_10:

function print() {
let message = "Hi";
console.log(message);

}

print()

// question_11:

function theSmallest(...args) {
  let small_number = args[0]
  for (const number of args) {
    if (number < small_number) {
      small_number = number
    } else continue
  }
  return small_number
}

console.log(theSmallest(1, 2, -4, 4, 5, 6, 7));


// question_12:

function canDivide(a, b) {
  if (a % b === 0 && b !== 0 && typeof(a) === "number" && typeof(b) === "number" ) {
    return true
  } else {
    return false
    
  }
}

console.log(canDivide(2, 0));
console.log(canDivide(2, 2));
console.log(canDivide(2, 3));
console.log(canDivide("a", 2))
console.log(canDivide(2, "b"))

// question_13:

const wholeString = (letter1, letter2) => letter1 + letter2

console.log(wholeString("Me", "ir"))

// question_14:

let f = 5;

function test(f) {

f = f + 10;

return f;

}

let result = test(f);

console.log(f);

console.log(result);

// The output will be 15.

// question_15:

function countIntilThatNumber(num) {
  for (let i = 1; i <= num; i++) {
    console.log(i)
  }
}

countIntilThatNumber(5);

// question_16:

function withoutDuble(...args) {
  const newArgs = [];
  
  for (let item of args) {
    if (!newArgs.includes(item)) {
      let something = item;
      newArgs.push(something);
    } else continue
  }
  return newArgs
}

console.log(withoutDuble(1, 1, 2, 2, 3, 3))

// question_17:

let sum = 0;

function add(numbers) {
let sum = 0;
for (let i = 0; i < numbers.length ; i++) {

  sum += numbers[i];
}
 return sum;
}

console.log(add([1, 2]));

console.log(add([3, 4]));


console.log(sum);

// The problem is that yet again a function changes the outer variable which is not clean code even if possible.
// And to fix it I will create another variable inside the function ,and return it in the end of that function itself.

// question_18:

function sumEvenOnly(...args) {
  let total = 0;
  for (let i = 0; i < args.length; i++){
    if (args[i] % 2 === 0) {
      total += args[i]
    } else continue
  }
  return total
}

console.log(sumEvenOnly(1, 2, 3, 4, 5, 6, 7, 8, 9, 10))

// question_19:

  let e = 1;

function c() {

  let e = 2;

  function d() {

    console.log(e);
  }

  d();

}

c();

// The output will be the number two because first we have the variable e which is value is 1 than we have a function that reset the value to two and than a iner function that print the value of e meaning that every iner scope calls a outer scope to see if he knows what the value is in short LEGB.


// question_20:



function getPrice(price) {
  let discount = 0.1;
  return price - price * discount;

}

console.log(getPrice(30))












































