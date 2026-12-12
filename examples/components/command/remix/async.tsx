import { useAsyncOptions } from "@ui-sdk/remix/async-options"
import { createCommand } from "@ui-sdk/remix/command"
import { type Handle } from "@remix-run/component"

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
  const issues = useAsyncOptions(handle, searchIssues, {
    debounce: 250,
    immediate: true,
  })
  const commandOptions = () =>
    ({
      filter: false,
      status: issues.getState().status,
      onQueryChange: (query) => issues.setQuery(query),
      onLoadMore: issues.loadMore,
    }) satisfies NonNullable<Parameters<typeof createCommand>[1]>
  const command = createCommand(handle, {
    ...commandOptions(),
    onChange: () => handle.update(),
  })
  handle.queueTask(() => {
    const unsubscribe = issues.subscribe(() => {
      if (!handle.signal.aborted) {
        command.instance.setOptions({
          ...commandOptions(),
          id: command.instance.id,
        })
      }
    })
    handle.signal.addEventListener("abort", unsubscribe, { once: true })
  })

  return () => (
    <div mix={command.mix.root()}>
      <input
        aria-label="Search issues"
        placeholder="Search issues…"
        mix={command.mix.input()}
      />
      <div mix={command.mix.status()}>
        {command.status.loading
          ? "Searching…"
          : `${command.status.count} ${command.status.count === 1 ? "issue" : "issues"}`}
      </div>
      <div mix={command.mix.empty()}>
        {command.empty.empty && !command.empty.loading
          ? `No issues match “${command.empty.query}”.`
          : null}
      </div>
      <div mix={command.mix.list()}>
        {issues.getState().items.map((issue) => (
          <div
            key={issue.value}
            mix={command.mix.item({ value: issue.value, label: issue.label })}
          >
            {issue.label}
          </div>
        ))}
      </div>
    </div>
  )
}

export { Example }
