//Part_A:

//Exercise_1:

// function returnObject(name){
//     return {name: name};
// }

// const result = returnObject("yossy");
// console.log(result);

//Exercise_2:

// function person(name){
//     return {name: name, intreduce: function itreduce(){
//         return `Hi I am ${name}`;
//     }}
// }

const personOne = person("Beny");
console.log(personOne.intreduce());
console.log(personOne.name);

//Exercise_3:

const personTwo = person("Michal");
const personThree = person("Amalia");

console.log(personTwo.name);
console.log(personTwo.intreduce());

console.log(personThree.name);
console.log(personThree.intreduce());

//Exercise_4:

// function person(name, age){
//     return {name: name, age: age, intreduce: function itreduce(){
//         return `Hi I am ${name}`;
//     }}
// }

const personFour = person("Daniel", 8);
console.log(personFour);
console.log(personFour.name, personFour.age);

//Exercise_5:

function person(name, age) {
    return {
        name: name,
        age: age,
        intreduce: function itreduce() {
            return `Hi I am ${name}`;
        },
        isoverHighteen: function isoverHighteen() {
            if (age >= 18) {
                return true;
            } else {
                return false;
            }
        }
    }
}

const personFive = person("Manman", 16);
console.log(personFive.age);
console.log(personFive.intreduce());
console.log(personFive.name);
console.log(personFive.isoverHighteen());


// Part_B: basic closure

//Exercise_6:

function divide(x, y) { return x / y };

function invokingFunction(anyFunction) {
    let timesOfInvoking = 0;
    function invoke(x, y) {
        ++timesOfInvoking;
        return anyFunction(x, y);
    }
    return invoke;
}

const invoke = invokingFunction(divide);
console.log(invoke(10, 2));

//Exercise_7:

function counter() {
    let count = 0;
    return function () {
        return ++count;
    }

};

const count = counter();
console.log(count());
console.log(count());
console.log(count());

//Exercise_8:

// function counterFrom(wherYouWant){
//     let count = wherYouWant;
//     return function(){
//         return ++count;
//     }
// }

// const countFrom = counterFrom(10);

// console.log(countFrom());
// console.log(countFrom());
// console.log(countFrom());

//Exercise_9:

// function counterFrom(wherYouWant) {
//     let count = wherYouWant;
//     const methods = {
//         increment: function () {
//             return ++count;
//         },
//         decrement: function () {
//             return --count;

//         }

//     }
//     return methods;
// }

// const countFrom = counterFrom(10);

// console.log(countFrom.decrement());
// console.log(countFrom.decrement());
// console.log(countFrom.decrement());


//Exercise_10:

function counterFrom(wherYouWant) {
    let count = wherYouWant
    const methods = {
        increment: function () {
            return ++count;
        },
        decrement: function () {
            return --count;

        },
        currentVlue: function () {
            return count;
        }

    }
    return methods;
}

const counterFromNumber = counterFrom(10);
console.log(counterFromNumber.increment());
console.log(counterFromNumber.currentVlue());

//Part_C:

//Exercise_11:

// function counting() {
//     let counteringNum = 0
//     const object = {
//         increment: function () {
//             return ++counteringNum;
//         }
//     }
//     return object;
// }

// const addCounter = counting();
// console.log(addCounter.increment());

//Exercise_12:

// console.log(addCounter.counteringNum);

//Exercise_13:

function counting() {
    let counteringNum = 0
    const object = {
        increment: function () {
            return ++counteringNum;
        },
        reset: function () {
            counteringNum = 0;
            return 0;
        },
        current: function () {
            return counteringNum;
        }
    }
    return object;
}

const cunt = counting();
console.log(cunt.reset());
console.log(cunt.current());
console.log(cunt.increment());


const count1 = counting();

console.log(count1.reset());
console.log(count1.current());

console.log("counter number one");
console.log(cunt.current());

console.log("counter number two");
console.log(count1.current());

//Exercise_14:

// const cunt = counting();
// console.log(cunt.reset());
// console.log(cunt.current());
// console.log(cunt.increment());


// const count1 = counting();

// console.log(count1.reset());
// console.log(count1.current());

// console.log("counter number one");
// console.log(cunt.current());

// console.log("counter number two");
// console.log(count1.current());

//Part_D:

//Exercise_15:

// function productfactory(name, price, stock){
//     const product = {name: name, price: price, stock: stock};
//     return product;
// }

// console.log(productfactory("brush", 100, 10000));

//Exercise_16:


// function productfactory(name, price, stock) {
//     const product = {
//         name: name, price: price, stock: stock,
//         isAvilable: function () {
//             if (stock > 0) {
//                 return true;
//             } else {
//                 return false;
//             }
//         }
//     }
//     return product;
// }

// console.log(productfactory("brush", 100, 10000));

// const product1 = productfactory("brush", 100, 10000);
// console.log(product1.isAvilable());

//Exercise_17:

// function productfactory(name, price, stock) {
//     if (typeof price !== "number" || price < 0 ){
//         return  `price should be a number and cannot be negative`;
//     } 

//     const product = {
//         name: name, price: price, stock: stock,
//         isAvilable: function () {
//             if (stock > 0) {
//                 return true;
//             } else {
//                 return false;
//             }
//         }
//     }
//     return product;
// }

// console.log(productfactory("brush", 100, 10000));

// const product1 = productfactory("brush", -1, 10000);
// console.log(product1);

//Exercise_18:


function productfactory(name, price, stock = 0) {
    if (typeof price !== "number" || price < 0) {
        return `price should be a number and cannot be negative`;
    }

    const product = {
        name: name, price: price, stock: stock,
        isAvilable: function () {
            if (stock > 0) {
                return true;
            } else {
                return false;
            }
        }
    }
    return product;
}

console.log(productfactory("brush", 100, 10000));

const product1 = productfactory("brush", 20);
console.log(product1);

//Part_E:

//Exercise_19:

function returnMultFunctio(num) {
    return function (num2) {
        return num * num2;
    }
}

const multBy = returnMultFunctio(10);
console.log(multBy(2));
console.log(multBy(3));

//Exercise_20:

function addPrefix(greeting) {
    return function (name) {
        return greeting + " " + name;
    }
}

const greetingWho = addPrefix("Hello");
console.log(greetingWho("Tzipi"));

//Exercise_21:

// function messageManager() {
//     const messages = [];
//     const options = {
//         addMessage: function (message) {
//             messages.push(message);
//             return `message ${message} has been added to messages`;
//         }
//     }
//     return options;
// }

// const messagesSystem = messageManager();
// console.log(messagesSystem.addMessage("I have ten shkels wow!"));

//Exercise_22:


// function messageManager() {
//     const messages = [];
//     const options = {
//         addMessage: function (message) {
//             messages.push(message);
//             return `message ${message} has been added to messages`;
//         },
//         showAll: function (){
//             return messages;
//         }

//     }
//     return options;
// }

// const messagesSystem = messageManager();
// console.log(messagesSystem.addMessage("I have ten shkels wow!"));
// console.log(messagesSystem.addMessage("It is a secret I am not going to tell you"));

// console.log(messagesSystem.showAll());


//Exercise_23:

function messageManager() {
    const messages = [];
    const options = {
        addMessage: function (message) {
            messages.push(message);
            return `message ${message} has been added to messages`
        },
        showAll: function () {
            return messages;
        },
        deleteByIndex: function (index) {
            messages.splice(1, 1);
            return `The message has been deleted ok are you happy right now!!!`;
        }


    }
    return options;
}

const messagesSystem = messageManager();
console.log(messagesSystem.addMessage("I have ten shkels wow!"));
console.log(messagesSystem.addMessage("It is a secret I am not going to tell you"));

console.log(messagesSystem.showAll());
console.log(messagesSystem.deleteByIndex(1));
console.log(messagesSystem.showAll());

//Part_F:

//Exercise_24:

function userLogin(name) {
    let loginCounter = 0;
    const user = {
        name: name,
        loginCounter: loginCounter,
        login: function () {
            ++loginCounter;
            return `${name} logged ${loginCounter} times`
        }
    }
    return user;
}

const user = userLogin("Yael");
console.log(user.login());
console.log(user.login());


//Exercise_25:

function rolesManager() {
    const roles = ["admin", "user", "editor"];
    const functions = {
        check: function (role) {
            if (roles.includes(role)) {
                return true;
            } else {
                return false;
            }
        },
        add: function (role) {
            roles.push(role);
            return `add ${role} to roles`;
        },
        remove: function (role) {
            roles.forEach((r, index) => {
                if (role === r) {
                    roles.splice(index, 1);
                }
            })
            return `The ${role} has been removed`;
        },
        getAll: function () {
            return roles;
        }

    }
    return functions;
}

const humanRoles = rolesManager()
console.log(humanRoles.remove("admin"))
console.log(humanRoles.getAll())
console.log(humanRoles.check("admin"))
console.log(humanRoles.getAll())
console.log(humanRoles.add("admin"))
console.log(humanRoles.getAll())

// I FINISHED OH I AM SO HAPPY RIGHT NOW GODD NIGHT
// I WON AGAINST THIS EXERCISE YAY!!!!