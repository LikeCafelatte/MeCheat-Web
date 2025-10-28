# MeCheat Web Frontend

MeCheat 사기꾼 조회 시스템의 웹 프론트엔드입니다.

## 기술 스택

- **React 19** - UI 라이브러리
- **Vite** - 빌드 도구
- **React Router** - 클라이언트 사이드 라우팅
- **Axios** - HTTP 클라이언트

## 시작하기

### 필수 요구사항

- Node.js 18 이상
- npm 또는 yarn

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속

### 빌드

```bash
npm run build
```

### 프리뷰

```bash
npm run preview
```

## 주요 기능

- 🔍 사기꾼 통합 검색 (게임ID, Discord, 전화번호, 이름, 계좌)
- 📊 검색 결과 표시 (건전한 유저 vs 사기꾼 판정)
- 📝 피해 사례 등록
- 📋 사기꾼 정보 등록
- 📜 사기 이력 상세보기

## 프로젝트 구조

```
MeCheat-Web/
├── src/
│   ├── components/     # 재사용 가능한 컴포넌트
│   ├── pages/          # 페이지 컴포넌트
│   ├── services/       # API 서비스
│   ├── assets/         # 정적 파일
│   ├── App.jsx         # 메인 앱 컴포넌트
│   └── main.jsx        # 진입점
├── index.html
└── vite.config.js
```

## API 연동

백엔드 API: MeCheat .NET 서버 (`http://localhost:5000`)

## 라이선스

MIT
