import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={topics.mix.root()}>
      {handle.props.topics.map((topic) => (
        <div key={topic.value} mix={topics.mix.item(topic.value)}>
          <h4 mix={topics.mix.header(topic.value)}>
            <button mix={topics.mix.trigger(topic.value)}>
              {topic.label}
              <Icon icon={ChevronDown} />
            </button>
          </h4>
          {topics.panel(topic.value).present && (
            <div mix={topics.mix.panel(topic.value)}>{topic.content}</div>
          )}
        </div>
      ))}
    </div>
  )
}

function Example(handle: Handle) {
  const accordion = createAccordion(handle, {
    defaultValue: ["notifications"],
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={accordion.mix.root()}>
      {sections.map((section) => (
        <div key={section.value} mix={accordion.mix.item(section.value)}>
          <h3 mix={accordion.mix.header(section.value)}>
            <button mix={accordion.mix.trigger(section.value)}>
              {section.label}
              <Icon icon={ChevronDown} />
            </button>
          </h3>
          {accordion.panel(section.value).present && (
            <div mix={accordion.mix.panel(section.value)}>
              {section.topics ? (
                <Topics topics={section.topics} />
              ) : (
                <div>{section.content}</div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export { Example }
