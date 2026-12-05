// Assignment 1
// example 1
/*let x = "123";
x = Number(x);
const y = x + 7;
console.log(y);*/
// example 2
/*const x = 0;
if (x) {
    console.log(x);
} else {
    console.log("Invalid");
}*/
// example 3
/*for (let i = 0; i < 10; i++) {
    if (i % 2 != 0) {
        console.log(i);
    }
    else continue;
}*/
// example 4
/*const arr = [1, 2, 3, 4, 5];
const oddNumbers = arr.filter((num, index) => (num % 2 == 0));
console.log(oddNumbers);*/
// example 5
// Using Spread Operator
/*const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const arr = [...arr1, ...arr2];
console.log(arr);*/
// example 6
/*const noOfDay = 2;
switch (noOfDay) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("there is no day meets your noOfDay");
        break;

}*/
// example 7
/*const arr = ["a", "ab", "abc"];
const lengthArr = arr.map((str) => {
    return str.length;
});
console.log(lengthArr);*/
// example 8
/*function div(n1) {
    if (n1 % 5 == 0 && n1 % 3 == 0) {
        console.log("Divisible By Both");
    } else if (n1 % 5 == 0) {
        console.log("Divisible only by 5");
    } else if (n1 % 3 == 0) {
        console.log("Divisible only by 3");
    } else {
        console.log("Not Divisible by 3 or 5 ")
    }
}
div(15);*/
// example 9
/*const square = (num) => (num * num);
const sqrNum = square(5);
console.log(sqrNum);*/
// example 10
// destructing with rest operator
/*const person = { name: 'John', age: 25 };
const { name, ...ageObj } = person;
const { age, ...nameObj } = person;
console.log(`${nameObj.name} is ${ageObj.age} years old`);*/
// example 11
/*const sum = ({ n1, n2, n3, n4, n5 }) => (n1 + n2 + n3 + n4 + n5);
const result = sum({ n1: 1, n2: 2, n3: 3, n4: 4, n5: 5 });
console.log(result);*/
// example 12
/*const users = [
    {
        name: "fady",
        age: 25
    },
    {
        name: "mohamed",
        age: 30
    }
]
function getUser(name) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const user = users.find((user) => user.name == name);
            if (user) resolve("Success")
            //   if (user) resolve({ msg: "Success", user: user });
            else reject("UserNotFound");

        }, 3000);

    })
}
async function findUser(name) {
    try {

        const user = await getUser(name);
        console.log(user);
    } catch (error) {
        return console.log(error);
    }
}
findUser("fady");
*/
// example 13
/*const arr = [1, 3, 7, 2, 4];

const findNum = Math.max(...arr);

console.log(findNum);*/
// example 14
/*function getObjectKeys(obj) {
    return Object.keys(obj);
}

const person = { name: "John", age: 30 };

const result = getObjectKeys(person);

console.log(result); */
// example 15
/*const word = "The Quick brown fox";
const splitWord = word.split(" ");
console.log(splitWord);*/

/// Part 2 Essay Questions
// first question
//forEach() is an array method that executes a callback function once for each element.but for...of is a loop statement that iterates over the values of an iterable, such as an array, string, or Set.
//  i Use forEach() when:
/* 1- i want to perform an operation on every array element.
   2-   i don't need break or continue.
   3-   i don't need to wait for asynchronous operations.

    i Use for...of when:
- i need break or continue.
- i need to use await sequentially.
- i want more control over the iteration.
- iam working with other iterable values, not just arrays.*/
// second question
// Hoisting is JavaScript's behavior of processing declarations before executing the code.
/* example for hoisting with let decleration
console.log(x); // ReferenceError: Cannot access 'x' before initialization

let x = 10;

console.log(x); // 10
*/

/*Temporal Dead Zone (TDZ) is the period between entering a scope and initializing a let or const variable.

During this period, the variable is already known to JavaScript, but you cannot access it yet.*/
/* example on TDZ
// TDZ starts
console.log(name); // ReferenceError

let name = "John"; // TDZ ends

console.log(name); // John*/

// Third Question
/*The main difference between == (Loose Equality) and === (Strict Equality) in JavaScript is how they compare values and data types.
 == compares values after performing type coercion when necessary.
 === compares both value and data type without performing type coercion.

 //loose equality
  console.log(10 == "5");      // false
  console.log(5 == "5");       // true
  console.log(10 == "10");     // true


//Strict Equality
console.log(5 === "5");       // false
console.log(10 === "10");     // false
console.log(10 === 10);     //   true
 */

// Fourth Question
/*It consists of two main blocks:
- try: Contains the code that might produce an error.
- catch: Executes when an error occurs inside the try block.
*/
/* try-catch important in asynchronous operations because asynchronous tasks can fail, and we need a way to handle those failures without leaving rejected Promises unhandled or crashing our application.

For example, when making an API request, several things can go wrong:
- No internet connection.
- Server is unavailable.
- Request timeout.
- Invalid response or JSON parsing error. */

//example on try-catch
/* async function getData() {
    try {
        const result = await Promise.reject("Something went wrong");

        console.log(result);

    } catch (error) {
       return console.log(error);
    }
}

getData();*/

// FIFTH Question
// Type Conversion vs Type Coercion

/*Type conversion happens when the developer manually converts a value from one data type to another using JavaScript methods or functions.
example on Type Conversion
let age = "25";

let result = Number(age);

console.log(result);        // 25
console.log(typeof result); // number
*/
// Type Coercion
//Type coercion happens when JavaScript automatically converts a value from one data type to another during an operation or comparison.
//example on Type Coercion 
/*let x = 10;
let y = "5";

let result = x + y;

console.log(result);        // "105"
console.log(typeof result); // string*/

