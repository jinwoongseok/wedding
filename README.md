# 진웅과 신영의 모바일 청첩장

[청첩장 열기](https://jinwoongseok.github.io/wedding/)

2027년 5월 9일 일요일 낮 12시 10분에 루이비스 중구 18층 다산홀에서 예식을 올립니다.

## 미리보기

저장소 최상위에서 Node.js로 실행합니다.

```sh
node scripts/preview.mjs
open preview/wedding-preview-mobile.html
```

미리보기에서 화면 너비를 320px, 390px, 430px로 바꿀 수 있습니다. 청첩장 본문과 길안내는 같은 폴더에 생성됩니다. 파일 미리보기에서는 회신이 전송되지 않습니다.

## 설정과 동작

- 참석 여부는 공개 청첩장의 `rsvp-endpoint`에 지정한 ChatGPT Sites 서비스에서 받습니다. 회신 관리 화면에서 소유자 계정으로 로그인해 명단과 인원을 확인합니다. 회신 수정 시 같은 ID를 사용합니다.
- 사진은 `index.html`에 표시된 순서대로 처음 9장이 보입니다. 사진 더보기를 누르면 전체 사진이 펼쳐지고, 큰 사진에서는 좌우로 밀어 다음 사진을 볼 수 있습니다.
- [예식장 약도](https://lvwedding.co.kr/n_sub01/n_sub01_02.html)와 [서울역 셔틀버스 사진 안내](https://acidic-chopper-a8b.notion.site/d07ecaa82ab34e3bbfb95e21d63d6b12?source=copy_link)는 `directions.html`에서 확인합니다.
- 배경음악은 Jack Johnson의 Better Together입니다. 페이지를 열면 재생을 시도하며, 자동재생을 막는 브라우저에서는 화면을 탭한 뒤 시작합니다. 음표 버튼으로 재생을 멈추거나 다시 시작할 수 있습니다.
- 음악을 바꾸려면 `assets/music/`에 MP3, M4A, WAV 또는 AAC 파일 한 개만 넣고 `index.html`의 음악 버튼 제목도 바꿉니다. 빌드와 미리보기 생성 시 해당 음악이 연결됩니다.
- 표지 영문 이름에는 [마포다카포](https://noonnu.cc/font_page/379), 표지 날짜와 달력에는 [Poppins](https://fonts.google.com/specimen/Poppins), 한글에는 [Pretendard Variable](https://github.com/orioncactus/pretendard)을 사용합니다. 한글 제목 굵기는 290, 본문은 260입니다.
- 스크롤 효과는 기기의 동작 줄이기 설정을 따릅니다. 예식 일시를 수정할 때는 본문, 공유 설명, 달력, 구글 캘린더 링크, `invitation.js`의 날짜 계산과 `wedding.ics`를 함께 확인합니다.
- 연락처는 `invitation.js`의 `family`에서 관리합니다. 임시 번호는 전화와 문자가 비활성화됩니다.

## 배포

`main`에 푸시하면 [Wedding invitation](https://github.com/jinwoongseok/wedding/actions/workflows/pages.yml) 워크플로가 공유 이미지 절대 주소와 음악 경로를 설정해 GitHub Pages에 게시합니다. `assets`에 추가하는 모든 파일은 공개되므로 공개할 자료만 넣으세요. 미리보기, 비공개 작업 자료와 회신 데이터는 커밋하지 않습니다.
