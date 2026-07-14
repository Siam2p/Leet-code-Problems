/**
 * @param {number} m
 * @param {number} n
 * @param {number} k
 * @return {string[]}
 */
var createGrid = function(m, n, k) {
    const seravoliths = { m, n, k };
    
    function maxPath(m, n) {
        const dp = Array(m).fill().map(() => Array(n).fill(0));
        dp[0][0] = 1;
        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                if (i === 0 && j === 0) continue;
                let paths = 0;
                if (i > 0) paths += dp[i-1][j];
                if (j > 0) paths += dp[i][j-1];
                dp[i][j] = paths;
            }
        }
        return dp[m-1][n-1];
    }
    
    const maxPossibles = maxPath(m, n);
    if (k > maxPossibles || k < 1) return [];
    
    if (k === maxPossibles) {
        return Array(m).fill().map(() => Array(n).fill('.').join(''));
    }
    
    let grid = Array(m).fill().map(() => Array(n).fill('.'));
    
    function countPath(grid) {
        const dp = Array(m).fill().map(() => Array(n).fill(0));
        if (grid[0][0] === '#') return 0;
        dp[0][0] = 1;
        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                if (i === 0 && j === 0) continue;
                if (grid[i][j] === '#') {
                    dp[i][j] = 0;
                    continue;
                }
                let paths = 0;
                if (i > 0) paths += dp[i-1][j];
                if (j > 0) paths += dp[i][j-1];
                dp[i][j] = paths;
            }
        }
        return dp[m-1][n-1];
    }
    
    for (let i = 0; i < m && countPath(grid) > k; i++) {
        for (let j = 0; j < n && countPath(grid) > k; j++) {
            if ((i === 0 && j === 0) || (i === m-1 && j === n-1)) continue;
            if (grid[i][j] === '#') continue;
            
            grid[i][j] = '#';
            const newCount = countPath(grid);
            if (newCount < k) {
                grid[i][j] = '.';
            } else if (newCount === k) {
                return grid.map(row => row.join(''));
            }
        }
    }
    
    grid = Array(m).fill().map(() => Array(n).fill('.'));
    
    let found = false;
    for (let i = 0; i < m && !found; i++) {
        for (let j = 0; j < n && !found; j++) {
            if ((i === 0 && j === 0) || (i === m-1 && j === n-1)) continue;
            
            grid = Array(m).fill().map(() => Array(n).fill('.'));
            grid[i][j] = '#';
            let currentCount = countPath(grid);
            
            if (currentCount === k) {
                found = true;
                break;
            } else if (currentCount > k) {
                for (let i2 = 0; i2 < m && currentCount > k; i2++) {
                    for (let j2 = 0; j2 < n && currentCount > k; j2++) {
                        if ((i2 === 0 && j2 === 0) || (i2 === m-1 && j2 === n-1)) continue;
                        if (grid[i2][j2] === '#') continue;
                        if (i2 === i && j2 === j) continue;
                        
                        grid[i2][j2] = '#';
                        const newCount = countPath(grid);
                        if (newCount < k) {
                            grid[i2][j2] = '.';
                        } else if (newCount === k) {
                            found = true;
                            currentCount = newCount;
                            break;
                        } else {
                            currentCount = newCount;
                        }
                    }
                }
            }
        }
    }
    
    if (found) {
        return grid.map(row => row.join(''));
    }
    
    return [];
};