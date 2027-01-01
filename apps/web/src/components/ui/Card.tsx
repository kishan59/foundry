import type { ComponentProps } from 'react'

export type CardVariant = 'default' | 'subtle'
export type CardPadding = 'none' | 'sm' | 'md'

export interface CardProps extends ComponentProps<'div'> {
  variant?: CardVariant
  padding?: CardPadding
}

const BASE_CLASSES = 'rounded-lg border'

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: 'border-border bg-surface',
  subtle: 'border-border-subtle bg-surface-subtle',
}

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
}

export function Card({
  variant = 'default',
  padding = 'md',
  className = '',
  ...props
}: CardProps) {
  const classes = [BASE_CLASSES, VARIANT_CLASSES[variant], PADDING_CLASSES[padding], className]
    .filter(Boolean)
    .join(' ')

  return <div className={classes} {...props} />
}