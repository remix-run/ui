import type { Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"
import { Archive, Mail, Reply } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "inbox",
  })
  return () => (
    <div mix={tabs}>
      <div aria-label="Mail" mix={tabs.list()}>
        <button mix={tabs.tab("inbox")}>
          <span mix={tabs.tabIcon({ item: "inbox" })}>
            <Icon icon={Mail} />
          </span>
          Inbox
        </button>
        <button mix={tabs.tab("replies")}>
          <span mix={tabs.tabIcon({ item: "replies", mirror: true })}>
            <Icon icon={Reply} />
          </span>
          Replies
        </button>
        <button mix={tabs.tab("archive")}>
          <span mix={tabs.tabIcon({ item: "archive" })}>
            <Icon icon={Archive} />
          </span>
          Archive
        </button>
      </div>
      <div mix={tabs.panel("inbox")}>
        3 new messages from Inès Moreau and Kofi Mensah.
      </div>
      <div mix={tabs.panel("replies")}>
        Wren Takahashi replied to your message about the launch.
      </div>
      <div mix={tabs.panel("archive")}>
        Messages you archived stay here and in search.
      </div>
    </div>
  )
}

export { Example }
