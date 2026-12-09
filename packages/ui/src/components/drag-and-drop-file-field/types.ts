import type { ComponentProps, ReactNode } from 'react'

import type { VariantProps } from 'class-variance-authority'

import type { inputWrapperStyle } from '@/components/input/input.style'

export type DragAndDropFileFieldProps = Omit<ComponentProps<'input'>, 'children' | 'color'> &
  Pick<VariantProps<typeof inputWrapperStyle>, 'color'> & {
    children?: ReactNode
    description?: ReactNode
    contentClassName?: string
    onFiles?: (files: FileList) => void
  }
