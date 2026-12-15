import type { Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"

const policies = [
  {
    value: "shipping",
    label: "Shipping",
    text: "Orders leave our warehouse within two working days. Express delivery arrives the next morning.",
  },
  {
    value: "returns",
    label: "Returns",
    text: "Send anything back within 30 days. Opened electronics carry a restocking fee of 10 percent.",
  },
  {
    value: "warranty",
    label: "Warranty",
    text: "Every product has a two-year warranty. Batteries are covered for one year from delivery.",
  },
]

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "shipping",
    hiddenUntilFound: true,
  })
  return () => (
    <div mix={tabs}>
      <div aria-label="Policies" mix={tabs.list()}>
        {policies.map((policy) => (
          <button key={policy.value} mix={tabs.tab(policy.value)}>
            {policy.label}
          </button>
        ))}
      </div>
      {policies.map((policy) => (
        <div key={policy.value} mix={tabs.panel(policy.value)}>
          {policy.text}
        </div>
      ))}
    </div>
  )
}

export { Example }
