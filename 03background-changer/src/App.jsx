import { useState } from 'react';

function App() {
  const [color, setColor] = useState("olive");

  return (
    <>
      <div className="min-h-screen" style={{ backgroundColor: color }}>
        <div className= "fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-4"></div>
        <h1 className="text-3xl font-bold text-center mt-8">Background Color Changer</h1>
        <div className="flex justify-center mt-8">
          <button
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => setColor("red")}
          >
            Red
          </button>
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ml-4"
            onClick={() => setColor("blue")}
          >
            Blue
          </button>
          <button
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded ml-4"
            onClick={() => setColor("green")}
          >
            Green
          </button>
          <button
            className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded ml-4"
            onClick={() => setColor("yellow")}
          >
            Yellow
          </button>
          <button
            className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded ml-4"
            onClick={() => setColor("lavender")}
          >
            levender
          </button>
          <button
            className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded ml-4"
            onClick={() => setColor("orange")}
          >
            Orange
          </button>
          <button
            className="bg-brown-500 hover:bg-brown-700 text-white font-bold py-2 px-4 rounded ml-4"
            onClick={() => setColor("brown")}
          >
            Brown
          </button>
          <button
            className="bg-pink-500 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded ml-4"
            onClick={() => setColor("pink")}
          >
            Pink
          </button>
        </div>
      </div>
    </>
  )
}

export default App;
