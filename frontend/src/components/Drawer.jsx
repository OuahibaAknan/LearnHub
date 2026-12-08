export default function Drawer({ title, onClose, children }) {
  return (
    <div className="overlay" onClick={onClose}>
      <aside className="drawer" onClick={e => e.stopPropagation()}>
        <div className="drawer-head"><h2>{title}</h2><button className="icon-btn" onClick={onClose}>✕</button></div>
        <div className="drawer-body">{children}</div>
      </aside>
    </div>
  );
}