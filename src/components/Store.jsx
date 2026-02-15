
function Store({ cookies, upgrades, multipliers, getCost, buyUpgrade, buyMultiplier }) {
  return (
    <div className="store">
      <h2>Boutique</h2>

      <h3>Production</h3>
      <div className="store-list">
        {upgrades.map(u => {
          const cost = getCost(u.costBase, u.owned);
          const canBuy = cookies >= cost;
          return (
            <button
              key={u.id}
              className={`store-item ${canBuy ? 'can-buy' : 'cant-buy'}`}
              onClick={() => buyUpgrade(u.id)}
              disabled={!canBuy}
            >
              <span className="item-icon">{u.icon}</span>
              <div className="item-info">
                <span className="item-name">{u.name}</span>
                <span className="item-detail">+{u.bonus}/s · Coût : {cost.toLocaleString()}</span>
              </div>
              <span className="item-owned">{u.owned}</span>
            </button>
          );
        })}
      </div>

      <h3>Multiplicateurs</h3>
      <div className="store-list">
        {multipliers.map(m => {
          const cost = getCost(m.costBase, m.owned);
          const canBuy = cookies >= cost;
          return (
            <button
              key={m.id}
              className={`store-item ${canBuy ? 'can-buy' : 'cant-buy'}`}
              onClick={() => buyMultiplier(m.id)}
              disabled={!canBuy}
            >
              <span className="item-icon">{m.icon}</span>
              <div className="item-info">
                <span className="item-name">{m.name}</span>
                <span className="item-detail">x{m.mult} · Coût : {cost.toLocaleString()}</span>
              </div>
              <span className="item-owned">{m.owned}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Store;