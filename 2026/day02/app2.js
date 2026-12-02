// Simple version with hardcoded lookup table
console.time()
const fs = require('fs')

const input = fs.readFileSync('input', 'utf-8')
let program = input.replace(/\n/, '').split('')

let lt = {
  r: { r: 6, o: 1, y: 2, g: 3, b: 4, v: 5 },
  o: { r: 5, o: 6, y: 1, g: 2, b: 3, v: 4 },
  y: { r: 4, o: 5, y: 6, g: 1, b: 2, v: 3 },
  g: { r: 3, o: 4, y: 5, g: 6, b: 1, v: 2 },
  b: { r: 2, o: 3, y: 4, g: 5, b: 6, v: 1 },
  v: { r: 1, o: 2, y: 3, g: 4, b: 5, v: 6 },
}

let cp = 'r'

program = ['r', ...program]
program.sort((a, b) => {
  return lt['r'][b] - lt['r'][a]
})
program = program.slice(1)

let answer = program
  .reduce((a, cv) => {
    const step = lt[cp][cv]
    cp = cv
    return a + step
  }, 0)

console.log('Answer:', answer)
console.timeEnd()
