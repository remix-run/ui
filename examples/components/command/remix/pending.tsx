import { LoaderCircle } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createCommand } from "@ui-sdk/remix/command"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))
function Example(handle: Handle) {
  const log = useLog(handle)
  const command = createCommand(handle, { onChange: () => handle.update() })
  const deploy = {
    value: "deploy",
    onSelect: async () => {
      await wait(1200)
      log("Deployed to production")
    },
  }
  const sync = {
    value: "sync",
    onSelect: async () => {
      await wait(600)
      log("Couldn't sync: offline")
      throw new Error("Offline")
    },
  }

  return () => {
    const syncState = command.item(sync)
    return (
      <div data-slot="stack">
        <div mix={command.mix.root()}>
          <input
            aria-label="Search actions"
            placeholder="Search actions…"
            mix={command.mix.input()}
          />
          <div mix={command.mix.list()}>
            <div mix={command.mix.item(deploy)}>
              Deploy to production
              {command.item(deploy).pending && (
                <Icon icon={LoaderCircle} data-slot="spinner" />
              )}
            </div>
            <div mix={command.mix.item(sync)}>
              Sync with server
              {syncState.pending ? (
                <Icon icon={LoaderCircle} data-slot="spinner" />
              ) : (
                syncState.error !== undefined && (
                  <span data-slot="hint">Failed, try again</span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
