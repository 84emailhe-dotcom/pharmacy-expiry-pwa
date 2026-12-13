/* ============================================================================
   반품·유효기한 알리미 (PWA) — 연결 설정

   ★ 여기 주소와 키는 이미 채워 두었습니다. 이 폴더를 Vercel·Cloudflare Pages 에
     그대로 올리면, 폰에서 열었을 때 **약국 PIN만 넣으면** 바로 자료가 보입니다.

   바꾸는 곳
     SUPABASE_URL      Supabase 프로젝트 주소
     SUPABASE_ANON_KEY Supabase 공개 키(Publishable 키). 공개되어도 되는 키입니다.
     PHARMACY_PIN      약국 PIN — supabase_schema.sql 에 넣은 번호와 같아야 합니다.
                       여기 적지 않으면 앱이 처음 열릴 때 한 번 물어봅니다(그 폰에 기억).

   ※ 이 파일은 정적 호스팅에 그대로 올라가 누구나 열 수 있습니다.
     Publishable(anon) 키는 공개용이라 괜찮지만, **자료는 PIN 없이는 못 봅니다**
     (테이블은 RLS 로 잠겨 있고, PIN 을 확인하는 함수만 열려 있습니다).
   ========================================================================== */
window.PHARMACY_PWA_CONFIG = {
  SUPABASE_URL: "https://tdqyvpmdtkxvqguqhkxm.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_QNx5OCxuq82QWeru7qZucA_Q-CZ6s_6",
  PHARMACY_PIN: ""
};
