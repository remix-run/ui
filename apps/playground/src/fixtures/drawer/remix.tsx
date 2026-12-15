import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle } from "remix/component"
import { createDrawer, createDrawerController } from "@ui-sdk/remix/drawer"
import {
  drawerFixture,
  drawerOptions,
  drawerParts,
  exposeDrawerFixture,
  recordDrawer,
} from "tests/fixtures/drawer.ts"

function Fixture(handle: Handle) {
  const options = drawerOptions()
  const controller = createDrawerController()
  const nestedController = createDrawerController()
  const parts = drawerParts()

  handle.queueTask(() => {
    if (!handle.signal.aborted) {
      exposeDrawerFixture(controller)
    }
  })

  let action = ""
  let more = false
  let open = false

  const drawer = createDrawer(handle, {
    controller,
    ...options,
    ...(parts.controlled && { open }),
    onOpenChange: (next, details) => {
      if (parts.controlled) {
        open = next
        handle.update()
      }
      recordDrawer(`drawer:${next}:${details.reason}`)
    },
    onSnapPointChange: (snapPoint, details) =>
      recordDrawer(`${snapPoint}:${details.reason}`),
    onDismissAttempt: (details) => recordDrawer(`attempt:${details.reason}`),
  })

  const nested = parts.nested
    ? createDrawer(handle, {
        controller: nestedController,
        onOpenChange: (next, details) =>
          recordDrawer(`nested:${next}:${details.reason}`),
      })
    : undefined

  return () => {
    if (parts.controlled) {
      drawer.setOptions({ open })
    }
    const nestedContentPart = nested?.content()
    const drawerContent = drawer.content()
    const renderContent = () => {
      const nestedBackdrop = nested?.backdrop()
      const sheet = (
        <div class="drawer" mix={drawerContent}>
          <button
            class="handle"
            aria-label={drawerFixture.handle}
            mix={drawer.handle()}
          />
          <h2 class="title" mix={drawer.title()}>
            {drawerFixture.title}
          </h2>
          <p class="description" mix={drawer.description()}>
            {drawerFixture.description}
          </p>
          {parts.field ? (
            <label class="field">
              {drawerFixture.field}
              <input autofocus={parts.autofocus || undefined} />
            </label>
          ) : null}
          {parts.scroll ? (
            <ul
              class="scroll"
              aria-label={drawerFixture.scroll.label}
              tabindex={0}
            >
              {drawerFixture.scroll.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {parts.grow ? (
            <>
              <button
                mix={on("click", () => {
                  more = true
                  handle.update()
                })}
              >
                {drawerFixture.grow.button}
              </button>
              {more ? <p class="more">{drawerFixture.grow.text}</p> : null}
            </>
          ) : null}
          <div class="actions">
            <button
              mix={on("click", () => {
                action = "submit"
                handle.update()
              })}
            >
              {drawerFixture.action}
            </button>
            <button mix={drawer.close()}>{drawerFixture.close}</button>
          </div>
          {nested ? (
            <drawer.Context>
              {parts.nestedTrigger ? (
                <button mix={nested.trigger()}>
                  {drawerFixture.nested.trigger}
                </button>
              ) : (
                <button
                  mix={on("click", () => {
                    nestedController.open()
                  })}
                >
                  {drawerFixture.nested.trigger}
                </button>
              )}
              {parts.backdrop && nestedBackdrop?.present
                ? placePopup(
                    options.container,
                    <div class="drawer-backdrop" mix={nestedBackdrop} />
                  )
                : null}
              {nestedContentPart?.present
                ? (() => {
                    const inner = (
                      <div class="drawer" mix={nestedContentPart}>
                        <h2 class="title" mix={nested.title()}>
                          {drawerFixture.nested.title}
                        </h2>
                        <button mix={nested.close()}>
                          {drawerFixture.nested.close}
                        </button>
                      </div>
                    )
                    const nestedViewport = nested.viewport()
                    return placePopup(
                      options.container,
                      nestedViewport.present ? (
                        <div mix={nestedViewport}>{inner}</div>
                      ) : (
                        inner
                      )
                    )
                  })()
                : null}
            </drawer.Context>
          ) : null}
        </div>
      )
      const drawerViewport = drawer.viewport()
      return drawerViewport.present ? (
        <div mix={drawerViewport}>{sheet}</div>
      ) : (
        sheet
      )
    }

    const shortcut = drawer.shortcut({ shortcut: drawerFixture.shortcut.keys })
    const drawerBackdrop = drawer.backdrop()
    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={drawer.trigger()}>{drawerFixture.trigger}</button>
        {parts.backdrop && drawerBackdrop.present
          ? placePopup(
              options.container,
              <div class="drawer-backdrop" mix={drawerBackdrop} />
            )
          : null}
        {drawerContent.present
          ? placePopup(options.container, renderContent())
          : null}
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <button
          mix={on("click", () => {
            controller.open()
          })}
        >
          {drawerFixture.controller}
        </button>
        <button
          mix={on("click", () => {
            action = "page"
            handle.update()
          })}
        >
          {drawerFixture.page}
        </button>
        {parts.controlled ? (
          <button
            mix={on("click", () => {
              open = true
              handle.update()
            })}
          >
            {drawerFixture.state}
          </button>
        ) : null}
        {parts.shortcut ? (
          <button
            mix={drawer.trigger({ shortcut: drawerFixture.shortcut.keys })}
          >
            {drawerFixture.shortcut.trigger}{" "}
            <span mix={shortcut}>{shortcut.state.text}</span>
          </button>
        ) : null}
        {parts.outlet ? (
          <div
            class="outlet"
            role="region"
            aria-label={drawerFixture.outlet.label}
            mix={drawer.outlet({
              keyframes: drawerFixture.outlet.keyframes,
            })}
          />
        ) : null}
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
