import { useMemo, useState } from 'react'

function expensiveCalculation(num) {
  console.log('Calculating...')
  let total = 0

  for (let index = 0; index < 100000000; index += 1) {
    total += 1
  }

  let factorial = 1

  for (let value = 1; value <= num; value += 1) {
    factorial *= value
  }

  return factorial
}

function ExpensiveCalculationDemo() {
  const [num, setNum] = useState(5)
  const [text, setText] = useState('')

  const result = useMemo(() => {
    return expensiveCalculation(num)
  }, [num])

  return (
    <div className="container">
      <h1>Optimize Expensive Calculation</h1>
      <p>Factorial Result: {result}</p>

      <input
        type="number"
        value={num}
        onChange={(event) => setNum(Number(event.target.value) || 0)}
      />

      <input
        type="text"
        placeholder="Type here"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
    </div>
  )
}

export default ExpensiveCalculationDemo
