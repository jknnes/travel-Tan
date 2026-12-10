import { Routes, Route } from 'react-router-dom'
import { Link } from 'react-router-dom'

import Home from './pages/Home'
import Tours from './pages/Tours'
import Tips from './pages/Tips'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/tours" element={<Tours />} />

      <Route path="/tips" element={<Tips />} />

      <Route path="/contact" element={<Contact />} />

      <Route path="*" element={<NotFound />} />

    </Routes>
  )
}

export default App