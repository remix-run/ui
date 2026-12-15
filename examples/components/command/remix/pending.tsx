import { LoaderCircle } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createCommand } from "@ui-sdk/remix/command"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))
function Example(handle: Handle) {
  const log = getLog(handle)
  const command = createCommand(handle)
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
    const item = command.item(deploy)
    return (
      <div data-slot="stack">
        <div mix={command}>
          <input
            aria-label="Search actions"
            placeholder="Search actions…"
            mix={command.input()}
          />
          <div mix={command.list()}>
            <div mix={item}>
              Deploy to production
              {item.state.pending && (
                <Icon icon={LoaderCircle} data-slot="spinner" />
              )}
            </div>
            <div mix={syncState}>
              Sync with server
              {syncState.state.pending ? (
                <Icon icon={LoaderCircle} data-slot="spinner" />
              ) : (
                syncState.state.error !== undefined && (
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
