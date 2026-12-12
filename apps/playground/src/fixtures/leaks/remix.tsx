import { createRoot, on, type Handle } from "@remix-run/component"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createDrawer } from "@ui-sdk/remix/drawer"
import { createHoverCard } from "@ui-sdk/remix/hover-card"
import { createMenu } from "@ui-sdk/remix/menu"
import { createPopover } from "@ui-sdk/remix/popover"
import { createResizable } from "@ui-sdk/remix/resizable"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"
import { createSelect } from "@ui-sdk/remix/select"
import { createSlider } from "@ui-sdk/remix/slider"
import { createTabs } from "@ui-sdk/remix/tabs"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { createTree } from "@ui-sdk/remix/tree"
import { createWaterfall } from "@ui-sdk/remix/waterfall"
import {
  exposeLayers,
  leakComponent,
  leakTreeItems,
  leakWaterfallItems,
  perfItems,
} from "tests/fixtures/perf.ts"

const items = perfItems(3)
const lines = perfItems(30)

function MenuLeak(handle: Handle) {
  const menu = createMenu(handle, { onPresent: () => handle.update() })
  return () => (
    <>
      <button mix={menu.mix.trigger()}>Open</button>
      {menu.open ? (
        <div class="popup" mix={menu.mix.content()}>
          {items.map((item) => (
            <div key={item.value} class="item" mix={menu.mix.item(item.value)}>
              {item.label}
            </div>
          ))}
        </div>
      ) : null}
    </>
  )
}

function SelectLeak(handle: Handle) {
  const select = createSelect(handle, {
    defaultValue: items[0].value,
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button aria-label="Open" class="trigger" mix={select.mix.trigger()}>
        <span mix={select.mix.value()}>{select.value.label}</span>
      </button>
      {select.open ? (
        <div class="popup list-popup" mix={select.mix.content()}>
          {items.map((item) => (
            <div
              key={item.value}
              class="item"
              mix={select.mix.item(item.value, { label: item.label })}
            >
              {item.label}
            </div>
          ))}
        </div>
      ) : null}
    </>
  )
}

function ComboboxLeak(handle: Handle) {
  const combobox = createCombobox(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <input aria-label="Open" class="input" mix={combobox.mix.input()} />
      {combobox.open ? (
        <div class="popup list-popup" mix={combobox.mix.content()}>
          <div mix={combobox.mix.list()}>
            {items.map((item) => (
              <div
                key={item.value}
                class="item"
                mix={combobox.mix.item(item.value, { label: item.label })}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

function AutocompleteLeak(handle: Handle) {
  const auto = createAutocomplete(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <input aria-label="Open" class="input" mix={auto.mix.input()} />
      {auto.open ? (
        <div class="popup list-popup" mix={auto.mix.content()}>
          <div mix={auto.mix.list()}>
            {items.map((item) => (
              <div
                key={item.value}
                class="item"
                mix={auto.mix.item(item.label)}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

function PopoverLeak(handle: Handle) {
  const popover = createPopover(handle, { onPresent: () => handle.update() })
  return () => (
    <>
      <button mix={popover.mix.trigger()}>Open</button>
      {popover.open ? (
        <div class="popup" aria-label="Details" mix={popover.mix.content()}>
          Details.
          <button mix={popover.mix.close()}>Close</button>
        </div>
      ) : null}
    </>
  )
}

function DialogLeak(handle: Handle) {
  const dialog = createDialog(handle, { onPresent: () => handle.update() })
  return () => (
    <>
      <button mix={dialog.mix.trigger()}>Open</button>
      {dialog.open ? (
        <div class="dialog" mix={dialog.mix.content()}>
          <h2 class="title" mix={dialog.mix.title()}>
            Delete it?
          </h2>
          <p class="description" mix={dialog.mix.description()}>
            This can't be undone.
          </p>
          <button mix={dialog.mix.close()}>Cancel</button>
        </div>
      ) : null}
    </>
  )
}

function DrawerLeak(handle: Handle) {
  const drawer = createDrawer(handle, { onPresent: () => handle.update() })
  return () => (
    <>
      <button mix={drawer.mix.trigger()}>Open</button>
      {drawer.backdrop.present ? (
        <div class="backdrop" mix={drawer.mix.backdrop()} />
      ) : null}
      {drawer.open ? (
        <div mix={drawer.mix.viewport()}>
          <div class="dialog" mix={drawer.mix.content()}>
            <h2 class="title" mix={drawer.mix.title()}>
              Move goal
            </h2>
            <p class="description" mix={drawer.mix.description()}>
              Set your daily goal.
            </p>
            <button mix={drawer.mix.close()}>Cancel</button>
          </div>
        </div>
      ) : null}
    </>
  )
}

function TooltipLeak(handle: Handle) {
  const tooltip = createTooltip(handle, { onPresent: () => handle.update() })
  return () => (
    <>
      <button mix={tooltip.mix.trigger()}>Open</button>
      {tooltip.open ? (
        <div class="tooltip" mix={tooltip.mix.content()}>
          A hint.
        </div>
      ) : null}
    </>
  )
}

function HoverCardLeak(handle: Handle) {
  const card = createHoverCard(handle, {
    delay: 0,
    onPresent: () => handle.update(),
  })
  return () => (
    <>
      <a href="#profile" mix={card.mix.trigger()}>
        Open
      </a>
      {card.open ? (
        <div class="hover-card-content" mix={card.mix.content()}>
          A profile.
        </div>
      ) : null}
    </>
  )
}

function SliderLeak(handle: Handle) {
  const slider = createSlider(handle, { name: "volume", defaultValue: 50 })
  return () => (
    <div mix={slider.mix.root()}>
      <div class="slider-control" mix={slider.mix.control()}>
        <div class="slider-track" mix={slider.mix.track()}>
          <div class="slider-indicator" mix={slider.mix.indicator()} />
          <div class="slider-thumb" mix={slider.mix.thumb({ index: 0 })}>
            <input
              aria-label="Volume"
              mix={slider.mix.thumbInput({ index: 0 })}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function AccordionLeak(handle: Handle) {
  const accordion = createAccordion(handle, {
    onPresent: () => handle.update(),
  })
  return () => (
    <div mix={accordion.mix.root()}>
      <div mix={accordion.mix.item("first")}>
        <h3 mix={accordion.mix.header("first")}>
          <button
            class="accordion-trigger"
            mix={accordion.mix.trigger("first")}
          >
            Open
          </button>
        </h3>
        {accordion.panel("first").present ? (
          <div class="accordion-panel" mix={accordion.mix.panel("first")}>
            An answer.
          </div>
        ) : null}
      </div>
      <div mix={accordion.mix.item("second")}>
        <h3 mix={accordion.mix.header("second")}>
          <button
            class="accordion-trigger"
            mix={accordion.mix.trigger("second")}
          >
            Second
          </button>
        </h3>
        {accordion.panel("second").present ? (
          <div class="accordion-panel" mix={accordion.mix.panel("second")}>
            Another answer.
          </div>
        ) : null}
      </div>
    </div>
  )
}

function CollapsibleLeak(handle: Handle) {
  const collapsible = createCollapsible(handle, {
    onPresent: () => handle.update(),
  })
  return () => (
    <div mix={collapsible.mix.root()}>
      <button mix={collapsible.mix.trigger()}>Open</button>
      {collapsible.panel.present ? (
        <div class="collapsible-panel" mix={collapsible.mix.panel()}>
          Details.
        </div>
      ) : null}
    </div>
  )
}

function TabsLeak(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: items[0].value,
    onPresent: () => handle.update(),
  })
  return () => (
    <div class="tabs" mix={tabs.mix.root()}>
      <div class="tablist" aria-label="Pages" mix={tabs.mix.list()}>
        {items.map((item) => (
          <button key={item.value} class="tab" mix={tabs.mix.tab(item.value)}>
            {item.label}
          </button>
        ))}
        <span class="indicator" mix={tabs.mix.indicator()} />
      </div>
      {items.map((item) =>
        tabs.panel(item.value).present ? (
          <div key={item.value} class="panel" mix={tabs.mix.panel(item.value)}>
            {item.label} content.
          </div>
        ) : null
      )}
    </div>
  )
}

function ToolbarLeak(handle: Handle) {
  const toolbar = createToolbar(handle)
  return () => (
    <div class="toolbar" aria-label="Formatting" mix={toolbar.mix.root()}>
      {items.map((item) => (
        <button key={item.value} mix={toolbar.mix.button()}>
          {item.label}
        </button>
      ))}
    </div>
  )
}

function TreeLeak(handle: Handle) {
  const tree = createTree(handle, {
    items: leakTreeItems(),
    onChange: () => handle.update(),
  })
  const renderNodes = (
    nodes: readonly {
      value: string
      label: string
      children?: readonly any[]
    }[],
    parent: string | null = null
  ) =>
    nodes.map((node) => (
      <div
        key={node.value}
        class="tree-item"
        mix={tree.mix.item(node.value, {
          parent,
          branch: !!node.children?.length,
          label: node.label,
        })}
      >
        <span mix={tree.mix.label()}>{node.label}</span>
        {node.children?.length && tree.group({ id: node.value }).present ? (
          <div mix={tree.mix.group({ id: node.value })}>
            {renderNodes(node.children, node.value)}
          </div>
        ) : null}
      </div>
    ))
  return () => (
    <div class="tree" aria-label="Files" mix={tree.mix.root()}>
      {renderNodes(tree.api.internal.items() ?? [])}
    </div>
  )
}

function WaterfallLeak(handle: Handle) {
  const waterfall = createWaterfall(handle, {
    items: leakWaterfallItems(),
    onChange: () => handle.update(),
  })
  return () => (
    <div class="waterfall" aria-label="Trace" mix={waterfall.mix.root()}>
      {waterfall.api.internal.all().map((row) => (
        <div
          key={row.value}
          class="waterfall-row"
          mix={waterfall.mix.row(row.value)}
        >
          <div mix={waterfall.mix.rowHeader(row.value)}>
            {row.children ? (
              <span mix={waterfall.mix.indicator(row.value)} />
            ) : null}
            {row.label}
          </div>
          <div mix={waterfall.mix.bar(row.value)} />
        </div>
      ))}
    </div>
  )
}

function ResizableLeak(handle: Handle) {
  const resizable = createResizable(handle)
  return () => (
    <div class="resizable" mix={resizable.mix.root()}>
      <div
        class="resizable-panel"
        mix={resizable.mix.panel({ id: "first", defaultSize: 50 })}
      />
      <div
        class="resizable-handle"
        aria-label="Handle"
        mix={resizable.mix.handle()}
      />
      <div
        class="resizable-panel"
        mix={resizable.mix.panel({ id: "second", defaultSize: 50 })}
      />
    </div>
  )
}

function ScrollAreaLeak(handle: Handle) {
  const area = createScrollArea(handle, { scrollHideDelay: 50 })
  return () => (
    <div class="scroll-area" mix={area.mix.root()}>
      <div
        class="scroll-area-viewport"
        role="region"
        aria-label="Items"
        mix={area.mix.viewport()}
      >
        <div mix={area.mix.content()}>
          {lines.map((line) => (
            <p key={line.value} class="scroll-area-item">
              {line.label}
            </p>
          ))}
        </div>
      </div>
      <div class="scroll-area-scrollbar" mix={area.mix.scrollbar()}>
        <div class="scroll-area-thumb" mix={area.mix.thumb()} />
      </div>
    </div>
  )
}

const components = {
  menu: MenuLeak,
  select: SelectLeak,
  combobox: ComboboxLeak,
  autocomplete: AutocompleteLeak,
  popover: PopoverLeak,
  dialog: DialogLeak,
  drawer: DrawerLeak,
  tooltip: TooltipLeak,
  "hover-card": HoverCardLeak,
  slider: SliderLeak,
  accordion: AccordionLeak,
  collapsible: CollapsibleLeak,
  tabs: TabsLeak,
  toolbar: ToolbarLeak,
  tree: TreeLeak,
  waterfall: WaterfallLeak,
  resizable: ResizableLeak,
  "scroll-area": ScrollAreaLeak,
}

function Fixture(handle: Handle) {
  let mounted = true
  const Component = components[leakComponent()]
  return () => (
    <div class="fixture">
      <button>Before</button>
      {mounted ? <Component /> : null}
      <button
        mix={on("click", () => {
          mounted = !mounted
          handle.update()
        })}
      >
        Toggle
      </button>
    </div>
  )
}

function mount(root: HTMLElement) {
  exposeLayers()
  createRoot(root).render(<Fixture />)
}

export { mount }
