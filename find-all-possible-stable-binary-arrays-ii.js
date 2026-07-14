/**
 * @param {number} zero
 * @param {number} one
 * @param {number} limit
 * @return {number}
 */
var numberOfStableArrays = function (zero, one, limit) {
  let valid = 0
  function factorial(n) {
    let result = 1;

    for (let i = 1; i <= n; i++) {
      result *= i;
    }

    return result;
  }

  if(limit < zero && limit < one){
    valid = zero + one;
  }
  else if(limit >= zero && limit < one){
    valid = one;
  }
  else if(limit < zero && limit >= one){
    valid = zero;
  }
   
  return factorial(zero+one) / (factorial(zero)*factorial(one))-valid;

};

zero = 1, one = 2, limit = 1
console.log(numberOfStableArrays(zero, one, limit));
