const kDetails = {
  firstName: "kavya",
  lastName: "",
  surName: "adepu",
  age: 21,
  gender: "female",
  work: function (a) {
    console.log("student", this);
  },
};
kDetails.work("sai");
const aDetails = {
  firstName: "aakash",
  lastName: "",
  surName: "vaddepally",
  age: 22,
  gender: "Male",
};

const cDetails = {
  firstName: "sai",
  lastName: "charan",
  surName: "vaddepally",
  age: 17,
  gender: "male",
};

const getFullName = (user) => {
  const fullName = `${user.firstName} ${user.lastName} ${user.surName}`;

  return fullName;
};

const genderDetection = (user) => {
  const name = getFullName(user);
  const gender = user.gender;
  if (gender.toLowerCase() === "male") {
    return `mr ${name}`;
  } else if (gender.toLowerCase() === "female") {
    return `miss ${name}`;
  } else {
    return `mr/miss ${name}`;
  }
};

const isEligible = (user) => {
  if (user.age > 18) {
    return `your eligible`;
  } else {
    return `you are not eligible`;
  }
};

// console.log(gender);
// console.log(eligible);
// // isEligible(kDetails);

function printDetails(user) {
  //   const fullName = getFullName(user);

  const gender = genderDetection(user);
  const eligible = isEligible(user);

  console.log(` ${gender} ${eligible}`);
}

printDetails(kDetails);
printDetails(aDetails);
printDetails(cDetails);
