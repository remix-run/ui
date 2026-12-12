import type { Handle, RemixNode } from "@remix-run/component"

type Log = (message: string) => void

function LogProvider(handle: Handle<{ log: Log; children?: RemixNode }, Log>) {
  handle.context.set(handle.props.log)
  return () => handle.props.children
}

function useLog(handle: Pick<Handle, "context">) {
  return handle.context.get(LogProvider) ?? console.log
}

export { LogProvider, useLog }
