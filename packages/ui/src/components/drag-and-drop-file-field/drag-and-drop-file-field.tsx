'use client'

import type React from 'react'
import { useId, useRef, useState } from 'react'

import { useOptionalFieldContext } from '@/components/field/context'
import { Heading } from '@/components/heading'
import { Column } from '@/components/column'
import { Upload } from 'lucide-react'
import { cn } from '@/lib/cn'

import { inputWrapperStyle } from '@/components/input/input.style'

import type { DragAndDropFileFieldProps } from '@/components/drag-and-drop-file-field/types'
import { Text } from '../text'

export const DragAndDropFileField: React.FC<DragAndDropFileFieldProps> = ({
  children = 'Choose files',
  className,
  contentClassName,
  description = 'Drag and drop files here, or click to browse.',
  color,
  name,
  id,
  disabled,
  required,
  onChange,
  onFiles,
  ...props
}: DragAndDropFileFieldProps): React.ReactNode => {
  const [dragging, setDragging] = useState(false)
  const [files, setFiles] = useState<File[]>([])

  const field = useOptionalFieldContext()
  const input = useRef<HTMLInputElement>(null)
  const generatedId = useId()
  const isDisabled = disabled ?? field?.disabled
  const fieldId = id ?? field?.id ?? generatedId

  const setSelectedFiles = (fileList: FileList) => {
    setFiles(Array.from(fileList))
    onFiles?.(fileList)
  }

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    setDragging(false)

    if (isDisabled || event.dataTransfer.files.length === 0) {
      return
    }

    if (input.current) {
      input.current.files = event.dataTransfer.files
    }

    setSelectedFiles(event.dataTransfer.files)
  }

  return (
    <label
      htmlFor={fieldId}
      onDragEnter={(event) => {
        event.preventDefault()
        setDragging(!isDisabled)
      }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={cn(
        inputWrapperStyle({ color, disabled: isDisabled }),
        'min-h-24 items-center px-6 py-4',
        !isDisabled && 'cursor-pointer',
        dragging && 'border-outline-accent hover:border-outline-accent',
        className
      )}
    >
      <input
        {...props}
        ref={input}
        name={name ?? field?.name}
        id={fieldId}
        type='file'
        disabled={isDisabled}
        required={required ?? field?.required}
        aria-invalid={props['aria-invalid'] ?? field?.invalid}
        aria-describedby={props['aria-describedby'] ?? field?.describedBy}
        onChange={(event) => {
          if (event.target.files) {
            setSelectedFiles(event.target.files)
          }

          onChange?.(event)
        }}
        className='sr-only'
      />

      <Column className={cn('w-full gap-1', contentClassName)}>
        <Heading size='h4' className='flex items-center gap-2'>
          <Upload className='size-4 shrink-0 opacity-60' />

          {children}
        </Heading>

        {description && files.length < 1 && (
          <Text className='text-sm text-content-tertiary'>{description}</Text>
        )}

        {files.length > 0 && (
          <Column className='gap-1 pt-1 opacity-60'>
            {files.map((file) => (
              <span key={`${file.name}-${file.size}-${file.lastModified}`} className='truncate'>
                {file.name}
              </span>
            ))}
          </Column>
        )}
      </Column>
    </label>
  )
}
