import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import './SearchResultPage.css'

function SearchResultPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const query = searchParams.get('q')

  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: API 호출로 대체
    setTimeout(() => {
      // Mock data
      const mockResult = {
        isScammer: Math.random() > 0.5,
        scamCount: Math.floor(Math.random() * 10),
        disturbanceCount: Math.floor(Math.random() * 10),
        name: query
      }
      setResult(mockResult)
      setLoading(false)
    }, 1000)
  }, [query])

  const handleReportVictim = () => {
    navigate('/report-victim')
  }

  const handleViewHistory = () => {
    navigate('/scam-history')
  }

  if (loading) {
    return (
      <div className="search-result-page">
        <div className="loading">검색 중...</div>
      </div>
    )
  }

  return (
    <div className="search-result-page">
      <header className="page-header">
        <h2>메치트 님의 기록 결과</h2>
        <button onClick={() => navigate('/')} className="back-button">← 돌아가기</button>
      </header>

      <main className="result-content">
        <div className="result-card">
          {result.isScammer ? (
            <div className="scammer-result">
              <h1 className="result-title warning">조심하세요!!</h1>
              <p className="result-subtitle">해당 유저는 <span className="highlight">사기꾼</span>으로 보입니다!!</p>

              <div className="stats-box">
                <div className="stat-item">
                  <span className="stat-label">사기 횟수</span>
                  <span className="stat-value">{result.scamCount}회</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">방해 행위</span>
                  <span className="stat-value">{result.disturbanceCount}회</span>
                </div>
              </div>

              <button onClick={handleViewHistory} className="action-button primary">
                사기 이력 상세보기 🔍
              </button>
            </div>
          ) : (
            <div className="safe-result">
              <h1 className="result-title safe">안심하세요!!</h1>
              <p className="result-subtitle">해당 유저는 <span className="highlight-safe">건전한</span> 유저입니다</p>

              <div className="stats-box">
                <div className="stat-item">
                  <span className="stat-label">사기 횟수</span>
                  <span className="stat-value">0회</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">방해 행위</span>
                  <span className="stat-value">0회</span>
                </div>
              </div>

              <button onClick={handleReportVictim} className="action-button secondary">
                피해사례 등록하기 🔍
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default SearchResultPage
