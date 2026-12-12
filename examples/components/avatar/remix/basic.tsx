import { createAvatar } from "@ui-sdk/remix/avatar"
import { type Handle } from "@remix-run/component"

const person = {
  name: "shadcn",
  src: "https://github.com/shadcn.png",
}
function Example(handle: Handle) {
  const avatar = createAvatar(handle, { onChange: () => handle.update() })
  return () => (
    <div data-slot="row">
      <span mix={avatar.mix.root()}>
        {avatar.image().present ? (
          <img src={person.src} alt={person.name} mix={avatar.mix.image()} />
        ) : null}
        {avatar.fallback().present ? (
          <span mix={avatar.mix.fallback()}>
            <span aria-hidden="true">CN</span>
            <span data-slot="visually-hidden">shadcn</span>
          </span>
        ) : null}
      </span>
    </div>
  )
}

export { Example }
