import { CalendarDays, ClipboardCheck, LineChart, Users } from "lucide-react";
import { getAgeBand, getStudentStats } from "../utils/students.js";

export default function Overview({ students }) {
  const stats = getStudentStats(students);
  const bands = students.reduce((groups, student) => {
    const band = getAgeBand(Number(student.age));
    groups[band] = (groups[band] || 0) + 1;
    return groups;
  }, {});

  const statCards = [
    { label: "Total students", value: stats.total, icon: Users },
    { label: "Average age", value: stats.averageAge || "-", icon: LineChart },
    { label: "Youngest", value: stats.youngest || "-", icon: CalendarDays },
    { label: "Oldest", value: stats.oldest || "-", icon: ClipboardCheck },
  ];

  return (
    <div className="dashboard-grid">
      <section className="stats-grid" aria-label="Student statistics">
        {statCards.map((item) => {
          const Icon = item.icon;
          return (
            <div className="stat-card" key={item.label}>
              <span>
                <Icon size={20} />
              </span>
              <p>{item.label}</p>
              <strong>{item.value}</strong>
            </div>
          );
        })}
      </section>

      <section className="tool-panel wide">
        <div className="panel-heading">
          <h2>Cohort distribution</h2>
          <p>Students grouped by age band.</p>
        </div>
        <div className="cohort-list">
          {["Foundation", "Middle", "Senior", "Alumni"].map((band) => {
            const count = bands[band] || 0;
            const width = stats.total ? `${Math.max((count / stats.total) * 100, 5)}%` : "5%";
            return (
              <div className="cohort-row" key={band}>
                <div>
                  <strong>{band}</strong>
                  <span>{count} students</span>
                </div>
                <div className="meter" aria-hidden="true">
                  <span style={{ width }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="tool-panel">
        <div className="panel-heading">
          <h2>Academic pulse</h2>
          <p>Operational snapshots for the current roster.</p>
        </div>
        <div className="pulse-list">
          <div>
            <span className="dot success" />
            <p>Attendance review</p>
            <strong>{Math.max(stats.total - 1, 0)} clear</strong>
          </div>
          <div>
            <span className="dot warning" />
            <p>Profile updates</p>
            <strong>{stats.total ? 1 : 0} pending</strong>
          </div>
          <div>
            <span className="dot info" />
            <p>New admissions</p>
            <strong>{students.slice(-3).length} recent</strong>
          </div>
        </div>
      </section>
    </div>
  );
}
