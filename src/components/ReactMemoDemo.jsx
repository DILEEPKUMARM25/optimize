import { memo, useState } from 'react'

const Child = memo(function Child({ value }) {
  console.log('Child rendered')
  return <div>Child Value: {value}</div>
})

function ReactMemoDemo() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')
console.log("parent render  ")
  return (
    <div className="container">
      <h1>Prevent Child Re-renders</h1>
      <p>Parent Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>Increase Count</button>
      <button onClick={() => setText('childrender')}>
        Keep Same Child Value
      </button>

      <Child value={text} />
    </div>
  )
}

export default ReactMemoDemo
