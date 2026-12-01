// Simple version
console.time()
const fs = require('fs')

const input = fs.readFileSync('input', 'utf-8')
const lines = input.trim().split(/\n/).map(v => parseInt(v, 10))

let items = new Map()
lines.forEach(id => {
  if (items.has(id)) items.set(id, items.get(id) + 1)
  else items.set(id, 1) 
})

let answer = [...items.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 3)
  .reduce((a, c) => a * c[0], 1)
  
console.log('Answer:', answer)
console.timeEnd()
