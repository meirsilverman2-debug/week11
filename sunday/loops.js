// question_1:

for (let i = 1; i <= 10; i ++) {
  console.log(i);
};

// question_2:

for (let i = 10; i > 0; i--) {
  console.log(i);
};

// question_3:

let ecu = 0;
const numbers = [1, 2, 3, 4, 5];

for (const num of numbers) {
  ecu += num;
}

console.log(ecu);

// question_4:

const names = ["Ron", "Michael", "yosi", "Dana"];

for (const name of names) {
  console.log(name);
};

// question_5:

const numbers2 = [2, 5, 8, 11, 14, 17, 20];

for (const num of numbers2) {
  if (num % 2 == 0) {
    console.log(num);
  } else continue
};

// question_6:

let biggest_num = 0;

const numbers3 = [3, 99, 12, 45, 78];

for (const num of numbers3) {
  if (num > biggest_num) {
    biggest_num = num;
  }
};
console.log(biggest_num);


// question_7:

const word = "javascript";

for(let i = 0; i < word.length; i++) {
  console.log(word[i]);
};

// question_8:

const numbers4 = [1, 2, 3, 4];

for (const num of numbers4) {
  console.log(num * 2);
};

// question_9:

let i = 0;
while (i <= 10) {
  console.log(i);
  i++;
};

// question_10:

let input = "";

while (input !== 'stop') {
  console.log("please enter an input ok");
  input = "stop";
};

// question_11:

let your_number = 3;
let sum_numbers = 0;

while (your_number !== 0) {
  console.log("please enter a number")
  sum_numbers += your_number;
  your_number = 0;
  console.log(sum_numbers);
  console.log(your_number);
};

// question_12:

const secret = 7;

let guess = 0;
while (guess !== secret) {
  console.log("wrong please enter a guess");
  guess = 7;
  console.log(`guess ${guess} = ${secret}`);
};

// question_13:

let x = 1;

while (x <= 20) {
  console.log(x);
  x++;
};

// question_14:

let password = "";

while (password !== "1234") {
  console.log("WRONG, please enter another number");
  password = "1234"
  console.log(password);
}

// question_15:

let count = 0;

do {
  console.log(count);
} while (count !== 0) {
  console.log(count);
}

// question_16:

let choice;

do {
  console.log(choice)
} while (choice === "exit") 

// question_17:

const numbers5 = [1, 3, 7, 9, 15, 2];

for (const num of numbers5) {
  if (num > 10) {
    console.log(num);
    break
  } else continue
}

// question_18:

const numbers6 = [5, -1, 8, -3, 10];

for (const num of numbers6) {
  if (num < 0) {
    continue
  } else {
    console.log(num);
  }
}

// question_19:

const ages = [12, 15, 18, 21, 25];

for (const age of ages) {
  if (age >= 18) { 
    console.log(age);
  break
} else continue
}

// question_20:

const arr = [10, 20, 30, 40, 50];

for (const num of arr) {
  console.log(num);
}

// question_21:

let ecum = 0;

const numbers8 = [1, 2, 3, 4, 5, 6];

for (const num of numbers8) {
  if (num % 2 == 0) {
    ecum += num;
  } else continue
}
console.log(ecum);


// question_22:

const target = 25;

const numbers9 = [10, 15, 20, 25, 30];

for (const number of numbers9) {
  if (target === number) {
    console.log(`founde it ${target} is in the arr`);
    console.log(`target: ${target} = num: ${number}`);
  } else continue
}

// question_23:

const word1 = "hello world";

for (let i = 0; i < word1.length; i++) {
  console.log(word1[i].toUpperCase());
}

// question_24:

const numbers10 = [2, 4, 6, 8, 10, 12];
for (const num of numbers10) {
  if (num > 8 && num % 2 == 0) {
    console.log(`num = ${num} is even and greater than 8`);
    break
  } else continue

}

// question_25:

const students = [
  { name: "Dana", grade: 55 },

  { name: "Yosi", grade: 90 },

  { name: "Michal", grade: 78 },

  { name: "Ron", grade: 45 }
];

for (const student of students) {
  if (student.grade === 100) {
    console.log(student.name)
    break
  } else if (student.grade > 60) {
    console.log(student.name)
  } else continue
}





 