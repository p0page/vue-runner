import { mount } from '@vue/test-utils'
import Runner from '@/Runner'

describe('Runner', () => {
  it('renders the supplied Vue component', () => {
    const wrapper = mount(Runner, {
      propsData: {
        code: `
          <template><p>{{ message }}</p></template>
          <script>export default { data: () => ({ message: 'Hello Runner' }) }</script>
        `
      }
    })
    expect(wrapper.text()).toBe('Hello Runner')
    wrapper.destroy()
  })
})
