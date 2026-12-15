import type { Handle, RemixNode } from "remix/component"

type Log = (message: string) => void

function LogProvider(handle: Handle<{ log: Log; children?: RemixNode }, Log>) {
  handle.context.set(handle.props.log)
  return () => handle.props.children
}

function getLog(handle: Pick<Handle, "context">) {
  return handle.context.get(LogProvider) ?? console.log
}

export { LogProvider, getLog }
