import tacoImg from '../assets/tacos.png';
function Score({ cookies, multiplier, perSecond }) {
  return (
    <div className="score">
      <h2 className="cookie-count">{Math.floor(cookies).toLocaleString()} <img src={tacoImg} alt="taco" width="48" height="48" /></h2>
      <div className="score-stats">
        <span>x{multiplier} par clic</span>
        <span>{perSecond.toLocaleString()} /sec</span>
      </div>
    </div>
  );
}

export default Score;