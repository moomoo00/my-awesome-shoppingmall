# 🚀 Vercel 배포 완전 초보자 가이드

이 가이드는 처음 배포하는 분들을 위한 상세한 단계별 설명입니다.

---

## 📋 준비물

1. **GitHub 계정** (없으면 만들어야 합니다)
2. **Git 설치** (아직 안 했다면)
3. **프로젝트 코드** (이미 있음 ✅)

---

## 1단계: Git 설치 확인 및 설정

### Git이 설치되어 있는지 확인

1. **Windows PowerShell** 또는 **명령 프롬프트**를 엽니다
2. 다음 명령어를 입력합니다:
   ```bash
   git --version
   ```
3. 버전이 나오면 설치되어 있는 것입니다
   - 예: `git version 2.40.0`

### Git이 없다면 설치하기

1. https://git-scm.com/download/win 접속
2. "Download for Windows" 클릭
3. 다운로드한 파일 실행
4. 설치 중 **모든 옵션을 기본값으로** 두고 "Next" 클릭
5. 설치 완료 후 컴퓨터 재시작

### Git 사용자 정보 설정 (처음 한 번만)

PowerShell이나 명령 프롬프트에서:

```bash
git config --global user.name "당신의 이름"
git config --global user.email "당신의이메일@example.com"
```

예시:
```bash
git config --global user.name "홍길동"
git config --global user.email "hong@example.com"
```

---

## 2단계: GitHub 계정 만들기

### GitHub 가입하기

1. **https://github.com** 접속
2. 오른쪽 위 **"Sign up"** 클릭
3. 정보 입력:
   - Username (사용자명)
   - Email (이메일)
   - Password (비밀번호)
4. 이메일 인증 완료

---

## 3단계: GitHub에 저장소 만들기

### 새 저장소 생성

1. GitHub에 로그인
2. 오른쪽 위 **"+"** 아이콘 클릭 → **"New repository"** 선택
3. 저장소 설정:
   - **Repository name**: `my-awesome-shoppingmall` (또는 원하는 이름)
   - **Description**: "나의 쇼핑몰 프로젝트" (선택사항)
   - **Public** 선택 (무료로 사용하려면)
   - ⚠️ **"Initialize this repository with a README" 체크하지 마세요!**
   - ⚠️ **"Add .gitignore" 체크하지 마세요!**
   - ⚠️ **"Choose a license" 선택하지 마세요!**
4. **"Create repository"** 클릭

### 저장소 주소 복사하기

생성된 페이지에서 주소를 복사합니다:
- 예: `https://github.com/사용자명/my-awesome-shoppingmall.git`
- 또는 초록색 **"Code"** 버튼 클릭 → 주소 복사

---

## 4단계: 프로젝트를 Git으로 관리하기

### PowerShell 또는 명령 프롬프트 열기

1. **Windows 키 + R** 누르기
2. `powershell` 입력 후 Enter
3. 또는 시작 메뉴에서 "PowerShell" 검색

### 프로젝트 폴더로 이동

```powershell
cd D:\cursorstudy\projects\my-awesome-shoppingmall
```

### Git 초기화

```powershell
git init
```

출력: `Initialized empty Git repository in ...`

### 모든 파일 추가

```powershell
git add .
```

### 첫 번째 커밋 (저장)

```powershell
git commit -m "첫 번째 커밋: 쇼핑몰 프로젝트"
```

### GitHub 저장소 연결

```powershell
git remote add origin https://github.com/사용자명/my-awesome-shoppingmall.git
```
⚠️ **"사용자명"을 본인의 GitHub 사용자명으로 바꾸세요!**

### 메인 브랜치 설정

```powershell
git branch -M main
```

### GitHub에 업로드

```powershell
git push -u origin main
```

**처음에는 GitHub 로그인 창이 뜰 수 있습니다:**
- 브라우저가 열리면 GitHub에 로그인
- 또는 Personal Access Token 필요할 수 있음 (아래 참고)

---

## 5단계: GitHub 인증 (Personal Access Token)

### Token 생성하기

1. GitHub 로그인
2. 오른쪽 위 프로필 클릭 → **"Settings"**
3. 왼쪽 메뉴 맨 아래 **"Developer settings"**
4. **"Personal access tokens"** → **"Tokens (classic)"**
5. **"Generate new token"** → **"Generate new token (classic)"**
6. 설정:
   - **Note**: "Vercel 배포용" (설명)
   - **Expiration**: 원하는 기간 선택
   - **Scopes**: `repo` 체크 (전체 체크됨)
7. **"Generate token"** 클릭
8. ⚠️ **토큰을 복사해두세요!** (다시 볼 수 없습니다)

### Token으로 로그인

PowerShell에서 다시 push 시도:
```powershell
git push -u origin main
```

- Username: GitHub 사용자명
- Password: **복사한 토큰** (비밀번호 아님!)

---

## 6단계: Vercel 가입 및 배포

### Vercel 가입하기

1. **https://vercel.com** 접속
2. **"Sign Up"** 클릭
3. **"Continue with GitHub"** 클릭 (가장 쉬움)
4. GitHub 로그인 정보 입력
5. 권한 승인 클릭

### 프로젝트 배포하기

1. Vercel 대시보드에서 **"Add New..."** 클릭
2. **"Project"** 선택
3. **"Import Git Repository"** 섹션에서:
   - GitHub 저장소 목록에서 `my-awesome-shoppingmall` 찾기
   - **"Import"** 클릭

4. **프로젝트 설정** (대부분 자동으로 설정됨):
   - **Framework Preset**: `Next.js` (자동 감지)
   - **Root Directory**: `./` (그대로 두기)
   - **Build Command**: `npm run build` (자동)
   - **Output Directory**: `.next` (자동)
   - **Install Command**: `npm install` (자동)

5. **"Deploy"** 버튼 클릭

### 배포 대기

- 빌드 진행 상황이 화면에 표시됩니다
- 약 **1-3분** 정도 소요됩니다
- "Building..." → "Deploying..." → "Ready" 순서로 진행

---

## 7단계: 배포 완료 확인

### 배포 성공!

배포가 완료되면:
- ✅ **"Congratulations!"** 메시지 표시
- 🌐 **배포된 사이트 주소** 표시
  - 예: `https://my-awesome-shoppingmall.vercel.app`
- **"Visit"** 버튼 클릭하면 사이트 확인 가능!

---

## 🎉 완료!

이제 사이트가 인터넷에 공개되었습니다!

### 자동 배포 설정

앞으로 코드를 수정하면:
1. GitHub에 push만 하면
2. Vercel이 자동으로 다시 배포합니다!

```powershell
git add .
git commit -m "변경사항 설명"
git push
```

---

## ❓ 문제 해결

### "git: command not found" 오류

→ Git이 설치되지 않았습니다. 1단계로 돌아가서 Git을 설치하세요.

### "fatal: not a git repository" 오류

→ 프로젝트 폴더에서 `git init`을 실행하지 않았습니다. 4단계를 다시 확인하세요.

### "Permission denied" 오류

→ GitHub 인증이 안 되었습니다. 5단계 Personal Access Token을 확인하세요.

### "Build failed" 오류

→ 로컬에서 먼저 테스트:
```powershell
npm run build
```
에러가 나면 수정 후 다시 push하세요.

### GitHub에 push가 안 될 때

1. 저장소 주소가 맞는지 확인
2. Personal Access Token이 올바른지 확인
3. 저장소가 Public인지 확인

---

## 📝 요약 체크리스트

- [ ] Git 설치 확인
- [ ] GitHub 계정 만들기
- [ ] GitHub에 새 저장소 만들기
- [ ] 프로젝트 폴더에서 `git init`
- [ ] `git add .`
- [ ] `git commit -m "메시지"`
- [ ] `git remote add origin 주소`
- [ ] `git push -u origin main`
- [ ] Vercel 가입 (GitHub로)
- [ ] Vercel에서 프로젝트 Import
- [ ] Deploy 클릭
- [ ] 배포 완료 확인!

---

## 🆘 도움이 필요하면

- Vercel 공식 문서: https://vercel.com/docs
- GitHub 가이드: https://guides.github.com
- Git 가이드: https://git-scm.com/doc

**모든 단계를 차근차근 따라하시면 성공할 수 있습니다! 화이팅! 💪**

