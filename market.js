const items2 = {
  mangoes: false,
  lemons: true,
  carrot: true,
};
const items3 = {
  mangoes: true,
  lemons: false,
  carrot: false,
};

export function food(items) {
  if (items.mangoes) {
    console.log("make pickles");
  }
  if (items.lemons) {
    console.log("make sharbath");
  }
  if (items.carrot) {
    console.log("make halwa");
  }
}
food(items2);
food(items3);
