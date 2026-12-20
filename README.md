# vue-runner

vue-runner compiles and renders Vue 2 single-file components in the browser. Pass a source string with a `<template>`, a `<script>`, and an optional `<style>` block. Rerun the component after editing its source to refresh the preview.

[Live demo](https://p0page.github.io/vue-runner/)

## Quick start

Use Node.js 24 to run the example. Open the local URL shown in the terminal after the development server starts.

```sh
git clone https://github.com/p0page/vue-runner.git
cd vue-runner
npm ci
npm run dev
```

See the complete example in [`example/App.vue`](./example/App.vue).

## Usage

In the repository's `example/` directory, import the component from `../src`. Edit the source in the text area and click **Run** to refresh the preview.

```vue
<template>
  <section>
    <textarea v-model="source" rows="6" />
    <button type="button" @click="$refs.runner.run()">Run</button>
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

Run `npm install another-vue-runner` to install the published package. The local example and build commands in this README use the current repository source. [View on npm](https://www.npmjs.com/package/another-vue-runner)

In your Vue 2 project, use the Vue build that includes the template compiler. See the Vite setup in [`vite.config.mjs`](./vite.config.mjs).

## API

| Prop | Default | Purpose |
| --- | --- | --- |
| `code` | `''` | Vue 2 single-file component source. Supply valid source when the runner mounts. |
| `context` | `{}` | Variables available to the component script. Object keys become variable names. |
| `mixin` | `{}` | Mixin applied to the rendered component. |
| `render-props` | `null` | Attributes passed to the rendered component. |

The runner renders the component when it mounts. After changing `code`, call `run()` on the runner's component `ref` to render it again.

Use a single root element in the template and `export default` to supply Vue 2 component options in the script. Run only trusted source code. Component scripts execute with the permissions of the current page.

## Build and checks

| Command | Purpose |
| --- | --- |
| `npm run build` | Write the CommonJS and UMD library files to `dist/`. |
| `npm run build:example` | Write the example site to `docs/`. |
| `npm run lint` | Lint the source files. |
| `npm run test:unit` | Run the unit tests. |

## License

[MIT](./LICENSE)
