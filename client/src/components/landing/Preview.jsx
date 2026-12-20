import { LockKeyhole, Plus } from "lucide-react";
import { Summary, Badge } from "../dashboard/Summary";
import Logo from "../common/Logo";
const examples = [
  { title: "Login redirect loop", priority: "High", status: "Open" },
  { title: "Add dark mode", priority: "Medium", status: "In Progress" },
  { title: "Optimize image loading", priority: "Low", status: "Resolved" },
  { title: "Fix mobile navigation", priority: "High", status: "Open" },
];
export default function Preview() {
  return (
    <div className="stage">
      <div className="preview" inert>
        <div className="browser">
          <i />
          <i />
          <i />
          <span>
            <LockKeyhole /> localhost:5173/dashboard
          </span>
        </div>
        <div className="flex justify-between items-center border-b border-line px-[5%] py-[2.5%]">
          <Logo />
          <b className="flex items-center gap-1 bg-lime rounded-md p-[1.5%]">
            <Plus />
            New Issue
          </b>
        </div>
        <div className="sample">
          <h3>Overview</h3>
          <Summary issues={examples} />
          <section>
            <h4>Issues</h4>
            <div className="row">
              <span>Issue title</span>
              <span>Priority</span>
              <span>Status</span>
            </div>
            {examples.map((x) => (
              <div key={x.title} className="row">
                <span>{x.title}</span>
                <Badge value={x.priority} />
                <Badge value={x.status} />
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
