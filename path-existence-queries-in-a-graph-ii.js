/**
 * @param {number} n
 * @param {number[]} nums
 * @param {number} maxDiff
 * @param {number[][]} queries
 * @return {number[]}
 */
var pathExistenceQueries = function (n, nums, maxDiff, queries) {
  let result = [];
  for(let i=0; i<queries.length; i++){
    if(Math.abs(nums[queries[i][0]] - nums[queries[i][1]]) <= maxDiff){
      if(queries[i][0] === queries[i][1]){
        result.push(0)
      }
      else{
        result.push(1)
      }
    }
    else{
      if(Math.abs(queries[i][0]-queries[i][1]) > 1){
        for(let j= queries[i][0]>queries[i][1] ? queries[i][1] : queries[i][0]; j < Math.abs(queries[i][0]-queries[i][1]); j++){
          if(Math.abs(nums[j]-nums[j+1]) > maxDiff){
            result.push(-1);
            break;
          }
          if(j+1 == Math.abs(queries[i][0]-queries[i][1])){
            result.push(Math.abs(queries[i][0]-queries[i][1]))
          }
        }
      }
      else(
        result.push(-1)
      )
    }
  }
  return result;
};

n = 3, nums = [15,19,3], maxDiff = 14, queries = [[2,1],[2,2]]



console.log(pathExistenceQueries(n, nums, maxDiff, queries));
