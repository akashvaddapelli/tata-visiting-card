let A = ["kavya", "6901", "cso", "6901"];

let student = A.filter((item) => {
  return item === "6901";
});
console.log(student);

let add = A.map((item) => {
  return item + " " + "kavya" + "cso";
});
console.log(add);

let college = A.find((item) => {
  return item === "6901";
});
console.log(college);

console.log(A.includes("kavya2"));

function fruits(x, y, z) {
  console.log(x, y, z);
}

fruits("apple", "mango", "banana");

function student1(A) {
  console.log(A);
}

student1("aakash");

let collegeNames = ["bits", "jits", "kits"];
collegeNames.forEach((Name) => {
  if (Name === "jits") {
    console.log(Name);
  }
});

const b = collegeNames.filter((Name) => {
  if (Name === "jits") {
    return true;
  }
});

console.log(b);
