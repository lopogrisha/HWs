type FooterProps = {
  email: string
}

export function Footer({ email }: FooterProps) {
  return (
    <footer className="footer" id="contacts">
      <p>Contacts: <a href={`mailto:${email}`}>{email}</a></p>
      <p>© 2026</p>
    </footer>
  )
}