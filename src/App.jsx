
import { Routes, Route } from 'react-router'

import './App.css'
import AccueilPage from './Pages/Accueil.page'
import FormationPage from './Pages/Formations.page'
import SingleFormationPage from './Pages/SingleFormation.page'
import NavBar from './Components/NavBar'
import Header from './Components/Header/Header'
import AboutPage from './Pages/About.page'

function App() {


  return (
    <>
      <NavBar />
      <Header />
      <Routes>
        <Route index element={<AccueilPage />} />
        <Route path='formations' element={<FormationPage />} />
        <Route path='formations/:id' element={<SingleFormationPage />} />
        <Route path='about' element={<AboutPage />}/>
      </Routes>

    </>
  )
}

export default App
