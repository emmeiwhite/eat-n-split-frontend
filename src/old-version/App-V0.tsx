import { useState } from 'react'
import TabsComponent from './components-v0/TabsComponent'

function App() {
  const [value, setValue] = useState(0)

  function message() {
    console.log('Get Value Invoked!')
  }

  message()

  // By Default message is invoked on each re-render
  return (
    <main className="min-h-screen px-5 py-5">
      <TabsComponent />

      <div className="mt-6">
        <p>Value: {value}</p>
        <button
          onClick={() => setValue(prev => prev + 1)}
          className="
    px-4 py-2
    rounded-lg
    bg-blue-600 
    text-white 
    font-medium
    hover:bg-blue-700
    active:scale-95
    transition
    border 
    border-blue-600
  ">
          Update Value
        </button>
      </div>
    </main>
  )
}

export default App
