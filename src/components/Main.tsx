import heroImage from '../assets/hero.png'

type MainProps = {
  title: string
}

export function Main({ title }: MainProps) {
  return (
    <main className="main" id="home">
      <h1>{title}</h1>
      <p>
        First project on React
      </p>
      <p>
        Second test paragraph
      </p>
      <p>
        Third test paragraph
      </p>
      <img className="main-image" src={heroImage} alt="Website illustration" />
    </main>
  )
}
