import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { categories, priorities, statuses } from "../../services/issueService";
import { Badge } from "./Summary";
export const options = {
  category: categories,
  priority: priorities,
  status: statuses,
};
const defaults = {
  title: "",
  description: "",
  category: "Bug",
  priority: "Medium",
  status: "Open",
};
export default function IssueDialog({
  mode,
  issue,
  close,
  submit,
  busy,
  error,
}) {
  const ref = useRef(null);
  const [errors, setErrors] = useState({});
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    dialog.querySelector("input")?.focus();
    return () => dialog.close();
  }, []);
  function save(e) {
    e.preventDefault();
    if (busy) return;
    if (mode === "Delete") return submit();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    fields.title = fields.title.trim();
    fields.description = fields.description.trim();
    const invalid = {};
    if (fields.title.length < 3 || fields.title.length > 120)
      invalid.title = "Enter a title of 3–120 characters.";
    if (!fields.description || fields.description.length > 2000)
      invalid.description = "Enter a description of up to 2,000 characters.";
    for (const [key, values] of Object.entries(options)) {
      if (!values.includes(fields[key]))
        invalid[key] = "Select a valid " + key + ".";
    }
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) e.currentTarget.elements.namedItem(first).focus();
    else submit(fields);
  }
  const view = mode === "View",
    remove = mode === "Delete";
  return (
    <dialog
      ref={ref}
      aria-labelledby="heading"
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) close();
      }}
    >
      <form onSubmit={save}>
        <div className="flex items-center justify-between">
          <h2 id="heading">{view ? "Issue details" : mode + " Issue"}</h2>
          <button
            type="button"
            aria-label="Close"
            disabled={busy}
            onClick={close}
          >
            <X />
          </button>
        </div>
        {view || remove ? (
          <>
            <h3>{issue.title}</h3>
            {remove ? (
              <p>
                This permanently deletes the issue. This action cannot be
                undone.
              </p>
            ) : (
              <>
                <p className="whitespace-pre-wrap">{issue.description}</p>
                <div className="flex gap-3 items-center flex-wrap">
                  {issue.category}
                  <Badge value={issue.priority} />
                  <Badge value={issue.status} />
                </div>
                <p>Created {new Date(issue.createdAt).toLocaleDateString()}</p>
              </>
            )}
          </>
        ) : (
          Object.keys(defaults).map((key) => {
            const props = {
              name: key,
              defaultValue: issue?.[key] ?? defaults[key],
              "aria-invalid": !!errors[key],
              "aria-describedby": errors[key] ? key + "Error" : undefined,
              disabled: busy,
            };
            return (
              <label key={key}>
                {key[0].toUpperCase() + key.slice(1)}
                {options[key] ? (
                  <select {...props}>
                    {options[key].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                ) : key === "title" ? (
                  <input {...props} />
                ) : (
                  <textarea rows="4" {...props} />
                )}
                {errors[key] && (
                  <small role="alert" id={key + "Error"}>
                    {errors[key]}
                  </small>
                )}
              </label>
            );
          })
        )}
        {error && <small role="alert">{error}</small>}
        <div className="flex justify-end gap-3">
          <button className="btn" type="button" disabled={busy} onClick={close}>
            {view ? "Close" : "Cancel"}
          </button>
          {!view && (
            <button
              className={"btn " + (remove ? "danger" : "primary")}
              disabled={busy}
            >
              {busy
                ? "Working…"
                : remove
                  ? "Delete Issue"
                  : issue
                    ? "Save changes"
                    : "Create Issue"}
            </button>
          )}
        </div>
      </form>
    </dialog>
  );
}
