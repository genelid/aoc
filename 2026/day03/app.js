// Brute force version
console.time()
import * as fs from 'fs'
const input = fs.readFileSync('input', 'utf-8')

const grid = input.trim().split(/\n/).map(line => line.split(''))

let answer = 0
for (let y = 0; y < grid.length - 1; y++) {
  for (let x = 0; x < grid[y].length - 1; x++) {
    if (grid[y][x] === '#') {
      for (let l = x + 1; l < grid[y].length; l++) {
        if (grid[y][l] === '#' && grid[y + (l - x)]?.[x] === '#' && grid[y + (l - x)]?.[l] === '#') {
          answer++;
        }
      }
    }
  }
}

console.log('Answer:', answer)
console.timeEnd()

