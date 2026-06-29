// import ActionIconButton from "../components/ActionButtom";
// import BeginButton from "../components/BeginButton";

// import background from "../assets/background.svg";
// import middleWood from "../assets/middle_wood.svg";
// import homeIcon from "../assets/home.svg";
// import reloadIcon from "../assets/reload.svg";

// import "./FinalResultScreen.css";

// export default function FinalResultScreen({
//   status,
//   result,
//   onPlayAgain,
//   onHomeClick,
//   onReloadClick,
// }) {
//   const isWon = status === "won";

//   return (
//     <main className="final-screen">
      

//       <section className="final-screen__wrap">
//         <div className="final-screen__board">
//           <img
//             src={middleWood}
//             alt=""
//             className="final-screen__wood-bg"
//             aria-hidden="true"
//           />

//           <div className="final-screen__content">
//             <div className="final-screen__banner">
//               {isWon ? "You Won" : "Game Over"}
//             </div>

//             <div
//               className={`final-screen__paper ${
//                 isWon
//                   ? "final-screen__paper--won"
//                   : "final-screen__paper--lost"
//               }`}
//             >
//               <div className="final-screen__icons">
//                 {isWon ? "🎉 🎉 🎉" : "💔 💔 💔"}
//               </div>

//               <p className="final-screen__message">
//                 {isWon
//                   ? "Some fun winning message! and asking them to move forward etc."
//                   : "Some fun msg + Remember to swap roles before heading to the next level"}
//               </p>

//               {result && (
//                 <p className="final-screen__subtext">
//                   {isWon
//                     ? `Finished with ${result.remainingSeconds} seconds remaining`
//                     : "Time ran out before the level was completed"}
//                 </p>
//               )}

//               <BeginButton onClick={onPlayAgain} text="Play Again" />
//             </div>
//           </div>
//         </div>

//         <div className="final-screen__actions">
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

import background from "../assets/background.svg";
import youWonBoard from "../assets/YouWon.svg";
import gameOverBoard from "../assets/GameOver.svg";
import homeIcon from "../assets/home.svg";
import reloadIcon from "../assets/reload.svg";

import "./FinalResultScreen.css";

export default function FinalResultScreen({
  status,
  result,
  onPlayAgain,
  onHomeClick,
  onReloadClick,
}) {
  const isWon = status === "won";

  return (
    <main
      className="final-screen"
      style={{ backgroundImage: `url(${background})` }}
    >
      <section className="final-screen__wrap">
        <div className="final-screen__board">
          <img
            src={isWon ? youWonBoard : gameOverBoard}
            alt={isWon ? "You Won" : "Game Over"}
            className="final-screen__board-image"
          />

          <div className="final-screen__content">
            <div
              className={`final-screen__paper ${
                isWon
                  ? "final-screen__paper--won"
                  : "final-screen__paper--lost"
              }`}
            >
              <div className="final-screen__icons">
                {isWon ? "🎉 🎉 🎉" : "💔 💔 💔"}
              </div>

              <p className="final-screen__message">
                {isWon
                  ? "You crushed it! All levels cleared. You have conquered every block."
                  : "Game over! Remember to swap roles before heading to the next level."}
              </p>

              {result && (
                <p className="final-screen__subtext">
                  {isWon
                    ? `Finished with ${result.remainingSeconds} seconds remaining`
                    : "Time ran out before the level was completed"}
                </p>
              )}

              <BeginButton onClick={onPlayAgain} text="Play Again" />
            </div>
          </div>
        </div>

        <div className="final-screen__actions">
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