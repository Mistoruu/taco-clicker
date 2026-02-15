import tacoImg from '../assets/tacos.png';
function Scoreboard({ totalCookies, totalClicks, perSecond, perMinute, achievements, username }) {
  const thresholds = [
    { val: 100,     label: '100 tacos ' },
    { val: 1000,    label: '1K tacos ' },
    { val: 10000,   label: '10K tacos ' },
    { val: 100000,  label: '100K tacos ' },
    { val: 1000000, label: '1M tacos ' },
  ];

  return (
    <div className="scoreboard">
      <h2>Statistiques</h2>
      <p><strong>{username || 'Anonyme'}</strong></p>
      <ul className="stats-list">
        <li>Total : {Math.floor(totalCookies).toLocaleString()} <img src={tacoImg} alt="taco" width="16" height="16" /></li>
        <li>Clics : {totalClicks.toLocaleString()}</li>
        <li>Par seconde : {perSecond.toLocaleString()}</li>
        <li>Par minute : {perMinute.toLocaleString()}</li>
      </ul>

      <h3>Succès</h3>
      <ul className="achievements-list">
        {thresholds.map(t => (
          <li key={t.val} className={achievements.includes(t.val) ? 'unlocked' : 'locked'}>
            {t.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Scoreboard;