function largerNo(a,b) {
  if (a>b) {
    return a;
  }else if (b>a) {
    return b;
  }else if (a===b) {
    console.log("a and b are equal")
  }
}

console.log(largerNo(20,21));