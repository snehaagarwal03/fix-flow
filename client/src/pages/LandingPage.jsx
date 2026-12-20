import {
  ArrowRight,
  ArrowDown,
  SquarePlus,
  ChartNoAxesColumnIncreasing,
  ListChecks,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import Logo from "../components/common/Logo";
import Preview from "../components/landing/Preview";
const features = [
  [
    SquarePlus,
    "Capture issues",
    "Record bugs, improvements and feature requests.",
  ],
  [
    ChartNoAxesColumnIncreasing,
    "Prioritize work",
    "Identify the issues that need attention first.",
  ],
  [
    ListChecks,
    "Track progress",
    "Follow every issue from creation to resolution.",
  ],
];
function CTA() {
  return (
    <Link className="btn primary" to="/dashboard">
      Open Dashboard <ArrowRight />
    </Link>
  );
}
function Links() {
  return (
    <>
      <a href="#features">Features</a>
      <a href="#workflow">How it works</a>
    </>
  );
}
export default function LandingPage() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header>
        <nav
          className="wrap bar"
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        >
          <Logo />
          <button
            className="mobile"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <div
            className={"links " + (open ? "shown" : "")}
            onClick={() => setOpen(false)}
          >
            <Links />
          </div>
          <CTA />
        </nav>
      </header>
      <main className="wrap">
        <section className="hero">
          <div>
            <div className="eyebrow">
              <i />
              ISSUE TRACKING, SIMPLIFIED
            </div>
            <h1>
              Less chaos.
              <br />
              More <span>progress.</span>
            </h1>
            <p>
              Capture bugs, prioritize work, and track every issue from
              discovery to resolution.
            </p>
            <div className="flex gap-3 flex-wrap">
              <CTA />
              <a className="btn" href="#features">
                Explore Features <ArrowDown />
              </a>
            </div>
          </div>
          <Preview />
        </section>
        <section id="features" className="trio">
          {features.map(([Icon, title, body], i) => (
            <article key={title}>
              <Icon className={"tile s" + [3, 1, 0][i]} />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </section>
        <section id="workflow">
          <h2>How it works</h2>
          <div className="trio">
            {[
              "Create an issue",
              "Set its priority",
              "Track it to resolution",
            ].map((step, i) => (
              <h3 key={step}>
                <span>0{i + 1}</span>
                {step}
              </h3>
            ))}
          </div>
          <CTA />
        </section>
      </main>
      <footer>
        <div className="wrap bar">
          <Logo />
          <p>Lightweight issue tracking for developers.</p>
          <Links />
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </footer>
    </>
  );
}
