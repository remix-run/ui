import { popupParent } from "@ui-sdk/remix/overlays"
import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle } from "@remix-run/component"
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
  let syncing = false

  const mainOptions = () => ({
    controller,
    ...options,
    ...(parts.controlled && { open }),
    onOpenChange: (next: boolean, details: { reason: string }) => {
      if (parts.controlled) {
        open = next
        handle.update()
      }
      recordDrawer(`drawer:${next}:${details.reason}`)
    },
    onSnapPointChange: (
      snapPoint: number | string,
      details: { reason: string }
    ) => recordDrawer(`${snapPoint}:${details.reason}`),
    onDismissAttempt: (details: { reason: string }) =>
      recordDrawer(`attempt:${details.reason}`),
  })

  const drawer = createDrawer(handle, {
    ...mainOptions(),
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })

  const nested = parts.nested
    ? createDrawer(handle, {
        controller: nestedController,
        onOpenChange: (next, details) =>
          recordDrawer(`nested:${next}:${details.reason}`),
        onPresent: () => handle.update(),
      })
    : undefined

  return () => {
    if (parts.controlled) {
      syncing = true
      try {
        drawer.instance.setOptions({ ...mainOptions(), id: drawer.instance.id })
      } finally {
        syncing = false
      }
    }

    const renderContent = () => {
      const sheet = (
        <div class="drawer" mix={drawer.mix.content()}>
          <button
            class="handle"
            aria-label={drawerFixture.handle}
            mix={drawer.mix.handle()}
          />
          <h2 class="title" mix={drawer.mix.title()}>
            {drawerFixture.title}
          </h2>
          <p class="description" mix={drawer.mix.description()}>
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
            <button mix={drawer.mix.close()}>{drawerFixture.close}</button>
          </div>
          {nested ? (
            <>
              {parts.nestedTrigger ? (
                <button mix={nested.mix.trigger()}>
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
              {parts.backdrop && nested.backdrop.present
                ? placePopup(
                    options.container,
                    <div class="drawer-backdrop" mix={nested.mix.backdrop()} />
                  )
                : null}
              {nested.open
                ? (() => {
                    const inner = (
                      <div
                        class="drawer"
                        mix={[popupParent(drawer), nested.mix.content()]}
                      >
                        <h2 class="title" mix={nested.mix.title()}>
                          {drawerFixture.nested.title}
                        </h2>
                        <button mix={nested.mix.close()}>
                          {drawerFixture.nested.close}
                        </button>
                      </div>
                    )
                    return placePopup(
                      options.container,
                      nested.viewport.present ? (
                        <div mix={nested.mix.viewport()}>{inner}</div>
                      ) : (
                        inner
                      )
                    )
                  })()
                : null}
            </>
          ) : null}
        </div>
      )
      return drawer.viewport.present ? (
        <div mix={drawer.mix.viewport()}>{sheet}</div>
      ) : (
        sheet
      )
    }

    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={drawer.mix.trigger()}>{drawerFixture.trigger}</button>
        {parts.backdrop && drawer.backdrop.present
          ? placePopup(
              options.container,
              <div class="drawer-backdrop" mix={drawer.mix.backdrop()} />
            )
          : null}
        {drawer.open ? placePopup(options.container, renderContent()) : null}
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
            mix={drawer.mix.trigger({ shortcut: drawerFixture.shortcut.keys })}
          >
            {drawerFixture.shortcut.trigger}{" "}
            <span
              mix={drawer.mix.shortcut({
                shortcut: drawerFixture.shortcut.keys,
              })}
            >
              {drawer.shortcut({ shortcut: drawerFixture.shortcut.keys }).text}
            </span>
          </button>
        ) : null}
        {parts.outlet ? (
          <div
            class="outlet"
            role="region"
            aria-label={drawerFixture.outlet.label}
            mix={drawer.mix.outlet({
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
