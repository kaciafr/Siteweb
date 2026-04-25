import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Project from './components/Project'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Game1 from './games/Game1'
import Game2 from './games/Game2'
import Game3 from './games/Game3'


function App() {
  return (
    <div className="min-h-screen flex flex-col bg-blue-900">
      <Navbar />
      <div className="mt-20">
        <Routes>
          <Route path='/' element={<Hero />} />
          <Route path='/home' element={<Hero />} />
          <Route path='/projects' element={<Project />} />
          <Route path='/skills' element={<Skills />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/game1' element={<Game1 />} />
          <Route path='/game2' element={<Game2 />} />
          <Route path='/game3' element={<Game3 />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
