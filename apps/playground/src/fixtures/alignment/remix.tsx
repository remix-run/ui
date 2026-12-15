import { createRoot, on, type Handle } from "remix/component"
import {
  createMenu,
  createMenuController,
  type MenuDataItem,
} from "@ui-sdk/remix/menu"
import { createPopover, createPopoverController } from "@ui-sdk/remix/popover"
import { createTabs, createTabsController } from "@ui-sdk/remix/tabs"
import {
  alignmentFixture,
  alignmentOptions,
  renderCounter,
} from "tests/fixtures/alignment.ts"

const rowMenu = createMenuController<string>()
const details = createPopoverController<string>()
const sections = createTabsController()
const count = renderCounter()

const dataItems: MenuDataItem[] = [
  { type: "checkbox", value: "grid", label: "Grid" },
  {
    type: "radio-group",
    name: "sort",
    items: [
      { value: "name", label: "Name" },
      { value: "date", label: "Date" },
    ],
  },
]

function Fixture(handle: Handle) {
  let action = ""
  let result = ""
  let complete = ""
  let change = ""
  let tabChanges = 0
  const { keepMounted } = alignmentOptions()

  const showDetails = (payload: string) =>
    details.open({ payload }).then((closed) => {
      result = `${closed.reason}:${closed.returnValue ?? ""}`
      handle.update()
    })

  const rows = createMenu(handle, {
    controller: rowMenu,
    onAction: (value) => {
      action = `${value}:${rowMenu.getPayload()}`
      handle.update()
    },
    onOpenChangeComplete: (open) => {
      complete = open ? "open" : "closed"
      handle.update()
    },
  })

  const detailsPopover = createPopover(handle, {
    controller: details,
    modal: "trap-focus",
  })

  const canvasMenu = createMenu(handle, {
    onAction: (value) => {
      action = value
      handle.update()
    },
  })

  const dataMenu = createMenu(handle, {
    items: dataItems,
    onCheckedChange: (checked, info) => {
      change = `checked:${info.value}:${checked}`
      handle.update()
    },
    onValueChange: (value, info) => {
      change = `value:${info.group}:${value}`
      handle.update()
    },
  })

  const viewMenu = createMenu(handle)

  const tabs = createTabs(handle, {
    controller: sections,
    hiddenUntilFound: true,
    onValueChange: () => {
      tabChanges += 1
      handle.update()
    },
  })

  return () => {
    const canvasMenuContent = canvasMenu.content()
    const dataMenuContent = dataMenu.content()
    const viewMenuContent = viewMenu.content()
    const rowContentProps = keepMounted ? { keepMounted: true } : undefined
    const rowContent = rows.content(rowContentProps)
    const detailsContent = detailsPopover.content()

    return (
      <div class="fixture">
        <button>Before</button>

        <ul class="rows">
          {alignmentFixture.rows.map((row) => (
            <li key={row}>
              Row {row}
              <button
                aria-label={`Actions for ${row}`}
                mix={rows.trigger({ payload: row })}
              >
                …
              </button>
            </li>
          ))}
        </ul>
        {rowContent.present ? (
          <div class="popup" mix={rowContent}>
            <div class="payload">{`Row ${rowContent.state.payload}`}</div>
            {alignmentFixture.rowActions.map((item) => (
              <div
                key={item.value}
                class="item"
                mix={rows.item(item.value, {
                  onSelect: () => {
                    if (item.value === "details") {
                      showDetails(String(rowMenu.getPayload()))
                    }
                  },
                })}
              >
                {item.label}
              </div>
            ))}
          </div>
        ) : null}

        {detailsContent.present ? (
          <div class="popup" mix={detailsContent}>
            <form method="dialog">
              <h2 class="title" mix={detailsPopover.title()}>
                Details
              </h2>
              <p class="payload">{`Details for ${detailsContent.state.payload}`}</p>
              <button value="save">Save</button>
              <button value="cancel">Cancel</button>
            </form>
          </div>
        ) : null}
        <button mix={on("click", () => showDetails("button"))}>
          Show details
        </button>

        <div class="canvas" mix={canvasMenu.contextTrigger()}>
          Canvas
        </div>
        {canvasMenuContent.present ? (
          <div class="popup" mix={canvasMenuContent}>
            {alignmentFixture.canvasActions.map((item) => (
              <div
                key={item.value}
                class="item"
                mix={canvasMenu.item(item.value)}
              >
                {item.label}
              </div>
            ))}
          </div>
        ) : null}

        <button mix={dataMenu.trigger()}>Data</button>
        {dataMenuContent.present ? (
          <div class="popup" mix={dataMenuContent}>
            {dataItems.map((entry) => {
              if (entry.type === "checkbox") {
                const option = dataMenu.checkboxItem(entry.value)
                const indicator = option.indicator()
                return (
                  <div key={entry.value} class="item" mix={option}>
                    {indicator.present ? (
                      <span class="indicator" mix={indicator}>
                        ✓
                      </span>
                    ) : null}
                    {entry.label}
                  </div>
                )
              }
              if (entry.type !== "radio-group") {
                return null
              }
              const group = dataMenu.radioGroup({ name: entry.name })
              return (
                <div key={entry.name} mix={group}>
                  {entry.items.map((radio) => {
                    const option = group.radioItem({
                      value: radio.value,
                    })
                    const indicator = option.indicator()
                    return (
                      <div key={radio.value} class="item" mix={option}>
                        {indicator.present ? (
                          <span class="indicator" mix={indicator}>
                            •
                          </span>
                        ) : null}
                        {radio.label}
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
        ) : null}

        <button mix={viewMenu.trigger()}>View</button>
        {viewMenuContent.present ? (
          <div class="popup" mix={viewMenuContent}>
            {["ruler", "guides"].map((value) => {
              const option = viewMenu.checkboxItem(value)
              const indicator = option.indicator()
              return (
                <div key={value} class={count(value)} mix={option}>
                  {indicator.present ? (
                    <span class="indicator" mix={indicator}>
                      ✓
                    </span>
                  ) : null}
                  {value === "ruler" ? "Ruler" : "Guides"}
                </div>
              )
            })}
          </div>
        ) : null}

        <div class="tabs" mix={tabs.root()}>
          <div
            class="tablist scrolling"
            aria-label="Sections"
            mix={tabs.list()}
          >
            {alignmentFixture.sections.map((section) => (
              <button
                key={section}
                class="tab"
                mix={tabs.tab(section.toLowerCase())}
              >
                {section}
              </button>
            ))}
          </div>
          {alignmentFixture.sections.map((section) => (
            <div
              key={section}
              class="panel"
              mix={tabs.panel(section.toLowerCase())}
            >
              {`The ${section} section`}
            </div>
          ))}
        </div>
        <button
          mix={on("click", () => {
            sections.select("hotel")
          })}
        >
          Show the last section
        </button>

        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output aria-label="Last result">{result}</output>
        <output aria-label="Last complete">{complete}</output>
        <output aria-label="Last change">{change}</output>
        <output aria-label="Tab changes">{tabChanges}</output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
