import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle } from "@remix-run/component"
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
  const toolbarTips = toolbar.map(() => createTooltip(handle, { ...options }))
  const profilePop = createPopover(handle, {
    container: options.container,
    onPresent: () => handle.update(),
  })
  const profileTip = createTooltip(handle, { ...options })
  const profileHelpTip = createTooltip(handle, { ...options })
  const infoTip = createTooltip(handle, { ...options, toggleable: true })
  const publishTip = createTooltip(handle, { ...options })
  const iconPop1 = createPopover(handle, {
    container: options.container,
    onPresent: () => handle.update(),
  })
  const iconTip = createTooltip(handle, { ...options })
  const iconPop2 = createPopover(handle, {
    container: options.container,
    onPresent: () => handle.update(),
  })
  const nestedOuterTip = createTooltip(handle, { ...options })
  const nestedInnerTip = createTooltip(handle, { ...options })

  return () => (
    <div class="fixture tooltip-page">
      <button>Before</button>
      <button
        disabled={parts.nativeDisabled}
        mix={[
          saveTip.mix.trigger(),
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
        <div class="tooltip" mix={saveTip.mix.content(contentOpts)}>
          <div class="arrow" mix={saveTip.mix.arrow()} />
          {save.content}
          <kbd mix={saveTip.mix.shortcut()} />
        </div>
      )}

      <div class="toolbar" role="group" aria-label="Formatting">
        {toolbar.map((item, i) => (
          <>
            <button key={item.content} mix={toolbarTips[i].mix.trigger()}>
              <span aria-hidden="true">{item.icon}</span>
            </button>
            {placePopup(
              options.container,
              <div class="tooltip" mix={toolbarTips[i].mix.content()}>
                {item.content}
              </div>
            )}
          </>
        ))}
      </div>

      <button mix={[profileTip.mix.trigger(), profilePop.mix.trigger()]}>
        {profile.trigger}
      </button>
      {placePopup(
        options.container,
        <div class="tooltip" mix={profileTip.mix.content()}>
          {profile.content}
        </div>
      )}
      {profilePop.open
        ? placePopup(
            options.container,
            <div class="popup" mix={profilePop.mix.content({ sideOffset: 8 })}>
              <h2 class="title" mix={profilePop.mix.title()}>
                {profile.popover}
              </h2>
              <div class="actions">
                <button mix={profileHelpTip.mix.trigger()}>
                  {profile.help.trigger}
                </button>
                {placePopup(
                  options.container,
                  <div class="tooltip" mix={profileHelpTip.mix.content()}>
                    {profile.help.content}
                  </div>
                )}
                <button mix={profilePop.mix.close()}>{profile.close}</button>
              </div>
            </div>
          )
        : null}

      <button aria-label={info.trigger} mix={infoTip.mix.trigger()}>
        <span aria-hidden="true">i</span>
      </button>
      {placePopup(
        options.container,
        <div class="tooltip" mix={infoTip.mix.content()}>
          {info.content}
        </div>
      )}

      {parts.disabled && (
        <>
          <button
            aria-disabled="true"
            mix={[
              publishTip.mix.trigger(),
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
            <div class="tooltip" mix={publishTip.mix.content()}>
              {publish.content}
            </div>
          )}
        </>
      )}

      {parts.iconPopover && (
        <>
          <button mix={[iconTip.mix.trigger(), iconPop1.mix.trigger()]}>
            <span aria-hidden="true">{iconPopover.icon}</span>
          </button>
          {placePopup(
            options.container,
            <div class="tooltip" mix={iconTip.mix.content()}>
              {iconPopover.content}
            </div>
          )}
          {iconPop1.open
            ? placePopup(
                options.container,
                <div class="popup" mix={iconPop1.mix.content()}>
                  {iconPopover.popover}
                </div>
              )
            : null}
          <button mix={iconPop2.mix.trigger()}>
            <span aria-hidden="true">{iconPopover.unnamed}</span>
          </button>
          {iconPop2.open
            ? placePopup(
                options.container,
                <div class="popup" mix={iconPop2.mix.content()}>
                  {iconPopover.popover}
                </div>
              )
            : null}
        </>
      )}

      {parts.nested && (
        <>
          <span class="row" tabIndex={0} mix={nestedOuterTip.mix.trigger()}>
            {nested.trigger}{" "}
            <button mix={nestedInnerTip.mix.trigger()}>
              {nested.action.trigger}
            </button>
            {placePopup(
              options.container,
              <div class="tooltip" mix={nestedInnerTip.mix.content()}>
                {nested.action.content}
              </div>
            )}
          </span>
          {placePopup(
            options.container,
            <div class="tooltip" mix={nestedOuterTip.mix.content()}>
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
        <button mix={saveTip.mix.trigger()}>
          {tooltipFixture.shortcut.trigger} <kbd mix={saveTip.mix.shortcut()} />
        </button>
      )}
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
