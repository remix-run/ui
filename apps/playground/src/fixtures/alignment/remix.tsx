import { createRoot, on, type Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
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
    onChange: () => handle.update(),
  })

  const canvasMenu = createMenu(handle, {
    onPresent: () => handle.update(),
    onAction: (value) => {
      action = value
      handle.update()
    },
  })

  const dataMenu = createMenu(handle, {
    items: dataItems,
    onChange: () => handle.update(),
    onCheckedChange: (checked, info) => {
      change = `checked:${info.value}:${checked}`
      handle.update()
    },
    onValueChange: (value, info) => {
      change = `value:${info.group}:${value}`
      handle.update()
    },
  })

  const viewMenu = createMenu(handle, {
    onChange: () => handle.update(),
  })

  const tabs = createTabs(handle, {
    controller: sections,
    hiddenUntilFound: true,
    onValueChange: () => {
      tabChanges += 1
      handle.update()
    },
  })

  return () => {
    const rowContentProps = keepMounted ? { keepMounted: true } : undefined
    const rowContent = rows.content(rowContentProps)
    const detailsContent = detailsPopover.content

    return (
      <div class="fixture">
        <button>Before</button>

        <ul class="rows">
          {alignmentFixture.rows.map((row) => (
            <li key={row}>
              Row {row}
              <button
                aria-label={`Actions for ${row}`}
                mix={rows.mix.trigger({ payload: row })}
              >
                …
              </button>
            </li>
          ))}
        </ul>
        {rowContent.present ? (
          <div class="popup" mix={rows.mix.content(rowContentProps)}>
            <div class="payload">{`Row ${rowContent.payload}`}</div>
            {alignmentFixture.rowActions.map((item) => (
              <div
                key={item.value}
                class="item"
                mix={rows.mix.item(item.value, {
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
          <div class="popup" mix={detailsPopover.mix.content()}>
            <form method="dialog">
              <h2 class="title" mix={detailsPopover.mix.title()}>
                Details
              </h2>
              <p class="payload">{`Details for ${detailsContent.payload}`}</p>
              <button value="save">Save</button>
              <button value="cancel">Cancel</button>
            </form>
          </div>
        ) : null}
        <button mix={on("click", () => showDetails("button"))}>
          Show details
        </button>

        <div class="canvas" mix={canvasMenu.mix.contextTrigger()}>
          Canvas
        </div>
        {canvasMenu.open ? (
          <div class="popup" mix={canvasMenu.mix.content()}>
            {alignmentFixture.canvasActions.map((item) => (
              <div
                key={item.value}
                class="item"
                mix={canvasMenu.mix.item(item.value)}
              >
                {item.label}
              </div>
            ))}
          </div>
        ) : null}

        <button mix={dataMenu.mix.trigger()}>Data</button>
        {dataMenu.open ? (
          <div class="popup" mix={dataMenu.mix.content()}>
            {dataItems.map((entry) =>
              entry.type === "checkbox" ? (
                <div
                  key={entry.value}
                  class="item"
                  mix={dataMenu.mix.checkboxItem(entry.value)}
                >
                  {dataMenu.itemIndicator({
                    item: "checkbox-item",
                    itemKey: entry.value,
                  }).present ? (
                    <span
                      class="indicator"
                      mix={dataMenu.mix.itemIndicator({
                        item: "checkbox-item",
                        itemKey: entry.value,
                      })}
                    >
                      ✓
                    </span>
                  ) : null}
                  {entry.label}
                </div>
              ) : entry.type === "radio-group" ? (
                <div
                  key={entry.name}
                  mix={dataMenu.mix.radioGroup({
                    id: entry.name,
                    name: entry.name,
                  })}
                >
                  {entry.items.map((radio) => (
                    <div
                      key={radio.value}
                      class="item"
                      mix={dataMenu.mix.radioItem(radio.value, {
                        group: entry.name,
                      })}
                    >
                      {dataMenu.itemIndicator({
                        item: "radio-item",
                        itemKey: radio.value,
                        group: entry.name,
                      }).present ? (
                        <span
                          class="indicator"
                          mix={dataMenu.mix.itemIndicator({
                            item: "radio-item",
                            itemKey: radio.value,
                            group: entry.name,
                          })}
                        >
                          •
                        </span>
                      ) : null}
                      {radio.label}
                    </div>
                  ))}
                </div>
              ) : null
            )}
          </div>
        ) : null}

        <button mix={viewMenu.mix.trigger()}>View</button>
        {viewMenu.open ? (
          <div class="popup" mix={viewMenu.mix.content()}>
            {["ruler", "guides"].map((value) => (
              <div
                key={value}
                class={count(value)}
                mix={viewMenu.mix.checkboxItem(value)}
              >
                {viewMenu.itemIndicator({
                  item: "checkbox-item",
                  itemKey: value,
                }).present ? (
                  <span
                    class="indicator"
                    mix={viewMenu.mix.itemIndicator({
                      item: "checkbox-item",
                      itemKey: value,
                    })}
                  >
                    ✓
                  </span>
                ) : null}
                {value === "ruler" ? "Ruler" : "Guides"}
              </div>
            ))}
          </div>
        ) : null}

        <div class="tabs" mix={tabs.mix.root()}>
          <div
            class="tablist scrolling"
            aria-label="Sections"
            mix={tabs.mix.list()}
          >
            {alignmentFixture.sections.map((section) => (
              <button
                key={section}
                class="tab"
                mix={tabs.mix.tab(section.toLowerCase())}
              >
                {section}
              </button>
            ))}
          </div>
          {alignmentFixture.sections.map((section) => (
            <div
              key={section}
              class="panel"
              mix={tabs.mix.panel(section.toLowerCase())}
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
