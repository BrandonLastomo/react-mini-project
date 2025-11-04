export default function Button({ label, onClick, isDisabled }) {
  return (
    <button onClick={onClick} disabled={isDisabled} className="btn">
      {label}
    </button>
  );
}
