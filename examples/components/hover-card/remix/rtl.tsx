import { createHoverCard } from "@ui-sdk/remix/hover-card"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const card = createHoverCard(handle)
  return () => (
    <div dir="rtl">
      <a href="https://example.com/people/hollis" mix={card.trigger()}>
        هوليس غرانت
      </a>
      <div mix={card.content({ align: "start", sideOffset: 10 })}>
        <div mix={card.arrow()} />
        <p>هوليس غرانت</p>
        <p>مهندس تصميم في فريق المدفوعات.</p>
      </div>
    </div>
  )
}

export { Example }
