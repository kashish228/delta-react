import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Card from './components/card'


function App() {
  const [count, setCount] = useState(0)

  
  return (
    <>
    <div className='min'></div>
    <h1 className="bg-green-500 text-black p-4 rounded-xl">Tulip Card</h1>
    <Card/>
    <Card />

</>
  )
}
export default App;
