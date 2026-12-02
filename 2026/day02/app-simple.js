// "Simpler" version, with calculated lookup table
console.time()
const fs = require('fs')

const input = fs.readFileSync('input', 'utf-8')
let program = input.replace(/\n/, '').split('')
const seq = 'roygbv'

const lt = seq
  .split('')
  .reduce((a, cv, ci) => { 
    a[cv] = ci
    return a 
  }, {})

let cp = 'r'
let answer = program
  .reduce((a, cv) => {
    const step = lt[cv] > lt[cp] ? lt[cv] - lt[cp] : (seq.length - lt[cp]) + lt[cv]
    cp = cv
    return a + step
  }, 0)

console.log('Answer:', answer)
console.timeEnd()
