import type { UserProfile } from '../types'
import { Alert } from './Alert'
import { Section } from './Section'

type SidebarProps = {
  user: UserProfile
}

export function Sidebar({ user }: SidebarProps) {
  return (
    <aside className="sidebar">
      <Section title="User profile">
        <p><strong>{user.name}</strong></p>
        <p>{user.email}</p>
        <p>Role: {user.role ?? 'user'}</p>
      </Section>

      <Section title="Useful links" footer={<small>Thanks for visiting!</small>}>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#catalog">Catalog</a></li>
          <li><a href="#contacts">Contacts</a></li>
        </ul>
      </Section>

      <Alert type="info" message="Welcome!" />
      <Alert type="warning" message="" />
    </aside>
  )
}