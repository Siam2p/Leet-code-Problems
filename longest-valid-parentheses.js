/**
 * @param {string} s
 * @return {number}
 */
var longestValidParentheses = function (s) {
  let start = 0;
  let end 
  for (let i = 0; i < s.length; i++) {
    for(let j = i+1; j< s.length; j++){

    }

    console.log(i);
  }
  // return result * 2 ;
};
let s = "()((()())";

console.log(longestValidParentheses(s));
