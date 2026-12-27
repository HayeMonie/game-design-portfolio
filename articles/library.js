(() => {
  const words = {
    'zh-CN': { scene: '3D 沙盘', library: '文章库', language: '切换语言', skip: '跳到主要内容', intro: '游戏设计、项目拆解与开发实践。', search: '搜索标题或正文开头', all: '全部', design: '游戏设计方法', analysis: '游戏拆解', ue: 'UE5 知识点总结', ai: 'AI 赋能', empty: '没有符合条件的文章。', contents: '本文目录', total: '篇文章' },
    en: { scene: '3D Board', library: 'Articles', language: 'Switch language', skip: 'Skip to content', intro: 'Notes on game design, game analysis, and development.', search: 'Search titles and summaries', all: 'All', design: 'Game Design Methods', analysis: 'Game Analysis', ue: 'Unreal Engine 5', ai: 'Applied AI', empty: 'No matching articles.', contents: 'On this page', total: 'articles' },
    ja: { scene: '3Dボード', library: '記事', language: '表示言語を切り替える', skip: '本文へ移動', intro: 'ゲームデザイン、ゲーム分析、開発の実践ノート。', search: 'タイトル・概要を検索', all: 'すべて', design: 'ゲームデザイン手法', analysis: 'ゲーム分析', ue: 'UE5技術ノート', ai: 'AIの活用', empty: '一致する記事はありません。', contents: 'この記事の目次', total: '件の記事' }
  };
  const keys = Object.keys(words);
  const stored = () => { try { return localStorage.getItem('opening-move-language'); } catch { return null; } };
  const preferred = new URLSearchParams(location.search).get('lang') || stored();
  const group = document.querySelector('.language');
  const texts = document.querySelectorAll('[data-i18n]');
  const search = document.querySelector('#search');
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const entries = Array.from(document.querySelectorAll('.entry'));
  const links = Array.from(document.querySelectorAll('a[data-localized]'), link => ({
    link,
    target: link.getAttribute('href')
  }));
  // These are reading guides. The bylines and the Chinese sources stay intact.
  const guides = {
    "devil-may-cry-5-combat.html": [
      "Devil May Cry 5: learning the combat system",
      "How difficulty and enemy design teach players to read an attack and choose a response.",
      "『デビル メイ クライ 5』戦闘システムの読み解き方",
      "難易度と敵の設計が、攻撃を見極めて次の一手を選ぶ力をどう育てるか。"
    ],
    "genshin-elemental-reactions.html": [
      "Elemental reactions in Genshin Impact",
      "Why the order in which you apply two elements matters, and how much of each remains after a reaction.",
      "『原神』の元素反応",
      "元素を付着させる順番と元素量は、次に起こせる反応をどう変えるのか。"
    ],
    "mcp-ue5-blockout.html": [
      "My first UE5 blockout with MCP",
      "Setting up an MCP server and testing how far a written description can take a rough building layout.",
      "MCP で UE5 の建物を試作する",
      "MCP サーバーを設定し、文章による指示だけで建物の大まかな形をどこまで作れるか試した記録。"
    ],
    "vag-web-game-prototyping.html": [
      "Building a browser game with VAG",
      "A one-day experiment in turning a design document into small tasks for an AI agent.",
      "VAG でブラウザゲームを作る",
      "企画書を AI エージェントが扱える単位に分け、1 日で試作に挑んだ過程を振り返る。"
    ],
    "vibe-coding-web-games.html": [
      "A six-hour roguelike prototype",
      "What I learned about structuring design notes while building a browser roguelike with VAG.",
      "6 時間でローグライクを試作してみた",
      "VAG でゲームを作りながら、AI に渡す仕様と資料をどう整理したかを紹介する。"
    ],
    "rise-of-the-ronin-eec81353.html": [
      "Rise of the Ronin: the rhythm of combat",
      "How frequently must you react, how precise must you be, and what feedback tells you if a move worked?",
      "『Rise of the Ronin』の戦闘リズム",
      "どれだけ頻繁に反応し、どれほど正確に操作するのか。技の成否を伝える演出と合わせて考える。"
    ],
    "3-66c89723.html": [
      "The systems behind Honkai Impact 3rd",
      "A look at accessible combos, combat depth, character progression and spending decisions.",
      "『崩壊3rd』のシステム分析",
      "入力しやすいコンボと戦闘の奥深さを両立する仕組みを、育成と課金の設計まで含めて考える。"
    ],
    "article-5757b534.html": [
      "Animal Crossing: a home to share",
      "Small traces of other players’ visits turn a personal space into a shared one.",
      "『どうぶつの森』で誰かと暮らす感覚",
      "友達が遊びに来た痕跡や情報のやり取りは、なぜ自分の家への愛着につながるのか。"
    ],
    "article-81d4254f.html": [
      "Animal Crossing: designing a retreat",
      "How the idea of a quiet retreat shapes daily routines and gives players room to create.",
      "『どうぶつの森』で自分の理想郷を作る",
      "「自分だけの理想郷を作る」というビジョンから、日課やゆったりしたテンポの意味を考える。"
    ],
    "article-2b70353d.html": [
      "Elemental rules in Breath of the Wild",
      "How a small set of rules for materials, fire and water makes improvised solutions possible.",
      "『ゼルダの伝説 ブレス オブ ザ ワイルド』の元素反応",
      "素材と火や水に共通のルールを設けることで、即興の解決策が生まれる仕組みを探る。"
    ],
    "article-57a7b3a0.html": [
      "Escape from Tarkov: the raid loop",
      "What makes the choice to keep looting or head for an exit central to the experience?",
      "『Escape from Tarkov』のゲームループ",
      "物資を集め続けるか、今すぐ脱出するか。レイドの中心となるこの判断を分析する。"
    ],
    "article-4d153b2b.html": [
      "Rethinking extraction games after Tarkov",
      "Reading risk, flow and player motivation through the changing stakes of a single raid.",
      "タルコフを遊んで考え直した脱出型シューターの魅力",
      "1 回のレイドで失うものが増えるにつれ、緊張感やプレイヤーの目的がどう変わるのか。"
    ],
    "gunplay-229177d0.html": [
      "Escape from Tarkov: how the guns feel",
      "Recoil, ballistics, breath and weapon modifications all change the decision to take a shot.",
      "『Escape from Tarkov』の銃器設計",
      "反動、弾道、呼吸による揺れや銃の改造が、撃つ瞬間の判断にどう影響するか。"
    ],
    "article-4769c056.html": [
      "Designing agent abilities in VALORANT",
      "Grouping abilities by tactical purpose reveals what each one asks players to decide.",
      "『VALORANT』のエージェントとアビリティ設計",
      "スキルを戦術上の役割で分類し、それぞれがプレイヤーにどんな判断を促すか考える。"
    ],
    "2-0boss-77715b1b.html": [
      "Zenless Zone Zero 2.0: a boss in motion",
      "Tracking the final boss’s state changes, attack variations and opportunities to counter.",
      "『ゼンレスゾーンゼロ』Ver.2.0 のボス設計",
      "ストーリーの最終ボスを例に、状態の変化と派生攻撃、反撃できるタイミングを整理する。"
    ],
    "5-e241800c.html": [
      "Devil May Cry 5: notes on difficulty and character design",
      "A personal look at learning demanding action games and the different ways each character fights.",
      "『デビル メイ クライ 5』難易度とキャラクター設計の覚え書き",
      "アクションゲームの習得にかかる手間と、キャラクターごとの戦い方の違いを振り返る。"
    ]
  };
  const sourceLabel = {'zh-CN':'', en:'Full text in Chinese', ja:'本文：中国語'};
  const cards=entries.map(entry=>{
    const anchor=entry.querySelector('a');
    const file=anchor.getAttribute('href');
    const heading=anchor.querySelector('h2'), summary=anchor.querySelector('p');
    const chinese=[heading.textContent,summary.textContent.replaceAll('**','').trim()];
    const topic=anchor.querySelector('.entry-topic');
    const note=document.createElement('span');
    note.className='article-source';
    // Keep the whole tile clickable without a paragraph-long link name.
    entry.classList.add('guided');
    entry.replaceChildren(topic,note,heading,summary);
    heading.replaceChildren(anchor);
    const tags=Object.values(words).map(w=>w[entry.dataset.category]);
    const index=[...tags,...chinese,...(guides[file]||[])].join(' ').normalize('NFKC').toLowerCase();
    return {file,anchor,heading,summary,chinese,note,index};
  });
  const articleHead=document.querySelector('.article-head');
  const article=location.pathname.split('/').pop();
  const originalTitle=document.title.split(' · ')[0];
  const intro=document.createElement('div');
  intro.className='article-lead';
  intro.hidden=true;
  if(articleHead)articleHead.before(intro);
  function translateGuides(){
    const offset=locale==='ja'?2:0;
    const translated=locale!=='zh-CN';
    for(const card of cards){
      const guide=guides[card.file],useGuide=translated&&guide;
      const title=useGuide?guide[offset]:card.chinese[0];
      card.anchor.textContent=title;
      card.anchor.setAttribute('aria-label',title);
      card.summary.textContent=useGuide?guide[offset+1]:card.chinese[1];
      card.heading.lang=card.summary.lang=useGuide?locale:'zh-CN';
      card.note.textContent=sourceLabel[locale];
      card.note.hidden=!translated;
    }
    const guide=guides[article];
    if(articleHead){
      intro.hidden=!(translated&&guide);
      if(!intro.hidden){
        const marker=document.createElement('span'),title=document.createElement('strong'),text=document.createElement('p');
        marker.textContent=sourceLabel[locale];
        title.textContent=guide[offset];
        text.textContent=guide[offset+1];
        intro.lang=locale;
        intro.replaceChildren(marker,title,text);
      }
      document.title=(intro.hidden?originalTitle:guide[offset])+' · Your Move';
    }else document.title=words[locale].library+' · Your Move';
  }
  let locale = keys.includes(preferred) ? preferred : 'zh-CN';
  const category = new URLSearchParams(location.search).get('category');
  let active = filters.some(button => button.dataset.filter === category) ? category : 'all';

  const light = document.createElement('button');
  light.type='button';
  light.className='journal-light';
  light.innerHTML="<svg viewBox=\"0 0 28 28\" aria-hidden=\"true\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.6\" fill=\"none\">\n          <g class=\"sun\"><circle cx=\"14\" cy=\"14\" r=\"5.6\"/><path d=\"M14 2v2.7M14 23.3V26M2 14h2.7m18.6 0H26M5.5 5.5l1.9 1.9m13.2 13.2 1.9 1.9M5.5 22.5l1.9-1.9M20.6 7.4l1.9-1.9\"/></g>\n          <g class=\"moon\"><path d=\"M19 3.5A10.5 10.5 0 1 0 25 17 8.8 8.8 0 0 1 19 3.5Z\"/><path stroke=\"none\" fill=\"currentColor\" d=\"M21 5q0 6-5 6 5 0 5 6 0-6 5-6-5 0-5-6Z\"/></g>\n        </svg>";
  group.after(light);
  const lightText = {
    'zh-CN':['切换到夜场','切换到日光'],
    en:['Switch to night','Switch to daylight'],
    ja:['夜の照明へ','昼の照明へ']
  };
  function setLight(night) {
    document.documentElement.dataset.light=night?'night':'day';
    document.querySelector('meta[name=theme-color]').content=night?'#181830':'#faf8f7';
    light.title=lightText[locale][Number(night)];
    light.setAttribute('aria-label',light.title);
    light.setAttribute('aria-pressed',String(night));
  }
  try { setLight(localStorage.getItem('ax-stage') === 'night'); } catch { setLight(false); }
  light.addEventListener('click',()=>{
    setLight(document.documentElement.dataset.light!=='night');
    try { localStorage.setItem('ax-stage',document.documentElement.dataset.light); } catch {}
  });

  function refresh() {
    if (!search) return;
    const phrase = search.value.normalize('NFKC').trim().toLocaleLowerCase();
    let total = 0;
    entries.forEach((entry, index) => {
      const visible = (active === 'all' || entry.dataset.category === active) && cards[index].index.includes(phrase);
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
    translateGuides();
    setLight(document.documentElement.dataset.light==='night');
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
    try { localStorage.setItem('opening-move-language', locale); } catch { /* Session links still carry the locale. */ }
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
