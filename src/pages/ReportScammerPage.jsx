import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './ReportScammerPage.css'

function ReportScammerPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    scammerGameId: '',
    scammerSocialCode: '',
    scammerDiscord: '',
    scammerPhone: '',
    scammerName: '',
    scammerAccount: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('사기꾼 등록:', formData)
    // TODO: API 호출
    alert('사기꾼 정보가 등록되었습니다.')
    navigate('/')
  }

  return (
    <div className="report-scammer-page">
      <header className="page-header">
        <h2>피해 사례 등록하기</h2>
        <button onClick={() => navigate(-1)} className="back-button">← 돌아가기</button>
      </header>

      <main className="form-content">
        <form className="report-form" onSubmit={handleSubmit}>
          <h3>부모 없는 사기꾼 공개하기</h3>

          <div className="form-row">
            <div className="form-group">
              <label>사기꾼 메랜 ID</label>
              <input
                type="text"
                name="scammerGameId"
                placeholder="(필수 입력란)"
                value={formData.scammerGameId}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>사기꾼 소셜 코드</label>
              <input
                type="text"
                name="scammerSocialCode"
                placeholder="#012AbcD"
                value={formData.scammerSocialCode}
                onChange={handleChange}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>사기꾼 디스코드</label>
              <input
                type="text"
                name="scammerDiscord"
                placeholder=""
                value={formData.scammerDiscord}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>사기꾼 폰번호</label>
              <input
                type="text"
                name="scammerPhone"
                placeholder=""
                value={formData.scammerPhone}
                onChange={handleChange}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>사기꾼 실명</label>
              <input
                type="text"
                name="scammerName"
                placeholder="카톡, 실명 외 등등"
                value={formData.scammerName}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>사기꾼 계좌번호</label>
              <input
                type="text"
                name="scammerAccount"
                placeholder=""
                value={formData.scammerAccount}
                onChange={handleChange}
                className="form-input"
              />
            </div>
          </div>

          <div className="upload-section">
            <button type="button" className="upload-button">
              스크린샷 및 동영상 등록<span className="required">(필수)</span>
            </button>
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

export default ReportScammerPage
