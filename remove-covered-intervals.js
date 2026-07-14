/**
 * @param {number[][]} intervals
 * @return {number}
 */
var removeCoveredIntervals = function (intervals) {
  let isNoValid = 0;
  for (let i = 0; i < intervals.length; i++) {
    for(let j = 0; j < intervals.length; j++){
      if (i!== j){
        if(intervals[j][0] <= intervals[i][0]){
          if(intervals[j][1] >= intervals[i][1]){
            isNoValid++
            break
          }
        }
      }
    }
  }


  return (intervals.length - isNoValid);
};

const intervals = [[34335,39239],[15875,91969],[29673,66453],[53548,69161],[40618,93111]]
console.log(removeCoveredIntervals(intervals));
