import { useEffect } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Contact from './Contact'
import Journey from './Journey'
import Work from './Work'

function ScrollToTarget() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
    const page = { '/contact': 'Contact · ', '/journey': 'Journey · ' }[pathname] ?? ''
    document.title = `${page}Nasir Treasure`
  }, [pathname, hash, key])
  return null
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollToTarget />
      <header className="top">
        <Link className="mark" to="/" aria-label="Home"><i /><i /><i /></Link>
        <nav>
          <Link to="/#work">Work</Link>
          <Link to="/#skills">Skills</Link>
          <NavLink to="/journey">Journey</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>
      <main id="main">
        <Routes>
          <Route path="/contact" element={<Contact />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="*" element={<Work />} />
        </Routes>
      </main>
      <footer>
        <span className="mark" aria-hidden="true"><i /><i /><i /></span>
        <span>Nasir Treasure</span>
        <a href="https://github.com/auraluvsu">github.com/auraluvsu</a>
      </footer>
    </>
  )
}
