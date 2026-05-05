import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

// Layout Components
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';

// Page Components
import Home from './pages/Home';
import Stitched from './pages/Stitched';
import Unstitched from './pages/Unstitched';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin'; 

function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true); // Loading state add ki

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false); // Auth check khatam
    });
    return () => unsubscribe();
  }, []);

  const isAdmin = user && user.email === "admin@gmail.com";

  // Agar Firebase abhi check kar raha hai, to screen khali rakhen ya loader dikhayen
  if (authLoading) return <div className="bg-black min-h-screen"></div>;

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-luxuryBlack selection:bg-luxuryGreen selection:text-white">
        
        <Navbar onAuthClick={() => setIsAuthOpen(true)} isAdmin={isAdmin} />
        
        <AuthModal 
          isOpen={isAuthOpen} 
          onClose={() => setIsAuthOpen(false)} 
        />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stitched" element={<Stitched />} />
            <Route path="/unstitched" element={<Unstitched />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Admin Route Fix */}
            <Route 
              path="/admin" 
              element={isAdmin ? <Admin /> : <Navigate to="/" />} 
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;