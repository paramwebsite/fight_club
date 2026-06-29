import ActionIconButton from "../components/ActionButtom";
import BeginButton from "../components/BeginButton";
import LivesRow from "../components/LivesRow";

import background from "../assets/background.svg";
import gameOverBoard from "../assets/GameOver.svg";
import homeIcon from "../assets/home.svg";
import reloadIcon from "../assets/reload.svg";

import "./GameOverScreen.css";

export default function GameOverScreen({
  lostLives,
  totalLives,
  onPlayAgain,
  onHomeClick,
  onReloadClick,
}) {
  return (
    <main
      className="game-over-screen"
      style={{ backgroundImage: `url(${background})` }}
    >
      <section className="game-over-screen__wrap">
        <div className="game-over-screen__board">
          <img
            src={gameOverBoard}
            alt="Game Over"
            className="game-over-screen__board-image"
          />

          <div className="game-over-screen__content">
            <LivesRow
              totalLives={totalLives}
              lostLives={lostLives}
              className="game-over-screen__hearts"
            />

            <p className="game-over-screen__message">
              Game over
              <br />
              You fought hard, but the blocks
              <br />
             win the round.
            </p>

            <BeginButton onClick={onPlayAgain} text="Play Again" />
          </div>
        </div>

        <div className="game-over-screen__actions">
          <ActionIconButton
            icon={homeIcon}
            label="Home"
            onClick={onHomeClick}
          />
          <ActionIconButton
            icon={reloadIcon}
            label="Reload"
            onClick={onReloadClick}
          />
        </div>
      </section>
    </main>
  );
}