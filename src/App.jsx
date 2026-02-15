import { useState, useEffect } from 'react'
import './App.css'
import Login from './components/Login'
import Game from './components/Game'
import Store from './components/Store'
import Scoreboard from './components/Scoreboard'

const UPGRADES_BASE = [
  { id: 'salsa',  name: 'Salsa',   costBase: 15,   bonus: 1,   owned: 0, img: 'salsa' },
  { id: 'taco',   name: 'Taco+',   costBase: 100,  bonus: 5,   owned: 0, img: 'taco' },
  { id: 'camion', name: 'Camion',   costBase: 500,  bonus: 20,  owned: 0, img: 'camion' },
]

const MULTIPLIERS_BASE = [
  { id: 'guac',    name: 'Guacamole', costBase: 50,   mult: 2, owned: 0, img: 'avocado' },
  { id: 'piment',  name: 'Piment',    costBase: 500,  mult: 3, owned: 0, img: 'piment' },
]

function getCost(base, owned) {
  return Math.floor(base * Math.pow(1.15, owned))
}

function loadGame(username) {
  try {
    const data = JSON.parse(localStorage.getItem(`tacoSave_${username}`))
    if (data) return data
  } catch (e) { }
  return null
}

function saveGame(username, data) {
  localStorage.setItem(`tacoSave_${username}`, JSON.stringify(data))
}

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    return localStorage.getItem('tacoCurrentUser') || null
  })

  const [cookies, setCookies] = useState(0)
  const [totalCookies, setTotalCookies] = useState(0)
  const [totalClicks, setTotalClicks] = useState(0)
  const [autoProduction, setAutoProduction] = useState(0)
  const [multiplier, setMultiplier] = useState(1)
  const [upgrades, setUpgrades] = useState(UPGRADES_BASE)
  const [multipliers, setMultipliers] = useState(MULTIPLIERS_BASE)
  const [achievements, setAchievements] = useState([])

  useEffect(() => {
    if (!currentUser) return
    const saved = loadGame(currentUser)
    if (saved) {
      setCookies(saved.cookies ?? 0)
      setTotalCookies(saved.totalCookies ?? 0)
      setTotalClicks(saved.totalClicks ?? 0)
      setAutoProduction(saved.autoProduction ?? 0)
      setMultiplier(saved.multiplier ?? 1)
      setUpgrades(saved.upgrades ?? UPGRADES_BASE)
      setMultipliers(saved.multipliers ?? MULTIPLIERS_BASE)
      setAchievements(saved.achievements ?? [])
    } else {
      setCookies(0)
      setTotalCookies(0)
      setTotalClicks(0)
      setAutoProduction(0)
      setMultiplier(1)
      setUpgrades(UPGRADES_BASE)
      setMultipliers(MULTIPLIERS_BASE)
      setAchievements([])
    }
  }, [currentUser])

  useEffect(() => {
    if (!currentUser) return
    const interval = setInterval(() => {
      const gain = autoProduction * multiplier
      if (gain > 0) {
        setCookies(c => c + gain)
        setTotalCookies(t => t + gain)
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [autoProduction, multiplier, currentUser])

  useEffect(() => {
    if (!currentUser) return
    const data = { cookies, totalCookies, totalClicks, autoProduction, multiplier, upgrades, multipliers, achievements }
    saveGame(currentUser, data)
  }, [cookies, totalCookies, totalClicks, autoProduction, multiplier, upgrades, multipliers, achievements, currentUser])

  useEffect(() => {
    const thresholds = [100, 1000, 10000, 100000, 1000000]
    const newOnes = thresholds.filter(t => totalCookies >= t && !achievements.includes(t))
    if (newOnes.length > 0) {
      setAchievements(prev => [...prev, ...newOnes])
    }
  }, [totalCookies])

  function handleLogin(username) {
    setCurrentUser(username)
    localStorage.setItem('tacoCurrentUser', username)
  }

  function handleLogout() {
    setCurrentUser(null)
    localStorage.removeItem('tacoCurrentUser')
  }

  function handleClick() {
    setCookies(c => c + multiplier)
    setTotalCookies(t => t + multiplier)
    setTotalClicks(n => n + 1)
  }

  function buyUpgrade(id) {
    setUpgrades(prev => prev.map(u => {
      if (u.id !== id) return u
      const cost = getCost(u.costBase, u.owned)
      if (cookies < cost) return u
      setCookies(c => c - cost)
      setAutoProduction(p => p + u.bonus)
      return { ...u, owned: u.owned + 1 }
    }))
  }

  function buyMultiplier(id) {
    setMultipliers(prev => prev.map(m => {
      if (m.id !== id) return m
      const cost = getCost(m.costBase, m.owned)
      if (cookies < cost) return m
      setCookies(c => c - cost)
      setMultiplier(v => v + m.mult)
      return { ...m, owned: m.owned + 1 }
    }))
  }

  function resetGame() {
    setCookies(0)
    setTotalCookies(0)
    setTotalClicks(0)
    setAutoProduction(0)
    setMultiplier(1)
    setUpgrades(UPGRADES_BASE)
    setMultipliers(MULTIPLIERS_BASE)
    setAchievements([])
    if (currentUser) {
      localStorage.removeItem(`tacoSave_${currentUser}`)
    }
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} />
  }

  const perSecond = autoProduction * multiplier
  const perMinute = perSecond * 60

  return (
    <div className="app">
      <header className="header">
        <h1> Taco Clicker</h1>
        <div className="user-section">
          <span className="user-name">{currentUser}</span>
          <button className="reset-btn" onClick={resetGame}>Réinitialiser</button>
          <button className="logout-btn" onClick={handleLogout}>Déconnexion</button>
        </div>
      </header>

      <Scoreboard
        totalCookies={totalCookies}
        totalClicks={totalClicks}
        perSecond={perSecond}
        perMinute={perMinute}
        achievements={achievements}
        username={currentUser}
      />

      <Game
        cookies={cookies}
        multiplier={multiplier}
        perSecond={perSecond}
        handleClick={handleClick}
      />

      <Store
        cookies={cookies}
        upgrades={upgrades}
        multipliers={multipliers}
        getCost={getCost}
        buyUpgrade={buyUpgrade}
        buyMultiplier={buyMultiplier}
      />

      <footer className="footer">
        <p>Taco Clicker — <a href="https://github.com/Mistoruu" target="_blank" rel="noopener noreferrer">GitHub</a></p>
      </footer>
    </div>
  )
}

export default App