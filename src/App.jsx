import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Porfolio from './pages/Porfolio';
import Contact from './pages/Contact';
import MainLayout from './layouts/MainLayout';

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/porfolio" element={<Porfolio />} />
          <Route path="/contact" element={<Contact />} />  
        </Route>     
      </Routes>
    </>
  )
}

export default App
