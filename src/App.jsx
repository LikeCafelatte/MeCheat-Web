import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SearchResultPage from './pages/SearchResultPage'
import ReportVictimPage from './pages/ReportVictimPage'
import ReportScammerPage from './pages/ReportScammerPage'
import ScamHistoryPage from './pages/ScamHistoryPage'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchResultPage />} />
        <Route path="/report-victim" element={<ReportVictimPage />} />
        <Route path="/report-scammer" element={<ReportScammerPage />} />
        <Route path="/scam-history" element={<ScamHistoryPage />} />
      </Routes>
    </Router>
  )
}

export default App
