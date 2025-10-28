import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './HomePage.css'

function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <div className="home-page">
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
              <span className="option-label">게임 ID</span>
              <span className="option-label">유저식별 코드 (#1abcd2FG)</span>
              <span className="option-label">디스코드 아이디</span>
              <span className="option-label">계좌번호</span>
              <span className="option-label">휴대폰 번호</span>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

export default HomePage
