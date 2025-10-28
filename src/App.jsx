import { useState } from 'react'
import './App.css'

function App() {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    console.log('검색어:', searchQuery)
    // TODO: API 호출
  }

  return (
    <div className="app">
      <header className="header">
        <div className="stats">
          <span>오늘의 사기 건수 xx,xxx</span>
          <span>누적 등록 건수 xx,xxx</span>
        </div>
      </header>

      <main className="main-content">
        <div className="hero-section">
          <div className="logo-container">
            <h1 className="logo">ME CHEAT</h1>
            <p className="subtitle">메랜ID(소셜코드) · 디코ID · 카톡ID(실명) · 계좌번호 통합 조회 시스템</p>
          </div>

          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-container">
              <input
                type="text"
                className="search-input"
                placeholder="마치트에서 신박한 사기꾼들을 검색하세요!"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="search-button">
                🔍
              </button>
            </div>

            <div className="search-options">
              <label className="option-label">게임 ID</label>
              <label className="option-label">유저식별 코드 (#1abcd2FG)</label>
              <label className="option-label">디스코드 아이디</label>
              <label className="option-label">계좌번호</label>
              <label className="option-label">휴대폰 번호</label>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

export default App
