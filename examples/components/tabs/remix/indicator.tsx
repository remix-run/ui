import { on, type Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"

const orientations = [
  { value: "horizontal", label: "Horizontal" },
  { value: "vertical", label: "Vertical" },
] as const

const folders = [
  {
    value: "music",
    label: "Music",
    content: "312 songs in 24 albums, synced to this device.",
  },
  {
    value: "podcasts",
    label: "Podcasts",
    content: "8 shows you follow, with 3 new episodes.",
  },
  {
    value: "audiobooks",
    label: "Audiobooks",
    content: "2 books in progress, 6 hours left in total.",
  },
]

function Example(handle: Handle) {
  let orientation: "horizontal" | "vertical" = "horizontal"
  const tabs = createTabs(handle, {
    defaultValue: "music",
    orientation,
  })
  return () => {
    tabs.setOptions({ orientation })
    return (
      <div>
        <div data-slot="controls" role="group" aria-label="Orientation">
          {orientations.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              data-size="sm"
              aria-pressed={value === orientation ? "true" : "false"}
              mix={on("click", () => {
                orientation = value

                handle.update()
              })}
            >
              {label}
            </button>
          ))}
        </div>
        <div mix={tabs}>
          <div aria-label="Library" mix={tabs.list()}>
            {folders.map((folder) => (
              <button key={folder.value} mix={tabs.tab(folder.value)}>
                {folder.label}
              </button>
            ))}
            <span mix={tabs.indicator()} />
          </div>
          {folders.map(({ value, content }) => (
            <div key={value} mix={tabs.panel(value)}>
              {content}
            </div>
          ))}
        </div>
      </div>
    )
  }
}

export { Example }
