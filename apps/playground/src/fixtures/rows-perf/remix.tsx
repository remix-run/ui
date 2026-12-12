import { createRoot, type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { usePart } from "@ui-sdk/remix/primitive"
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
  handle: Handle<{ select: ReturnType<typeof createSelect> }>
) {
  const { select } = handle.props
  const value = usePart(handle, select, "value", {}, (state) => state.label)

  return () => {
    countRender("value")
    return <span mix={value.mix}>{value.value}</span>
  }
}

function MenuContent(handle: Handle<{ menu: ReturnType<typeof createMenu> }>) {
  return () => {
    const { menu } = handle.props
    return (
      <div class="popup" mix={menu.mix.content()}>
        {actions.map((action) => (
          <div
            key={action}
            class="item"
            mix={[menu.mix.item(action), trackRender("menuItem")]}
          >
            {action}
          </div>
        ))}
      </div>
    )
  }
}

function Row(handle: Handle<{ label: string }>) {
  const menu = createMenu(handle, { onPresent: () => handle.update() })
  const select = createSelect(handle, {
    defaultValue: options[0].value,
    onPresent: () => handle.update(),
  })
  select.api.internal.learnLabels((keys) =>
    options.filter(({ value }) => keys.has(select.api.internal.keyOf(value)))
  )
  const tip = createTooltip(handle, { onPresent: () => handle.update() })

  return () => {
    const { label } = handle.props
    return (
      <div class="row" style={{ display: "flex", gap: "8px" }}>
        <button mix={[menu.mix.trigger(), trackRender("trigger")]}>
          Menu {label}
        </button>
        {menu.content.present && <MenuContent menu={menu} />}
        <button
          aria-label={`Select ${label}`}
          class="trigger"
          mix={[select.mix.trigger(), trackRender("trigger")]}
        >
          <SelectValue select={select} />
        </button>
        {select.content.present && (
          <div class="popup list-popup" mix={select.mix.content()}>
            {options.map((option) => (
              <div
                key={option.value}
                class="item"
                mix={[
                  select.mix.item(option.value, { label: option.label }),
                  trackRender("option"),
                ]}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
        <button mix={[tip.mix.trigger(), trackRender("trigger")]}>
          Tip {label}
        </button>
        {tip.content.present && (
          <div
            class="tooltip"
            mix={[tip.mix.content(), trackRender("tooltip")]}
          >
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
