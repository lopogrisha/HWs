type FooterProps = {
  email: string
}

export function Footer({ email }: FooterProps) {
  return (
    <footer className="footer" id="contacts">
      <p>© 2026 First Footer</p>
      <p>Пошта: {email}</p>
    </footer>
  )
}
