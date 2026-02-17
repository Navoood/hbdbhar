import { useState } from 'react';
import './App.css';
import HeartsLayer from './components/HeartsLayer';
import CakeScreen from './components/CakeScreen';
import BirthdayRevealScreen from './components/BirthdayRevealScreen';
import QuestionsScreen from './components/QuestionsScreen';
import MemoriesScreen from './components/MemoriesScreen';
import FinalScreen from './components/FinalScreen';

function App() {
  const [screenIndex, setScreenIndex] = useState(0);

  return (
    <div className="app-container">
      <HeartsLayer />
      <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
        {screenIndex === 0 && (
          <CakeScreen onComplete={() => setScreenIndex(1)} />
        )}

        {screenIndex === 1 && (
          <BirthdayRevealScreen onNext={() => setScreenIndex(2)} />
        )}

        {screenIndex === 2 && (
          <QuestionsScreen onNext={() => setScreenIndex(3)} />
        )}

        {screenIndex === 3 && (
          <MemoriesScreen onNext={() => setScreenIndex(4)} />
        )}

        {screenIndex === 4 && (
          <FinalScreen onRestart={() => setScreenIndex(0)} />
        )}
      </div>
    </div>
  );
}

export default App;
