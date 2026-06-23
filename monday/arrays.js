// Exercise_1:

const numbers = [1, 2, 3];
console.log(numbers);

// Exercise_2:

const fruits = ["apple", "banana", "cherry"];
console.log(fruits[0]);
console.log(fruits[fruits.length - 1]);

// Exercise_3:

fruits[1] = "mango";
console.log(fruits);


// Exercise_4:

const something = fruits.push("orange");
console.log(something);
console.log(fruits);

// Exercise_5:

const remove = fruits.pop();
console.log(remove);
console.log(fruits);

// Exercise_6:

const thing = fruits.unshift("kiwi");
console.log(thing);
console.log(fruits);


// Exercise_7:

const rem = fruits.shift();
console.log(rem);
console.log(fruits);

// Exercise_8:

const arr = ["a", "b", "c", "d"];
const d = arr.splice(1, 1);
console.log(d);
console.log(arr);

// Exercise_9:

arr.splice(1, 0, "b");
arr.splice(1, 0, "x");
console.log(arr);

// Exercise_10:

arr.splice(3, 1, "y");
console.log(arr);

// Exercise_11:

const nephews =["Mimi", "Miri", "Manman", "Tzipi", "Rachel", "Shchar", "Daniel", "Riri", "Aila", "Shooly", "Yael", "Amlia", "Michal", "Miri"];
console.log(nephews.length);
console.log(nephews[nephews.length -1]);

// Exercise_12:

const mush = [7, "sheva"];
console.log(mush[0],'\n',mush[mush.length -1]);

// Exercise_13:

const nums = [10, 20, 30];

for (const n of nums){
    console.log(n);
};

// Exercise_14:

const digts = [5, 10, 15];
const result = digts.reduce((acc, number) =>{
return acc + number
}, 0);

console.log(result);
console.log(digts);

// Exercise_15:

const lst = [3, 8, 12, 1];

const answer = lst.filter((num) => num > 5);

console.log(lst);
console.log(answer);
console.log(lst);

// Exercise_16:

const obj = {name: "Abba", age: 62};
console.log(obj);

// Exercise_17:

const person = {name: "Dan", age: 25};

console.log(person.name);
console.log(person.age);
console.log(person["name"]);
console.log(person["age"]);

// Exercise_18:

person.city = "new york";
person.name = "Daniel";
console.log(person);

// Exercise_19:

delete person.age;

console.log("age" in person);
console.log(person);

// Exercise_20:

const student = {

name: "Yael",

grades: [90, 80, 100]

};

console.log(student.grades[0]);
student.grades.push(95);
student.grades.shift();
console.log(student);

// Exercise_21:

const product = {

name: "Laptop",

price: 3500,

inStock: true

};

for (const key in product) {
    console.log(key, product[key])
}

// Exercise_22:

const user = {

username: "admin",

role: "manager",

active: true

};

console.log(Object.keys(user))
console.log(Object.values(user))

for (const key in user) {
    console.log(key, "=" ,user[key])
}

// Exercise_23:

const order = {

id: 101,

customer: {

name: "Roi",

address: {

  city: "Tel Aviv",

  zip: "12345"

}
}

};

console.log(order.customer.address.city)

order.customer.address.zip = "777"
console.log(order)

order.customer.phone = "035792608"

delete order.customer.address.city
console.log("city" in order)
console.log(order)