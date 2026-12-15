import { createRoot, on, type Handle } from "remix/component"
import { createAvatar } from "@ui-sdk/remix/avatar"
import {
  avatarAction,
  avatarFixture,
  type AvatarFixtureItem,
} from "tests/fixtures/avatar.ts"

function AvatarView(
  handle: Handle<{
    item: AvatarFixtureItem
    onStatus?: (status: string, reason: string) => void
  }>
) {
  const avatar = createAvatar(handle, {
    fallbackDelay: handle.props.item.delay,
    onLoadingStatusChange(status, details) {
      handle.props.onStatus?.(status, details.reason)
    },
  } as Parameters<typeof createAvatar>[1])

  return () => {
    const { item } = handle.props
    const fallbackProps = { delay: item.delay }
    const avatarFallback = avatar.fallback(fallbackProps)
    return (
      <span class="avatar" mix={avatar.root()}>
        {item.src !== undefined ? (
          <img
            class="avatar-image"
            src={item.src}
            alt={item.name}
            referrerPolicy={item.referrerPolicy}
            crossOrigin={item.crossOrigin}
            mix={avatar.image()}
          />
        ) : null}
        {avatarFallback.present ? (
          <span class="avatar-fallback" mix={avatarFallback}>
            {item.initials}
          </span>
        ) : null}
      </span>
    )
  }
}

function Fixture(handle: Handle) {
  let action = ""
  let src: string | undefined = avatarFixture.items[0].src
  let mounts = 0
  const [first, ...rest] = avatarFixture.items

  return () => (
    <div class="fixture">
      <button>Before</button>
      <AvatarView
        key={mounts}
        item={{ ...first, src }}
        onStatus={(status, reason) => {
          action = avatarAction(status, reason)
          handle.update()
        }}
      />
      {rest.map((item) => (
        <AvatarView key={item.name} item={item} />
      ))}
      <button
        mix={on("click", () => {
          src = avatarFixture.nextSrc
          handle.update()
        })}
      >
        Change image
      </button>
      <button
        mix={on("click", () => {
          src = undefined
          handle.update()
        })}
      >
        Remove image
      </button>
      <button
        mix={on("click", () => {
          mounts++
          handle.update()
        })}
      >
        Remount
      </button>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
