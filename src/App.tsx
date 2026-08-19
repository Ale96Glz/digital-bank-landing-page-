import MainLayout from './layouts/main-layout'
import Hero from './sections/hero'
import Features from './sections/features'
import Articles from './sections/articles'

function App() {
  return (
    <MainLayout>
      <Hero />
      <Features />
      <Articles />
    </MainLayout>
  )
}

export default App
