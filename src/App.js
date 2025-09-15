import React, { useRef, useEffect } from 'react';
import Header from './components/Header';
import MainContent from './pages/MainContent';
import './App.css';

function App() {
  const containerRef = useRef(null);
  const haloRef = useRef(null);


  useEffect(() => {
    function handleMouseMove(e) {
      const container = containerRef.current;
      const halo = haloRef.current;
      if (!container || !halo) return;

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      halo.style.left = `${x}px`;
      halo.style.top = `${y}px`;
      halo.style.opacity = 1;
    }

    function handleMouseLeave() {
      const halo = haloRef.current;
      if (halo) halo.style.opacity = 0;
    }

    const container = containerRef.current;
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="app-container" ref={containerRef} style={{ position: 'relative' }}>
      {/* Halo que segue o cursor */}
      <div className="cursor-halo" ref={haloRef}></div>

      <Header />
      <MainContent />
    </div>
  );
}

export default App;


// site inspiração https://brittanychiang.com/