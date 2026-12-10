import { createRoot, type Handle } from "@remix-run/component"
import { createSelect } from "@ui-sdk/remix/select"
import { styledContentFixture as f } from "tests/fixtures/styled-content.ts"

function StyledSelectContent(
  handle: Handle<{ select: ReturnType<typeof createSelect> }>
) {
  return () => {
    const { select } = handle.props
    return (
      <div class="popup styled" mix={select.mix.content()}>
        {f.items.map((item) => (
          <div key={item.value} class="item" mix={select.mix.item(item.value)}>
            {item.label}
          </div>
        ))}
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  const select = createSelect(handle, {
    items: f.items,
    defaultOpen: true,
    onChange: () => handle.update(),
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <label mix={select.mix.label()}>{f.label}</label>
      <button mix={select.mix.trigger()}>
        <span mix={select.mix.value()}>{select.value.label}</span>
      </button>
      {select.open ? <StyledSelectContent select={select} /> : null}
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
