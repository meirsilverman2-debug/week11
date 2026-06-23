const obj = {};
obj.name = "name";
obj.phone = 5702608;
obj.name;
obj["name"];
let key = "name";
obj[key];


const obj2 = {name: "Moshe", lastname: "ben simon"};
const obj3 = {phone: "Momo"};
console.log({...obj2, ...obj3});
const {name: username, lastname} = obj;
console.log(username, lastname)

const arr = ["moshe", 2, 3]
const [name, second, ...rest] = arr;

console.log(name, rest)

const dict = {}
const dict1 = {}
console.log(dict === dict1) // false

const dict2 = {arr : []}
const dict3 = {...dict2}
dict3.arr.push(1);
console.log(dict2.arr === dict3.arr)// true the same refrence the iner array in the object shelo copy lesson by moshe rest spred opretor