import './App.css';
import Home from './components/Home';
import About from './components/About';
import Footer from './components/Layout/Footer';
import Navbar from './components/Layout/Navbar';
import ContactUs from './components/ContactUs';

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FloatingWhatsApp } from 'react-floating-whatsapp'

function App() {
  return (
    <div>
      <Router >
      <Navbar/>
      <Routes>

         <Route path="/" element={<Home />} />
         <Route path="/About" element={<About />} />
         <Route path="/ContactUs" element={<ContactUs />} />

      </Routes>
        <Footer/>
      </Router>
     <FloatingWhatsApp 
        phoneNumber="1234567890"
        accountName="Khidmaatt Support"
        chatMessage="Hello! How can we help you?"
        allowEsc
        allowClickAway
        notification
        notificationSound
      />
    </div>
  );
}

export default App;
