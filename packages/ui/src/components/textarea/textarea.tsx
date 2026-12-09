'use client'

import type React from 'react'
import { useId } from 'react'

import { useOptionalFieldContext } from '@/components/field/context'
import { cn } from '@/lib/cn'

import { inputElementStyle, inputWrapperStyle } from '@/components/input/input.style'

import type { TextareaProps } from '@/components/textarea/types'

export const Textarea: React.FC<TextareaProps> = ({
  className,
  textareaClassName,
  color,
  name,
  id,
  disabled,
  required,
  ...props
}: TextareaProps): React.ReactNode => {
  const field = useOptionalFieldContext()
  const generatedId = useId()
  const isDisabled = disabled ?? field?.disabled
  const fieldId = id ?? field?.id ?? generatedId

  return (
    <label
      htmlFor={fieldId}
      className={cn(
        inputWrapperStyle({ color, disabled: isDisabled }),
        'min-h-24 items-start gap-4 px-4 py-3',
        className
      )}
    >
      <textarea
        {...props}
        name={name ?? field?.name}
        id={fieldId}
        disabled={isDisabled}
        required={required ?? field?.required}
        aria-invalid={props['aria-invalid'] ?? field?.invalid}
        aria-describedby={props['aria-describedby'] ?? field?.describedBy}
        className={cn(inputElementStyle, 'min-h-20 resize-y', textareaClassName)}
      />
    </label>
  )
}
