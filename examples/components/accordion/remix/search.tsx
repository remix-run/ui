import { on, type Handle } from "@remix-run/component"
import {
  createAccordion,
  createAccordionController,
} from "@ui-sdk/remix/accordion"
import { ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const faq = [
  {
    value: "returns",
    question: "What is your return policy?",
    answer:
      "Return any unused item within 30 days. Once it reaches us, your refund is on its way.",
  },
  {
    value: "refunds",
    question: "How long do refunds take?",
    answer:
      "Refunds reach your card within 5 to 7 business days after we receive the item.",
  },
  {
    value: "shipping",
    question: "Do you ship internationally?",
    answer:
      "We ship to 40 countries. Duties are included in the price at checkout.",
  },
  {
    value: "tracking",
    question: "How do I track my order?",
    answer:
      "Every shipping email has a tracking link. You'll also find it under Orders.",
  },
  {
    value: "exchange",
    question: "Can I exchange an item for another size?",
    answer:
      "Yes. Start a return, choose Exchange and pick the new size. Shipping is free.",
  },
  {
    value: "gift",
    question: "Can I send an order as a gift?",
    answer:
      "Add a gift note at checkout and we'll leave the prices off the packing slip.",
  },
]

function matches(question: (typeof faq)[number], query: string) {
  const search = query.trim().toLowerCase()
  return (
    !search ||
    question.question.toLowerCase().includes(search) ||
    question.answer.toLowerCase().includes(search)
  )
}

function highlight(text: string, query: string) {
  const search = query.trim().toLowerCase()
  if (!search) {
    return [{ text, match: false }]
  }
  const parts: { text: string; match: boolean }[] = []
  let start = 0
  for (let index = text.toLowerCase().indexOf(search); index !== -1;) {
    if (index > start) {
      parts.push({ text: text.slice(start, index), match: false })
    }
    parts.push({ text: text.slice(index, index + search.length), match: true })
    start = index + search.length
    index = text.toLowerCase().indexOf(search, start)
  }
  if (start < text.length) {
    parts.push({ text: text.slice(start), match: false })
  }
  return parts
}

function Highlight(handle: Handle<{ text: string; query: string }>) {
  return () => {
    const { text, query } = handle.props
    return highlight(text, query).map((part, index) =>
      part.match ? <mark key={index}>{part.text}</mark> : part.text
    )
  }
}

function Example(handle: Handle) {
  let query = ""
  const controller = createAccordionController()
  const accordion = createAccordion(handle, {
    multiple: true,
    controller,
    onChange: () => handle.update(),
  })

  return () => {
    const results = faq.filter((question) => matches(question, query))
    return (
      <div>
        <div data-slot="controls">
          <input
            type="search"
            aria-label="Search questions"
            placeholder="Search questions…"
            value={query}
            mix={on("input", (event) => {
              query = event.currentTarget.value
              controller.setValue(
                query.trim()
                  ? faq
                      .filter((question) => matches(question, query))
                      .map((question) => question.value)
                  : []
              )
              handle.update()
            })}
          />
        </div>
        <div mix={accordion.mix.root()}>
          {results.map((question) => (
            <div
              key={question.value}
              mix={accordion.mix.item({ value: question.value })}
            >
              <h3 mix={accordion.mix.header({ value: question.value })}>
                <button mix={accordion.mix.trigger({ value: question.value })}>
                  <span>
                    <Highlight text={question.question} query={query} />
                  </span>
                  <Icon icon={ChevronDown} />
                </button>
              </h3>
              {accordion.panel({ value: question.value }).present && (
                <div mix={accordion.mix.panel({ value: question.value })}>
                  <Highlight text={question.answer} query={query} />
                </div>
              )}
            </div>
          ))}
        </div>
        <p data-slot="hint" role="status">
          {results.length === 0 && `No questions match “${query}”.`}
        </p>
      </div>
    )
  }
}

export { Example }
