const vegetables = ["potato", "brinjal", "tomato"];
const nonVeg = ["chicken", "mutton", "egg"];
const number = [6901, 6956, 6948, 6949];
const market = [
  {
    name: "potato",
    price: 30,
    qty: 1,
    isVeg: true,
  },
  {
    name: "boti",
    price: 200,
    qty: 1,
    isVeg: false,
  },
  {
    name: "egg",
    price: 6,
    qty: 1,
    isVeg: false,
  },
  {
    name: "carrot",
    price: 50,
    qty: 1,
    isVeg: true,
  },
];

//map//
const mapReturned = vegetables.map((item, index) => {
  console.log(item, index);
  return `${index + 1}. {(${item}),(${vegetables[index + 2]})}`;
});
console.log(mapReturned);

//forEach//

const returnObj = market.map((item) => {
  console.log(item);
  return {
    name: item.name,
    qty: item.qty,
    price: item.price,
    total: item.qty * 5 * item.price,
  };
});

console.log(returnObj);

const numberReturn = number.map((item) => {
  console.log(item);
  return item * 3;
});

console.log(numberReturn);

//forEach//
//....num....//
const n = number.forEach((item) => {
  console.log(item * 2);
});
console.log(number);

const high = [];
const low = [];

//....obj....//
const o = market.forEach((item) => {
  if (item.isveg) {
    item.tweet = "you can eat";
  } else {
    item.tweet = "you can not eat";
  }
});
console.log(market);

market.forEach((item) => {
  if (item.price < 100) {
    low.push(item);
  } else {
    high.push(item);
  }
});
console.log({ low, high });

//filter//
const f = market.filter((item) => {
  if (item.price === 100) {
    console.log("there is no such item");
  }
});
//slice//

//splice//

//every//

//include//

//some//

const arr = [2, 35, 12, 5];

function A(x) {
  return !(x % 2);
}

const X = arr.find(A);
console.log(X);
console.log(2, A(2));
console.log(3, A(3));
console.log(7, A(7));
