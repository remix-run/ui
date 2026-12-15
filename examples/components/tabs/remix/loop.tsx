import type { Handle } from "remix/component"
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
  })
  return () => (
    <div mix={tabs}>
      <div aria-label="Range" mix={tabs.list()}>
        {ranges.map((range) => (
          <button key={range.value} mix={tabs.tab(range.value)}>
            {range.label}
          </button>
        ))}
      </div>
      {ranges.map((range) => (
        <div key={range.value} mix={tabs.panel(range.value)}>
          {range.content}
        </div>
      ))}
    </div>
  )
}

export { Example }
