# vue-runner

vue-runner 可以在浏览器中将 Vue 2 单文件组件源码编译并渲染为预览。传入包含 `<template>`、`<script>` 和可选 `<style>` 的字符串，即可渲染组件，并在修改源码后重新运行。

[在线体验](https://p0page.github.io/vue-runner/)

## 快速开始

使用 Node.js 24 运行当前仓库的示例。服务启动后，打开终端显示的本地地址。

```sh
git clone https://github.com/p0page/vue-runner.git
cd vue-runner
npm ci
npm run dev
```

完整示例见 [`example/App.vue`](./example/App.vue)。

## 组件用法

在本仓库的 `example/` 目录中，可以从 `../src` 导入组件。下面的示例可以编辑源码并点击「运行」刷新预览。

```vue
<template>
  <section>
    <textarea v-model="source" rows="6" />
    <button type="button" @click="$refs.runner.run()">运行</button>
    <runner ref="runner" :code="source" />
  </section>
</template>

<script>
import Runner from '../src'

export default {
  components: { Runner },
  data () {
    return {
      source: `<template><p>{{ message }}</p></template>
<script>export default { data: () => ({ message: 'Hello, Runner!' }) }<\/script>`
    }
  }
}
</script>
```

已发布的 npm 版本可用 `npm install another-vue-runner` 安装。本文的本地示例和构建命令适用于当前仓库源码。[npm 发行页](https://www.npmjs.com/package/another-vue-runner)

接入 Vue 2 项目时，请使用包含模板编译器的 Vue 构建。Vite 接入配置见 [`vite.config.mjs`](./vite.config.mjs)。

## API

| 属性 | 默认值 | 用途 |
| --- | --- | --- |
| `code` | `''` | 待运行的 Vue 2 单文件组件源码。挂载时请传入有效源码。 |
| `context` | `{}` | 提供给组件脚本的变量，以对象键名作为变量名。 |
| `mixin` | `{}` | 混入被渲染的组件。 |
| `render-props` | `null` | 传给被渲染组件的属性。 |

组件挂载时会渲染一次。修改 `code` 后，通过组件 `ref` 调用 `run()` 重新渲染。

模板应有一个根节点，脚本用 `export default` 提供 Vue 2 组件选项。请仅运行可信源码，组件脚本以当前页面的权限执行。

## 构建与检查

| 命令 | 用途 |
| --- | --- |
| `npm run build` | 将 CommonJS 和 UMD 库文件输出到 `dist/`。 |
| `npm run build:example` | 将示例网页输出到 `docs/`。 |
| `npm run lint` | 检查源码。 |
| `npm run test:unit` | 运行单元测试。 |

## 许可证

[MIT](./LICENSE)
