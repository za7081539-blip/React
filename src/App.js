import React, { use, useState } from "react"
function App() {
  const [count, setCount] = useState(0)

const increment = () => {  
    setCount(count + 1)
}
  return (
<>
<h1>Counter: {count}</h1>
<button onClick={increment}>Click Me</button>
</>
  )
}
export default App

