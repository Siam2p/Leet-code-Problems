/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
  const set = new Set();
  let long = set.size;
  for(let i = 0; i < s.length; i++){
    if(!set.has(s[i])){
      set.add(s[i])
      long = Math.max(long, set.size)
    }
    else if(set.has){
      long = Math.max(long, set.size) ;
      for(const value of set){
        if(value===s[i]){
          set.delete(value)
          break;
        }
        set.delete(value)
      }
      set.add(s[i])
    }
  }
  return long;
   
};

console.log(lengthOfLongestSubstring("advdf"));;


