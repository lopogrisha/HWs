import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import { Main } from './components/Main'
import { Footer } from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header title="First HW" />
      <div className="content">
        <Sidebar />
        <Main title="Test main" />
      </div>
      <Footer email="test@example.com" />
    </div>
  )
}

export default App
