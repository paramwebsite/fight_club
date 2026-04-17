import { useRef } from "react";

export default function ImageDropZone({ frame, preview, onFileSelect }) {
  const inputRef = useRef(null);

  const openPicker = () => {
    inputRef.current?.click();
  };

  const handleChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    onFileSelect(file);
  };

  return (
    <div className="image-drop-zone-wrapper">
      <button
        type="button"
        className="image-drop-zone"
        onClick={openPicker}
        style={{ backgroundImage: `url(${frame})` }}
      >
        {preview ? (
          <img src={preview} alt="Selected preview" className="drop-zone-preview" />
        ) : (
          <div className="drop-zone-placeholder">
            <span>Tap here to upload image</span>
          </div>
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        hidden
      />
    </div>
  );
}

