import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Rooms from './components/Rooms/Rooms';
import Amenities from './components/Amenities/Amenities';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Header />
        <main>
          <Hero />
          <Rooms />
          <Amenities />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;