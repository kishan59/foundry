import type { ComponentProps } from 'react'

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'

export interface BadgeProps extends ComponentProps<'span'> {
  tone?: BadgeTone
  mono?: boolean
}

const BASE_CLASSES = 'inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-medium'

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'bg-surface-subtle text-ink-muted',
  accent: 'bg-accent-soft text-accent',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger',
}

export function Badge({
  tone = 'neutral',
  mono = false,
  className = '',
  ...props
}: BadgeProps) {
  const classes = [BASE_CLASSES, TONE_CLASSES[tone], mono ? 'font-mono' : '', className]
    .filter(Boolean)
    .join(' ')

  return <span className={classes} {...props} />
}