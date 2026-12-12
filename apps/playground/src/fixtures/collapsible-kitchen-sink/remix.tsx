import { createRoot, on, type Handle } from "@remix-run/component"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import { content, tree, type TreeNode, type Variant } from "./variants"

function lines(count: number) {
  return Array.from({ length: count }, (_, index) => (
    <p key={index}>Line {index + 1}</p>
  ))
}

function Grow(handle: Handle) {
  let count = 1
  return () => (
    <>
      {lines(count)}
      <button
        class={`${classes.button} self-start`}
        mix={on("click", () => {
          count++
          handle.update()
        })}
      >
        Add a line
      </button>
    </>
  )
}

function body(variant: Variant) {
  switch (variant.body) {
    case "long":
      return lines(20)
    case "form":
      return (
        <label class="flex flex-col">
          {content.text}
          <input class={classes.input} defaultValue="Ada" aria-label="Name" />
        </label>
      )
    case "grow":
      return <Grow />
    default:
      return content.text
  }
}

function Folder(handle: Handle<{ node: TreeNode; env: Env }>) {
  const { node, env } = handle.props
  if (!node.children) {
    return () => <div class={classes.treeFile}>{node.name}</div>
  }
  const children = node.children
  const folder = createCollapsible(handle, {
    onPresent: () => handle.update(),
    onOpenChange: (open, details) =>
      env.log(`${node.name} openChange ${open} (${details.reason})`),
    onOpenChangeComplete: (open) =>
      env.log(`${node.name} openChangeComplete ${open}`),
  })
  return () => (
    <div mix={folder.mix.root()}>
      <button class={classes.treeTrigger} mix={folder.mix.trigger()}>
        <span aria-hidden="true" class={classes.treeChevron}>
          ▸
        </span>
        {node.name}/
      </button>
      {folder.panel.present && (
        <div class={classes.treePanel} mix={folder.mix.panel()}>
          {children.map((child) => (
            <Folder key={child.name} node={child} env={env} />
          ))}
        </div>
      )}
    </div>
  )
}

function Collapsible(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  if (variant.body === "tree") {
    return () => (
      <div class="w-full rounded-lg border border-neutral-200 bg-white p-2">
        <Folder node={tree} env={env} />
      </div>
    )
  }
  let open = variant.options?.defaultOpen ?? false
  const options = () => ({
    ...variant.options,
    controller: env.controller,
    ...(variant.controlled && { open }),
    onOpenChange(
      next: boolean,
      details: { reason: string; cancel: () => void }
    ) {
      if (variant.cancel === (next ? "open" : "close")) {
        details.cancel()
        env.log(`openChange ${next} canceled`)
        return
      }
      if (variant.controlled) {
        setOpen(next)
      }
      env.log(`openChange ${next} (${details.reason})`)
    },
    onOpenChangeComplete: (next: boolean) =>
      env.log(`openChangeComplete ${next}`),
  })
  const collapsible = createCollapsible(handle, {
    ...options(),
    onPresent: () => handle.update(),
  })

  function setOpen(next: boolean) {
    open = next
    collapsible.instance.setOptions({
      ...options(),
      id: collapsible.instance.id,
    })
    handle.update()
  }

  const Trigger =
    variant.render?.trigger === "div"
      ? "div"
      : variant.render?.trigger === "link"
        ? "a"
        : "button"
  const Panel = variant.render?.panel === "section" ? "section" : "div"
  return () => (
    <div class="flex flex-col gap-2">
      <div class={classes.root} mix={collapsible.mix.root()}>
        <Trigger
          class={classes.trigger}
          href={Trigger === "a" ? "#collapsible-link" : undefined}
          mix={collapsible.mix.trigger()}
        >
          {content.trigger}
          <span aria-hidden="true" class={classes.chevron}>
            ▾
          </span>
        </Trigger>
        {collapsible.panel(variant.panel).present && (
          <Panel
            class={classes.panel(variant.animation)}
            mix={collapsible.mix.panel(variant.panel)}
          >
            <div class={classes.inner}>{body(variant)}</div>
          </Panel>
        )}
      </div>
      {variant.controlled && (
        <div class="flex items-center gap-2 text-xs">
          <code class="text-neutral-500">open={String(open)}</code>
          <button class={classes.button} mix={on("click", () => setOpen(true))}>
            Open
          </button>
          <button
            class={classes.button}
            mix={on("click", () => setOpen(false))}
          >
            Close
          </button>
          <button
            class={classes.button}
            mix={on("click", () => setOpen(!open))}
          >
            Toggle
          </button>
        </div>
      )}
    </div>
  )
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<Collapsible variant={variant} env={env} />)
  )
}

export { mount }
