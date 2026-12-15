import { on, type Handle } from "remix/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronsUpDown, ZoomIn, ZoomOut } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"
function Example(handle: Handle) {
  const log = getLog(handle)
  const toolbar = createToolbar(handle)
  const zooms = ["50%", "75%", "100%", "150%", "200%"]
  let zoom = "100%"
  function change(value: string) {
    zoom = value
    log(`Zoom ${value}`)
    handle.update()
  }

  const select = createSelect(handle, {
    value: zoom,
    items: zooms,
    onValueChange(value) {
      if (value !== null) {
        change(value)
      }
    },
  })
  const index = () => zooms.indexOf(zoom)
  return () => {
    select.setOptions({ value: zoom })
    const selectValue = select.value()
    return (
      <div aria-label="View" mix={toolbar}>
        <toolbar.Context>
          <button
            aria-label="Zoom out"
            mix={[
              toolbar.button({ disabled: index() === 0 }),
              on("click", () => change(zooms[index() - 1])),
            ]}
          >
            <Icon icon={ZoomOut} />
          </button>
          <button aria-label="Zoom" mix={select.trigger()}>
            <span mix={selectValue}>{selectValue.state.label}</span>{" "}
            <Icon icon={ChevronsUpDown} />
          </button>
          <div mix={select.content()}>
            {zooms.map((value) => {
              const option = select.item({ value })
              return (
                <div key={value} mix={option}>
                  {value}
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
          <button
            aria-label="Zoom in"
            mix={[
              toolbar.button({ disabled: index() === zooms.length - 1 }),
              on("click", () => change(zooms[index() + 1])),
            ]}
          >
            <Icon icon={ZoomIn} />
          </button>
        </toolbar.Context>
      </div>
    )
  }
}

export { Example }
