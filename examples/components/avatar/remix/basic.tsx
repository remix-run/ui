import { createAvatar } from "@ui-sdk/remix/avatar"
import { type Handle } from "remix/component"

const person = {
  name: "shadcn",
  src: "https://github.com/shadcn.png",
}
function Example(handle: Handle) {
  const avatar = createAvatar(handle)
  return () => (
    <div data-slot="row">
      <span mix={avatar}>
        <img src={person.src} alt={person.name} mix={avatar.image()} />
        <span mix={avatar.fallback()}>
          <span aria-hidden="true">CN</span>
          <span data-slot="visually-hidden">shadcn</span>
        </span>
      </span>
    </div>
  )
}

export { Example }
