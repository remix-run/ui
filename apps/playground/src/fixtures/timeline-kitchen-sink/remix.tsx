import { createRoot, on, type Handle } from "@remix-run/component"
import {
  createTimeline,
  createTimelineController,
} from "@ui-sdk/remix/timeline"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import type { Variant } from "./variants"

function Details(handle: Handle<{ title: string }>) {
  const details = createCollapsible(handle, {
    onPresent: () => handle.update(),
  })
  return () => (
    <div class="col-start-2" mix={details.mix.root()}>
      <button class={classes.link} mix={details.mix.trigger()}>
        Details
      </button>
      {details.panel.present && (
        <div class={classes.description} mix={details.mix.panel()}>
          Handled by the {handle.props.title.toLowerCase()} team.
        </div>
      )}
    </div>
  )
}

function Timeline(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const controller = variant.controller ? createTimelineController() : undefined
  const timeline = createTimeline(handle, { ...variant.options, controller })
  if (controller) {
    env.controls([
      ['focus("shipped")', () => controller.focus("shipped")],
      ["focus()", () => controller.focus()],
    ])
  }

  return () => (
    <div
      class={classes.root}
      aria-label={variant.title}
      mix={timeline.mix.root()}
    >
      {variant.events.map((event) => {
        const props = { value: event.value, status: event.status }
        return (
          <div
            key={event.value}
            class={classes.item}
            mix={[
              timeline.mix.item(props),
              on("focus", (focusEvent) => {
                if (focusEvent.target === focusEvent.currentTarget) {
                  env.log(`focus ${event.value}`)
                }
              }),
            ]}
          >
            <div class={classes.marker} mix={timeline.mix.marker(props)} />
            <div
              class={classes.connector}
              mix={timeline.mix.connector(props)}
            />
            <div class={classes.title} mix={timeline.mix.title(props)}>
              {event.title}
            </div>
            <time
              class={classes.time}
              datetime={event.dateTime}
              mix={timeline.mix.time(props)}
            >
              {event.time}
            </time>
            <div
              class={classes.description}
              mix={timeline.mix.description(props)}
            >
              {event.description}
            </div>
            {event.link && (
              <a class={classes.link} href={`#${event.value}`}>
                {event.link}
              </a>
            )}
            {variant.details && <Details title={event.title} />}
          </div>
        )
      })}
    </div>
  )
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<Timeline variant={variant} env={env} />)
  )
}

export { mount }
