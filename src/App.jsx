import Loader from './components/Loader/Loader'
import Header from './components/Header/Header'
import Hero   from './components/Hero/Hero'
import About  from './components/About/About'
import Skills    from './components/Skills/Skills'
import Formation from './components/Formation/Formation'
import Projects  from './components/Projects/Projects'
import Contact   from './components/Contact/Contact'
import Footer    from './components/Footer/Footer'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import { useLoader } from './scripts/useLoader'

function App() {
  const { isLoading } = useLoader()

  return (
    <>
      {isLoading && <Loader />}
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Formation />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default App
