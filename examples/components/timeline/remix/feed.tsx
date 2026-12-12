import { on, type Handle } from "@remix-run/component"
import { createTimeline } from "@ui-sdk/remix/timeline"
import { useLog } from "../../../shared/remix/log"

const updates = [
  {
    id: 1,
    author: "Ada",
    date: "2026-11-10",
    time: "Nov 10",
    text: "Shipped the new onboarding flow.",
  },
  {
    id: 2,
    author: "Grace",
    date: "2026-11-10",
    time: "Nov 10",
    text: "Fixed the flaky upload test.",
  },
  {
    id: 3,
    author: "Linus",
    date: "2026-11-09",
    time: "Nov 9",
    text: "Moved the docs to the new theme.",
  },
  {
    id: 4,
    author: "Margaret",
    date: "2026-11-09",
    time: "Nov 9",
    text: "Wrote the launch checklist.",
  },
  {
    id: 5,
    author: "Ada",
    date: "2026-11-08",
    time: "Nov 8",
    text: "Cut search latency in half.",
  },
  {
    id: 6,
    author: "Grace",
    date: "2026-11-07",
    time: "Nov 7",
    text: "Added keyboard shortcuts to the editor.",
  },
  {
    id: 7,
    author: "Linus",
    date: "2026-11-06",
    time: "Nov 6",
    text: "Cleaned up the old billing code.",
  },
  {
    id: 8,
    author: "Margaret",
    date: "2026-11-05",
    time: "Nov 5",
    text: "Ran the accessibility review.",
  },
  {
    id: 9,
    author: "Ada",
    date: "2026-11-04",
    time: "Nov 4",
    text: "Started the mobile layout.",
  },
]

const pageSize = 3

function Example(handle: Handle) {
  const log = useLog(handle)
  let count = pageSize
  let busy = false
  let timer: ReturnType<typeof setTimeout> | undefined
  handle.signal.addEventListener("abort", () => clearTimeout(timer), {
    once: true,
  })

  function setBusy(next: boolean) {
    busy = next
    timeline.instance.setOptions({ feed: true, busy, id: timeline.instance.id })
    handle.update()
  }

  function loadMore() {
    setBusy(true)
    timer = setTimeout(() => {
      count += pageSize
      setBusy(false)
      log(`Loaded ${pageSize} more updates`)
    }, 600)
  }
  const timeline = createTimeline(handle, { feed: true })

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          disabled={busy || count >= updates.length}
          mix={on("click", loadMore)}
        >
          {busy ? "Loading…" : "Load More"}
        </button>
      </div>
      <div aria-label="Team updates" mix={timeline.mix.root()}>
        {updates
          .slice(0, count)
          .map(
            ({
              id,
              author: title,
              date: dateTime,
              time,
              text: description,
            }) => {
              const part = { value: String(id) }
              return (
                <div key={part.value} mix={timeline.mix.item(part)}>
                  <span mix={timeline.mix.marker(part)}></span>
                  <span mix={timeline.mix.connector(part)} />
                  <div mix={timeline.mix.title(part)}>{title}</div>
                  <time datetime={dateTime} mix={timeline.mix.time(part)}>
                    {time}
                  </time>
                  <p mix={timeline.mix.description(part)}>{description}</p>
                </div>
              )
            }
          )}
      </div>
    </div>
  )
}

export { Example }
