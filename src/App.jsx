import { useState } from 'react'
import './App.css'

// A component is just a function that returns JSX.
function Greeting({ name }) {
  return <p className="greeting">Hello, {name}! 👋</p>
}

function App() {
  const [count, setCount] = useState(0)

  // JavaScript expressions go inside curly braces.
  const skills = ['JSX', 'Components', 'Props', 'State']
  const isEven = count % 2 === 0

  return (
    <main className="app">
      <h1>Learn React with JSX</h1>

      {/* Passing props to a component */}
      <Greeting name="Learner" />

      {/* Rendering a list */}
      <ul className="skills">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      {/* Handling events and updating state */}
      <button
        type="button"
        className="counter"
        onClick={() => setCount((c) => c + 1)}
      >
        Count is {count}
      </button>

      {/* Conditional rendering with a ternary */}
      <p className="parity">
        {count} is {isEven ? 'even' : 'odd'}
      </p>
    </main>
  )
}

export default App
