import ActionIconButton from "../components/ActionButtom";
import BeginButton from "../components/BeginButton";

import background from "../assets/background.svg";
import middleWood from "../assets/middle_wood.svg";
import homeIcon from "../assets/home.svg";
import reloadIcon from "../assets/reload.svg";

import levelsImg from "../assets/levels.svg";
import livesImg from "../assets/lives.svg";
import secondsImg from "../assets/seconds.svg";

import "./InstructionScreen.css";

// function InfoCard({ image, label }) {
//   return (
//     <div className="info-card">
//       <img src={image} alt={label} className="info-card__image" />
//     </div>
//   );
// }

function InfoCard({ image, label }) {
  return (
    <div className="info-card">
      <img src={image} alt={label} className="info-card__image" />
      <div className="info-card__label">{label}</div>
    </div>
  );
}

export default function InstructionScreen({
  onReady,
  onHomeClick,
  onReloadClick,
}) {
  return (
    <main className="instruction-screen">
      <section className="instruction-screen__board-wrap">
        <div className="instruction-screen__board">
          <img
            src={middleWood}
            alt=""
            className="instruction-screen__wood-bg"
            aria-hidden="true"
          />

          {/* <div className="instruction-screen__content">
            <h1 className="instruction-screen__title">HOW TO PLAY?</h1>

            <div className="instruction-screen__cards">
              <InfoCard image={levelsImg} label="Levels" />
              <InfoCard image={livesImg} label="Lives" />
              <InfoCard image={secondsImg} label="Seconds" />
            </div>

            <p className="instruction-screen__description">
              Builder stacks the foam bricks &amp;
              <br />
              Launcher aims the slingshot
            </p>

            <BeginButton onClick={onReady} text="Ready" />
          </div> */}
          <div className="instruction-screen__content">
            <h1 className="instruction-screen__title">HOW TO PLAY?</h1>

            <div className="instruction-screen__cards">
              <InfoCard image={levelsImg} label="Levels" />
              <InfoCard image={livesImg} label="Lives" />
              <InfoCard image={secondsImg} label="Seconds" />
            </div>

            <p className="instruction-screen__description">
              Builder stacks the foam bricks &
              <br />
              Launcher aims the slingshot
            </p>

            <div className="instruction-screen__button-wrap">
              <BeginButton onClick={onReady} text="Ready" />
            </div>
          </div>
        </div>

        <div className="instruction-screen__actions">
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
