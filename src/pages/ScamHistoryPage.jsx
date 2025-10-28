import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './ScamHistoryPage.css'

function ScamHistoryPage() {
  const navigate = useNavigate()
  const [history, setHistory] = useState([])

  useEffect(() => {
    // TODO: API 호출로 대체
    const mockHistory = [
      {
        id: 1,
        date: '2025.10.22',
        type: '택배사기',
        victim: '피해자: 메기꾼',
        screenshot: true
      },
      {
        id: 2,
        date: '2025.12.25',
        type: '택배사기',
        victim: '피해자: 크리스마스로날두',
        screenshot: true
      },
      {
        id: 3,
        date: '2026.01.01',
        type: '카니발 먹튀',
        victim: '피해자: 신년복르스',
        screenshot: true
      }
    ]
    setHistory(mockHistory)
  }, [])

  return (
    <div className="scam-history-page">
      <header className="page-header">
        <h2>메치트 님의 <span className="highlight">사기</span> 이력 상세보기</h2>
        <button onClick={() => navigate(-1)} className="back-button">← 돌아가기</button>
      </header>

      <main className="history-content">
        <div className="stats-bar">
          <div className="stat">
            사기 횟수 <strong>{history.length}회</strong>
          </div>
          <div className="stat">
            방해 행위 <strong>7회</strong>
          </div>
        </div>

        <div className="timeline">
          <div className="timeline-label">
            <span className="arrow-down">⬇</span>
            <span>시간흐름</span>
          </div>

          <div className="timeline-items">
            {history.map((item, index) => (
              <div key={item.id} className="timeline-item">
                <div className="timeline-marker">{index + 1}</div>
                <div className="timeline-content">
                  <h3>사기 횟수 {item.id}회</h3>
                  <p className="date">- {item.date}. {item.type}({item.victim})</p>
                  {item.screenshot && (
                    <div className="screenshot-box">
                      <div className="screenshot-placeholder">
                        [스크린샷 이미지 영역]
                      </div>
                      <div className="scroll-indicator">
                        <span className="arrow-right">➡</span>
                        <span>스크롤</span>
                      </div>
                    </div>
                  )}
                  <p className="more-info">•<br />•<br />•</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default ScamHistoryPage
