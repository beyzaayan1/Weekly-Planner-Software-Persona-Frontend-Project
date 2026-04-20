const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

interface Props {
  activeDay: string
  onChange: (day: string) => void
}

const DayTabs = ({ activeDay, onChange }: Props) => (
  <div className="day-tabs">
    {DAYS.map(day => (
      <button
        key={day}
        className={`day-tab${day === activeDay ? " active" : ""}`}
        onClick={() => onChange(day)}
      >
        <span className="abbr">{day.slice(0, 3).toUpperCase()}</span>
        {day}
      </button>
    ))}
  </div>
)

export default DayTabs
