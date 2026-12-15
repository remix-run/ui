import type { Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"
import { linkPreview, type LinkPreviewPage } from "../link-preview"

const createLinkPreview = bindPrimitive(linkPreview)

const cover = (from: string, to: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 120"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="320" height="120" fill="url(#g)"/></svg>`
  )}`

const pages = {
  popups: {
    title: "Popups",
    description:
      "The top layer, placement, presence, dismissal and focus, behind every popup.",
    image: cover("#262626", "#737373"),
  },
  focus: {
    title: "Focus",
    description:
      "Roving focus, focus recovery and keeping focus where people expect it.",
    image: cover("#525252", "#a3a3a3"),
  },
  motion: {
    title: "Motion",
    description:
      "Presence and gesture physics: what animates in, out and with a finger.",
  },
} satisfies Record<string, LinkPreviewPage>

function Example(handle: Handle) {
  const preview = createLinkPreview(handle)
  const placement = { sideOffset: 6 }

  return () => {
    const content = preview.content(placement)
    const page = content.state.payload as LinkPreviewPage | undefined

    const image = preview.image()
    return (
      <>
        <p>
          Every popup sits on the{" "}
          <a
            href="/docs/core/behaviors/create-popup"
            mix={preview.trigger({ id: "popups", payload: pages.popups })}
          >
            popup layer
          </a>
          , moves{" "}
          <a
            href="/docs/core/behaviors/create-roving-focus"
            mix={preview.trigger({ id: "focus", payload: pages.focus })}
          >
            focus
          </a>{" "}
          in and back, and animates with{" "}
          <a
            href="/docs/core/behaviors/animate-in"
            mix={preview.trigger({ id: "motion", payload: pages.motion })}
          >
            motion
          </a>{" "}
          it shares with the rest of the page.
        </p>
        {content.present && (
          <div mix={content}>
            {image.present && <img alt="" mix={image} />}
            <div data-slot="stack">
              <p mix={preview.title()}>{page?.title}</p>
              <p mix={preview.description()}>{page?.description}</p>
            </div>
          </div>
        )}
      </>
    )
  }
}

export { Example, createLinkPreview }
