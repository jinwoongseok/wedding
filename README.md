# 진웅과 신영의 웨딩 포토카드

`index.html`을 브라우저로 열면 카드와 청첩장을 볼 수 있습니다. 사진 오른쪽 아래 회전 표시나 사진을 누르면 카드 뒷면이 보입니다. 휴대폰에서 사진을 크게 연 뒤 좌우로 밀어 넘길 수 있습니다.

## 먼저 확인할 내용

- 일시는 2027년 5월 9일 일요일 낮 12시 10분입니다. 캘린더에 추가할 때는 한 시간 일정으로 저장합니다. 위치와 교통편은 [루이비스 공식 안내](https://lvwedding.co.kr/n_sub01/n_sub01_02.html)를 참고했습니다.
- `invitation.js`의 `const family`에 신랑, 신랑 어머니, 신부, 신부 아버지, 신부 어머니 순으로 연락처가 들어 있습니다. 다섯 곳의 `000-0000-0000`을 각각 실제 전화번호로 바꾸면 전화와 문자가 활성화됩니다. 신랑과 신부는 각 목록의 첫 번째에 둡니다.
- 오시는 길에 도착하면 참석 회신 창이 방문 중 한 번 열립니다. 닫은 뒤에는 목차나 오시는 길의 버튼에서 다시 열 수 있습니다. 하객이 제출하면 이름, 하객 측, 참석 여부, 인원, 선택 메시지를 공개 접수 서비스의 D1 데이터베이스에 저장합니다.
- 회신은 ChatGPT Sites의 **진웅과 신영 참석 회신** 프로젝트에 있는 `DB`의 `wedding_rsvp` 테이블에서 소유자가 조회합니다. 공개 주소는 청첩장의 제출만 처리합니다. 단일 HTML 미리보기는 실제 회신을 저장하지 않습니다.
- 공개 페이지에는 사진과 가족 성함, 계좌, 입력한 연락처가 포함됩니다. 검색 제외 메타 태그와 접힌 메뉴는 접근을 제한하지 않습니다. 공개 저장소의 기록에도 이전 정보가 남을 수 있습니다.

## 사진과 음악

- 사진첩은 `index.html`의 `id="album"` 아래에 있는 순서대로 처음 12장을 3열 4행으로 보여 줍니다. 같은 형식으로 사진을 추가하거나 빼면 더보기 수치도 자동으로 바뀝니다. 웹용 사진과 미리보기에는 EXIF 정보가 없습니다.
- 배경음악은 [멘델스존의 베네치아 곤돌라 노래 2번, Membeth 연주](https://commons.wikimedia.org/wiki/File:Mendelssohn.Venetianisches.Gondellied.opus.30.6.ogg)입니다. CC0 공개 음원의 MP3를 청첩장에 포함했습니다. 왼쪽 위 음표로 재생하거나 정지합니다.
- 기본 지도는 네이버 지도입니다. 청첩장 안에 지도 본체를 표시하려면 NAVER Cloud Maps의 Web Dynamic Map Client ID를 GitHub 저장소 Actions 변수 `NAVER_MAP_KEY`에 설정하고 사이트 주소를 Maps의 Web 서비스 URL에 등록하세요. Client ID 없이 배포하면 네이버 지도에서 예식장 위치를 여는 버튼을 표시합니다.
- 한글은 기기 명조체와 Google Fonts의 나눔명조를 사용합니다.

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
