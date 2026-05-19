import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/vue'
import UiModal from '@/components/ui/UiModal.vue'

describe('UiModal', () => {
  it('renders title slot when open', () => {
    const { getByText } = render(UiModal, {
      props: { open: true },
      slots: {
        title: 'Title',
        default: 'Body',
        actions: 'Actions',
      },
    })

    expect(getByText('Title')).toBeTruthy()
    expect(getByText('Body')).toBeTruthy()
    expect(getByText('Actions')).toBeTruthy()
  })
})
