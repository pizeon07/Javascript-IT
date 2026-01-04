function sub(a, b) {
  return a - b;
}
let bike = {
  Brand: "Bajaj",
  Name: "NS200",
  Price: 400000,
  Discount: function () {
    return 0.1 * this.Price;
    // return pp;
  },
  get PpAfterDiscount() {
    return sub(this.Price, this.Discount());
  },
};
console.log(bike.PpAfterDiscount);
