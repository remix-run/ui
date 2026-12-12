import { createRoot, type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { onItemsChange } from "tests/fixtures/items.ts"
import { changedMenuGroups, menuGroups } from "tests/fixtures/menu-groups.ts"

function Fixture(handle: Handle) {
  let groups = menuGroups
  const stop = onItemsChange(changedMenuGroups, (next) => {
    groups = next
    handle.update()
  })
  handle.signal.addEventListener("abort", stop)

  const menu = createMenu(handle, {
    onPresent: () => handle.update(),
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <button mix={menu.mix.trigger()}>Actions</button>
      {menu.open ? (
        <div class="popup" mix={menu.mix.content()}>
          {groups.map((group) => (
            <div key={group.label} mix={menu.mix.group({ id: group.label })}>
              <div
                class="label"
                mix={menu.mix.groupLabel({
                  id: group.label,
                  group: group.label,
                })}
              >
                {group.label}
              </div>
              {group.items.map((item) => (
                <div
                  key={item.value}
                  class="item"
                  mix={menu.mix.item(item.value)}
                >
                  {item.label}
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
