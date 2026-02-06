export default function Button({ children, onClick,  className}) {
  return (
    <div>
      <button
      onClick={onClick}
      className={`px-4 py-2 rounded text-white ${className}`}
    >
      {children}
    </button>
    </div>
  );
}