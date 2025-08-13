const getFullName = (firstName, lastName) => {
  console.log(`${firstName} ${lastName}`);
};

getFullName("kavya", "Adepu");

const genderDetection = (name, gender) => {
  if (gender === "male") {
    console.log(`mr ${name}`);
  } else if (gender === "female") {
    console.log(`miss ${name}`);
  } else {
    console.log(`mr/miss ${name}`);
  }
};

genderDetection("kavya", "female");
genderDetection("akash", "male");
genderDetection("om");

const isEligible = (age) => {
  if (age > 18) {
    console.log(`your eligible`);
  } else {
    console.log(`you are not eligible`);
  }
};

isEligible(16);
isEligible(19);

const number = (value) => {
  if (value % 2 === 0) {
    console.log(`even, ${value}`);
  } else {
    console.log(`odd,${value}`);
  }
};

number(5);
number("kaav");
number(322);
