import { createRoot, type Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { createSelect } from "@ui-sdk/remix/select"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import {
  countRender,
  mountWhenAsked,
  perfItems,
  perfOptions,
  perfSize,
} from "tests/fixtures/perf.ts"
import { trackRender } from "../../remix-perf"

const rows = perfItems(perfSize(200))
const options = perfItems(perfOptions())
const actions = ["Rename", "Duplicate", "Delete"]

function SelectValue(
  handle: Handle<{ select: ReturnType<typeof createSelect<string>> }>
) {
  const value = handle.props.select.value()
  value.subscribe(handle)

  return () => {
    countRender("value")
    return <span mix={value}>{value.state.label}</span>
  }
}

function MenuContent(
  handle: Handle<{
    menu: ReturnType<typeof createMenu>
    content: ReturnType<ReturnType<typeof createMenu>["content"]>
  }>
) {
  return () => {
    const { menu, content } = handle.props
    return (
      <div class="popup" mix={content}>
        {actions.map((action) => (
          <div
            key={action}
            class="item"
            mix={[menu.item(action), trackRender("menuItem")]}
          >
            {action}
          </div>
        ))}
      </div>
    )
  }
}

function Row(handle: Handle<{ label: string }>) {
  const scope = { id: handle.id, signal: handle.signal }
  const menu = createMenu(scope)
  const select = createSelect(scope, {
    defaultValue: options[0].value,
  })
  select.api.internal.learnLabels((keys) =>
    options.filter(({ value }) => keys.has(select.api.internal.keyOf(value)))
  )
  const tip = createTooltip(scope)

  const menuContent = menu.content()
  menuContent.subscribe(handle)
  const selectContent = select.content()
  selectContent.subscribe(handle)
  const tooltipContent = tip.content()
  tooltipContent.subscribe(handle)

  return () => {
    const { label } = handle.props
    return (
      <div class="row" style={{ display: "flex", gap: "8px" }}>
        <button mix={[menu.trigger(), trackRender("trigger")]}>
          Menu {label}
        </button>
        {menuContent.present && (
          <MenuContent menu={menu} content={menuContent} />
        )}
        <button
          aria-label={`Select ${label}`}
          class="trigger"
          mix={[select.trigger(), trackRender("trigger")]}
        >
          <SelectValue select={select} />
        </button>
        {selectContent.present && (
          <div class="popup list-popup" mix={selectContent}>
            {options.map((option) => (
              <div
                key={option.value}
                class="item"
                mix={[
                  select.item(option.value, { label: option.label }),
                  trackRender("option"),
                ]}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
        <button mix={[tip.trigger(), trackRender("trigger")]}>
          Tip {label}
        </button>
        {tooltipContent.present && (
          <div class="tooltip" mix={[tooltipContent, trackRender("tooltip")]}>
            Hint {label}
          </div>
        )}
      </div>
    )
  }
}

function Fixture() {
  return () => (
    <div
      class="fixture"
      style={{ flexDirection: "column", alignItems: "start" }}
    >
      <button>Before</button>
      {rows.map((row) => (
        <Row key={row.value} label={row.label.slice(5)} />
      ))}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  mountWhenAsked(root, (target) => createRoot(target).render(<Fixture />))
}

export { mount }
