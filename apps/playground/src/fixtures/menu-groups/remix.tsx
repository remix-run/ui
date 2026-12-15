import { createRoot, type Handle } from "remix/component"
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

  const menu = createMenu(handle)

  return () => {
    const menuContent = menu.content()
    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={menu.trigger()}>Actions</button>
        {menuContent.present ? (
          <div class="popup" mix={menuContent}>
            {groups.map((group) => {
              const section = menu.group({ id: group.label })
              return (
                <div key={group.label} mix={section}>
                  <div class="label" mix={section.label()}>
                    {group.label}
                  </div>
                  {group.items.map((item) => (
                    <div
                      key={item.value}
                      class="item"
                      mix={menu.item(item.value)}
                    >
                      {item.label}
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        ) : null}
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
