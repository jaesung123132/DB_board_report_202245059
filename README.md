# Node.js 게시판 / 공지사항 커뮤니티

Express + MySQL 기반으로 구현한 간단한 커뮤니티 서비스입니다.  
사용자는 회원가입 후 로그인할 수 있으며, 게시판에서 글 작성·조회·수정·삭제(CRUD), 검색, 조회수 증가 기능을 사용할 수 있습니다.

---

## 주요 기능 (Features)

### 1. 회원 기능
- 회원가입  
- 로그인 / 로그아웃  
- 세션 기반 인증 처리 (express-session)

---

### 2. 게시판 기능
- 글 목록 보기 (Pagination 포함)  
- 글 상세 보기  
- 글 작성 (Create)  
- 글 수정 (Update)  
- 글 삭제 (Delete)  
- 조회수 자동 증가  
- 카테고리 분리 가능 (공지사항 / 일반게시판)

---

### 3. 검색 기능
- 제목 검색
- 키워드가 DB에 있다면 연관 검색어에 추가
---

### 4. UI / Frontend
- EJS 템플릿 엔진 사용  
- 기본적인 목록 / 상세 / 쓰기 / 수정 페이지 제공  
- 간단한 CSS 기반 UI

---

## 설치 및 실행 방법 (Installation & Run)

### 1. 프로젝트 다운로드
```bash
git clone https://github.com/사용자/레포명.git
cd 레포명
```

### 2. 패키지 설치
```bash
npm install
```

### 3. DB 설정  
config/db.js 파일의 설정 값을 본인 MySQL 환경에 맞게 수정합니다.

```js
module.exports = {
    host: 'localhost',
    user: 'root',
    password: '비밀번호',
    database: 'board_app',
};
```

### 4. 서버 실행
```bash
npm start
```
