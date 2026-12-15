import type { Handle } from "remix/component"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const sections: {
  value: string
  label: string
  content?: string
  topics?: { value: string; label: string; content: string }[]
}[] = [
  {
    value: "profile",
    label: "Profile",
    content: "Your name, photo and the email address people see.",
  },
  {
    value: "notifications",
    label: "Notifications",
    topics: [
      {
        value: "email",
        label: "Email",
        content: "A weekly digest, and mentions as they happen.",
      },
      {
        value: "push",
        label: "Push",
        content: "Direct messages and replies to your comments.",
      },
    ],
  },
  {
    value: "billing",
    label: "Billing",
    topics: [
      {
        value: "payment",
        label: "Payment methods",
        content: "A Visa card ending in 4242, used for every renewal.",
      },
      {
        value: "invoices",
        label: "Invoices",
        content: "Download a PDF of any invoice from the last two years.",
      },
    ],
  },
]

function Topics(
  handle: Handle<{ topics: NonNullable<(typeof sections)[number]["topics"]> }>
) {
  const topics = createAccordion(handle, {
    multiple: true,
  })
  return () => (
    <div mix={topics}>
      {handle.props.topics.map((topic) => {
        const item = topics.item(topic.value)
        return (
          <div key={topic.value} mix={item}>
            <h4 mix={item.header()}>
              <button mix={item.trigger()}>
                {topic.label}
                <Icon icon={ChevronDown} />
              </button>
            </h4>
            <div mix={item.panel()}>{topic.content}</div>
          </div>
        )
      })}
    </div>
  )
}

function Example(handle: Handle) {
  const accordion = createAccordion(handle, {
    defaultValue: ["notifications"],
  })
  return () => (
    <div mix={accordion}>
      {sections.map((section) => {
        const item = accordion.item(section.value)
        return (
          <div key={section.value} mix={item}>
            <h3 mix={item.header()}>
              <button mix={item.trigger()}>
                {section.label}
                <Icon icon={ChevronDown} />
              </button>
            </h3>
            <div mix={item.panel()}>
              {section.topics ? (
                <Topics topics={section.topics} />
              ) : (
                <div>{section.content}</div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export { Example }
