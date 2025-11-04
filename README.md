# A-EYE FakeDoor Landing Page

정적(Static) 랜딩 페이지로 변환된 A-EYE 프리뷰입니다. 기존 Flask 앱의 UI 레이아웃/색상/버튼 위치를 유지하면서 기능은 "곧 출시" 목업으로 대체했습니다. Netlify Forms를 이용해 사전 신청 이메일을 수집합니다.

## 구조
```
landing-page/
  index.html         # 단일 HTML (상대경로로 CSS/JS/Images 참조)
  css/
    style.css        # 기존 스타일 그대로 복사
  js/
    main.js          # 목업 동작 (모달, 폼 표출)
  images/
    demo-1.jpg
    demo-2.jpg
    demo-3.jpg       # 데모 이미지 (카메라 피드 대체)
```

## 변경 사항 요약
- Flask 템플릿 문법 제거: `url_for` 등 모두 삭제 → 상대 경로 사용
- 백엔드 API 호출 제거: `/describe`, `/get_models`, `/start_navigation` 등 전부 삭제
- 카메라 피드 대체: `<video>` → `<img id="video" src="images/demo-1.jpg">`
- 버튼 동작: `설정`, `시작`, `길찾기` 클릭 시 "곧 출시됩니다" 모달 표시
- 관심 수집: 상단 우측 원형 버튼 클릭 → Netlify 폼 모달 표출
- 반응형 스타일: 기존 `static/style.css` 그대로 유지

## Netlify 배포
- Build command: (비움)
- Publish directory: `landing-page`
- Base directory: (비움)

배포 단계:
1) Netlify에서 "Add new site" → "Import an existing project"
2) 리포지토리 선택 후
   - Build command: 공란
   - Publish directory: `landing-page`
   - Base directory: 공란
3) Deploy 클릭

배포 후 Netlify Forms 활성화 방법:
- `index.html` 내 Netlify 폼 마크업이 자동으로 감지됩니다.
- 제출 데이터는 Netlify 대시보드 → Forms에서 확인할 수 있습니다.

## 로컬 미리보기
웹 서버 없이도 브라우저에서 `index.html`을 열어 확인할 수 있습니다.

## 커스터마이즈
- 데모 이미지 교체: `images/demo-*.jpg` 파일을 원하는 이미지로 교체하세요.
- 폼 항목 추가: `index.html` 내 `<form name="contact" ...>`에 입력 필드를 자유롭게 추가하세요.

## 주의
- Python/Flask 백엔드와의 연동은 제거되었습니다. 실 기능은 제품 출시 시점에 활성화 예정입니다.



