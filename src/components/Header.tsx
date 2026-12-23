type HeaderProps = {
  title: string
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="header">
      <h2>{title}</h2>
      <nav>
        <a href="#home">Головна</a>
        <a href="#about">Про сайт</a>
        <a href="#contacts">Контакти</a>
      </nav>
    </header>
  )
}
