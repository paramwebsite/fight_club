// import HomeScreen from "./pages/Homescreen";

// export default function App() {
//   const handleBegin = (selectedImage) => {
//     console.log("Begin clicked");
//     console.log("Selected image:", selectedImage);

//     // Later you can navigate to the next screen here.
//     // Example: navigate("/game")
//   };

//   const handleHome = () => {
//     console.log("Home clicked");
//   };

//   const handleReload = () => {
//     window.location.reload();
//   };

//   return (
//     <HomeScreen
//       onBegin={handleBegin}
//       onHomeClick={handleHome}
//       onReloadClick={handleReload}
//     />
//   );
// }

import { useState } from "react";
import HomeScreen from "./pages/Homescreen";
import InstructionScreen from "./pages/InstructionScreen";
import LevelScreen from "./pages/LevelScreen";
import LevelCompleteScreen from "./pages/LevelCompleteScreen";
import LevelLostScreen from "./pages/LevelLostScreen";
import GameOverScreen from "./pages/GameOverScreen";
import FinalResultScreen from "./pages/FinalResultScreen";
import { LEVELS } from "./data/levels";

const TOTAL_LIVES = 3;

export default function App() {
  const [screen, setScreen] = useState("home");
  const [selectedFile, setSelectedFile] = useState(null);
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [lastLevelResult, setLastLevelResult] = useState(null);
  const [lostLives, setLostLives] = useState(0);

  const currentLevel = LEVELS[currentLevelIndex];
  const isLastLevel = currentLevelIndex === LEVELS.length - 1;

  const resetGame = () => {
    setSelectedFile(null);
    setCurrentLevelIndex(0);
    setLastLevelResult(null);
    setLostLives(0);
    setScreen("home");
  };

  const handleHomeBegin = (file) => {
    setSelectedFile(file);
    setScreen("instructions");
  };

  const handleInstructionsReady = () => {
    setCurrentLevelIndex(0);
    setLastLevelResult(null);
    setLostLives(0);
    setScreen("level");
  };

  const handleLevelSuccess = (result) => {
    setLastLevelResult(result);

    if (isLastLevel) {
      setScreen("won");
      return;
    }

    setScreen("level-complete");
  };

  const handleLevelFail = (result) => {
    const nextLostLives = lostLives + 1;

    setLastLevelResult(result);
    setLostLives(nextLostLives);

    if (nextLostLives >= TOTAL_LIVES) {
      setScreen("game-over");
      return;
    }

    setScreen("level-lost");
  };

  const handleNextLevel = () => {
    setCurrentLevelIndex((prev) => prev + 1);
    setLastLevelResult(null);
    setScreen("level");
  };

  const handleRetryLevel = () => {
    setLastLevelResult(null);
    setScreen("level");
  };

  const handleHomeClick = () => {
    setScreen("home");
  };

  const handleReloadClick = () => {
    window.location.reload();
  };

  return (
    <>
      {screen === "home" && (
        <HomeScreen
          onBegin={handleHomeBegin}
          onHomeClick={handleHomeClick}
          onReloadClick={handleReloadClick}
        />
      )}

      {screen === "instructions" && (
        <InstructionScreen
          onReady={handleInstructionsReady}
          onHomeClick={handleHomeClick}
          onReloadClick={handleReloadClick}
        />
      )}

      {screen === "level" && currentLevel && (
        <LevelScreen
          key={`${currentLevel.id}-${lostLives}`}
          level={currentLevel}
          lostLives={lostLives}
          totalLives={TOTAL_LIVES}
          uploadedImage={selectedFile}
          onLevelSuccess={handleLevelSuccess}
          onLevelFail={handleLevelFail}
          onHomeClick={handleHomeClick}
          onReloadClick={handleReloadClick}
        />
      )}

      {screen === "level-complete" && currentLevel && (
        <LevelCompleteScreen
          level={currentLevel}
          lostLives={lostLives}
          totalLives={TOTAL_LIVES}
          onNextLevel={handleNextLevel}
          onHomeClick={handleHomeClick}
          onReloadClick={handleReloadClick}
        />
      )}

      {screen === "level-lost" && currentLevel && (
        <LevelLostScreen
          level={currentLevel}
          lostLives={lostLives}
          totalLives={TOTAL_LIVES}
          onRetry={handleRetryLevel}
          onHomeClick={handleHomeClick}
          onReloadClick={handleReloadClick}
        />
      )}

      {screen === "game-over" && (
        <GameOverScreen
          lostLives={lostLives}
          totalLives={TOTAL_LIVES}
          onPlayAgain={resetGame}
          onHomeClick={handleHomeClick}
          onReloadClick={handleReloadClick}
        />
      )}

      {screen === "won" && (
        <FinalResultScreen
          status="won"
          result={lastLevelResult}
          onPlayAgain={resetGame}
          onHomeClick={handleHomeClick}
          onReloadClick={handleReloadClick}
        />
      )}
    </>
  );
}
