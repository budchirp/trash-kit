'use client'

import type React from 'react'
import type { ReactNode } from 'react'

import { toast as sonnerToast } from 'sonner'
import { Box, BoxContent } from '@/components/box'
import { Button } from '@/components/button'
import { Column } from '@/components/column'
import { Heading } from '@/components/heading'
import { Text } from '../text'

export type ToastAction = {
  label: string
  onClick: () => void
}

export type ToastOptions = {
  description?: ReactNode
  duration?: number
  action?: ToastAction
}

export const toast = (title: ReactNode, options: ToastOptions = {}) => {
  const { description, duration, action } = options

  return sonnerToast.custom(
    (): React.ReactElement => (
      <Box color='secondary' className='w-full shadow-2xl md:w-lg'>
        <BoxContent className='gap-2'>
          <Column>
            <Heading size='h4'>{title}</Heading>
            {description && <Text className='text-sm text-content-tertiary'>{description}</Text>}
          </Column>

          {action && (
            <Button color='primary' onClick={action.onClick}>
              {action.label}
            </Button>
          )}
        </BoxContent>
      </Box>
    ),
    { duration }
  )
}
