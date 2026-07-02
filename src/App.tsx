import { ThemeProvider } from './theme/ThemeContext'
import { Header } from './components/Header'
import { Card } from './components/Card'

function App() {
  return (
    <ThemeProvider>
      <Header />
      <main>
        <Card />
      </main>
    </ThemeProvider>
  )
}

export default App
