import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import { Main } from './components/Main'
import { Footer } from './components/Footer'
import type { MenuItem, ProductItem, UserProfile } from './types'
import './App.css'

const menu: MenuItem[] = [
  { id: 1, title: 'Home', href: '#home' },
  { id: 2, title: 'Catalog', href: '#catalog' },
  { id: 3, title: 'Contacts', href: '#contacts' },
]

const products: ProductItem[] = [
  {
    id: 1,
    title: 'Test product 1',
    description: 'Test description',
    price: 1299,
    isNew: true,
    inStock: true,
  },
  {
    id: 2,
    title: 'Test product 2',
    description: 'Test description',
    price: 1899,
    sale: true,
    inStock: true,
  },
  {
    id: 3,
    title: 'Test product 3',
    description: 'Test description',
    price: 799,
    isNew: true,
    sale: true,
    inStock: false,
  },
  {
    id: 4,
    title: 'Test product 4',
    description: 'Test description',
    price: 399,
    inStock: true,
  },
]

const user: UserProfile = {
  name: 'Denys',
  email: 'denys@example.com',
  role: 'admin',
}

function App() {
  return (
    <div className="app">
      <Header
        menu={menu}
        userName={user.name}
        isLoggedIn={true}
        isOnline={true}
      />
      <div className="content">
        <Sidebar user={user} />
        <Main title="Welcome!" products={products} />
      </div>
      <Footer email="denyscontact@example.com" />
    </div>
  )
}

export default App