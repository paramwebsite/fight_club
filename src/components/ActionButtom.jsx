export default function ActionIconButton({ icon, label, onClick }) {
  return (
    <button
      type="button"
      className="action-icon-button"
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      <img src={icon} alt="" />
    </button>
  );
}
