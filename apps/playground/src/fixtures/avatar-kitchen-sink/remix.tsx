import { createRoot, type Handle } from "@remix-run/component"
import { createAvatar } from "@ui-sdk/remix/avatar"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import {
  images,
  initialSource,
  sourceControls,
  statusMessage,
  type Person,
  type Source,
  type Variant,
} from "./variants"

function Avatar(
  handle: Handle<{ variant: Variant; person: Person; index: number; env: Env }>
) {
  const { variant, person, index, env } = handle.props
  let source = initialSource(variant, person, index)
  const avatar = createAvatar(handle, {
    debug: variant.debug,
    fallbackDelay: variant.delay,
    onChange: () => handle.update(),
    onLoadingStatusChange: (status, details) =>
      env.log(statusMessage(person, status, details.reason)),
  })
  const fallback = { delay: variant.delay }

  function setSource(next: Source) {
    source = next
    handle.update()
  }

  if (index === 0) {
    if (variant.sources) {
      env.controls(
        sourceControls.map(([label, next]) => [label, () => setSource(next)])
      )
    }
    if (variant.arrivesAfter && person.image) {
      const next = images[person.image]
      const timer = setTimeout(() => setSource(next), variant.arrivesAfter)
      handle.signal.addEventListener("abort", () => clearTimeout(timer), {
        once: true,
      })
    }
  }

  return () => (
    <div
      class={`${classes.avatar} ${classes.sizes[variant.size ?? "md"]}`}
      title={
        variant.render === "root"
          ? `Status: ${avatar.state.loadingStatus}`
          : undefined
      }
      mix={avatar.mix.root()}
    >
      {source !== undefined && (
        <img
          class={
            variant.render === "image" ? classes.customImage : classes.image
          }
          src={source ?? undefined}
          alt={person.name}
          {...variant.imageProps}
          data-custom={variant.render === "image" ? "" : undefined}
          mix={avatar.mix.image()}
        />
      )}
      {avatar.fallback(fallback).present && (
        <span class={classes.fallback} mix={avatar.mix.fallback(fallback)}>
          {variant.render === "fallback"
            ? avatar.fallback(fallback).loadingStatus
            : person.initials}
        </span>
      )}
    </div>
  )
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) => {
    const avatars = variant.people.map((person, index) => (
      <Avatar
        key={person.name}
        variant={variant}
        person={person}
        index={index}
        env={env}
      />
    ))
    createRoot(slot).render(
      variant.people.length > 1 ? (
        <div class={classes.group}>{avatars}</div>
      ) : (
        avatars
      )
    )
  })
}

export { mount }
