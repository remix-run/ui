import { on, type Handle } from "@remix-run/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronsUpDown, ZoomIn, ZoomOut } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"
function Example(handle: Handle) {
  const log = useLog(handle)
  const toolbar = createToolbar(handle)
  const zooms = ["50%", "75%", "100%", "150%", "200%"]
  let zoom = "100%"
  function change(value: string) {
    zoom = value
    select.instance.setOptions({ ...options(), id: select.instance.id })
    log(`Zoom ${value}`)
    handle.update()
  }
  const options = () => ({
    value: zoom,
    items: zooms,
    onValueChange(value: unknown) {
      if (typeof value === "string") {
        change(value)
      }
    },
  })
  const select = createSelect(handle, {
    ...options(),
    onChange: () => handle.update(),
  })
  const index = () => zooms.indexOf(zoom)
  return () => (
    <div aria-label="View" mix={toolbar.mix.root()}>
      <button
        aria-label="Zoom out"
        mix={[
          toolbar.mix.button({ disabled: index() === 0 }),
          on("click", () => change(zooms[index() - 1])),
        ]}
      >
        <Icon icon={ZoomOut} />
      </button>
      <button
        aria-label="Zoom"
        mix={[toolbar.mix.button(), select.mix.trigger()]}
      >
        <span mix={select.mix.value()}>{select.value.label}</span>{" "}
        <Icon icon={ChevronsUpDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {zooms.map((value) => (
            <div key={value} mix={select.mix.item({ value })}>
              {value}
              {select.itemIndicator({ id: value, item: value }).present && (
                <span
                  mix={select.mix.itemIndicator({ id: value, item: value })}
                >
                  <Icon icon={Check} />
                </span>
              )}
            </div>
          ))}
        </div>
      )}
      <button
        aria-label="Zoom in"
        mix={[
          toolbar.mix.button({ disabled: index() === zooms.length - 1 }),
          on("click", () => change(zooms[index() + 1])),
        ]}
      >
        <Icon icon={ZoomIn} />
      </button>
    </div>
  )
}

export { Example }
