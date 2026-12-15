import { type Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"

import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)

  const menu = createMenu(handle)

  return () => {
    const position = menu.radioGroup({
      defaultValue: "bottom",
      name: "position",
      onValueChange: (value) => log(`Panel at the ${value}`),
    })
    const density = menu.radioGroup({
      name: "density",
      defaultValue: "comfortable",
      onValueChange: (value) => log(`${value} density`),
    })
    return (
      <>
        <button mix={menu.trigger()}>Panel</button>
        <div mix={menu.content()}>
          <div mix={position}>
            <div mix={position.label()}>Position</div>
            {["Top", "Bottom", "Right"].map((option) => {
              const value = option.toLowerCase()
              const choice = position.radioItem({ value })
              return (
                <div key={value} mix={choice}>
                  <span mix={choice.indicator()} />
                  {option}
                </div>
              )
            })}
          </div>
          <div mix={menu.separator()} />
          <div mix={density}>
            <div mix={density.label()}>Density</div>
            {["Compact", "Comfortable"].map((option) => {
              const value = option.toLowerCase()
              const choice = density.radioItem({ value })
              return (
                <div key={value} mix={choice}>
                  <span mix={choice.indicator()} />
                  {option}
                </div>
              )
            })}
          </div>
        </div>
      </>
    )
  }
}

export { Example }
