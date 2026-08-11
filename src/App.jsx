import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Header from './Components/Header'
import Home from './Pages/Home'
import Olympiad from './Pages/Olympiad'
import OtherComps from './Pages/OtherComps'
import StemRooms from './Pages/StemRooms'
import StemWeek from './Pages/StemWeek'
import Files from './Pages/Files'
import Dat from './Pages/Dat'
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
        <Route path="/files/:category" element={<Files />} />
        <Route path="/files/:category/:data" element={<Dat />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
