import { on, type Handle } from "remix/component"
import { shortcuts, createShortcut } from "@ui-sdk/remix/shortcuts"
import { Star } from "lucide"
import { Icon } from "../../shared/remix/icon"
const mail = [
  { id: "ada", from: "Ada Okafor", subject: "Design review moved to Thursday" },
  { id: "billing", from: "Billing", subject: "Your March invoice is ready" },
  { id: "noor", from: "Noor Haddad", subject: "Photos from the offsite" },
  { id: "build", from: "Build bot", subject: "Deploy finished in 2m 14s" },
]

function Example(handle: Handle) {
  let messages = mail
  let active = 0
  const starred = new Set<string>()
  let help = false
  function step(by: number) {
    active = Math.min(
      Math.max(active + by, 0),
      Math.max(messages.length - 1, 0)
    )
    handle.update()
  }
  createShortcut(handle, "j", () => step(1), {
    scope: "inbox",
    repeat: true,
    description: "Next message",
  })
  createShortcut(handle, "k", () => step(-1), {
    scope: "inbox",
    repeat: true,
    description: "Previous message",
  })
  createShortcut(
    handle,
    "s",
    () => {
      const { id } = messages[active]
      if (starred.has(id)) {
        starred.delete(id)
      } else {
        starred.add(id)
      }
      handle.update()
    },
    { scope: "inbox", when: () => !!messages[active], description: "Star" }
  )
  createShortcut(
    handle,
    "e",
    () => {
      messages = messages.filter((_, i) => i !== active)
      step(0)
    },
    { scope: "inbox", when: () => !!messages[active], description: "Archive" }
  )
  createShortcut(
    handle,
    "?",
    () => {
      help = !help
      handle.update()
    },
    { scope: "inbox", description: "Show shortcuts" }
  )
  handle.signal.addEventListener("abort", () =>
    shortcuts.setScope("inbox", false)
  )

  return () => (
    <div data-slot="keymail">
      <div
        role="listbox"
        aria-label="Inbox"
        aria-activedescendant={
          messages[active] && `mail-${messages[active].id}`
        }
        tabindex={0}
        data-slot="keymail-list"
        mix={[
          on("focusin", () => shortcuts.setScope("inbox", true)),
          on("focusout", () => shortcuts.setScope("inbox", false)),
        ]}
      >
        {messages.map((message, index) => (
          <div
            key={message.id}
            id={`mail-${message.id}`}
            role="option"
            aria-selected={index === active}
            data-slot="keymail-message"
            mix={on("click", () => {
              active = index
              handle.update()
            })}
          >
            <strong>{message.from}</strong>
            <span>{message.subject}</span>
            {starred.has(message.id) && (
              <span role="img" aria-label="Starred">
                <Icon icon={Star} />
              </span>
            )}
          </div>
        ))}
        {messages.length === 0 && <p data-slot="hint">You're all caught up.</p>}
      </div>
      {help ? (
        <dl data-slot="keymail-help">
          {shortcuts
            .list()
            .filter((shortcut) => shortcut.scope === "inbox")
            .map((shortcut) => (
              <div key={shortcut.keys}>
                <dt>
                  <kbd data-slot="kbd">{shortcut.hint}</kbd>
                </dt>
                <dd>{shortcut.description}</dd>
              </div>
            ))}
        </dl>
      ) : (
        <p data-slot="hint">Click the inbox, then press ? for shortcuts.</p>
      )}
    </div>
  )
}

export { Example }
