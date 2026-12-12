import type { Handle } from "@remix-run/component"
import { createTabs } from "@ui-sdk/remix/tabs"

const ranges = [
  {
    value: "day",
    label: "Day",
    content: "128 visitors today, up 12% from yesterday.",
  },
  {
    value: "week",
    label: "Week",
    content: "1,024 visitors this week, up 8% from last week.",
  },
  {
    value: "month",
    label: "Month",
    content: "4,210 visitors this month, down 3% from last month.",
  },
  {
    value: "year",
    label: "Year",
    content: "48,930 visitors this year, up 21% from last year.",
  },
]

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "day",
    loop: false,
    onPresent: () => handle.update(),
  })
  return () => (
    <div mix={tabs.mix.root()}>
      <div aria-label="Range" mix={tabs.mix.list()}>
        {ranges.map((range) => (
          <button key={range.value} mix={tabs.mix.tab(range.value)}>
            {range.label}
          </button>
        ))}
      </div>
      {ranges.map(
        (range) =>
          tabs.panel(range.value).present && (
            <div key={range.value} mix={tabs.mix.panel(range.value)}>
              {range.content}
            </div>
          )
      )}
    </div>
  )
}

export { Example }
