export default function Icon({ name }) {
  const icons = {
    dashboard: "📊",
    courses: "📚",
    categories: "📂",
    learners: "👥",
    enroll: "✅",
  };
  return <span style={{ fontSize: "18px" }}>{icons[name] || "•"}</span>;
}