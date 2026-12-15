import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { createPopover, createPopoverController } from "@ui-sdk/remix/popover"
import {
  nestedPopoverOptions,
  popoverContentOptions,
  popoverFixture,
  popoverOptions,
  popoverParts,
} from "tests/fixtures/popover.ts"

const controller = createPopoverController()
const nestedController = createPopoverController()

function Fixture(handle: Handle) {
  const nestedOptions = nestedPopoverOptions()
  const parts = popoverParts()
  let action = ""
  let triggerShown = true
  const options = popoverOptions()
  const contentOpts = { sideOffset: 8, ...popoverContentOptions() }

  const popover = createPopover(handle, {
    controller,
    ...options,
  })

  const nestedMenu = createMenu(handle, {
    container: options.container,
    onAction(value) {
      action = value
      handle.update()
    },
  })

  const nested = createPopover(handle, {
    controller: nestedController,
    ...nestedOptions,
  })

  return () => {
    const nestedMenuContent = nestedMenu.content()
    const nestedContentPart = nested.content()
    const popoverContent = popover.content(contentOpts)
    return (
      <div class="fixture">
        <button>Before</button>
        {triggerShown && (
          <button
            mix={popover.trigger({
              shortcut: parts.shortcut
                ? popoverFixture.shortcut.trigger
                : undefined,
            })}
          >
            {popoverFixture.trigger}
            {parts.shortcut && <kbd mix={popover.shortcut()} />}
          </button>
        )}
        {popoverContent.present
          ? (() => {
              const popoverShortcut = popover.shortcut({
                shortcut: popoverFixture.shortcut.save,
              })
              const popoverArrow = popover.arrow()
              const content = (
                <div class="popup" mix={popoverContent}>
                  {popoverArrow.present ? (
                    <div class="arrow" mix={popoverArrow} />
                  ) : null}
                  {parts.title && (
                    <h2 class="title" mix={popover.title()}>
                      {popoverFixture.title}
                    </h2>
                  )}
                  <p class="description" mix={popover.description()}>
                    {popoverFixture.description}
                  </p>
                  <label class="field">
                    {popoverFixture.field}
                    <input
                      defaultValue={popoverFixture.defaultValue}
                      autoFocus={parts.autoFocus}
                    />
                  </label>
                  <div class="actions">
                    <button
                      mix={on("click", () => {
                        action = "save"
                        handle.update()
                      })}
                    >
                      {popoverFixture.action}
                      {parts.shortcut && (
                        <kbd mix={popoverShortcut}>
                          {popoverShortcut.state.text}
                        </kbd>
                      )}
                    </button>
                    <button mix={popover.close()}>
                      {popoverFixture.close}
                    </button>
                    {parts.removable && (
                      <button
                        mix={on("click", () => {
                          triggerShown = false
                          handle.update()
                        })}
                      >
                        {popoverFixture.remove}
                      </button>
                    )}
                  </div>
                  {parts.menu && (
                    <>
                      <button mix={nestedMenu.trigger()}>
                        {popoverFixture.menu.trigger}
                      </button>
                      {nestedMenuContent.present
                        ? placePopup(
                            options.container,
                            <div class="popup" mix={nestedMenuContent}>
                              {popoverFixture.menu.items.map((item) => (
                                <div
                                  key={item.value}
                                  class="item"
                                  mix={nestedMenu.item(item.value)}
                                >
                                  {item.label}
                                </div>
                              ))}
                            </div>
                          )
                        : null}
                    </>
                  )}
                  {parts.nested && (
                    <popover.Context>
                      {parts.nestedTrigger ? (
                        <button mix={nested.trigger()}>
                          {popoverFixture.nested.trigger}
                        </button>
                      ) : (
                        <button
                          mix={on("click", async () => {
                            await nestedController.open()
                          })}
                        >
                          {popoverFixture.nested.trigger}
                        </button>
                      )}
                      {nestedContentPart.present
                        ? (() => {
                            const nestedContent = (
                              <div class="popup" mix={nestedContentPart}>
                                <h2 class="title" mix={nested.title()}>
                                  {popoverFixture.nested.title}
                                </h2>
                                <button
                                  mix={on("click", () => {
                                    action = "archive"
                                    handle.update()
                                  })}
                                >
                                  {popoverFixture.nested.action}
                                </button>
                              </div>
                            )
                            const nestedViewport = nested.viewport()
                            return placePopup(
                              nestedOptions.container ?? options.container,
                              nestedViewport.present ? (
                                <div key="viewport" mix={nestedViewport}>
                                  {nestedContent}
                                </div>
                              ) : (
                                nestedContent
                              )
                            )
                          })()
                        : null}
                    </popover.Context>
                  )}
                </div>
              )
              if (contentOpts.inline) {
                return content
              }
              const popoverViewport = popover.viewport()
              return placePopup(
                options.container,
                popoverViewport.present ? (
                  <div key="viewport" mix={popoverViewport}>
                    {content}
                  </div>
                ) : (
                  content
                )
              )
            })()
          : null}
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <button
          mix={on("click", async () => {
            await controller.open()
          })}
        >
          Open with controller
        </button>
        {parts.shortcut && (
          <button
            mix={popover.trigger({
              shortcut: popoverFixture.shortcut.remote.keys,
            })}
          >
            {popoverFixture.shortcut.remote.trigger}
            <kbd mix={popover.shortcut()} />
          </button>
        )}
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
