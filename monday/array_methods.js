// Exercise_1:

const numbers = [1, 2, 3, 4, 5];

const new_numbers = numbers.map((number) => {
    return number * 2
});

console.log(new_numbers);

// Exercise_2:

const words = ["hello", "world"];

const new_words = words.map((word) => {
    return word.toUpperCase()
});

console.log(new_words)

// Exercise_3:

const prices = [20.5, 10.99, 50.0]

const new_prices = prices.map((price) => {
    return price * 1.17
})

console.log(new_prices)

// Exercise_4:

const digts = [1, 2, 3, 4, 5, 6]

const onlyEven = digts.filter((num) => num % 2 ===0)

console.log(onlyEven)

// Exercise_5:

const str = ["hi", "hello", "cat", "javascript"]

const strLessThanThree = str.filter((s) => {
    return s.length <= 3
})

console.log(strLessThanThree)

// Exercise_6:

const users = [{ name: "Avi", age: 17 }, { name: "Dana", age: 22 }]

const usersOver18 = users.filter((user) => user.age > 18)

console.log(usersOver18)

// Exercise_7:

const usersNames = users.map((user) => user.name)
console.log(usersNames)

// Exercise_8:

const prices1 = [100, 50, 30, 90, 200, 120]

const result = prices1
.filter(p => p >= 100)
.map(p => p + p * 0.1 )

console.log(result)

// Exercise_9:

const prices2 = [10, 20, 30]

const sum = prices2.reduce((acc, num) => acc + num, 0)
console.log(sum)

// Exercise_10:

const moltiplySum = prices2.reduce((acc, num) => acc * num, prices2[0])
console.log(moltiplySum)

// Exercise_11:

const words1 = ["a", "b", "c"]

const oneBigWord = words1.reduce((acc, word) => acc + word)
console.log(oneBigWord)

// Exercise_12:

const users1 = [{name: "Mimi", age: 16, }, {name: "Yeal", age: 15}, {name: "Daniel", age: 8}]

const avarage = users1.reduce((acc, user) =>  acc + user.age, 0) / users1.length

console.log(avarage)

// Exercise_13:

const someNumbers = [1, 2, 3, 4, 5, 6., 7, 8, 9, 10]

const filterObj = someNumbers.filter(
    (num) => 
)


// Exercise_14:









