import ActionIconButton from "../components/ActionButtom";
import BeginButton from "../components/BeginButton";
import LivesRow from "../components/LivesRow";

import background from "../assets/background.svg";
import levelLostBoard from "../assets/levelLost.svg";
import homeIcon from "../assets/home.svg";
import reloadIcon from "../assets/reload.svg";

import "./LevelLostScreen.css";

export default function LevelLostScreen({
  level,
  lostLives,
  totalLives,
  onRetry,
  onHomeClick,
  onReloadClick,
}) {
  return (
    <main
      className="level-lost-screen"
      style={{ backgroundImage: `url(${background})` }}
    >
      <section className="level-lost-screen__wrap">
        <div className="level-lost-screen__board">
          <img
            src={levelLostBoard}
            alt="Level Lost"
            className="level-lost-screen__board-image"
          />
          <h1 className="level_lost">Level Lost </h1>
          <div className="level-lost-screen__content">
            <LivesRow
              totalLives={totalLives}
              lostLives={lostLives}
              className="level-lost-screen__hearts"
            />

            <p className="level-lost-screen__message">
              Some fun msg+ Remember to
              <br />
              swap roles before heading to
              <br />
              the next level
            </p>

            <BeginButton onClick={onRetry} text="Retry Level" />

          </div>
        </div>

        <div className="level-lost-screen__actions">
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