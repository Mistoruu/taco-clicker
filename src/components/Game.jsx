import Clicker from "./Clicker";
import Score from "./Score";

function Game({ cookies, multiplier, perSecond, handleClick }) {
  return (
    <div className="game">
      <Score cookies={cookies} multiplier={multiplier} perSecond={perSecond} />
      <Clicker handleClick={handleClick} />
    </div>
  );
}

export default Game;