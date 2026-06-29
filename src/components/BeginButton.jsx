export default function BeginButton({ onClick, text = "Tap to start" }) {
  return (
    <button type="button" className="begin-button" onClick={onClick}>
      {text}
    </button>
  );
}