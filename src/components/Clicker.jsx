import { useState } from 'react';
import tacoImg from '../assets/tacos.png';
function Clicker({ handleClick }) {
  const [clicking, setClicking] = useState(false);

  function onClick() {
    handleClick();
    setClicking(true);
    setTimeout(() => setClicking(false), 100);
  }

  return (
    <div className="clicker">
      <div
        className={`taco-btn ${clicking ? 'taco-click' : ''}`}
        onClick={onClick}
      >
        {<img src={tacoImg} alt="taco" width="200" /> }
      </div>
      <p className="click-hint">Clique pour des tacos !</p>
    </div>
  );
}

export default Clicker;