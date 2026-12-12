import {
  createRoot,
  on,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
import {
  createDrawer,
  type DrawerOptions,
  type SnapPoint,
} from "@ui-sdk/remix/drawer"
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
  return drawer.viewport.present ? (
    <div mix={drawer.mix.viewport()}>{content}</div>
  ) : (
    content
  )
}

function Nested(handle: Handle<{ variant: Variant; depth: number; env: Env }>) {
  const { variant, depth, env } = handle.props
  const level = (variant.nested ?? 0) - depth + 2
  const drawer = createDrawer(handle, {
    side: variant.options?.side,
    onPresent: () => handle.update(),
    onOpenChange: (next, details) =>
      env.log(`level ${level} ${openChangeMessage(next, details)}`),
  })
  return () => (
    <>
      <button class={classes.trigger} mix={drawer.mix.trigger()}>
        Open level {level}
      </button>
      {drawer.backdrop.present && (
        <div class={classes.backdrop} mix={drawer.mix.backdrop()} />
      )}
      {drawer.content.present &&
        renderViewport(
          drawer,
          <div class={classes.content()} mix={drawer.mix.content()}>
            <button
              class={classes.handle}
              aria-label="Resize"
              mix={drawer.mix.handle()}
            />
            <div class={classes.header}>
              <h2 class={classes.title} mix={drawer.mix.title()}>
                Level {level}
              </h2>
              <p class={classes.description} mix={drawer.mix.description()}>
                The one beneath scales back.
              </p>
            </div>
            <div class={classes.actions}>
              {depth > 1 && (
                <Nested variant={variant} depth={depth - 1} env={env} />
              )}
              <button class={classes.button} mix={drawer.mix.close()}>
                Close
              </button>
            </div>
          </div>
        )}
    </>
  )
}

function VariantDrawer(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const { controlled } = variant
  const short = variant.body === "short"
  let open = false
  let snapPoint = snapPointsOf(variant)[0]
  let syncing = false
  const options = () =>
    ({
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
    }) satisfies DrawerOptions
  const update = () => {
    if (!syncing) {
      handle.update()
    }
  }
  const drawer = createDrawer(handle, {
    ...options(),
    onPresent: update,
    ...(variant.action && { onChange: update }),
  })
  const save = { id: "save", value: "saved", action: flakyAction }

  return () => {
    if (controlled) {
      syncing = true
      try {
        drawer.instance.setOptions({ ...options(), id: drawer.instance.id })
      } finally {
        syncing = false
      }
    }
    const saveState = drawer.close(save)
    const outlet = variant.outlet && (
      <div
        class={classes.outlet}
        mix={drawer.mix.outlet({ keyframes: variant.outlet.keyframes })}
      >
        Page behind
      </div>
    )
    return (
      <>
        <div class="flex w-full flex-wrap items-center gap-3">
          <button class={classes.trigger} mix={drawer.mix.trigger()}>
            {variant.trigger ?? "Open"}
          </button>
          {variant.outlet?.inside && outlet}
          {drawer.backdrop.present && (
            <div class={classes.backdrop} mix={drawer.mix.backdrop()} />
          )}
          {drawer.content(variant.content).present &&
            renderViewport(
              drawer,
              <div
                class={classes.content(variant.size)}
                mix={drawer.mix.content(variant.content)}
              >
                {!short && (
                  <button
                    class={classes.handle}
                    aria-label="Resize"
                    mix={drawer.mix.handle()}
                  />
                )}
                <div class={classes.header}>
                  <h2 class={classes.title} mix={drawer.mix.title()}>
                    {variant.title}
                  </h2>
                  {!short && (
                    <p
                      class={classes.description}
                      mix={drawer.mix.description()}
                    >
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
                    <button
                      class={classes.primary}
                      mix={drawer.mix.close(save)}
                    >
                      {saveState.pending
                        ? "Saving…"
                        : saveState.error
                          ? "Retry"
                          : "Save"}
                    </button>
                  )}
                  <button
                    class={classes.button}
                    mix={drawer.mix.close({ id: "close" })}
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
