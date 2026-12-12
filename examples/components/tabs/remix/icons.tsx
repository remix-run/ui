import type { Handle } from "@remix-run/component"
import { createTabs } from "@ui-sdk/remix/tabs"
import { Archive, Mail, Reply } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "inbox",
    onPresent: () => handle.update(),
  })
  return () => (
    <div mix={tabs.mix.root()}>
      <div aria-label="Mail" mix={tabs.mix.list()}>
        <button mix={tabs.mix.tab("inbox")}>
          <span mix={tabs.mix.tabIcon({ item: "inbox" })}>
            <Icon icon={Mail} />
          </span>
          Inbox
        </button>
        <button mix={tabs.mix.tab("replies")}>
          <span mix={tabs.mix.tabIcon({ item: "replies", mirror: true })}>
            <Icon icon={Reply} />
          </span>
          Replies
        </button>
        <button mix={tabs.mix.tab("archive")}>
          <span mix={tabs.mix.tabIcon({ item: "archive" })}>
            <Icon icon={Archive} />
          </span>
          Archive
        </button>
      </div>
      {tabs.panel("inbox").present && (
        <div mix={tabs.mix.panel("inbox")}>
          3 new messages from Inès Moreau and Kofi Mensah.
        </div>
      )}
      {tabs.panel("replies").present && (
        <div mix={tabs.mix.panel("replies")}>
          Wren Takahashi replied to your message about the launch.
        </div>
      )}
      {tabs.panel("archive").present && (
        <div mix={tabs.mix.panel("archive")}>
          Messages you archived stay here and in search.
        </div>
      )}
    </div>
  )
}

export { Example }
