export default function BeginButton({ onClick, text = "Begin" }) {
  return (
    <button type="button" className="begin-button" onClick={onClick}>
      {text}
    </button>
  );
}