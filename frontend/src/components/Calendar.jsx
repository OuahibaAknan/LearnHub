import { useMemo, useState } from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = [
  "Janvier", "Fevrier", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Aout", "Septembre", "Octobre", "Novembre", "Decembre"
];

// Petit calendrier mensuel (composant simple, sans librairie)
export default function Calendar({ enrollments = [] }) {
  const today = new Date();
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() });

  // Ensemble des jours (YYYY-MM-DD) qui ont une inscription -> pour les colorer
  const enrolledDays = useMemo(() => {
    const set = new Set();
    enrollments.forEach((e) => { if (e.enrollmentDate) set.add(e.enrollmentDate); });
    return set;
  }, [enrollments]);

  const year = view.year;
  const month = view.month; // 0 = Janvier
  const first = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // getDay(): 0=dimanche -> on convertit pour commencer la semaine le lundi
  const startOffset = (first.getDay() + 6) % 7;

  const cells = [];
  for (let i = 0; i < startOffset; i++) cells.push(null); // cases vides avant le 1er
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const isToday = (d) =>
    d === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  const hasEnrollment = (d) => {
    if (!d) return false;
    const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    return enrolledDays.has(key);
  };

  const prevMonth = () => {
    setView((v) => (v.month === 0 ? { year: v.year - 1, month: 11 } : { ...v, month: v.month - 1 }));
  };
  const nextMonth = () => {
    setView((v) => (v.month === 11 ? { year: v.year + 1, month: 0 } : { ...v, month: v.month + 1 }));
  };

  // "Rappels" : les 3 prochaines inscriptions (date >= aujourd'hui), sinon les 3 dernieres
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const sorted = [...enrollments].sort((a, b) => (a.enrollmentDate || "").localeCompare(b.enrollmentDate || ""));
  const upcoming = sorted.filter((e) => (e.enrollmentDate || "") >= todayKey).slice(0, 3);
  const reminders = upcoming.length ? upcoming : sorted.slice(-3).reverse();

  return (
    <div className="panel pad calendar">
      <div className="cal-head">
        <h2>{MONTHS[month]} {year}</h2>
        <div className="cal-nav">
          <button className="icon-btn" onClick={prevMonth} aria-label="Mois precedent">{"<"}</button>
          <button className="icon-btn" onClick={nextMonth} aria-label="Mois suivant">{">"}</button>
        </div>
      </div>

      <div className="cal-grid cal-weekdays">
        {DAYS.map((d) => <div key={d} className="cal-wd">{d}</div>)}
      </div>
      <div className="cal-grid cal-days">
        {cells.map((d, i) => (
          <div
            key={i}
            className={
              "cal-day" +
              (d ? "" : " empty") +
              (isToday(d) ? " today" : "") +
              (hasEnrollment(d) ? " has-event" : "")
            }
          >
            {d || ""}
          </div>
        ))}
      </div>

      <div className="reminders">
        <h3>🔔 Reminders</h3>
        {reminders.length === 0 ? (
          <div className="muted">Aucune inscription pour le moment.</div>
        ) : (
          <ul className="reminder-list">
            {reminders.map((e) => (
              <li key={e.id} className="reminder-item">
                <span className="reminder-dot" />
                <div>
                  <div className="strong" style={{ fontSize: 13 }}>{e.courseTitle}</div>
                  <div className="muted">{e.learnerName} · {e.enrollmentDate}</div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
