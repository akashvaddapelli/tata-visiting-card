const akashMarks = {
  maths: 35,
  social: 45,
  english: 95,
};
const kavyaMarks = {
  maths: 55,
  social: 65,
  english: 35,
};
const omMarks = {
  maths: 45,
  social: 25,
  english: 5,
};
function getResult(user) {
  const total = user.maths + user.social + user.english;
  const avg = total / 3;
  let grade = "";

  if (avg > 90) {
    grade = "Distinction";
  } else if (avg > 60) {
    grade = "First Class";
  } else if (avg > 40) {
    grade = "Second Class";
  } else {
    grade = "Fail";
  }
  return {
    totalMarks: total,
    average: avg,
    grade: grade,
  };
}
const akashResult = getResult(akashMarks);
const kavyaResult = getResult(kavyaMarks);
const omResult = getResult(omMarks);
console.log(akashResult);
console.log(kavyaResult);
console.log(omResult);
