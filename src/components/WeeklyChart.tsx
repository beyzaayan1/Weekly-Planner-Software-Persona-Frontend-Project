import { type Todo } from "../interfaces/todo"

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

const WeeklyChart = ({ todos }: { todos: Todo[] }) => (
  <div className="chart">
    <div className="chart-title">Weekly overview — 24h capacity</div>

    <div className="chart-bars">
      {DAYS.map(day => {
        const dayTodos = todos.filter(t => t.day === day)
        const total = dayTodos.reduce((s, t) => s + t.duration, 0)
        const done = dayTodos.filter(t => t.completed).reduce((s, t) => s + t.duration, 0)
        const pct = Math.min((total / 24) * 100, 100)
        const donePct = total > 0 ? (done / total) * 100 : 0

        return (
          <div key={day} className="bar">
            <div className="bar-label">
              {day.slice(0, 3)}
              <span className="bar-status">{Math.round(pct)}%</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill-total" style={{ width: `${pct}%` }}>
                <div className="bar-fill-done" style={{ width: `${donePct}%` }} />
              </div>
            </div>
            <span className="bar-val">{total}h / 24h</span>
          </div>
        )
      })}
    </div>

    <div className="chart-legend">
      <div className="legend-item"><span className="legend-dot total" /><span>Planned</span></div>
      <div className="legend-item"><span className="legend-dot done" /><span>Completed</span></div>
    </div>

    <div className="capacity-legend">
      <div className="cap-item"><span className="cap-dot opt" /><span>0–50% optimal</span></div>
      <div className="cap-item"><span className="cap-dot act" /><span>50–70% active</span></div>
      <div className="cap-item"><span className="cap-dot busy" /><span>70–90% busy</span></div>
      <div className="cap-item"><span className="cap-dot max" /><span>90%+ maxed</span></div>
    </div>
  </div>
)

export default WeeklyChart
