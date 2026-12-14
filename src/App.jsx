import { Routes, Route } from 'react-router-dom'
import useTheme from './hooks/useTheme'
import useBackgroundMusic from './hooks/useBackgroundMusic'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Quests from './components/Quests'
import Contact from './components/Contact'
import NotFound from './components/NotFound'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import MusicButton from './components/MusicButton'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  // The theme and music live in App, which never unmounts, so changing pages
  // does not reset the theme or stop the music.
  const { theme, toggleTheme } = useTheme()
  const music = useBackgroundMusic()

  return (
    <>
      <ScrollToTop />
      <Background />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        {/* Routes shows ONE page at a time: the Route whose path matches the URL. */}
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/quests" element={<Quests />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MusicButton playing={music.playing} error={music.error} onToggle={music.toggle} />
      <BackToTop />
    </>
  )
}
