export const categories = ["Bug", "Feature", "Improvement"];
export const priorities = ["Low", "Medium", "High"];
export const statuses = ["Open", "In Progress", "Resolved"];

// Phase 1 only. Replace the fixtures and memory operations below with fetch calls.
let issues = [
  [
    "Login redirect loop",
    "Signing in from a shared link redirects back to the login page.",
    "Bug",
    "High",
    "Open",
  ],
  [
    "Add dark mode",
    "Support the system color preference across the dashboard.",
    "Feature",
    "Medium",
    "In Progress",
  ],
  [
    "Optimize image loading",
    "Lazy load images below the fold on the project page.",
    "Improvement",
    "Low",
    "Resolved",
  ],
  [
    "Fix mobile navigation",
    "Close the menu after selecting a destination on mobile.",
    "Bug",
    "High",
    "In Progress",
  ],
  [
    "Export issues as CSV",
    "Include filtered issues and their creation dates in the export.",
    "Feature",
    "Medium",
    "Open",
  ],
  [
    "Improve empty states",
    "Explain how to add the first item to an empty list.",
    "Improvement",
    "Low",
    "Open",
  ],
].map(([title, description, category, priority, status], id) => ({
  title,
  description,
  category,
  priority,
  status,
  id,
  createdAt: new Date(Date.now() - id * 86400000).toISOString(),
}));
let nextId = issues.length;
const delay = () => new Promise((resolve) => setTimeout(resolve, 250));
export async function listIssues() {
  await delay();
  return [...issues];
}
export async function saveIssue(fields, id) {
  await delay();
  if (id === undefined)
    issues = [
      { ...fields, id: nextId++, createdAt: new Date().toISOString() },
      ...issues,
    ];
  else
    issues = issues.map((issue) =>
      issue.id === id ? { ...issue, ...fields } : issue,
    );
  return [...issues];
}
export async function deleteIssue(id) {
  await delay();
  issues = issues.filter((issue) => issue.id !== id);
  return [...issues];
}
export function filterIssues(items, { search = "", ...filters }) {
  return items.filter(
    (issue) =>
      (issue.title + " " + issue.description)
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      Object.entries(filters).every(
        ([key, value]) => !value || issue[key] === value,
      ),
  );
}
