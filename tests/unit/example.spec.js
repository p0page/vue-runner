import { describe, expect, it } from 'vitest'
import Vue from 'vue'
import Runner from '../../src/Runner'

describe('Runner', () => {
  it('renders the supplied Vue component', () => {
    const code = `
      <template><p>{{ message }}</p></template>
      <script>export default { data: () => ({ message: 'Hello Runner' }) }</script>
    `
    const vm = new Vue({
      render: h => h(Runner, { props: { code } })
    }).$mount()
    expect(vm.$el.textContent).toBe('Hello Runner')
    vm.$destroy()
  })
})
