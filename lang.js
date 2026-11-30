(function () {
  const path = location.pathname;

  // 현재 언어 감지
  let currentLang = 'ko';
  if (/^\/en(\/|$)/.test(path)) currentLang = 'en';
  else if (/^\/ja(\/|$)/.test(path)) currentLang = 'ja';
  else if (/^\/zh(\/|$)/.test(path)) currentLang = 'zh';

  // 현재 페이지 파일명 (index → '', privacy.html → 'privacy.html', …)
  const filename = path.split('/').pop();
  const pageSlug = filename.includes('.html') ? filename : '';

  const langs = [
    { code: 'ko', label: '한국어', base: '/' },
    { code: 'en', label: 'English', base: '/en/' },
    { code: 'ja', label: '日本語', base: '/ja/' },
    { code: 'zh', label: '中文',   base: '/zh/' },
  ];

  // summary 텍스트 업데이트
  const summary = document.querySelector('.langs > summary');
  if (summary) {
    summary.textContent = langs.find(l => l.code === currentLang)?.label ?? '';
  }

  // 다른 언어 링크 생성
  const ul = document.querySelector('.langs ul');
  if (ul) {
    ul.replaceChildren(...langs
      .filter(l => l.code !== currentLang)
      .map(l => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = l.base + pageSlug;
        a.textContent = l.label;
        li.append(a);
        return li;
      }));
  }
})();
