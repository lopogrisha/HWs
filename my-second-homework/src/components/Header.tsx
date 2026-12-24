import type { MenuItem } from '../types'

type HeaderProps = {
  menu: MenuItem[]
  userName: string
  isLoggedIn: boolean
  isOnline: boolean
}

export function Header({ menu, userName, isLoggedIn, isOnline }: HeaderProps) {
  return (
    <header className="header">
      <a className="logo" href="#home">ReactShop</a>

      <nav className="navigation">
        {menu.map((item) => (
          <a key={item.id} href={item.href}>{item.title}</a>
        ))}
      </nav>

      <div className="header-user">
        {isLoggedIn ? <span>Hello, {userName}!</span> : <span>Guest</span>}
        <span className={isOnline ? 'status online' : 'status offline'}>
          {isOnline ? 'Online' : 'Offline'}
        </span>
      </div>
    </header>
  )
}