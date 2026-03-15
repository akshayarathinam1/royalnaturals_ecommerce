import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import React from 'react'

const buttonVariants = cva(
  'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        primary:   'bg-[#EBC14E] hover:bg-[#DD8105] text-black hover:shadow-md',
        secondary: 'border-2 border-[#EBC14E] text-[#DD8105] hover:bg-[#EBC14E] hover:text-black',
        outline:   'border border-gray-200 text-gray-700 bg-white hover:border-[#EBC14E] hover:text-[#DD8105]',
        ghost:     'text-gray-600 hover:bg-gray-100',
        danger:    'bg-red-500 hover:bg-red-600 text-white',
        dark:      'bg-black hover:bg-gray-900 text-white',
      },
      size: {
        sm:   'px-3 py-1.5 text-sm',
        md:   'px-5 py-2.5 text-sm',
        lg:   'px-7 py-3.5 text-base',
        icon: 'w-9 h-9',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
)
Button.displayName = 'Button'
