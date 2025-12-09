# 배포 가이드 (Deployment Guide)

이 Next.js 프로젝트를 무료로 배포하는 방법을 안내합니다.

## 🚀 추천: Vercel (가장 쉬움)

Vercel은 Next.js를 만든 회사이므로 가장 적합하고 간단합니다.

### 장점
- ✅ 완전 무료 (개인 프로젝트)
- ✅ GitHub 연동으로 자동 배포
- ✅ 커스텀 도메인 지원
- ✅ SSL 인증서 자동 제공
- ✅ 전 세계 CDN
- ✅ 빌드 및 배포 자동화

### 배포 방법

#### 1단계: GitHub에 코드 업로드

```bash
# 프로젝트 디렉토리로 이동
cd projects/my-awesome-shoppingmall

# Git 초기화 (아직 안 했다면)
git init

# GitHub에 새 저장소 생성 후 연결
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/사용자명/my-awesome-shoppingmall.git
git push -u origin main
```

#### 2단계: Vercel에 배포

1. **Vercel 가입**
   - https://vercel.com 접속
   - "Sign Up" 클릭
   - GitHub 계정으로 로그인 (권장)

2. **프로젝트 Import**
   - 대시보드에서 "Add New..." → "Project" 클릭
   - GitHub 저장소 선택
   - 프로젝트 설정:
     - Framework Preset: Next.js (자동 감지됨)
     - Root Directory: `./` (기본값)
     - Build Command: `npm run build` (자동)
     - Output Directory: `.next` (자동)
   - "Deploy" 클릭

3. **배포 완료**
   - 약 1-2분 후 배포 완료
   - `https://프로젝트명.vercel.app` 주소로 접속 가능

#### 3단계: 환경 변수 설정 (필요시)
- 프로젝트 설정 → Environment Variables에서 추가

---

## 🌐 다른 무료 배포 옵션

### 1. Netlify

**장점:**
- 무료 플랜 제공
- GitHub 연동 쉬움
- 폼 처리 기능 포함

**배포 방법:**
1. https://netlify.com 접속 및 가입
2. "Add new site" → "Import an existing project"
3. GitHub 저장소 선택
4. 빌드 설정:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. "Deploy site" 클릭

---

### 2. Railway

**장점:**
- 무료 크레딧 제공 ($5/월)
- 데이터베이스 쉽게 추가 가능

**배포 방법:**
1. https://railway.app 접속 및 가입
2. "New Project" → "Deploy from GitHub repo"
3. 저장소 선택
4. 자동으로 빌드 및 배포

---

### 3. Render

**장점:**
- 무료 플랜 제공
- 자동 SSL
- 쉬운 설정

**배포 방법:**
1. https://render.com 접속 및 가입
2. "New +" → "Web Service"
3. GitHub 저장소 연결
4. 설정:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
5. "Create Web Service" 클릭

---

## 📋 배포 전 체크리스트

### 필수 확인 사항

- [ ] `package.json`에 빌드 스크립트가 있는지 확인
  ```json
  "scripts": {
    "build": "next build",
    "start": "next start"
  }
  ```

- [ ] `.gitignore`에 다음이 포함되어 있는지 확인
  ```
  .next
  node_modules
  .env*.local
  ```

- [ ] 환경 변수가 있다면 배포 플랫폼에 설정

- [ ] 빌드 테스트 (로컬)
  ```bash
  npm run build
  npm start
  ```

---

## 🔧 문제 해결

### 빌드 에러 발생 시

1. **로컬에서 빌드 테스트**
   ```bash
   npm run build
   ```

2. **의존성 재설치**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **TypeScript 에러 확인**
   ```bash
   npm run lint
   ```

### 환경 변수 설정

환경 변수가 필요한 경우:
- Vercel: Project Settings → Environment Variables
- Netlify: Site Settings → Environment Variables

---

## 📝 커스텀 도메인 연결

### Vercel
1. Project Settings → Domains
2. 도메인 추가
3. DNS 설정 안내에 따라 설정

### Netlify
1. Site Settings → Domain Management
2. "Add custom domain" 클릭
3. DNS 설정 안내에 따라 설정

---

## 💡 추천 순서

1. **Vercel** (가장 쉬움, Next.js 최적화)
2. **Netlify** (Vercel 대안)
3. **Railway** (데이터베이스 필요 시)
4. **Render** (다른 옵션)

---

## 🎉 배포 후

배포가 완료되면:
- 자동으로 HTTPS 적용
- GitHub에 푸시할 때마다 자동 재배포
- 프리뷰 URL로 변경사항 미리보기 가능

---

## 📚 참고 자료

- [Vercel 공식 문서](https://vercel.com/docs)
- [Next.js 배포 가이드](https://nextjs.org/docs/deployment)
- [Netlify Next.js 가이드](https://docs.netlify.com/integrations/frameworks/nextjs/)

