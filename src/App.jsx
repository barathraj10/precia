import { useState } from 'react'
import Navbar from './components/Navbar'
import Content from './components/Content'

function App() {
  const [selectedMetal, setSelectedMetal] = useState('gold');

  return (
    <div className='flex flex-row min-h-screen w-screen bg-neutral-900 text-white font-sans'>
      <Navbar selectedMetal={selectedMetal} setSelectedMetal={setSelectedMetal} />
      <div className="flex-1 pt-5 md:pt-0 ">
        <Content selectedMetal={selectedMetal} />
      </div>
    </div>
  )
}

export default App
