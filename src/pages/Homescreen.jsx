// import { useEffect, useState } from "react";
// import ActionIconButton from "../components/ActionButtom";
// import BeginButton from "../components/BeginButton";
// import ImageDropZone from "../components/ImageDropZone";


// import homeIcon from "../assets/home.svg";
// import reloadIcon from "../assets/reload.svg";
// import imageContainer from "../assets/image_container.svg";
// import middleWood from "../assets/middle_wood.svg";

// import "./HomeScreen.css";

// export default function HomeScreen({ onBegin, onHomeClick, onReloadClick }) {
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState("");

//   useEffect(() => {
//     if (!selectedFile) {
//       setPreviewUrl("");
//       return undefined;
//     }

//     const objectUrl = URL.createObjectURL(selectedFile);
//     setPreviewUrl(objectUrl);

//     return () => URL.revokeObjectURL(objectUrl);
//   }, [selectedFile]);

//   const handleBegin = () => {
//     onBegin?.(selectedFile);
//   };

//   return (
//     <main className="home-screen">
   
//       <section className="home-screen__board-wrap">
//         <div className="home-screen__board">
//           <img
//             src={middleWood}
//             alt=""
//             className="home-screen__wood-bg"
//             aria-hidden="true"
//           />

//           <div className="home-screen__content">
//             <h1 className="home-screen__title">FLIGHT CLUB</h1>

//             <ImageDropZone
//               frame={imageContainer}
//               preview={previewUrl}
//               onFileSelect={setSelectedFile}
//             />

//             <BeginButton onClick={handleBegin} />
//           </div>
//         </div>

//         <div className="home-screen__actions">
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

import homeIcon from "../assets/home.svg";
import reloadIcon from "../assets/reload.svg";
import middleWood from "../assets/middle_wood.svg";

import "./HomeScreen.css";

export default function HomeScreen({ onBegin, onHomeClick, onReloadClick }) {
  const handleBegin = () => {
    onBegin?.();
  };

  return (
    <main className="home-screen">
      <section className="home-screen__board-wrap">
        <div className="home-screen__board">
          <img
            src={middleWood}
            alt=""
            className="home-screen__wood-bg"
            aria-hidden="true"
          />

          <div className="home-screen__content">
            <h1 className="home-screen__title">FLIGHT CLUB</h1>

            <p className="home-screen__subtext">
              Build. Aim. Launch. Play.
            </p>

            <BeginButton onClick={handleBegin} />
          </div>
        </div>

        <div className="home-screen__actions">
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