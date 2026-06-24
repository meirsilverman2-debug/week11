// Exercise_1:

function createLogger() {
    const say = "Hello"
    function greet(){
       console.log(say);
    }
    return greet;
}

const greet = createLogger();
greet();

// Exercise_2:

function createGreeting(name) {
    let greeting = `Hello ${name}`

    function greetGreeting(name){
        console.log(greeting);
    }
    return greetGreeting;
}

const greeting = createGreeting();
greeting("Mimi");
greeting();

// Exercise_3:

function creatCounter(){
    let counter = 0;
    function add(){
        return ++counter;
    }
    return add;
}

const counter = creatCounter();
console.log(counter())
console.log(counter())
console.log(counter())

// Exercise_4:

function outer() {

let x = 10;

return function () {

console.log(x);
};

}

const fn = outer();

fn();

// The output will be 10

// Exercise_5:

function creatMultiplier(a){
    const num = a  
    function mulBynum(num){
        return   num * a
    }
    return mulBynum
}

const mul = creatMultiplier(2)
console.log(mul(5))

// another way to do it whithout console.log with return insted.

function creatMultiplier1(v){
    const num = v  
    function mulBynum(num){
        console.log(num * v)
    }
    return mulBynum
}

const double = creatMultiplier1(2);
double(5)//10

// Exercise_6:

function creatAdder(num){
    const number = num
    return function(n) {
        return number + n
    }
}

const add5 = creatAdder(5);

console.log(add5(3))// result = 8

// another way to solve it how wonderful.

function creatAdder1(num){
    const number = num
    return function(n) {
        console.log(number + n)
    }
}

const add2 = creatAdder1(2);

(add2(3))

// Exercise_7:

function creatSecret(){
    let secret = "I like sushi a lot"
    function getSecret(){
        return secret   
    }
    function setSecret(newSecret){
        secret = newSecret
        return "secret has changed"
    }
    return {setSecret: setSecret, getSecret: getSecret}
}

const secret = creatSecret();
console.log(secret.getSecret());
console.log(secret.setSecret("I like pasta"));
console.log(secret.getSecret());

// Exercise_8:

function mult(a, b) {return a * b};

function once(fn) {
    let onlyOnce = false

    function one() {
        if (!onlyOnce){
        onlyOnce = true;
        return fn(1, 2);
        }
        
    }
    return one;
}

const mulTwoNumbers = once(mult);

console.log(mulTwoNumbers());
console.log(mulTwoNumbers());

// Exercise_9:

// for (var i = 0; i < 3; i++) {

// setTimeout(function () {

// console.log(i);
// }, 100);

// }

// we did not learn it yet

// Exercise_10:

// we did not learn it yet

// Exercise_11: 

function add (a, b) {return a + b };

function memorize(fn) {
    let result = {} ;
    function inner(a, b) {
        if ((`${a} + ${b}`) in result){
            console.log("it already exsits in the memory")
            return result[`${a} + ${b}`] 
        } else {
            result[`${a} + ${b}`] = fn(a, b);
            console.log(result);
            return fn(a, b);
        }
    }
    return inner;
};

const memory = memorize(add);

console.log(memory(1, 2));
console.log(memory(3, 3));
console.log(memory(1, 2));

// Exercise_12:

function creatStack() {
    const arr = []

    function pushItem(item) {
        arr.push(item)
        return `${item} has been pushed into the arr`
    }

    function popItem(){
        arr.pop()
        return `The last item has been deleted from the arr`
    }

    function peek(){
        return arr
    }
    return {pushItem: pushItem, popItem: popItem, peek: peek}
};

const arrManager = creatStack();

console.log(arrManager.peek());
console.log(arrManager.pushItem(1));
console.log(arrManager.pushItem(2));
console.log(arrManager.popItem());
console.log(arrManager.peek());

// Exercise_13:

function  createIdGenerator() {
    let id = 0
    function incrementID() {
        return `id: ${++id}`
    }
    return incrementID
};

const gen = createIdGenerator();

console.log(gen());
console.log(gen());
console.log(gen());

// Exercise_14:

// we did not learn it yet (set timeout)

// Exercise_15:

function createBankAccount(initialBalance) {
    let balance = initialBalance;

    function deposit(amount) {
        
            balance += amount;
            return `you deposit ${amount} into your account`
        }
    function withdraw(amount) {
        if (amount <= balance) {
            balance -= amount;
            return `you withdraw ${amount} from your account`
    } else {
        return `you can not withdraw more than what you have`
    }
    }

    function getBalance(){
        return balance
    }

    return {deposit: deposit, withdraw: withdraw, getBalance: getBalance}
}

const bankManager = createBankAccount(100)

console.log(bankManager.getBalance())
console.log(bankManager.deposit(100))
console.log(bankManager.withdraw(2))
console.log(bankManager.getBalance())







