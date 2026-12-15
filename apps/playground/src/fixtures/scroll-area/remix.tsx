import { createRoot, on, type Handle } from "remix/component"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"
import {
  scrollAreaFixture,
  scrollAreaOptions,
} from "tests/fixtures/scroll-area.ts"

const { tags, gallery, short, chat } = scrollAreaFixture

type Message = { text: string; image?: boolean }

function Fixture(handle: Handle) {
  const { native, ...options } = scrollAreaOptions()
  let messages: Message[] = chat.messages.map((text) => ({ text }))
  let imagesLoaded = false

  const tagsArea = createScrollArea(handle, options)
  const galleryArea = createScrollArea(handle, options)
  const shortArea = createScrollArea(handle, options)
  const chatArea = createScrollArea(handle, {
    ...options,
    stickToEnd: true,
  })

  const renderScrollbar = (
    area: ReturnType<typeof createScrollArea>,
    orientation: "vertical" | "horizontal" = "vertical"
  ) => (
    <div
      class="scroll-area-scrollbar"
      mix={area.scrollbar({ id: orientation, orientation })}
    >
      <div
        class="scroll-area-thumb"
        mix={area.thumb({ id: orientation, orientation })}
      />
    </div>
  )

  return () => {
    const chatAreaScrollToEnd = chatArea.scrollToEnd()
    return (
      <div class="fixture scroll-fixture">
        <button>Before</button>
        <div class="scroll-area" mix={tagsArea.root()}>
          <div
            class="scroll-area-viewport"
            role="region"
            aria-label={tags.label}
            mix={tagsArea.viewport()}
          >
            <div mix={tagsArea.content()}>
              {tags.items.map((item) => (
                <p key={item} class="scroll-area-item">
                  {item}
                </p>
              ))}
            </div>
          </div>
          {!native ? renderScrollbar(tagsArea) : null}
        </div>

        <div class="scroll-area is-wide" mix={galleryArea.root()}>
          <div
            class="scroll-area-viewport"
            role="region"
            aria-label={gallery.label}
            mix={galleryArea.viewport()}
          >
            <div class="scroll-area-grid" mix={galleryArea.content()}>
              {gallery.items.map((item) => (
                <a key={item} href={`#${item}`}>
                  {item}
                </a>
              ))}
            </div>
          </div>
          {renderScrollbar(galleryArea)}
          {renderScrollbar(galleryArea, "horizontal")}
          <div class="scroll-area-corner" mix={galleryArea.corner()} />
        </div>

        <div class="scroll-area" mix={shortArea.root()}>
          <div
            class="scroll-area-viewport"
            role="region"
            aria-label={short.label}
            mix={shortArea.viewport()}
          >
            <div mix={shortArea.content()}>
              {short.items.map((item) => (
                <p key={item} class="scroll-area-item">
                  {item}
                </p>
              ))}
            </div>
          </div>
          {renderScrollbar(shortArea)}
        </div>

        <div class="scroll-area is-chat" mix={chatArea.root()}>
          <div
            class="scroll-area-viewport"
            role="region"
            aria-label={chat.label}
            mix={chatArea.viewport()}
          >
            <div mix={chatArea.content()}>
              {messages.map((message, index) => (
                <p key={index} class="scroll-area-message">
                  {message.text}
                  {message.image ? (
                    <span
                      role="img"
                      aria-label="Image"
                      style={{
                        display: "block",
                        height: `${imagesLoaded ? chat.imageHeight : 0}px`,
                      }}
                    />
                  ) : null}
                </p>
              ))}
            </div>
          </div>
          {renderScrollbar(chatArea)}
          {chatAreaScrollToEnd.present ? (
            <button class="scroll-area-end" mix={chatAreaScrollToEnd}>
              {chat.jump}
            </button>
          ) : null}
        </div>

        <button
          mix={on("click", () => {
            messages = [...messages, { text: `Message ${messages.length + 1}` }]
            handle.update()
          })}
        >
          Add message
        </button>
        <button
          mix={on("click", () => {
            messages = [
              ...messages.slice(0, -1),
              {
                ...messages[messages.length - 1],
                text: messages[messages.length - 1].text + chat.streamed,
              },
            ]
            handle.update()
          })}
        >
          Stream
        </button>
        <button
          mix={on("click", () => {
            messages = [
              ...messages,
              { text: `Message ${messages.length + 1}`, image: true },
            ]
            handle.update()
          })}
        >
          Add image
        </button>
        <button
          mix={on("click", () => {
            imagesLoaded = true
            handle.update()
          })}
        >
          Load images
        </button>
        <button>After</button>
        <output role="status" aria-label="Last action" />
        <div class="scroll-fixture-spacer" />
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
