import { memo, useCallback, useState } from 'react'

const Child = memo(function Child({ onClick }) {
  console.log('Child rendered')

  return <button onClick={onClick}>Increase From Child</button>
})

function UseCallbackDemo() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')

  

  const handleClick = useCallback(() => {
    setCount((currentCount) => currentCount + 1)
    console.log("function")
  }, [])

  return (
    <div className="container">
      <h1>Prevent Function Prop Re-renders</h1>
      <p>Count: {count}</p>

      <input
        type="text"
        placeholder="Type here"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />

      <Child onClick={handleClick} />
    </div>
  )
}

export default UseCallbackDemo
