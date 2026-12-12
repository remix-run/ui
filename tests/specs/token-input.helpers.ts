import type { Page } from "@playwright/test"

const editor = (page: Page) => page.getByRole("textbox", { name: "Prompt" })

async function caretToEnd(page: Page) {
  await editor(page).focus()
  await page.keyboard.press("ControlOrMeta+End")
  await editor(page).evaluate((el) => {
    const selection = getSelection()!
    selection.selectAllChildren(el)
    selection.collapseToEnd()
  })
}

export { caretToEnd, editor }
