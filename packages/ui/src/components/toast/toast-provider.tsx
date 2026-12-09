'use client'

import type React from 'react'
import type { ComponentProps } from 'react'

import { Toaster } from 'sonner'

export type ToastProviderProps = ComponentProps<typeof Toaster>

export const ToastProvider: React.FC<ToastProviderProps> = ({
  style,
  ...props
}: ToastProviderProps): React.ReactNode => {
  return (
    <Toaster
      {...props}
      style={{
        '--width': 'min(calc(100vw - 2rem), 32rem)',
        ...style
      }}
    />
  )
}
