# 반품·유효기한 알리미 (PWA)

약국에 들어온 약품의 **반품 기한**과 **유효기한**을 폰에서 함께 보는 웹앱입니다.
정적 파일(HTML·JS·아이콘)만 있고, 자료는 Supabase에 두며 **약국 PIN을 확인한 뒤에만** 읽고 씁니다.

- 주소: <https://84emailhe-dotcom.github.io/pharmacy-expiry-pwa/>
- 폰 설치: 안드로이드 크롬에서 주소를 열고 ⋮ → **앱 설치**(또는 홈 화면에 추가), 아이폰 사파리는 공유 → 홈 화면에 추가
- 처음 열 때 약국 PIN을 한 번 묻습니다. 그 폰에 기억됩니다.

## 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 앱 화면 (자료·잠금·동기화 포함) |
| `manifest.json` | 홈 화면에 설치할 때 쓰는 이름·아이콘·standalone 설정 |
| `sw.js` | 오프라인 껍데기 캐시 (신호가 약해도 화면이 열림) |
| `config.js` | Supabase 주소와 공개 키(Publishable key). 자료는 PIN 없이는 못 읽습니다 |
| `icons/` | 192·512·maskable·svg 아이콘 |
| `.nojekyll` | GitHub Pages가 파일을 그대로 올리도록 하는 표시 |

## 갱신

`main` 브랜치에 커밋을 올리면 GitHub Pages가 1~2분 안에 자동으로 다시 배포합니다.
약국 PC에서 쓰는 같은 앱(`pharmacy-expiry-pwa`)을 고친 뒤 이 저장소로 파일을 복사해 push하면 됩니다.

```sh
./deploy.sh          # ../pharmacy-expiry-pwa 의 최신 파일을 복사하고 커밋·푸시
```

`supabase_schema.sql`은 저장소에 올리지 않습니다(약국 PIN이 들어 있음).
