import { useState } from 'react';
import { skillList } from './data.js';
import './App.css';

function App() {
  const [index, setIndex] = useState(0);

  const hasNext = index < skillList.length - 1;
  const hasBack = index > 0;

  function handleNext() {
    if (hasNext) {
      setIndex(index + 1);
    }
  }

  function handleBack() {
    if (hasBack) {
      setIndex(index - 1);
    }
  }

  let skill = skillList[index];

  return (
    <div className="app-container">
      <h1>10 Things that Require Zero Talent</h1>
      <h2>by Mickheil Aaron Tayag</h2>
      
      <div className="card">
        <img 
          src={skill.url} 
          alt={skill.alt} 
          className="skill-image"
        />
          <h3>{skill.thing}</h3>
        <p className="description">{skill.detail}</p>
        
        <div className="button-group">
          <button onClick={handleBack} disabled={!hasBack}>
            Back
          </button>
          <button onClick={handleNext} disabled={!hasNext}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;