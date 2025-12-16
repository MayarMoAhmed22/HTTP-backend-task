var majorityElement = function (nums) {
  let x = null;
  let count = 0;
  for (let num of nums) {
    if (count === 0) {
      x = num;
    }
    if (num === x) {
      count += 1;
    } else {
      count -= 1;
    }
  }
  return x;
};

const result = majorityElement([3, 2, 3]);
console.log(result);
