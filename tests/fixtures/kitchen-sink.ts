const frameworks = {
  react: "React",
  remix: "Remix",
  vue: "Vue",
  web: "Web Components",
}

type Framework = keyof typeof frameworks

function hasKitchenSink(framework: string) {
  return Object.hasOwn(frameworks, framework)
}

export { frameworks, hasKitchenSink, type Framework }
