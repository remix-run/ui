import { createAsyncOptions } from "@ui-sdk/remix/async-options"
import { createCommand } from "@ui-sdk/remix/command"
import { type Handle } from "remix/component"

function searchIssues(
  query: string,
  {
    signal,
  }: {
    signal: AbortSignal
  }
) {
  const issues = [
    "Fix login redirect",
    "Dark mode flicker",
    "Add billing page",
    "Search is slow",
    "Update dependencies",
    "Crash on upload",
    "Export to CSV",
    "Keyboard shortcuts help",
  ]
  return new Promise<
    {
      value: string
      label: string
    }[]
  >((resolve, reject) => {
    const timer = setTimeout(() => {
      const needle = query.trim().toLowerCase()
      resolve(
        issues
          .filter((issue) => issue.toLowerCase().includes(needle))
          .map((issue) => ({
            value: issue.toLowerCase().replaceAll(" ", "-"),
            label: issue,
          }))
      )
    }, 400)
    signal.addEventListener("abort", () => {
      clearTimeout(timer)
      reject(new DOMException("Aborted", "AbortError"))
    })
  })
}
function Example(handle: Handle) {
  const issues = createAsyncOptions(handle, searchIssues, {
    debounce: 250,
    immediate: true,
  })

  const command = createCommand(handle, {
    filter: false,
    status: issues.state.status,
    onQueryChange: issues.setQuery,
    onLoadMore: issues.loadMore,
  })

  return () => {
    command.setOptions({ status: issues.state.status })
    const status = command.status()
    const empty = command.empty()
    return (
      <div mix={command}>
        <input
          aria-label="Search issues"
          placeholder="Search issues…"
          mix={command.input()}
        />
        <div mix={status}>
          {status.state.loading
            ? "Searching…"
            : `${status.state.count} ${status.state.count === 1 ? "issue" : "issues"}`}
        </div>
        <div mix={empty}>
          {empty.state.empty && !empty.state.loading
            ? `No issues match “${empty.state.query}”.`
            : null}
        </div>
        <div mix={command.list()}>
          {issues.state.items.map((issue) => (
            <div
              key={issue.value}
              mix={command.item({ value: issue.value, label: issue.label })}
            >
              {issue.label}
            </div>
          ))}
        </div>
      </div>
    )
  }
}

export { Example }
