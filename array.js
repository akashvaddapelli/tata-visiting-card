const fruits = ["apple", "banana", "grapes"]; // array of strings;
const numbers = [1, 56, 44, 52, 48, 49]; // array of numbers
const users = [
  // array of objects;
  {
    id: 1,
    firstName: "kavya",
    lastName: "adepu",
    gender: "female",
  },
  {
    id: 2,
    firstName: "aakash",
    lastName: "vaddepally",
    gender: "male",
  },
];

// map
// const mapReturned = fruits.map((item, index) => {
//   console.log(item, index);
//   if (item === "grapes") {
//     return item;
//   } else {
//     return `${index}: ${item}'s`;
//   }
// });

// console.log(mapReturned);

// const numberReturn = numbers.map((item) => {
//   console.log(item, "inside");
//   return item * 2;
// });

// console.log(numberReturn);

// const returnObj = users.map((item) => {
//   console.log(item, "inside map");
//   return {
//     fullName: `${item.firstName} ${item.lastName}`,
//     gender: item.gender,
//   };
// });

// console.log(returnObj);

// forEach

// const rename = [];

// const r = fruits.forEach((item) => {
//   console.log(item);
//   if (item !== "grapes") {
//     rename.push(`${item}'s`);
//   }
// });

8;
console.log(rename);

// numbers.forEach((num) => {
//   console.log(num * 2);

// });
// console.log(users);

// users.forEach((user) => {
//   if (user.gender === "male") {
//     user.greet = "mr";
//   } else {
//     user.greet = "miss";
//   }
// });

// console.log(users);

// incudes
// const haveFruit = fruits.includes("apples");
// console.log("have fruit", haveFruit);

// const have = numbers.some((item) => item === 56);
// const have2 = numbers.some((item) => item === 59);
// // const have2 = numbers.some(59);
// console.log({ have, have2 });

// // some
// const isMale = users.some((item) => {
//   //console.log(item);
//   return item.gender === "male";
// });
// console.log({ isMale });

//every
// const isMale = users.every((item) => {
//   //console.log(item);
//   return item.gender === "male";
// });
// console.log({ isMale });

// const isAllOdd = numbers.some((num) => {
//   return num % 2 === 1;
// });

// console.log({ isAllOdd });

// slice

// const returned = fruits.slice(1, 2);

// console.log(returned);

// //splice
// console.log({ fruits });
// const returned = fruits.splice(1, 0);

// console.log(returned);
// console.log({ fruits });
//

const re = fruits.reduce((previousValue, currentValue) => {
  // console.log({ previousValue, currentValue });
  return previousValue + " " + currentValue;
}, "");

const total = numbers.reduce((pre, curr) => {
  return pre + curr;
}, 0);

console.log(total);
