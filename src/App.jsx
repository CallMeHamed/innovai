import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Header from './Components/Header'
import Home from './Pages/Home'
import Olympiad from './Pages/Olympiad'
import OtherComps from './Pages/OtherComps'
import StemRooms from './Pages/StemRooms'
import StemWeek from './Pages/StemWeek'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/olympiad" element={<Olympiad />} />
        <Route path="/other-comps" element={<OtherComps />} />
        <Route path="/stem-rooms" element={<StemRooms />} />
        <Route path="/stem-week" element={<StemWeek />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
