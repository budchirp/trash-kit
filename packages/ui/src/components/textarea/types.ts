import type { ComponentProps } from 'react'

import type { VariantProps } from 'class-variance-authority'

import type { inputWrapperStyle } from '@/components/input/input.style'

export type TextareaProps = Omit<ComponentProps<'textarea'>, 'children' | 'color'> &
  Pick<VariantProps<typeof inputWrapperStyle>, 'color'> & {
    textareaClassName?: string
  }
