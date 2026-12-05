# MIRAE Laboratory Website (updated on 2026-04-29 08:27)
연구실 웹사이트 프로젝트입니다.

## 프로젝트 구조

### Contents (마크다운 기반 자료)

편집 가능한 자료는 **public/contents/** 아래 마크다운(.md)으로 두고, 빌드 시 `public/data/*.json`으로 생성됩니다.
옵시디언 등에서 **public/contents** 폴더를 루트로 열면 md와 이미지 경로가 그대로 보입니다.

| 폴더 / 파일            | 생성되는 JSON                      | 사용 페이지 |
| ---------------------- | ---------------------------------- | ----------- |
| **professor.md** | `public/data/professor.json`     | Professor   |
| **people/*.md**  | `public/data/members.json`       | People      |
| **research.md**  | `public/data/research.json`      | 첫 페이지, Research |
| **archive/*.md** | `public/data/archive-index.json` | Archive     |

- **이미지·PDF**: `contents/files/` 에 두고, md에서는 `../files/이미지.png` 또는 사이트 기준 `/contents/files/이미지.png` 로 참조.
- **빌드**: `npm run build` 시 `build:archive` → `build:contents` → React 빌드 순으로 실행됩니다.
- 각 하위 폴더의 README에 frontmatter 형식이 정리되어 있습니다.

---

## 첫 페이지 · Research (research.md)

`public/contents/research.md` 한 파일에 첫 페이지 소개 문구, 주요 성과, 보유 기술·로드맵 그림 설명이 들어 있습니다.

- **intro**: 첫 페이지와 Research 페이지 위쪽에 나오는 소개 문구
- **highlights**: 주요 성과 카드. `summary` 는 첫 페이지, `body` 는 Research 페이지에 나옵니다. `status` 는 진행 중인 항목에만 적습니다.
- **figures**: 보유 기술·로드맵 그림. `home: true` 인 그림 하나가 첫 페이지에도 나옵니다.
- 연구분야 목록은 `professor.md` 의 `researchAreas` 를 그대로 씁니다.

### 한국어 / 영어

- 문구마다 `ko:` 와 `en:` 을 함께 적습니다. 한쪽만 적으면 두 화면에 같은 문구가 나옵니다.
- 화면 언어는 방문자 기기의 시간대로 정합니다. 한국(Asia/Seoul)이면 한국어, 그 밖이면 영어입니다.
- 방문자가 메뉴의 언어 버튼을 누르면 그 선택이 우선하고 다음 방문에도 유지됩니다.
- 주소 끝에 `?lang=en` 또는 `?lang=ko` 를 붙이면 그 언어로 열립니다. (예: `https://miraelab.ai/Research?lang=en`)
- 메뉴·제목 같은 고정 문구는 `src/i18n.js` 에 있습니다.
- Professor 페이지의 영어 내용은 `professor.md` 맨 아래 `en:` 블록에 있습니다. 위쪽 목록에 항목을 추가하면 `en:` 의 같은 목록에도 영어로 한 줄 추가합니다. (추가하지 않으면 영어 화면에는 그 항목이 나오지 않습니다. `en:` 에 없는 목록은 위쪽 내용이 그대로 나옵니다.)
- Professor 페이지 아래쪽 구역(경력·논문·특허 등)은 처음부터 모두 펼쳐져 있습니다. 바꾸려면 `src/pages/Professor.jsx` 의 `OPEN_SECTIONS` 를 고칩니다.

### 그림 넣는 법

- 그림은 `public/contents/files/` 에 두고 `figures` 의 `file` 에 경로를 적습니다.
- 배경이 투명한 PNG 는 어두운 바탕에서 검은 글씨가 보이지 않으므로, 흰 배경으로 합친 뒤 가로 2000px 정도로 줄여서 올립니다.

---

## People (멤버)

각 멤버는 **한 개의 마크다운(.md) 파일**로 작성합니다. 파일명(확장자 제외)이 `id`가 됩니다.

### Frontmatter

| 필드          | 필수 | 설명                            |
| ------------- | ---- | ------------------------------- |
| name          | ✓   | 이름                            |
| role          |      | 직함 (예: Graduate Student)     |
| bio           |      | 짧은 소개                       |
| avatar        |      | 프로필 이미지 URL               |
| email         |      | 이메일                          |
| link          |      | 개인/연구실 링크                |
| researchAreas |      | 연구 분야 (아래처럼 리스트)     |
| order         |      | 정렬 순서 (숫자, 작을수록 먼저) |

### researchAreas 예시

```yaml
researchAreas:
  - AI
  - NDT
```

또는 한 줄: `researchAreas: "AI, NDT"`

빌드 시 `npm run build:contents`가 이 폴더의 .md를 읽어 `public/data/members.json`을 생성합니다.

---

# Archive (Archive)위치: `public/contents/archive/*.md`

- 빌드 시 `public/data/archive-index.json` 생성.
- 이미지: `../files/이미지.png` 로 참조 (옵시디언·사이트 공통).
- Frontmatter 등은 config.js `archiveCategories` 참고.

## Frontmatter 필드

| 필드                | 필수 | 설명                                   |
| ------------------- | ---- | -------------------------------------- |
| title               | ✓   | 제목                                   |
| date                |      | 날짜 (예: "2025-02-14")                |
| category            |      | 카테고리 (Paper, Tutorials, News 등)   |
| type                |      | 타입 (journal, conference, patent 등)  |
| tags                |      | 태그 배열                              |
| authors             |      | 저자 배열 (Achievements 필터링에 사용) |
| source              |      | 출처 URL                               |
| country             |      | 국가                                   |
| institute           |      | 기관                                   |
| correspondingAuthor |      | 교신저자                               |
| abstract            |      | 초록                                   |
| language            |      | 언어 (ko, en 등)                       |

## Achievements 페이지

Professor 페이지와 같은 목록(`professor.md` 의 논문·특허·프로그램·수상·저서)을 최신순으로 모두 보여줍니다.
`professor.md` 의 목록만 고치면 Achievements 도 함께 바뀝니다.

- Archive 글(`archive/*.md`) 가운데 `authors` 에 "Hogeon Seo" 또는 "서호건"이 있고, 목록의 논문과 제목이나 `source` 링크가 같은 글은 그 논문 카드에 요약(`tldr`)과 "소개 글 보기" 링크로 붙습니다.
- 위쪽 분류 버튼(전체·논문·특허·프로그램·수상·저서)으로 걸러 볼 수 있습니다.
- 영어 화면에서는 `professor.md` 의 `en:` 아래 목록을 쓰고, 한글 요약은 숨깁니다.

---

## 정적 파일 (이미지·PDF)

이 폴더에 프로필 사진, 로고, 배너, CV·학술이력서 PDF 등을 둡니다.

- **사이트**: `/contents/files/파일명` 으로 제공됩니다.
- **옵시디언**: `public/contents` 를 루트로 열면, 스크랩 md에서 `../files/이미지.png` 로 참조 시 미리보기가 됩니다.

이전에 `public/files/` 에 두었던 파일이 있다면 이 폴더(`public/contents/files/`)로 옮겨 주세요.

---

## 개발 환경 설정

### 필수 요구사항

- Node.js (권장: v20 이상)
- npm

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm start
```

개발 서버는 `http://localhost:3000`에서 실행됩니다.

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 로컬 테스트용 빌드
npm run build:local

# 빌드 후 로컬 서버 실행
npm run serve:live
```

### 개발 모드 (자동 빌드)

```bash
npm run dev:build
```

이 명령어는 파일 변경 시 자동으로 빌드하고 로컬 서버를 실행합니다.

---

## 배포

GitHub Pages에 배포하려면:

1. `package.json`의 `homepage` 값 확인
2. 다음 명령어 실행:

```bash
npm run deploy
```

또는 GitHub Actions를 사용하는 경우, `main` 브랜치에 푸시하면 자동으로 배포됩니다.

---

## 주요 기능

- **Professor 페이지**: 교수 프로필 및 연구 이력
- **People 페이지**: 연구실 멤버 소개
- **Achievements 페이지**: 연구 성과물 (Archive에서 저자 필터링)
- **Archive 페이지**: 연구 자료 및 스크랩
- **Repositories 페이지**: GitHub 저장소 목록
- **Contact 페이지**: 연락처 및 문의

---

## 기술 스택

- React 18
- React Router
- Redux Toolkit
- React Bootstrap
- Styled Components
- React Markdown

---

## 라이선스

MIT
