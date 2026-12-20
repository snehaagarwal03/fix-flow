import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  Inbox,
} from "lucide-react";
import Logo from "../components/common/Logo";
import { Summary, Badge } from "../components/dashboard/Summary";
import IssueDialog, { options } from "../components/dashboard/IssueDialog";
import {
  listIssues,
  saveIssue,
  deleteIssue,
  filterIssues,
} from "../services/issueService";

export default function DashboardPage() {
  const [issues, setIssues] = useState(null);
  const [failed, setFailed] = useState(false);
  const [filters, setFilters] = useState({});
  const [modal, setModal] = useState(null);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState(null);
  const lock = useRef(false);
  async function load() {
    setFailed(false);
    try {
      setIssues(await listIssues());
    } catch {
      setFailed(true);
    }
  }
  useEffect(() => {
    load();
  }, []);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);
  async function mutate(action, message) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    try {
      setIssues(await action());
      if (modal?.mode === "New") setFilters({});
      setModal(null);
      setToast({ message });
    } catch {
      setToast({ error: true, message: "Could not save changes. Try again." });
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  const create = (
    <button
      disabled={busy}
      className="btn primary"
      onClick={() => setModal({ mode: "New" })}
    >
      <Plus />
      New Issue
    </button>
  );
  const results = filterIssues(issues ?? [], filters);
  const active = Object.values(filters).some(Boolean);
  const clear = (
    <button className="clear" onClick={() => setFilters({})}>
      Clear filters
    </button>
  );
  const control = (key) => ({
    value: filters[key] || "",
    onChange: (e) => setFilters({ ...filters, [key]: e.target.value }),
  });
  return (
    <>
      <header>
        <nav className="wrap bar">
          <Logo />
          <span className="indicator">
            <LayoutDashboard />
            Dashboard
          </span>
          {create}
        </nav>
      </header>
      <main className="wrap dashboard">
        <h1>Overview</h1>
        <p>Manage your issues and track progress.</p>
        {failed ? (
          <div role="alert" className="empty">
            Could not load issues.
            <button className="btn" onClick={load}>
              Retry
            </button>
          </div>
        ) : !issues ? (
          <div
            aria-label="Loading issues"
            role="status"
            className="animate-pulse grid gap-6 mt-8"
          >
            <div className="h-32 bg-line rounded-xl" />
            <div className="h-80 bg-line rounded-xl" />
          </div>
        ) : (
          <>
            <Summary issues={issues} />
            <section className="panel">
              <div className="flex gap-3 items-center">
                <h2>Issues</h2>
                <span aria-live="polite" className="count">
                  {results.length}
                </span>
                {active && clear}
              </div>
              <div className="filters">
                <label>
                  <Search />
                  <input
                    type="search"
                    aria-label="Search issues"
                    placeholder="Search issues…"
                    {...control("search")}
                  />
                </label>
                {["status", "priority", "category"].map((key) => (
                  <select
                    aria-label={"Filter by " + key}
                    key={key}
                    {...control(key)}
                  >
                    <option value="">
                      {
                        {
                          status: "All statuses",
                          priority: "All priorities",
                          category: "All categories",
                        }[key]
                      }
                    </option>
                    {options[key].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                ))}
              </div>
              {results.length ? (
                <table>
                  <thead>
                    <tr>
                      {[
                        "Issue title",
                        "Category",
                        "Priority",
                        "Status",
                        "Created date",
                        "Actions",
                      ].map((x) => (
                        <th key={x}>{x}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((issue) => (
                      <tr key={issue.id}>
                        <td>{issue.title}</td>
                        <td>{issue.category}</td>
                        <td>
                          <Badge value={issue.priority} />
                        </td>
                        <td>
                          <Badge
                            title={issue.title}
                            value={issue.status}
                            disabled={busy}
                            onChange={(status) =>
                              mutate(
                                () => saveIssue({ status }, issue.id),
                                "Status updated",
                              )
                            }
                          />
                        </td>
                        <td>
                          {new Date(issue.createdAt).toLocaleDateString(
                            "en-US",
                            { month: "short", day: "numeric", year: "numeric" },
                          )}
                        </td>
                        <td>
                          <div className="actions">
                            {[
                              ["View", Eye],
                              ["Edit", Pencil],
                              ["Delete", Trash2],
                            ].map(([mode, Icon]) => (
                              <button
                                key={mode}
                                disabled={busy}
                                title={mode}
                                aria-label={mode + " " + issue.title}
                                onClick={() => setModal({ mode, issue })}
                              >
                                <Icon />
                              </button>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="empty">
                  {issues.length ? (
                    <>
                      <Search />
                      No matching issues{clear}
                    </>
                  ) : (
                    <>
                      <Inbox />
                      No issues yet
                      <button
                        className="btn primary"
                        onClick={() => setModal({ mode: "New" })}
                      >
                        Create Issue
                      </button>
                    </>
                  )}
                </div>
              )}
            </section>
          </>
        )}
      </main>
      {modal && (
        <IssueDialog
          error={toast?.error && toast.message}
          {...modal}
          busy={busy}
          close={() => setModal(null)}
          submit={(fields) =>
            modal.mode === "Delete"
              ? mutate(() => deleteIssue(modal.issue.id), "Issue deleted")
              : mutate(
                  () => saveIssue(fields, modal.issue?.id),
                  modal.issue ? "Issue updated" : "Issue created",
                )
          }
        />
      )}
      {toast && !modal && (
        <div role="alert" className={"toast " + (toast.error ? "danger" : "")}>
          {toast.message}
        </div>
      )}
    </>
  );
}
