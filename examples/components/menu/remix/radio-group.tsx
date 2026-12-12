import { type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"

import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)

  const menu = createMenu(handle, { onPresent: () => handle.update() })

  return () => (
    <>
      <button mix={menu.mix.trigger()}>Panel</button>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div
            mix={menu.mix.radioGroup({
              id: "position",
              defaultValue: "bottom",
              name: "position",
              onValueChange: (value) => log(`Panel at the ${value}`),
            })}
          >
            <div
              mix={menu.mix.groupLabel({ id: "position", group: "position" })}
            >
              Position
            </div>
            {["Top", "Bottom", "Right"].map((option) => {
              const value = option.toLowerCase()
              return (
                <div
                  key={value}
                  mix={menu.mix.radioItem(value, { group: "position" })}
                >
                  {menu.itemIndicator({
                    id: value,
                    item: "radio-item",
                    itemKey: value,
                    group: "position",
                  }).present && (
                    <span
                      mix={menu.mix.itemIndicator({
                        id: value,
                        item: "radio-item",
                        itemKey: value,
                        group: "position",
                      })}
                    ></span>
                  )}
                  {option}
                </div>
              )
            })}
          </div>
          <div mix={menu.mix.separator()} />
          <div
            mix={menu.mix.radioGroup({
              id: "density",
              name: "density",
              defaultValue: "comfortable",
              onValueChange: (value) => log(`${value} density`),
            })}
          >
            <div mix={menu.mix.groupLabel({ id: "density", group: "density" })}>
              Density
            </div>
            {["Compact", "Comfortable"].map((option) => {
              const value = option.toLowerCase()
              return (
                <div
                  key={value}
                  mix={menu.mix.radioItem(value, { group: "density" })}
                >
                  {menu.itemIndicator({
                    id: value,
                    item: "radio-item",
                    itemKey: value,
                    group: "density",
                  }).present && (
                    <span
                      mix={menu.mix.itemIndicator({
                        id: value,
                        item: "radio-item",
                        itemKey: value,
                        group: "density",
                      })}
                    ></span>
                  )}
                  {option}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
