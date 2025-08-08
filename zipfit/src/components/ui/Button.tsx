import { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
}

export function Button({ className, variant = 'primary', ...props }: Props) {
  const styles = {
    primary: 'bg-lime text-charcoal hover:brightness-95',
    secondary: 'bg-white/10 text-offwhite hover:bg-white/20',
    ghost: 'bg-transparent text-offwhite hover:bg-white/10',
  }[variant]

  return (
    <button
      className={cn('rounded-md px-4 py-2 text-sm font-medium transition', styles, className)}
      {...props}
    />
  )
}

export function cn(...classes: Array<string | undefined | false | null>) {
  return classes.filter(Boolean).join(' ')
}