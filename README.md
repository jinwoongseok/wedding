# 진웅과 신영의 모바일 청첩장 · 후보 1

표지는 연한 세이지 그린 바탕에 세 줄로 나눈 영문 이름, 정방향 포토카드 한 장, 예식 일시와 한글 장소 순으로 구성했습니다.

## 먼저 확인할 내용

- 일시는 2027년 5월 9일 일요일 낮 12시 10분입니다. 캘린더에 추가할 때는 한 시간 일정으로 저장합니다. 위치와 교통편은 [루이비스 공식 안내](https://lvwedding.co.kr/n_sub01/n_sub01_02.html)를 참고했습니다.
- `invitation.js`의 `const family`에 신랑, 신랑 어머니, 신부, 신부 아버지, 신부 어머니 순으로 연락처가 들어 있습니다. 다섯 곳의 `000-0000-0000`을 각각 실제 전화번호로 바꾸면 전화와 문자가 활성화됩니다. 신랑과 신부는 각 목록의 첫 번째에 둡니다.
- 오시는 길까지 스크롤하면 참석 회신 창이 페이지를 열 때마다 한 번씩 나타납니다. 위쪽 닫기 버튼은 양식을 스크롤해도 계속 보입니다. 닫은 뒤에는 목차나 오시는 길의 버튼에서 다시 열 수 있습니다. 하객이 제출하면 이름, 하객 측, 참석 여부, 인원, 선택 메시지를 공개 접수 서비스의 D1 데이터베이스에 저장합니다.
- [참석 회신 확인](https://jinwoong-shinyoung-rsvp.fragrantjam4096.chatgpt.site/)에서 소유자 계정으로 로그인하면 참석 총인원과 양가별 인원, 명단, 메시지를 확인할 수 있습니다. 단일 HTML 미리보기는 실제 회신을 저장하지 않습니다.
- 공개 페이지에는 사진과 가족 성함, 계좌, 입력한 연락처가 포함됩니다. 검색 제외 메타 태그와 접힌 메뉴는 접근을 제한하지 않습니다. 공개 저장소의 기록에도 이전 정보가 남을 수 있습니다.

## 사진과 음악

- 표지와 사진첩에서 사진을 누르면 큰 사진을 화면에 맞춰 보여 줍니다. 사진이 열려 있는 동안 두 번 탭과 두 손가락 확대를 제한합니다. 사진첩에서는 좌우로 밀거나 화살표 버튼을 눌러 이동합니다. 오른쪽 위 X나 사진 밖의 여백을 누르면 원래 위치로 돌아갑니다.
- 사진 버튼의 `data-photo`에는 큰 사진의 경로를, 내부 `img`에는 미리 볼 사진의 경로와 설명을 지정합니다. 단일 HTML 미리보기에도 두 파일이 포함됩니다.
- 사진첩은 `index.html`의 `id="album"` 아래에 있는 순서대로 처음 12장을 3열 4행으로 보여 줍니다. 같은 형식으로 사진을 추가하거나 빼면 더보기 수치도 자동으로 바뀝니다. 웹용 사진과 미리보기에는 EXIF 정보가 없습니다.
- 배경음악은 [멘델스존의 베네치아 곤돌라 노래 2번, Membeth 연주](https://commons.wikimedia.org/wiki/File:Mendelssohn.Venetianisches.Gondellied.opus.30.6.ogg)입니다. CC0 공개 음원의 MP3를 청첩장에 포함했습니다. 왼쪽 위 음표로 재생하거나 정지합니다.
- 오시는 길에는 카카오맵에서 생성한 루이비스웨딩홀 중구점 약도를 표시합니다. 약도나 첫 번째 지도 버튼을 누르면 카카오맵에서 예식장이 열립니다. 네이버 지도와 티맵도 선택할 수 있습니다.
- 표지 영문 이름은 [마포구의 마포다카포](https://noonnu.cc/font_page/379)로 굵게 기울여 썼습니다. 표지 날짜는 [Poppins](https://fonts.google.com/specimen/Poppins) Light, 영문 제목과 달력 숫자는 Poppins Regular입니다.
- 표지 장소와 한글 본문에는 [Pretendard](https://github.com/orioncactus/pretendard) Light를 사용했습니다. 한글 제목은 Regular, 가족 소개의 신랑과 신부 이름은 SemiBold입니다. 웹폰트와 Poppins, Pretendard 라이선스는 `assets/fonts`에 있습니다.

## 배포

대상은 [jinwoongseok/wedding](https://github.com/jinwoongseok/wedding) 저장소와 `https://jinwoongseok.github.io/wedding/` 주소입니다. 아래 두 경로 중 하나를 선택하세요.

1. **기본 브랜치에서 게시** — 완성된 `wedding-github-pages` 폴더 안의 `assets`, `index.html`, `style.css`, `invitation.js`, `wedding.ics`를 저장소 최상위에 둡니다. [Pages 설정](https://github.com/jinwoongseok/wedding/settings/pages)에서 **Deploy from a branch → main → / (root)** 를 선택합니다.
2. **GitHub Actions로 게시** — 소스 폴더인 `wedding-invitation`의 내용 전체를 숨김 폴더 `.github`까지 포함해 저장소 최상위에 둡니다. [Pages 설정](https://github.com/jinwoongseok/wedding/settings/pages)에서 **GitHub Actions**를 선택합니다. `main`에 반영하면 공유용 사진 주소가 자동으로 설정됩니다. [Actions](https://github.com/jinwoongseok/wedding/actions)에서 **Wedding invitation**의 결과를 확인합니다.

자세한 방법은 [GitHub Pages 게시 소스 설정 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)에서 확인할 수 있습니다.

## 수정 후 사본 만들기

`wedding-invitation` 폴더에서 다음 명령으로 단일 HTML 미리보기와 배포용 `public` 폴더를 만듭니다.

```sh
node scripts/preview.mjs ../wedding-preview.html
mkdir -p public
cp -R assets style.css invitation.js wedding.ics public/
BASE_URL=https://jinwoongseok.github.io/wedding/ node scripts/build.mjs
```

공유 전에는 실제 번호와 계좌번호를 다시 대조하세요. 파일에서 공유하면 예식 정보만 전달하고, 웹사이트에서 공유하면 링크도 포함합니다. 시간을 변경할 때는 `index.html`의 본문과 공유 설명, 구글 캘린더 링크, `wedding.ics`를 함께 수정하세요. 날짜 변경 시에는 달력과 `invitation.js`의 날짜 계산도 함께 바꾸세요.
