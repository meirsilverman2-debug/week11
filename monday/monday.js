// question_1:

function greet(name) {
  return `Hello ${name}`
}

console.log(greet("Moshe"));

// question_2:

const addition = function (a, b) {
  return a + b
}

console.log(addition(1, 2));

// question_3:

const bool = function (num) {
  if (num % 2 === 0) {
    return true
  } else {
    return false
  }
}

console.log(bool(2));
console.log(bool(1));

// question_4:

const theFirstItem = (...args) => args[0];

console.log(theFirstItem(1, 2, 3));

// question_5:

const upperLetter = (word) => word.toUpperCase();

console.log(upperLetter("daniel"));

// question_6:

let x = 5;

function test() {

let x = 10;

console.log(x);

}

test();

console.log(x);

// first the output of the function will be 10 and later it will be 5 how smart.

// question_7:

function test1() {

const y = 10;
  return y;
}

console.log(test1());

// question_8:

let z = 1;

function a() {
  console.log(z);
}

function b() {
  let z = 2;
  a()
}

b();

// The output will be 1 because the function b will call function a which goes out of the scop and see that z = 1 and print it to the console.

// question_9:

// { const c = 1 }

// const wrongFunc = () => c

// console.log(wrongFunc())

// question_10:

let count = 0;

function add() {

  let count = 0;
  count++;
  return count

}

console.log(count);
console.log(add());

// question_11:

// const numbers = (...args) => args.length

function sum(...list) {
  let total = 0;
  for (const num of list) {
    total += num;
  }
  return total
}

console.log(sum(1, 2, 3, 4, 5, 6, 7, 8, 9, 10))

// question_12:

const squareRoot = num => num ** 2

console.log(squareRoot(2))

// question_13:

let d = 10;

function test(d) {

return d * 2;

}

console.log(test(5));
console.log(d)

// The output will be 10 but not because you have a global variable d outside of the function.

// question_14:

function returnOnlyEven(...args) {
  list = []
  for (const arg of args) {
    if (arg % 2 === 0) {
      item = arg
      list.push(item)
    } else continue
  }
  return list
  
}

console.log(returnOnlyEven(1, 2, 3, 4, 5, 6, 7, 8, 9, 10))

// question_15:

let total = 0;

function addToTotal(num) {
  let total = 0;
  total += num;
  return total;

}

function reset(func) {
  let total = func;
  total = 0;
  return total;
}

addToTotal(5);

addToTotal(10);

reset();

console.log(total);
console.log(addToTotal(5));
console.log(reset(addToTotal(total)));


















 