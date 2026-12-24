export type AlertType = 'info' | 'success' | 'warning' | 'error'

export type UserRole = 'admin' | 'user'

export type MenuItem = {
  id: number
  title: string
  href: string
}

export type ProductItem = {
  id: number
  title: string
  description: string
  price: number
  isNew?: boolean
  sale?: boolean
  inStock: boolean
}

export type UserProfile = {
  name: string
  email: string
  role?: UserRole
}