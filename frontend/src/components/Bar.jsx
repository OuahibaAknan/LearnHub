export default function Bar({ label, value, max }) {
  return (
    <div className="bar-row">
      <div className="bar-label"><span>{label}</span><b>{value}</b></div>
      <div className="bar"><i style={{ width: max ? `${(value / max) * 100}%` : 0 }} /></div>
    </div>
  );
}