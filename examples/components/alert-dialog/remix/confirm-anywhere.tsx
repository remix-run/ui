import { on, type Handle } from "remix/component"
import { confirm } from "@ui-sdk/remix/alert-dialog"
import { OverlayHost } from "@ui-sdk/remix/overlays"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)

  return () => (
    <>
      <OverlayHost />
      <button
        type="button"
        mix={on("click", async () => {
          const accepted = await confirm({
            title: "Archive this project?",
            description:
              "It moves to Archived, and you can restore it anytime.",
            confirmLabel: "Archive",
          })
          log(accepted ? "Archived the project" : "Kept the project")
        })}
      >
        Archive Project
      </button>
    </>
  )
}

export { Example }
