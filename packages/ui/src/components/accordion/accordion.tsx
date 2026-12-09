'use client'

import type React from 'react'
import { useId, useState } from 'react'

import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

import type { AccordionProps } from '@/components/accordion/types'

export const Accordion: React.FC<AccordionProps> = ({
  items,
  name,
  defaultOpen = [],
  className,
  ...props
}: AccordionProps): React.ReactNode => {
  const baseId = useId()
  const [openItems, setOpenItems] = useState<string[]>(defaultOpen)

  const toggleItem = (id: string) => {
    setOpenItems((current) => {
      if (current.includes(id)) {
        return current.filter((itemId) => itemId !== id)
      }

      return name ? [id] : [...current, id]
    })
  }

  return (
    <div
      {...props}
      className={cn(
        'w-full divide-y divide-outline overflow-hidden rounded-2xl border border-outline bg-surface-primary',
        className
      )}
    >
      {items.map((item, index) => {
        const id = item.id ?? String(index)
        const isOpen = openItems.includes(id)

        return (
          <div key={id}>
            <button
              type='button'
              id={`${baseId}-${id}-trigger`}
              aria-expanded={isOpen}
              aria-controls={`${baseId}-${id}-content`}
              disabled={item.disabled}
              onClick={() => toggleItem(id)}
              className={cn(
                'flex w-full cursor-pointer select-none items-center justify-between gap-3 px-4 py-3 text-left font-medium text-content-primary',
                item.disabled && 'cursor-not-allowed opacity-50'
              )}
            >
              {item.title}
              <ChevronDown
                className={cn(
                  'size-4 shrink-0 opacity-60 transition-transform duration-300',
                  isOpen && 'rotate-180'
                )}
              />
            </button>

            <section
              id={`${baseId}-${id}-content`}
              aria-labelledby={`${baseId}-${id}-trigger`}
              inert={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              )}
            >
              <div className='overflow-hidden'>
                <div className='px-4 pb-4 text-sm text-content-secondary'>{item.content}</div>
              </div>
            </section>
          </div>
        )
      })}
    </div>
  )
}
