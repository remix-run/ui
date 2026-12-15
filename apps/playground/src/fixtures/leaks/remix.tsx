import { createRoot, on, type Handle } from "remix/component"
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
  const menu = createMenu(handle)
  return () => {
    const menuContent = menu.content()
    return (
      <>
        <button mix={menu.trigger()}>Open</button>
        {menuContent.present ? (
          <div class="popup" mix={menuContent}>
            {items.map((item) => (
              <div key={item.value} class="item" mix={menu.item(item.value)}>
                {item.label}
              </div>
            ))}
          </div>
        ) : null}
      </>
    )
  }
}

function SelectLeak(handle: Handle) {
  const select = createSelect(handle, {
    defaultValue: items[0].value,
  })
  return () => {
    const selectContent = select.content()
    const selectValue = select.value()
    return (
      <>
        <button aria-label="Open" class="trigger" mix={select.trigger()}>
          <span mix={selectValue}>{selectValue.state.label}</span>
        </button>
        {selectContent.present ? (
          <div class="popup list-popup" mix={selectContent}>
            {items.map((item) => (
              <div
                key={item.value}
                class="item"
                mix={select.item(item.value, { label: item.label })}
              >
                {item.label}
              </div>
            ))}
          </div>
        ) : null}
      </>
    )
  }
}

function ComboboxLeak(handle: Handle) {
  const combobox = createCombobox(handle)
  return () => {
    const comboboxContent = combobox.content()
    return (
      <>
        <input aria-label="Open" class="input" mix={combobox.input()} />
        {comboboxContent.present ? (
          <div class="popup list-popup" mix={comboboxContent}>
            <div mix={combobox.list()}>
              {items.map((item) => (
                <div
                  key={item.value}
                  class="item"
                  mix={combobox.item(item.value, { label: item.label })}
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
}

function AutocompleteLeak(handle: Handle) {
  const auto = createAutocomplete(handle)
  return () => {
    const autoContent = auto.content()
    return (
      <>
        <input aria-label="Open" class="input" mix={auto.input()} />
        {autoContent.present ? (
          <div class="popup list-popup" mix={autoContent}>
            <div mix={auto.list()}>
              {items.map((item) => (
                <div key={item.value} class="item" mix={auto.item(item.label)}>
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </>
    )
  }
}

function PopoverLeak(handle: Handle) {
  const popover = createPopover(handle)
  return () => {
    const popoverContent = popover.content()
    return (
      <>
        <button mix={popover.trigger()}>Open</button>
        {popoverContent.present ? (
          <div class="popup" aria-label="Details" mix={popoverContent}>
            Details.
            <button mix={popover.close()}>Close</button>
          </div>
        ) : null}
      </>
    )
  }
}

function DialogLeak(handle: Handle) {
  const dialog = createDialog(handle)
  return () => {
    const dialogContent = dialog.content()
    return (
      <>
        <button mix={dialog.trigger()}>Open</button>
        {dialogContent.present ? (
          <div class="dialog" mix={dialogContent}>
            <h2 class="title" mix={dialog.title()}>
              Delete it?
            </h2>
            <p class="description" mix={dialog.description()}>
              This can't be undone.
            </p>
            <button mix={dialog.close()}>Cancel</button>
          </div>
        ) : null}
      </>
    )
  }
}

function DrawerLeak(handle: Handle) {
  const drawer = createDrawer(handle)
  return () => {
    const drawerContent = drawer.content()
    const drawerBackdrop = drawer.backdrop()
    return (
      <>
        <button mix={drawer.trigger()}>Open</button>
        {drawerBackdrop.present ? (
          <div class="backdrop" mix={drawerBackdrop} />
        ) : null}
        {drawerContent.present ? (
          <div mix={drawer.viewport()}>
            <div class="dialog" mix={drawerContent}>
              <h2 class="title" mix={drawer.title()}>
                Move goal
              </h2>
              <p class="description" mix={drawer.description()}>
                Set your daily goal.
              </p>
              <button mix={drawer.close()}>Cancel</button>
            </div>
          </div>
        ) : null}
      </>
    )
  }
}

function TooltipLeak(handle: Handle) {
  const tooltip = createTooltip(handle)
  return () => {
    const tooltipContent = tooltip.content()
    return (
      <>
        <button mix={tooltip.trigger()}>Open</button>
        {tooltipContent.present ? (
          <div class="tooltip" mix={tooltipContent}>
            A hint.
          </div>
        ) : null}
      </>
    )
  }
}

function HoverCardLeak(handle: Handle) {
  const card = createHoverCard(handle, {
    delay: 0,
  })
  return () => {
    const cardContent = card.content()
    return (
      <>
        <a href="#profile" mix={card.trigger()}>
          Open
        </a>
        {cardContent.present ? (
          <div class="hover-card-content" mix={cardContent}>
            A profile.
          </div>
        ) : null}
      </>
    )
  }
}

function SliderLeak(handle: Handle) {
  const slider = createSlider(handle, { name: "volume", defaultValue: 50 })
  const thumb = slider.thumb({ index: 0 })
  return () => (
    <div mix={slider.root()}>
      <div class="slider-control" mix={slider.control()}>
        <div class="slider-track" mix={slider.track()}>
          <div class="slider-indicator" mix={slider.indicator()} />
          <div class="slider-thumb" mix={thumb}>
            <input aria-label="Volume" mix={thumb.input()} />
          </div>
        </div>
      </div>
    </div>
  )
}

function AccordionLeak(handle: Handle) {
  const accordion = createAccordion(handle)
  return () => {
    const first = accordion.item("first")
    const accordionPanel = first.panel()
    const second = accordion.item("second")
    const accordionPanel2 = second.panel()
    return (
      <div mix={accordion.root()}>
        <div mix={first}>
          <h3 mix={first.header()}>
            <button class="accordion-trigger" mix={first.trigger()}>
              Open
            </button>
          </h3>
          {accordionPanel.present ? (
            <div class="accordion-panel" mix={accordionPanel}>
              An answer.
            </div>
          ) : null}
        </div>
        <div mix={second}>
          <h3 mix={second.header()}>
            <button class="accordion-trigger" mix={second.trigger()}>
              Second
            </button>
          </h3>
          {accordionPanel2.present ? (
            <div class="accordion-panel" mix={accordionPanel2}>
              Another answer.
            </div>
          ) : null}
        </div>
      </div>
    )
  }
}

function CollapsibleLeak(handle: Handle) {
  const collapsible = createCollapsible(handle)
  return () => {
    const collapsiblePanel = collapsible.panel()
    return (
      <div mix={collapsible.root()}>
        <button mix={collapsible.trigger()}>Open</button>
        {collapsiblePanel.present ? (
          <div class="collapsible-panel" mix={collapsiblePanel}>
            Details.
          </div>
        ) : null}
      </div>
    )
  }
}

function TabsLeak(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: items[0].value,
  })
  return () => (
    <div class="tabs" mix={tabs.root()}>
      <div class="tablist" aria-label="Pages" mix={tabs.list()}>
        {items.map((item) => (
          <button key={item.value} class="tab" mix={tabs.tab(item.value)}>
            {item.label}
          </button>
        ))}
        <span class="indicator" mix={tabs.indicator()} />
      </div>
      {items.map((item) => {
        const panel = tabs.panel(item.value)
        return panel.present ? (
          <div key={item.value} class="panel" mix={panel}>
            {item.label} content.
          </div>
        ) : null
      })}
    </div>
  )
}

function ToolbarLeak(handle: Handle) {
  const toolbar = createToolbar(handle)
  return () => (
    <div class="toolbar" aria-label="Formatting" mix={toolbar.root()}>
      {items.map((item) => (
        <button key={item.value} mix={toolbar.button()}>
          {item.label}
        </button>
      ))}
    </div>
  )
}

function TreeLeak(handle: Handle) {
  const nodes = leakTreeItems()
  const tree = createTree(handle, { items: nodes })
  const renderNodes = (
    nodes: readonly {
      value: string
      label: string
      children?: readonly any[]
    }[],
    parent: string | null = null
  ) =>
    nodes.map((node) => {
      const treeGroup = tree.group({ id: node.value })
      return (
        <div
          key={node.value}
          class="tree-item"
          mix={tree.item(node.value, {
            parent,
            branch: !!node.children?.length,
            label: node.label,
          })}
        >
          <span mix={tree.label()}>{node.label}</span>
          {node.children?.length && treeGroup.present ? (
            <div mix={treeGroup}>{renderNodes(node.children, node.value)}</div>
          ) : null}
        </div>
      )
    })
  return () => (
    <div class="tree" aria-label="Files" mix={tree.root()}>
      {renderNodes(nodes)}
    </div>
  )
}

function WaterfallLeak(handle: Handle) {
  const waterfall = createWaterfall(handle, {
    items: leakWaterfallItems(),
  })
  return () => (
    <div class="waterfall" aria-label="Trace" mix={waterfall.root()}>
      {waterfall.api.internal.all().map((row) => (
        <div
          key={row.value}
          class="waterfall-row"
          mix={waterfall.row(row.value)}
        >
          <div mix={waterfall.rowHeader(row.value)}>
            {row.children ? (
              <span mix={waterfall.indicator(row.value)} />
            ) : null}
            {row.label}
          </div>
          <div mix={waterfall.bar(row.value)} />
        </div>
      ))}
    </div>
  )
}

function ResizableLeak(handle: Handle) {
  const resizable = createResizable(handle)
  return () => (
    <div class="resizable" mix={resizable.root()}>
      <div
        class="resizable-panel"
        mix={resizable.panel({ id: "first", defaultSize: 50 })}
      />
      <div
        class="resizable-handle"
        aria-label="Handle"
        mix={resizable.handle()}
      />
      <div
        class="resizable-panel"
        mix={resizable.panel({ id: "second", defaultSize: 50 })}
      />
    </div>
  )
}

function ScrollAreaLeak(handle: Handle) {
  const area = createScrollArea(handle, { scrollHideDelay: 50 })
  return () => (
    <div class="scroll-area" mix={area.root()}>
      <div
        class="scroll-area-viewport"
        role="region"
        aria-label="Items"
        mix={area.viewport()}
      >
        <div mix={area.content()}>
          {lines.map((line) => (
            <p key={line.value} class="scroll-area-item">
              {line.label}
            </p>
          ))}
        </div>
      </div>
      <div class="scroll-area-scrollbar" mix={area.scrollbar()}>
        <div class="scroll-area-thumb" mix={area.thumb()} />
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
