import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'destructive'
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default:     'bg-[#EBC14E] text-black',
    secondary:   'bg-gray-100 text-gray-700',
    outline:     'border border-gray-300 text-gray-700 bg-white',
    destructive: 'bg-red-100 text-red-700',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
