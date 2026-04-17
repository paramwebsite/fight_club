// // 


// import ActionIconButton from "../components/ActionButtom";
// import BeginButton from "../components/BeginButton";

// import background from "../assets/background.svg";
// import homeIcon from "../assets/home.svg";
// import reloadIcon from "../assets/reload.svg";
// import heartIcon from "../assets/heart.svg";

// import "./LevelCompleteScreen.css";

// function HeartsRow({ count = 3 }) {
//   return (
//     <div className="level-complete__hearts">
//       {Array.from({ length: count }).map((_, index) => (
//         <img key={index} src={heartIcon} alt="heart" className="level-complete__heart" />
//       ))}
//     </div>
//   );
// }

// export default function LevelCompleteScreen({
//   level,
//   result,
//   onNextLevel,
//   onHomeClick,
//   onReloadClick,
// }) {
//   return (
//     <main className="level-complete">
      

//       <section className="level-complete__wrap">
//         <div className="level-complete__card">
//           <div className="level-complete__banner">LEVEL COMPLETE</div>

//           <HeartsRow count={level?.lives ?? 3} />

//           <p className="level-complete__message">
//             Some fun msg + Remember to swap roles before heading to the next
//             level
//           </p>

//           {result && (
//             <p className="level-complete__subtext">
//               Remaining time: <strong>{result.remainingSeconds}</strong> seconds
//             </p>
//           )}

//           <BeginButton onClick={onNextLevel} text="Next Level" />
//         </div>

//         <div className="level-complete__actions">
//           <ActionIconButton
//             icon={homeIcon}
//             label="Home"
//             onClick={onHomeClick}
//           />
//           <ActionIconButton
//             icon={reloadIcon}
//             label="Reload"
//             onClick={onReloadClick}
//           />
//         </div>
//       </section>
//     </main>
//   );
// }

import ActionIconButton from "../components/ActionButtom";
import BeginButton from "../components/BeginButton";
import LivesRow from "../components/LivesRow";

import background from "../assets/background.svg";
import levelCompleteBoard from "../assets/levelComplete.svg";
import homeIcon from "../assets/home.svg";
import reloadIcon from "../assets/reload.svg";

import "./LevelCompleteScreen.css";

export default function LevelCompleteScreen({
  level,
  lostLives = 0,
  totalLives = 3,
  onNextLevel,
  onHomeClick,
  onReloadClick,
}) {
  return (
    <main
      className="level-complete-screen"
      style={{ backgroundImage: `url(${background})` }}
    >
      <section className="level-complete-screen__wrap">
        <div className="level-complete-screen__board">
          <img
            src={levelCompleteBoard}
            alt=""
            className="level-complete-screen__board-image"
            aria-hidden="true"
          />

          <div className="level-complete-screen__content">
            <LivesRow
              totalLives={totalLives}
              lostLives={lostLives}
              className="level-complete-screen__hearts"
            />
            <h1 className="level_complete">Level Compplete</h1>

            <p className="level-complete-screen__message">
              Some fun msg+ Remember to
              <br />
              swap roles before heading to
              <br />
              the next level
            </p>

            <div className="level-complete-screen__button-wrap">
              <BeginButton onClick={onNextLevel} text="Next Level" />
            </div>
          </div>
        </div>

        <div className="level-complete-screen__actions">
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