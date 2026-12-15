import { createRoot, on, type Handle, type RemixNode } from "remix/component"
import { createDrawer, type SnapPoint } from "@ui-sdk/remix/drawer"
import * as classes from "./classes"
import {
  kitchenSink,
  openChangeMessage,
  refuses,
  snapPointChangeMessage,
  snapPointsOf,
  type Env,
} from "./shell"
import { flakyAction, type Variant } from "./variants"

function drawerBody(variant: Variant, onSnap: (point: SnapPoint) => void) {
  if (variant.body === "scroll") {
    return (
      <ul class={classes.scroll} aria-label="Activity" tabIndex={0}>
        {Array.from({ length: 40 }, (_, index) => (
          <li key={index} class={classes.scrollItem}>
            Day {index + 1}
          </li>
        ))}
      </ul>
    )
  }
  if (variant.body === "tall") {
    return Array.from({ length: 60 }, (_, index) => (
      <p key={index}>Paragraph {index + 1}</p>
    ))
  }
  if (variant.body === "form") {
    return (
      <div class="flex flex-col gap-3">
        <label class={classes.field}>
          Name
          <input class={classes.input} defaultValue="Ada" />
        </label>
        <label class={classes.field}>
          Email
          <input class={classes.input} type="email" />
        </label>
        <label class={classes.field}>
          Notes
          <textarea class={classes.textarea} />
        </label>
      </div>
    )
  }
  if (variant.body === "snap-buttons") {
    return (
      <div class={classes.snapButtons}>
        {snapPointsOf(variant).map((point) => (
          <button
            key={String(point)}
            class={classes.button}
            mix={on("click", () => onSnap(point))}
          >
            {String(point)}
          </button>
        ))}
      </div>
    )
  }
  return null
}

function renderViewport(
  drawer: ReturnType<typeof createDrawer>,
  content: RemixNode
) {
  const drawerViewport = drawer.viewport()
  return drawerViewport.present ? (
    <div mix={drawerViewport}>{content}</div>
  ) : (
    content
  )
}

function Nested(handle: Handle<{ variant: Variant; depth: number; env: Env }>) {
  const { variant, depth, env } = handle.props
  const level = (variant.nested ?? 0) - depth + 2
  const drawer = createDrawer(handle, {
    side: variant.options?.side,
    onOpenChange: (next, details) =>
      env.log(`level ${level} ${openChangeMessage(next, details)}`),
  })
  return () => {
    const drawerBackdrop = drawer.backdrop()
    const drawerContent = drawer.content()
    return (
      <>
        <button class={classes.trigger} mix={drawer.trigger()}>
          Open level {level}
        </button>
        {drawerBackdrop.present && (
          <div class={classes.backdrop} mix={drawerBackdrop} />
        )}
        {drawerContent.present &&
          renderViewport(
            drawer,
            <div class={classes.content()} mix={drawerContent}>
              <button
                class={classes.handle}
                aria-label="Resize"
                mix={drawer.handle()}
              />
              <div class={classes.header}>
                <h2 class={classes.title} mix={drawer.title()}>
                  Level {level}
                </h2>
                <p class={classes.description} mix={drawer.description()}>
                  The one beneath scales back.
                </p>
              </div>
              <div class={classes.actions}>
                {depth > 1 && (
                  <Nested variant={variant} depth={depth - 1} env={env} />
                )}
                <button class={classes.button} mix={drawer.close()}>
                  Close
                </button>
              </div>
            </div>
          )}
      </>
    )
  }
}

function VariantDrawer(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const { controlled } = variant
  const short = variant.body === "short"
  let open = false
  let snapPoint = snapPointsOf(variant)[0]
  const drawer = createDrawer(handle, {
    ...variant.options,
    controller: env.controller,
    container: env.container,
    ...(controlled?.open && { open }),
    ...(controlled?.snapPoint && { snapPoint }),
    onOpenChange(next, details) {
      open = next
      env.log(openChangeMessage(next, details))
      if (controlled?.open) {
        handle.update()
      }
    },
    onOpenChangeComplete(next) {
      env.log(`openChangeComplete ${next}`)
    },
    onSnapPointChange(point, details) {
      const refused = refuses(variant, point)
      if (refused) {
        details.cancel()
      } else if (controlled?.snapPoint) {
        snapPoint = point
        handle.update()
      }
      env.log(snapPointChangeMessage(point, details, refused))
    },
    onDismissAttempt(details) {
      env.log(`dismissAttempt (${details.reason})`)
    },
  })
  const save = { id: "save", value: "saved", action: flakyAction }

  return () => {
    if (controlled?.open || controlled?.snapPoint) {
      drawer.setOptions({
        ...(controlled.open && { open }),
        ...(controlled.snapPoint && { snapPoint }),
      })
    }
    const drawerContent = drawer.content(variant.content)
    const saveState = drawer.close(save)
    const outlet = variant.outlet && (
      <div
        class={classes.outlet}
        mix={drawer.outlet({ keyframes: variant.outlet.keyframes })}
      >
        Page behind
      </div>
    )
    const drawerBackdrop = drawer.backdrop()
    return (
      <>
        <div class="flex w-full flex-wrap items-center gap-3">
          <button class={classes.trigger} mix={drawer.trigger()}>
            {variant.trigger ?? "Open"}
          </button>
          {variant.outlet?.inside && outlet}
          {drawerBackdrop.present && (
            <div class={classes.backdrop} mix={drawerBackdrop} />
          )}
          {drawerContent.present &&
            renderViewport(
              drawer,
              <div class={classes.content(variant.size)} mix={drawerContent}>
                {!short && (
                  <button
                    class={classes.handle}
                    aria-label="Resize"
                    mix={drawer.handle()}
                  />
                )}
                <div class={classes.header}>
                  <h2 class={classes.title} mix={drawer.title()}>
                    {variant.title}
                  </h2>
                  {!short && (
                    <p class={classes.description} mix={drawer.description()}>
                      {variant.note ?? "A drawer."}
                    </p>
                  )}
                </div>
                {drawerBody(variant, (point) => {
                  if (controlled?.snapPoint) {
                    snapPoint = point
                    handle.update()
                  } else {
                    env.controller.setSnapPoint(point)
                  }
                })}
                <div class={classes.actions}>
                  {variant.nested && (
                    <Nested
                      variant={variant}
                      depth={variant.nested}
                      env={env}
                    />
                  )}
                  {variant.action && (
                    <button class={classes.primary} mix={saveState}>
                      {saveState.state.pending
                        ? "Saving…"
                        : saveState.state.error
                          ? "Retry"
                          : "Save"}
                    </button>
                  )}
                  <button
                    class={classes.button}
                    mix={drawer.close({ id: "close" })}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          {controlled?.open && (
            <label class="flex items-center gap-1.5 text-xs text-neutral-600">
              <input
                type="checkbox"
                checked={open}
                mix={on("change", (event) => {
                  open = event.currentTarget.checked
                  handle.update()
                })}
              />
              open
            </label>
          )}
          {controlled?.snapPoint && (
            <span class="text-xs text-neutral-600">
              snapPoint={JSON.stringify(snapPoint)}
            </span>
          )}
        </div>
        {variant.outlet && !variant.outlet.inside && outlet}
      </>
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) => {
    createRoot(slot).render(<VariantDrawer variant={variant} env={env} />)
  })
}

export { mount }
