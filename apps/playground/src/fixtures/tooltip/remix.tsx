import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createTooltip, createTooltipController } from "@ui-sdk/remix/tooltip"
import {
  tooltipContentOptions,
  tooltipFixture,
  tooltipOptions,
  tooltipParts,
} from "tests/fixtures/tooltip.ts"

const controller = createTooltipController()

function Fixture(handle: Handle) {
  const parts = tooltipParts()
  let action = ""
  const options = tooltipOptions()
  const contentOpts = tooltipContentOptions()
  const { save, toolbar, profile, info, publish, iconPopover, nested } =
    tooltipFixture

  const saveTip = createTooltip(handle, {
    ...options,
    controller,
    defaultOpen: parts.open,
    shortcut: save.shortcut,
  })
  const toolbarTips = toolbar.map(() => createTooltip(handle, options))
  const profilePop = createPopover(handle, {
    container: options.container,
  })
  const profileTip = createTooltip(handle, options)
  const profileHelpTip = createTooltip(handle, options)
  const infoTip = createTooltip(handle, { ...options, toggleable: true })
  const publishTip = createTooltip(handle, options)
  const iconPop1 = createPopover(handle, {
    container: options.container,
  })
  const iconTip = createTooltip(handle, options)
  const iconPop2 = createPopover(handle, {
    container: options.container,
  })
  const nestedOuterTip = createTooltip(handle, options)
  const nestedInnerTip = createTooltip(handle, options)

  return () => {
    const profilePopContent = profilePop.content({ sideOffset: 8 })
    const iconPop1Content = iconPop1.content()
    const iconPop2Content = iconPop2.content()
    return (
      <div class="fixture tooltip-page">
        <button>Before</button>
        <button
          disabled={parts.nativeDisabled}
          mix={[
            saveTip.trigger(),
            on("click", () => {
              action = "save"
              handle.update()
            }),
          ]}
        >
          {save.trigger}
        </button>
        {placePopup(
          options.container,
          <div class="tooltip" mix={saveTip.content(contentOpts)}>
            <div class="arrow" mix={saveTip.arrow()} />
            {save.content}
            <kbd mix={saveTip.shortcut()} />
          </div>
        )}

        <div class="toolbar" role="group" aria-label="Formatting">
          {toolbar.map((item, i) => (
            <>
              <button key={item.content} mix={toolbarTips[i].trigger()}>
                <span aria-hidden="true">{item.icon}</span>
              </button>
              {placePopup(
                options.container,
                <div class="tooltip" mix={toolbarTips[i].content()}>
                  {item.content}
                </div>
              )}
            </>
          ))}
        </div>

        <button mix={[profileTip.trigger(), profilePop.trigger()]}>
          {profile.trigger}
        </button>
        {placePopup(
          options.container,
          <div class="tooltip" mix={profileTip.content()}>
            {profile.content}
          </div>
        )}
        {profilePopContent.present
          ? placePopup(
              options.container,
              <div class="popup" mix={profilePopContent}>
                <h2 class="title" mix={profilePop.title()}>
                  {profile.popover}
                </h2>
                <div class="actions">
                  <button mix={profileHelpTip.trigger()}>
                    {profile.help.trigger}
                  </button>
                  {placePopup(
                    options.container,
                    <div class="tooltip" mix={profileHelpTip.content()}>
                      {profile.help.content}
                    </div>
                  )}
                  <button mix={profilePop.close()}>{profile.close}</button>
                </div>
              </div>
            )
          : null}

        <button aria-label={info.trigger} mix={infoTip.trigger()}>
          <span aria-hidden="true">i</span>
        </button>
        {placePopup(
          options.container,
          <div class="tooltip" mix={infoTip.content()}>
            {info.content}
          </div>
        )}

        {parts.disabled && (
          <>
            <button
              aria-disabled="true"
              mix={[
                publishTip.trigger(),
                on("click", (event) => {
                  if (
                    (event.currentTarget as HTMLElement).getAttribute(
                      "aria-disabled"
                    ) !== "true"
                  ) {
                    action = publish.action
                    handle.update()
                  }
                }),
              ]}
            >
              {publish.trigger}
            </button>
            {placePopup(
              options.container,
              <div class="tooltip" mix={publishTip.content()}>
                {publish.content}
              </div>
            )}
          </>
        )}

        {parts.iconPopover && (
          <>
            <button mix={[iconTip.trigger(), iconPop1.trigger()]}>
              <span aria-hidden="true">{iconPopover.icon}</span>
            </button>
            {placePopup(
              options.container,
              <div class="tooltip" mix={iconTip.content()}>
                {iconPopover.content}
              </div>
            )}
            {iconPop1Content.present
              ? placePopup(
                  options.container,
                  <div class="popup" mix={iconPop1Content}>
                    {iconPopover.popover}
                  </div>
                )
              : null}
            <button mix={iconPop2.trigger()}>
              <span aria-hidden="true">{iconPopover.unnamed}</span>
            </button>
            {iconPop2Content.present
              ? placePopup(
                  options.container,
                  <div class="popup" mix={iconPop2Content}>
                    {iconPopover.popover}
                  </div>
                )
              : null}
          </>
        )}

        {parts.nested && (
          <>
            <span class="row" tabIndex={0} mix={nestedOuterTip.trigger()}>
              {nested.trigger}{" "}
              <button mix={nestedInnerTip.trigger()}>
                {nested.action.trigger}
              </button>
              {placePopup(
                options.container,
                <div class="tooltip" mix={nestedInnerTip.content()}>
                  {nested.action.content}
                </div>
              )}
            </span>
            {placePopup(
              options.container,
              <div class="tooltip" mix={nestedOuterTip.content()}>
                {nested.content}
              </div>
            )}
          </>
        )}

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
          <button mix={saveTip.trigger()}>
            {tooltipFixture.shortcut.trigger} <kbd mix={saveTip.shortcut()} />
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
