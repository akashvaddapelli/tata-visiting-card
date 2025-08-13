const student1 = {
  id: 1,
  firstName: "kavya",
  lastName: "adepu",
  dateOfBirth: "06-01-2004",
  rollNumber: 6901,
  college: "bits",
  branch: "cso",
  gender: "female",
  contact: "9012923849",
  address: {
    street: "ocity",
    city: "warangal",
    pinCode: 506002,
  },
  bloodGroup: "B+",
  haveIdCard: true,
  haveLunchBox: true,
  haveAmount: 0,
  friends: [2, 3],
};

student1.lastName = "A";

console.log(student1);

const student2 = {
  id: 2,
  firstName: "akash",
  lastName: "vaddepally",
  dateOfBirth: "19-06-2003",
  rollNumber: 6956,
  college: "bits",
  branch: "cso",
  gender: "male",
  contact: "9014094534",
  address: {
    street: "ramulavariveedi",
    city: "warangal",
    pinCode: 506002,
  },
  bloodGroup: "O+",
  haveIdCard: true,
  haveLunchBox: true,
  haveAmount: 70,
};

const student3 = {
  id: 3,
  firstName: "jaanu",
  lastName: "sheelam",
  dateOfBirth: "24-07-2003",
  rollNumber: 6948,
  college: "bits",
  branch: "cso",
  gender: "female",
  contact: "9012678049",
  address: {
    street: "peddapally",
    city: "warangal",
    pinCode: 506002,
  },
  bloodGroup: "A+",
  haveIdCard: true,
  haveLunchBox: true,
  haveAmount: 100,
};

const student4 = {
  id: 4,
  firstName: "roshini",
  lastName: "siddamshetty",
  dateOfBirth: "02-09-2003",
  rollNumber: 6949,
  college: "bits",
  branch: "cso",
  gender: "female",
  contact: "9012567749",
  address: {
    street: "khilawarangal",
    city: "warangal",
    pinCode: 506002,
  },
  bloodGroup: "A+",
  haveIdCard: true,
  haveLunchBox: true,
  haveAmount: 50,
};

function haveAccessToEntrance(user) {
  if (user.haveIdCard) {
    console.log("get inside the college");
    return true;
  } else {
    console.log("you dont have access to enter the clg");
    return false;
  }
}

// const haveAccess = haveAccessToEntrance(student1);
// console.log(haveAccess);

function attendance(user) {
  const haveAccess = haveAccessToEntrance(user);
  if (haveAccess) {
    console.log("thumb successfully completed, now you can go to class");
    return true;
  } else {
    console.log("you are not authorized");
    return false;
  }
}

const borrowMoney = (user) => {
  if (user?.friends?.length) {
    const friends = user.friends;
    console.log(friends);
  }
};

function breakTime(user) {
  const isPresent = attendance(user);
  if (isPresent) {
    console.log("check have money");
    const haveMoney = user.haveAmount;
    if (haveMoney <= 0) {
      console.log("go to canteen");
    } else {
      borrowMoney(user);
    }
  } else {
    console.log("not present.");
  }
}

const studentInfo = breakTime(student1);
console.log(studentInfo);
