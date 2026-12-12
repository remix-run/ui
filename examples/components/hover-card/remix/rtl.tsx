import { createHoverCard } from "@ui-sdk/remix/hover-card"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const hoverCard = createHoverCard(handle, { onChange: () => handle.update() })
  return () => (
    <div dir="rtl">
      <a href="https://example.com/people/hollis" mix={hoverCard.mix.trigger()}>
        هوليس غرانت
      </a>
      {hoverCard.content({ align: "start", sideOffset: 10 }).present ? (
        <div mix={hoverCard.mix.content({ align: "start", sideOffset: 10 })}>
          <div mix={hoverCard.mix.arrow()} />
          <p>هوليس غرانت</p>
          <p>مهندس تصميم في فريق المدفوعات.</p>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
