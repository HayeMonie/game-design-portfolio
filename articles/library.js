(() => {
  const words = {
    'zh-CN': { scene: '3D 沙盘', library: '文章库', language: '切换语言', skip: '跳到主要内容', intro: '游戏设计、项目拆解与开发实践。', search: '搜索标题或正文开头', all: '全部', design: '游戏设计方法', analysis: '游戏拆解', ue: 'UE5 知识点总结', ai: 'AI 赋能', empty: '没有符合条件的文章。', contents: '本文目录', total: '篇文章' },
    en: { scene: '3D Board', library: 'Articles', language: 'Switch language', skip: 'Skip to content', intro: 'Notes on game design, game analysis, and development.', search: 'Search titles and opening paragraphs', all: 'All', design: 'Game Design Methods', analysis: 'Game Analysis', ue: 'Unreal Engine 5', ai: 'Applied AI', empty: 'No matching articles.', contents: 'On this page', total: 'articles' },
    ja: { scene: '3Dボード', library: '記事', language: '表示言語を切り替える', skip: '本文へ移動', intro: 'ゲームデザイン、ゲーム分析、開発の実践ノート。', search: 'タイトルや冒頭の文章を検索', all: 'すべて', design: 'ゲームデザイン手法', analysis: 'ゲーム分析', ue: 'UE5技術ノート', ai: 'AIの活用', empty: '一致する記事はありません。', contents: 'この記事の目次', total: '件の記事' }
  };
  const keys = Object.keys(words);
  const stored = () => { try { return localStorage.getItem('adrianxia-portfolio-language'); } catch { return null; } };
  const preferred = new URLSearchParams(location.search).get('lang') || stored();
  const group = document.querySelector('.language');
  const texts = document.querySelectorAll('[data-i18n]');
  const search = document.querySelector('#search');
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const entries = Array.from(document.querySelectorAll('.entry'));
  const links = Array.from(document.querySelectorAll('a[data-localized]'), link => ({
    link,
    target: location.protocol === 'file:' && link.dataset.scene ? '../portfolio.html' : link.getAttribute('href')
  }));
  const searchable = entries.map(entry => entry.textContent.normalize('NFKC').toLocaleLowerCase());
  let locale = keys.includes(preferred) ? preferred : 'zh-CN';
  const category = new URLSearchParams(location.search).get('category');
  let active = filters.some(button => button.dataset.filter === category) ? category : 'all';

  function refresh() {
    if (!search) return;
    const phrase = search.value.normalize('NFKC').trim().toLocaleLowerCase();
    let total = 0;
    entries.forEach((entry, index) => {
      const visible = (active === 'all' || entry.dataset.category === active) && searchable[index].includes(phrase);
      entry.hidden = !visible;
      if (visible) total += 1;
    });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === active)));
    document.querySelector('.result-count').textContent = locale === 'en'
      ? String(total) + ' ' + (total === 1 ? 'article' : 'articles')
      : String(total) + ' ' + words[locale].total;
    document.querySelector('.empty').hidden = total !== 0;
  }

  function applyLocale(next) {
    locale = next;
    document.documentElement.lang = locale;
    texts.forEach(node => {
      const text = words[locale][node.dataset.i18n];
      if (node.dataset.attr) node.setAttribute(node.dataset.attr, text);
      else node.textContent = text;
    });
    group.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.locale === locale)));
    links.forEach(({link, target}) => {
      const url = new URL(target, location.href);
      url.searchParams.set('lang', locale);
      link.href = url.href;
    });
    refresh();
  }

  function rememberSelection() {
    try {
      const url = new URL(location.href);
      url.searchParams.set('lang', locale);
      if (active === 'all') url.searchParams.delete('category');
      else url.searchParams.set('category', active);
      history.replaceState(null, '', url);
    } catch {
      // Standalone files can restrict History API updates.
    }
  }

  applyLocale(locale);
  group.hidden = false;
  group.addEventListener('click', event => {
    const button = event.target.closest('[data-locale]');
    if (!button) return;
    applyLocale(button.dataset.locale);
    try { localStorage.setItem('adrianxia-portfolio-language', locale); } catch { /* Session links still carry the locale. */ }
    rememberSelection();
  });
  if (search) {
    search.closest('.search-tools').hidden = false;
    search.addEventListener('input', refresh);
    filters.forEach(button => button.addEventListener('click', () => {
      active = button.dataset.filter;
      refresh();
      rememberSelection();
    }));
  }
})();
