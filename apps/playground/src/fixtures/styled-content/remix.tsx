import { createRoot, type Handle } from "remix/component"
import { createSelect } from "@ui-sdk/remix/select"
import { styledContentFixture as f } from "tests/fixtures/styled-content.ts"

function StyledSelectContent(
  handle: Handle<{
    select: ReturnType<typeof createSelect<string>>
    content: ReturnType<ReturnType<typeof createSelect<string>>["content"]>
  }>
) {
  return () => {
    const { select, content } = handle.props
    return (
      <div class="popup styled" mix={content}>
        {f.items.map((item) => (
          <div key={item.value} class="item" mix={select.item(item.value)}>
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
  })

  return () => {
    const content = select.content()
    const selectValue = select.value()
    return (
      <div class="fixture">
        <button>Before</button>
        <label mix={select.label()}>{f.label}</label>
        <button mix={select.trigger()}>
          <span mix={selectValue}>{selectValue.state.label}</span>
        </button>
        {content.present ? (
          <StyledSelectContent select={select} content={content} />
        ) : null}
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
