 // question_1:
// const age = 20;

// if (age >= 18) {
//   console.log("old");
// } else {
//   console.log("young");
// };

// question_2:

const number = 7;

if (number % 2 === 0) {
  console.log("even");
} else {
  console.log("odd");
};

// question_3:

const isLoggedIn = true;

if (isLoggedIn === true) {
  console.log("welcome");
} else {
  console.log("please logg in");
};

// question_4:

const num = -5;

if (num > 0) {
  console.log("it is a possitive number");
} else if (num < 0) {
  console.log("it is a negative number");
} else {
  consol.log("the number is zero");
};

// question_5:

const a = 10;
const b = 20;

if (a === b) {
  console.log("they are equel");
} else {
  console.log("it is not equel to one another");
}

// question_6:

// const password = "1234";
// switch (password) {
//   case "1234":
//     console.log("גישה מאושרת")
//     break
//   case !"1234":
//     console.log("סיסמה שגויה")
//     break
// }

// question_7:

// const x = 15;

// console.log(x > 10 && x <= 20 ? "yessss" : "nooooo");

// question_8:

const grade = 83;

if (grade === 90) {
  console.log("מצויין");
} else if (grade >= 75 && grade <= 89) {
  console.log("טוב");
} else if (grade >= 60 && grade <= 74) {
  console.log("עובר");
} else if (grade < 60) {
  console.log("נכשל");
} else {
  console.log("עצוב");
}

// question_9:

const temp = 28;

if (temp > 30) {
  console.log("חם מאוד שתה מים");
} else if (temp >= 20 && temp <= 30) {
  console.log("נעים בחוץ");
} else if (temp < 20) {
  console.log("קר קח גקט");
}

// question_10:

// const age = 20;
// const hasID = true;

// if (age >= 18 && hasID) {
//   console.log("enter")
// } else {
//   console.log("access denied")
// }

// question_11:

const isAdmin = false;
const isManager = true;

if (isAdmin || isManager) {
  console.log("access approved");
}

// question_12:

const hasCard = false;

if (hasCard) {
  console.log("access denied");
} else {
  console.log("you have access");
}

// question_13:

const name = "";

if (name == "") {
  console.log("guest");
} else {
  console.log(name);
}

// question_14:

const arr = [];

if (arr.length == [] && arr.length == 0 ) {
  console.log("empty list");
} else {
  console.log("a full list meaning not empty");
}

// question_15:

const x = "5";
const y = 5;

console.log(x == y) // js checks only the value itself
console.log(x === y) // js checks the type before it checks the value itself ok

// question_16:

const username = "admin";
const password = "1234";

if (username === "admin" && password === "1234") {
  console.log("they are both right how wonderful");
} else {
  console.log("something is not right");
}

// question_17:

const age = 67;

if (age < 18) {
  console.log("הנחת נוער");
} else if (age >= 65) {
  console.log("הנחת גמלאים");
} else {
  console.log("אין הנחה");
}

// question_18:

const day = "monday";

if (day === "monday") {
  console.log("it is a working day");
} else {
  console.log("it is the end of the week");
}

// question_19:

const total = 250;

if (total > 300) {
  console.log("free delivery")
} else if (total > 150 && total <= 300) {
  console.log("delivery cost 20 shekels")
} else if (total < 150) {
  console.log("delivery for 40 shekels")
}

// question_20:

const role = "editor"

switch (role) {
  case "admin":
    conssole.log("you have all access")
    break
  case "editor":
    console.log("edit only")
    break
  case "viewer":
    console.log("read only")
    break
    default:
    console.log("you do not have access")
  break
}









