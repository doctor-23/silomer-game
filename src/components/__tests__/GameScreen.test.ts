import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import GameScreen from '../GameScreen.vue'

describe('GameScreen', () => {
  it('renders start screen by default', () => {
    const wrapper = mount(GameScreen)
    expect(wrapper.get('[data-testid="copy"]').text()).toContain('Привет')
    expect(wrapper.get('[data-testid="primary"]').text().toLowerCase()).toContain('новая игра')
  })

  it('transitions to aim on new game', async () => {
    const wrapper = mount(GameScreen)
    await wrapper.get('[data-testid="primary"]').trigger('click')
    expect(wrapper.get('[data-testid="copy"]').text()).toContain('Жми на кнопку')
    expect(wrapper.get('[data-testid="primary"]').text().toLowerCase()).toContain('удар')
  })

  it('shows win result when power is high (test hooks)', async () => {
    vi.useFakeTimers()
    // @ts-expect-error test global
    window.__FORCE_POWER__ = 1

    const wrapper = mount(GameScreen)
    await wrapper.get('[data-testid="primary"]').trigger('click')
    await wrapper.get('[data-testid="primary"]').trigger('click')

    await vi.advanceTimersByTimeAsync(2000)
    expect(wrapper.get('[data-testid="copy"]').text()).toContain('ВОТ ЭТО СИЛА')
    // @ts-expect-error test cleanup
    delete window.__FORCE_POWER__
    vi.useRealTimers()
  })
})

