import type { AlertType } from '../types'

type AlertProps = {
  message?: string
  type: AlertType
}

export function Alert({ message, type }: AlertProps) {
  if (!message || !message.trim()) {
    return null
  }

  return <div className={`alert alert-${type}`}>{message}</div>
}