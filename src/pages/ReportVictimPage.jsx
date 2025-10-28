import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './ReportVictimPage.css'

function ReportVictimPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    myGameId: '',
    myFriendCode: '',
    myPassword: '',
    scamType: ''
  })

  const scamTypes = [
    '메소 사기',
    '택배 사기',
    '물통 사기',
    '파퀘 런',
    '검사',
    '기타'
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('피해 사례 등록:', formData)
    // TODO: API 호출
    alert('피해 사례가 등록되었습니다.')
    navigate('/')
  }

  return (
    <div className="report-victim-page">
      <header className="page-header">
        <h2>피해 사례 등록하기</h2>
        <button onClick={() => navigate(-1)} className="back-button">← 돌아가기</button>
      </header>

      <main className="form-content">
        <div className="notice-box">
          <h3>❌스크린샷 및 동영상 필수</h3>
          <ol>
            <li>피해 관련을 위해 스크린샷과 동영상을 필수로 첨부해 주셔야 합니다</li>
            <li>모든 습인 과정은 봇이 아닌 '운영진'이 직접 검수하고 승인합니다</li>
            <li>해당 시스템에 등록된 경우 할인 등록 재시자 본인만 삭제 가능합니다</li>
            <li>게시물 삭제는 조정을 통해 피해자와 연락하여 직접 합의 하셔야 합니다</li>
          </ol>
        </div>

        <form className="report-form" onSubmit={handleSubmit}>
          <h3>본인 정보 입력하기</h3>

          <div className="form-row">
            <div className="form-group">
              <label>메랜 ID</label>
              <input
                type="text"
                name="myGameId"
                placeholder="(필수 입력란)"
                value={formData.myGameId}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>메랜 친구 코드</label>
              <input
                type="text"
                name="myFriendCode"
                placeholder="#012AbcD"
                value={formData.myFriendCode}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>캐시물 비밀번호</label>
              <input
                type="password"
                name="myPassword"
                placeholder="(필수 입력란)"
                value={formData.myPassword}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>유형 선택</label>
              <select
                name="scamType"
                value={formData.scamType}
                onChange={handleChange}
                required
                className="form-select"
              >
                <option value="">(선택하세요)</option>
                {scamTypes.map((type, index) => (
                  <option key={index} value={type}>{index + 1}. {type}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="button-group">
            <button type="button" onClick={() => navigate(-1)} className="btn-secondary">
              아니...다음에 할게요
            </button>
            <button type="submit" className="btn-primary">
              다음으로
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}

export default ReportVictimPage
