import {
  Layers,
  CircleDot,
  Clock3,
  CircleCheck,
  ChevronDown,
} from "lucide-react";
import { statuses } from "../../services/issueService";
const icons = [Layers, CircleDot, Clock3, CircleCheck];
export function Summary({ issues }) {
  return (
    <div className="stats">
      {["Total Issues", ...statuses].map((label, i) => {
        const Icon = icons[i];
        return (
          <div className={"stat s" + i} key={label}>
            <Icon />
            {label}
            <strong>
              {i
                ? issues.filter((x) => x.status === label).length
                : issues.length}
            </strong>
          </div>
        );
      })}
    </div>
  );
}
export function Badge({ value, onChange, disabled, title }) {
  return (
    <span className={"badge " + value.split(" ")[0]}>
      {value}
      {onChange && (
        <>
          <ChevronDown />
          <select
            aria-label={"Status of " + title}
            disabled={disabled}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          >
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </>
      )}
    </span>
  );
}
