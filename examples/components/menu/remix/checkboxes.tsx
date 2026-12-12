import { type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"

import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)

  const menu = createMenu(handle, {
    onCheckedChange: (checked, details) =>
      log(`${details.value} ${checked ? "on" : "off"}`),
    onPresent: () => handle.update(),
  })

  return () => (
    <>
      <button mix={menu.mix.trigger()}>View</button>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div mix={menu.mix.group({ id: "appearance" })}>
            <div
              mix={menu.mix.groupLabel({
                id: "appearance",
                group: "appearance",
              })}
            >
              Appearance
            </div>
            <div
              mix={menu.mix.checkboxItem("status-bar", {
                defaultChecked: true,
              })}
            >
              {menu.itemIndicator({
                id: "status-bar",
                item: "checkbox-item",
                itemKey: "status-bar",
                keepMounted: true,
              }).present && (
                <span
                  mix={menu.mix.itemIndicator({
                    id: "status-bar",
                    item: "checkbox-item",
                    itemKey: "status-bar",
                    keepMounted: true,
                  })}
                >
                  <Icon icon={Check} />
                </span>
              )}
              Status bar
            </div>
            <div mix={menu.mix.checkboxItem("minimap")}>
              {menu.itemIndicator({
                id: "minimap",
                item: "checkbox-item",
                itemKey: "minimap",
                keepMounted: true,
              }).present && (
                <span
                  mix={menu.mix.itemIndicator({
                    id: "minimap",
                    item: "checkbox-item",
                    itemKey: "minimap",
                    keepMounted: true,
                  })}
                >
                  <Icon icon={Check} />
                </span>
              )}
              Minimap
            </div>
          </div>
          <div mix={menu.mix.separator()} />
          <div
            mix={menu.mix.checkboxItem("line-numbers", {
              defaultChecked: true,
            })}
          >
            {menu.itemIndicator({
              id: "line-numbers",
              item: "checkbox-item",
              itemKey: "line-numbers",
              keepMounted: true,
            }).present && (
              <span
                mix={menu.mix.itemIndicator({
                  id: "line-numbers",
                  item: "checkbox-item",
                  itemKey: "line-numbers",
                  keepMounted: true,
                })}
              >
                <Icon icon={Check} />
              </span>
            )}
            Line numbers
          </div>
          <div mix={menu.mix.checkboxItem("word-wrap")}>
            {menu.itemIndicator({
              id: "word-wrap",
              item: "checkbox-item",
              itemKey: "word-wrap",
              keepMounted: true,
            }).present && (
              <span
                mix={menu.mix.itemIndicator({
                  id: "word-wrap",
                  item: "checkbox-item",
                  itemKey: "word-wrap",
                  keepMounted: true,
                })}
              >
                <Icon icon={Check} />
              </span>
            )}
            Word wrap
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
