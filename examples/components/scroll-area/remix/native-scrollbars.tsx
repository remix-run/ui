import type { Handle } from "@remix-run/component"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"

const messages = [
  { from: "Hollis Grant", subject: "Launch checklist for Thursday" },
  { from: "Inès Moreau", subject: "Updated pricing page copy" },
  { from: "Kofi Mensah", subject: "Design review notes" },
  { from: "Wren Takahashi", subject: "Q4 roadmap draft" },
  { from: "Tomasz Wójcik", subject: "Re: Staging deploy failed" },
  { from: "Hollis Grant", subject: "Invoices for October" },
  { from: "Inès Moreau", subject: "Customer interview recordings" },
  { from: "Kofi Mensah", subject: "New icons for the dashboard" },
  { from: "Wren Takahashi", subject: "Offsite agenda" },
  { from: "Tomasz Wójcik", subject: "Database migration plan" },
]

function Example(handle: Handle) {
  const area = createScrollArea(handle)
  return () => (
    <div mix={area.mix.root()}>
      <div role="region" aria-label="Inbox" mix={area.mix.viewport()}>
        <div mix={area.mix.content()}>
          <ul>
            {messages.map((message) => (
              <li key={message.subject}>
                {message.from}
                <span data-slot="hint">{message.subject}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export { Example }
