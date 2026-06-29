// import { useEffect, useRef, useState } from "react";
// import ActionIconButton from "../components/ActionButtom";
// import BeginButton from "../components/BeginButton";

// import background from "../assets/background.svg";
// import middleWood from "../assets/middle_wood.svg";
// import homeIcon from "../assets/home.svg";
// import reloadIcon from "../assets/reload.svg";
// import layoutImg from "../assets/layout.svg";
// import secondsDisplay from "../assets/seconds_display.svg";
// // import timelineVector from "../assets/time_line_vector.svg";
// import TimelineVector from "../components/TimelineVector";
// import heartIcon from "../assets/heart.svg";

// import "./LevelScreen.css";

// function Hearts({ count }) {
//   return (
//     <div className="level-screen__hearts">
//       {Array.from({ length: count }).map((_, index) => (
//         <img
//           key={index}
//           src={heartIcon}
//           alt="life"
//           className="level-screen__heart"
//         />
//       ))}
//     </div>
//   );
// }

// export default function LevelScreen({
//   level,
//   onLevelSuccess,
//   onLevelFail,
//   onHomeClick,
//   onReloadClick,
// }) {
//   const [started, setStarted] = useState(false);
//   const [timeLeft, setTimeLeft] = useState(level.duration);
//   const resolvedRef = useRef(false);

//   useEffect(() => {
//     setStarted(false);
//     setTimeLeft(level.duration);
//     resolvedRef.current = false;
//   }, [level]);

//   useEffect(() => {
//     if (!started || timeLeft <= 0) return;

//     const timer = setInterval(() => {
//       setTimeLeft((prev) => prev - 1);
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [started, timeLeft]);

//   useEffect(() => {
//     if (!started) return;
//     if (timeLeft > 0) return;
//     if (resolvedRef.current) return;

//     resolvedRef.current = true;

//     onLevelFail?.({
//       levelId: level.id,
//       reason: "time_up",
//       remainingSeconds: 0,
//     });
//   }, [started, timeLeft, level.id, onLevelFail]);

//   const handlePrimaryAction = () => {
//     if (!started) {
//       setStarted(true);
//       return;
//     }

//     if (resolvedRef.current) return;
//     resolvedRef.current = true;

//     onLevelSuccess?.({
//       levelId: level.id,
//       reason: "completed",
//       remainingSeconds: timeLeft,
//     });
//   };

//   return (
//     <main className="level-screen">
//       <section className="level-screen__board-wrap">
//         <div className="level-screen__board">
//           <img
//             src={middleWood}
//             alt=""
//             className="level-screen__wood-bg"
//             aria-hidden="true"
//           />

//           <div className="level-screen__content">
//             <h1 className="level-screen__title">{level.title}</h1>

//             <Hearts count={level.lives} />

//             <div className="level-screen__main-row">
//               <div className="level-screen__layout-panel">
//                 <img
//                   src={layoutImg}
//                   alt="Layout"
//                   className="level-screen__layout-image"
//                 />
//               </div>

//               <div className="level-screen__right-panel">
//                 <div className="level-screen__timer-shell">
//                   <img
//                     src={secondsDisplay}
//                     alt=""
//                     className="level-screen__seconds-display"
//                     aria-hidden="true"
//                   />

//                   {/* <img
//                     src={timelineVector}
//                     alt=""
//                     aria-hidden="true"
//                     className={`level-screen__timeline-vector ${
//                       started ? "level-screen__timeline-vector--running" : ""
//                     }`}
//                     style={{ animationDuration: `${level.duration}s` }}
//                   /> */}

//                   <TimelineVector
//                     started={started}
//                     duration={level.duration}
//                     className="level-screen__timeline-vector"
//                   />

//                   <div className="level-screen__timer-text">
//                     <div className="level-screen__seconds-number">
//                       {timeLeft}
//                     </div>
//                     <div className="level-screen__seconds-label">seconds</div>
//                   </div>
//                 </div>

//                 <BeginButton
//                   onClick={handlePrimaryAction}
//                   text={started ? "Level Complete" : "Begin Level"}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="level-screen__actions">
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

import { useEffect, useRef, useState } from "react";
import ActionIconButton from "../components/ActionButtom";
import BeginButton from "../components/BeginButton";
import LivesRow from "../components/LivesRow";
import TimelineVector from "../components/TimelineVector";

import background from "../assets/background.svg";
import middleWood from "../assets/middle_wood.svg";
import homeIcon from "../assets/home.svg";
import reloadIcon from "../assets/reload.svg";
import layoutImg from "../assets/layout.svg";
import secondsDisplay from "../assets/seconds_display.svg";

import "./LevelScreen.css";

export default function LevelScreen({
  level,
  lostLives,
  totalLives,
  onLevelSuccess,
  onLevelFail,
  onHomeClick,
  onReloadClick,
}) {
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(level.duration);
  const resolvedRef = useRef(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    setStarted(false);
    setTimeLeft(level.duration);
    resolvedRef.current = false;

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [level]);

  useEffect(() => {
    if (!started || resolvedRef.current) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [started]);

  useEffect(() => {
    if (!started) return;
    if (timeLeft > 0) return;
    if (resolvedRef.current) return;

    resolvedRef.current = true;

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    onLevelFail?.({
      levelId: level.id,
      reason: "time_up",
      remainingSeconds: 0,
    });
  }, [started, timeLeft, level.id, onLevelFail]);

  const handlePrimaryAction = () => {
    if (!started) {
      setStarted(true);
      return;
    }

    if (resolvedRef.current) return;
    resolvedRef.current = true;

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    onLevelSuccess?.({
      levelId: level.id,
      reason: "completed",
      remainingSeconds: timeLeft,
    });
  };

  return (
    <main
      className="level-screen"
      style={{ backgroundImage: `url(${background})` }}
    >
      <section className="level-screen__board-wrap">
        <div className="level-screen__board">
          <img
            src={middleWood}
            alt=""
            className="level-screen__wood-bg"
            aria-hidden="true"
          />

          <div className="level-screen__content">
            <h1 className="level-screen__title">{level.title}</h1>

            <LivesRow
              totalLives={totalLives}
              lostLives={lostLives}
              className="level-screen__hearts"
            />

            <div className="level-screen__main-row">
              <div className="level-screen__layout-panel">
                <div className="level-screen__layout-frame">
                  <img
                    src={layoutImg}
                    alt=""
                    className="level-screen__layout-frame-image"
                    aria-hidden="true"
                  />

                  <div className="level-screen__layout-inner">
                    <img
                      src={level.layoutImage}
                      alt={`${level.title} layout`}
                      className="level-screen__layout-image"
                    />
                  </div>
                </div>
              </div>

              <div className="level-screen__right-panel">
                <div className="level-screen__timer-shell">
                  <img
                    src={secondsDisplay}
                    alt=""
                    className="level-screen__seconds-display"
                    aria-hidden="true"
                  />

                  <TimelineVector
                    started={started}
                    duration={level.duration}
                    className="level-screen__timeline-vector"
                  />

                  <div className="level-screen__timer-text">
                    <div className="level-screen__seconds-number">
                      {timeLeft}
                    </div>
                    <div className="level-screen__seconds-label">seconds</div>
                  </div>
                </div>

                <BeginButton
                  onClick={handlePrimaryAction}
                  text={started ? "Level Complete" : "Begin Level"}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="level-screen__actions">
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
