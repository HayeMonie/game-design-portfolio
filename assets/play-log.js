// Load only after choosing the little player. The questionnaire and drafts
// are separate from the public site. No file chooser exists on the public URL.
(() => {
  'use strict';
  // One data format for the author form and the read-only portfolio.
  const PlayLog = (() => {
    const format = 'opening-move/games-v1';
    const limits = {title:90,genre:40,platform:48,hours:24,frequency:12,progress:108,insight:320};
    const fields = Object.keys(limits);
    const frequencies = ['最近常玩', '以前常玩', '偶尔玩', '有接触', '没玩过'];
    const max = 400;
    function normalized(value){
      if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error('row');
      const row = {};
      for (const key of fields) {
        const input = value[key] ?? '';
        if (typeof input !== 'string' || input.length > limits[key] || /[\x00-\x08\x0b\x0c\x0e-\x1f\u202a-\u202e\u2066-\u2069]/u.test(input)) throw Error(key);
        row[key] = input.trim().replace(/\s+/gu,' ');
      }
      if (!row.title) throw Error('title');
      // Old answers were free text. Only an exact label is a frequency, not a date.
      if (value.frequency === undefined && typeof value.period === 'string' && frequencies.includes(value.period.trim())) {
        row.frequency = value.period.trim();
      }
      if (row.frequency && !frequencies.includes(row.frequency)) throw Error('frequency');
      return row;
    }
    function check(data) {
      if (!data || data.format !== format || !Array.isArray(data.games) || data.games.length>max) throw Error('format');
      // A private draft is never a publication source.
      if(data.games.some(row=>!row || Object.hasOwn(row,'selected'))) throw Error('draft');
      return data.games.map(normalized);
    }
    function output(rows) {
      if(rows.length>max) throw Error('limit');
      return {format,games:rows.map(normalized)};
    }
    return {format,max,limits,fields,frequencies,normalized,check,output};
  })();
  const words={
    "zh-CN": {
      "title": "游戏经历",
      "lead": "玩过哪些游戏，做过哪些选择，哪些设计一直留在记忆里。",
      "seen": "已展示 {n} / {all} 款",
      "emptyTitle": "游戏清单正在整理中",
      "empty": "这里会记录每款游戏的游玩过程和设计观察。",
      "mine": "本机编辑",
      "blank": "还没有选入游戏",
      "editor": "填写游戏经历",
      "pick": "导入问卷",
      "hint": "用问卷写入本地网站后刷新即可。也可以导入已选记录的 JSON，仅在此页预览。",
      "preview": "正在预览导入的记录。刷新页面后恢复网站原表。",
      "restore": "恢复网站原表",
      "invalid": "没有改动当前表格。请选择问卷导出的 game-experience.json，不要使用私人草稿。",
      "error": "游戏表暂时无法读取，请刷新后重试。",
      "filter": "全部类型",
      "genre": "游戏类型",
      "types": "{n} 种类型",
      "anyPace": "全部频率",
      "all": "全部",
      "remove": "取消该筛选",
      "byTag": "按此标签筛选",
      "platform": "全部平台",
      "search": "搜索游戏、进度或设计观察",
      "placeholder": "搜索游戏或观察",
      "clear": "重置筛选",
      "noMatch": "没找到匹配的记录",
      "retry": "换个关键词，或重置筛选。",
      "top": "回到顶部",
      "headings": [
        "游戏 / 类型",
        "平台",
        "游玩频率",
        "时长",
        "进度 / 角色",
        "设计观察"
      ],
      "count": "共 {n} 款",
      "author": "从一款让你想再玩一次的游戏开始。你可以只写游戏名。",
      "frequencies": PlayLog.frequencies,
      "noData": "未记录"
    },
    "en": {
      "title": "Play log",
      "lead": "Games I played, choices I made and the details that stayed with me.",
      "seen": "Showing {n} of {all}",
      "emptyTitle": "The list is in progress",
      "empty": "Play notes and design observations will appear here.",
      "mine": "Local tools",
      "blank": "No games selected yet",
      "editor": "Questionnaire (中文)",
      "pick": "Import responses",
      "hint": "Write records to the local site from the questionnaire, then refresh. Or import the selected JSON for a temporary preview.",
      "preview": "Previewing an imported list. Reload to see the original table.",
      "restore": "Restore original",
      "invalid": "Nothing was changed. Choose game-experience.json, not a private backup.",
      "error": "Could not load this play log. Please reload the page.",
      "filter": "All genres",
      "genre": "Genre",
      "types": "{n} genres",
      "anyPace": "All frequencies",
      "all": "All",
      "remove": "Remove this filter",
      "byTag": "Filter by this tag",
      "platform": "All platforms",
      "search": "Search games, progress or notes",
      "placeholder": "Search play log",
      "clear": "Clear filters",
      "noMatch": "No matching games",
      "retry": "Try another search or clear the filters.",
      "top": "Back to top",
      "headings": [
        "Game / Genre",
        "Platform",
        "Play frequency",
        "Time played",
        "Progress / Role",
        "Design notes"
      ],
      "count": "{n} games",
      "author": "Start with a game you kept coming back to. Only its name is required.",
      "frequencies": ['Often lately', 'Often in the past', 'Occasionally', 'Tried it', 'Never played'],
      "noData": "Not recorded"
    },
    "ja": {
      "title": "ゲーム遍歴",
      "lead": "遊んだゲーム、選んだ道、そして記憶に残る仕組み。",
      "seen": "全 {all} 件中 {n} 件を表示",
      "emptyTitle": "ゲームの一覧を整理中です",
      "empty": "各タイトルのプレイ記録やデザインについての気づきを掲載します。",
      "mine": "ローカル編集",
      "blank": "まだゲームが選ばれていません",
      "editor": "入力フォーム（中文）",
      "pick": "回答を読み込む",
      "hint": "フォームからローカル版に書き込んだら再読み込みしてください。JSON を一時的に表示することもできます。",
      "preview": "読み込んだ記録をプレビューしています。再読み込みすると元の表に戻ります。",
      "restore": "元の表に戻す",
      "invalid": "内容は変更されていません。下書きではなく game-experience.json を選んでください。",
      "error": "記録の読み込みに失敗しました。再読み込みしてください。",
      "filter": "全ジャンル",
      "genre": "ジャンル",
      "types": "{n} ジャンル",
      "anyPace": "全頻度",
      "all": "すべて",
      "remove": "この絞り込みを解除",
      "byTag": "このタグで絞り込む",
      "platform": "全プラットフォーム",
      "search": "ゲーム、進行状況、メモを検索",
      "placeholder": "ゲームを検索",
      "clear": "絞り込みを解除",
      "noMatch": "該当するゲームがありません",
      "retry": "検索語を変えるか絞り込みを解除してください。",
      "top": "トップへ",
      "headings": [
        "ゲーム / ジャンル",
        "機種",
        "プレイ頻度",
        "プレイ時間",
        "進行状況 / 役割",
        "デザイン考察"
      ],
      "count": "全 {n} タイトル",
      "author": "何度も遊びたくなったゲームを思い出してください。タイトルだけでもかまいません。",
      "frequencies": ['最近よく遊ぶ', '以前よく遊んだ', '時々遊ぶ', '少し触れた', '未プレイ'],
      "noData": "未記録"
    }
  };
  const local=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
  const source=new URL('game-records.js?v=e73fb38355a8',document.currentScript.src);
  const rowCount= (t, n, lang)=>lang==='en'&&n===1?'1 game':t.count.replace('{n}',n);
  // Use numeric play time, not the label ("400小时以上" vs "50小时").
  // Stable ties keep their original order. Never reorder the author's draft.
  function ordered(rows){
    const priority=game=>game.title==='魔兽世界：无限'?2:game.frequency==='最近常玩'?1:0;
    const hours=game=>{
      const text=game.hours.normalize('NFKC').replace(/,/g,'');
      const value=text.match(/(\d+(?:\.\d+)?)\s*(万|千|分钟|分|min)?/i);
      if(!value)return -1;
      const unit=value[2];
      return Number(value[1])*(unit==='万'?10000:unit==='千'?1000:unit?1/60:1);
    };
    return rows.slice().sort((a,b)=>priority(b)-priority(a)||hours(b)-hours(a));
  }
  function readRecords(){
    // A classic script works in a double-clicked, offline file:// copy too.
    return new Promise((resolve,reject)=>{
      const tag=document.createElement('script');
      if(local)source.searchParams.set('v',Date.now());
      tag.src=source.href;
      tag.onload=()=>{
        const data=window.openingMoveGameRecords;
        delete window.openingMoveGameRecords;
        tag.remove();
        try{resolve(PlayLog.check(data))}catch{reject(new Error('Invalid play log'))}
      };
      tag.onerror=()=>{tag.remove();reject(new Error('Missing play log'))};
      document.head.append(tag);
    });
  }
  const node=(tag,text,cls)=>{
    const el=document.createElement(tag);
    if(text!==undefined)el.textContent=text;
    if(cls)el.className=cls;
    return el;
  };
  document.currentScript.mount=async({body,lang,active,preview,scrollTop,viewport})=>{
    const t=words[lang]||words.en;
    function displayValue(game,key){
      if(key!=='frequency'||!game.frequency)return game[key];
      return t.frequencies[PlayLog.frequencies.indexOf(game.frequency)];
    }
    let saved=[],failed=false;
    try{saved=await readRecords()}catch{failed=true}
    if(!active())return;
    let games=local&&preview.rows||saved;
    body.classList.add('play-log');
    // Only static interface copy is in this template. Every field from a
    // questionnaire, even a genre or platform, goes through textContent.
    body.innerHTML=`
      <header class="log-cover">
        <div class="log-intro">
          <div class="log-kicker" aria-hidden="true"><i></i>PLAYER JOURNAL</div>
          <h3>${t.title}</h3>
          <p>${t.lead}</p>
        </div>
        <div class="log-scene" aria-hidden="true">
          <i></i><i></i>
          <svg viewBox="0 0 30 30"><path d="M15 0q1 14 15 15Q16 16 15 30 14 16 0 15 14 14 15 0Z"/></svg>
          <img src="assets/pieces/games.webp" alt="" width="178" height="194">
        </div>
      </header>
      <section class="log-frame" aria-label="${t.title}">
        <div class="log-bar">
          <div class="log-overview">
            <strong class="log-count" role="status" aria-live="polite" aria-atomic="true"></strong>
            <span class="log-variety"></span>
          </div>
          <div class="log-tools" hidden>
            <label class="log-search">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg>
              <input type="search" id="log-query" autocomplete="off" maxlength="110" aria-label="${t.search}" title="${t.search}" placeholder="${t.placeholder}">
            </label>
            <select id="log-platform" aria-label="${t.headings[1]}"></select>
          </div>
          <button id="reset-log" type="button" hidden>
            <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v5h5M3 8a7 7 0 1 1 .9 6.1"/></svg>
            ${t.clear}
          </button>
          <div class="log-filters" hidden>
            <label class="log-field log-kind">
              <span>${t.genre}</span>
              <select id="log-genre" aria-label="${t.genre}"></select>
            </label>
            <div class="log-field log-pace">
              <span id="log-pace-label">${t.headings[2]}</span>
              <select id="log-frequency" aria-labelledby="log-pace-label"></select>
              <div class="log-pills" role="group" aria-labelledby="log-pace-label"></div>
            </div>
          </div>
        </div>
        <div class="log-table">
          <table aria-label="${t.title}">
            <thead><tr>${t.headings.map(col=>`<th scope="col">${col}</th>`).join('')}</tr></thead>
            <tbody></tbody>
          </table>
        </div>
        <button type="button" class="log-top" hidden>${t.top} ↑</button>
      </section>
      ${local?`<aside class="log-local" aria-label="${t.mine}">
        <div>
          <b>${t.mine}</b>
          <p id="local-how"></p>
          <p role="alert" class="log-error" hidden></p>
        </div>
        <div class="log-controls">
          ${location.protocol==='file:'?`<a class="p-outline p-fill" id="open-form" href="../填写游戏经历.html" target="_blank" rel="noopener noreferrer">${t.editor} ↗</a>`:''}
          <button type="button" class="p-outline" id="import-log">${t.pick}</button>
          <input type="file" id="log-file" accept=".json,application/json" hidden>
          <button type="button" class="p-outline" id="clear-preview" hidden>${t.restore}</button>
        </div>
      </aside>`:''}`;
    const el=s=>body.querySelector(s);
    const genre=el('#log-genre'),frequency=el('#log-frequency'),platform=el('#log-platform'),query=el('#log-query');
    const reset=el('#reset-log'),tbody=el('tbody'),count=el('.log-count');
    const pills=el('.log-pills'),filters=el('.log-filters'),variety=el('.log-variety');
    // Empty is "all"; a separate value means "not recorded", never "never played".
    const missing='unrecorded';
    const paceOf=game=>game.frequency||missing;
    const paceText=value=>value===missing?t.noData:value?displayValue({frequency:value},'frequency'):t.all;
    function makePaces(){
      const choices=new Set(games.map(paceOf));
      const ordered=['',...PlayLog.frequencies.filter(name=>choices.has(name))];
      if(choices.has(missing))ordered.push(missing);
      frequency.replaceChildren();
      pills.replaceChildren();
      for(const value of ordered){
        frequency.add(new Option(value?paceText(value):t.anyPace,value));
        const button=node('button',undefined,'log-pill');
        button.type='button';button.value=value;
        button.append(node('span',paceText(value)),node('span','0','log-qty'));
        pills.append(button);
      }
      // Use the same select for state at every breakpoint. Long lists use
      // the native picker instead of wrapping a third line of shortcuts.
      filters.classList.toggle('long-list',ordered.length>4);
    }
    function buildFilter(select,key,label){
      const options=[...new Set(games.map(game=>game[key]).filter(Boolean))];
      select.replaceChildren(new Option(label,''),...options.map(v=>new Option(v,v)));
      select.hidden=select===platform&&(!options.length||(options.length===1&&games.every(g=>g.platform)));
    }
    function refresh(){
      games=ordered(games);
      query.value='';
      buildFilter(genre,'genre',t.filter);
      buildFilter(platform,'platform',t.platform);
      makePaces();
      filters.hidden=el('.log-tools').hidden=reset.hidden=!games.length;
      if(local) {
        el('#local-how').textContent=preview.rows?t.preview:t.hint;
        el('#clear-preview').hidden=!preview.rows;
      }
      display();
    }
    const matchText=str=>str.normalize('NFKC').toLocaleLowerCase();
    function tag(game,key,css){
      const value=displayValue(game,key);
      const select=key==='genre'?genre:frequency;
      const button=node('button',value,css);
      button.type='button';button.value=game[key];button.dataset.facet=key;
      button.setAttribute('aria-pressed',String(select.value===button.value));
      button.setAttribute('aria-label',(key==='genre'?t.genre:t.headings[2])+': '+value);
      button.title=select.value===button.value?t.remove:t.byTag;
      if(key==='frequency')button.dataset.tone=String(PlayLog.frequencies.indexOf(game.frequency));
      return button;
    }
    function display(){
      const phrase=matchText(query.value.trim());
      const candidates=games.filter(game=>{
        if(genre.value&&game.genre!==genre.value)return false;
        if(platform.value&&game.platform!==platform.value)return false;
        return !phrase||PlayLog.fields.some(k=>matchText(displayValue(game,k)).includes(phrase))||
          matchText(game.frequency).includes(phrase);
      });
      const shown=frequency.value?candidates.filter(g=>paceOf(g)===frequency.value):candidates;
      // Count the frequency choices within the current genre/search/platform.
      for(const button of pills.children){
        const n=button.value?candidates.filter(g=>paceOf(g)===button.value).length:candidates.length;
        button.lastElementChild.textContent=String(n);
        button.setAttribute('aria-pressed',String(button.value===frequency.value));
        button.classList.toggle('none-left',n===0);
      }
      const types=new Set(shown.map(g=>g.genre).filter(Boolean)).size;
      variety.hidden=!types;
      variety.textContent=types===1&&lang==='en'?'1 genre':t.types.replace('{n}',types);
      reset.disabled=!genre.value&&!frequency.value&&!platform.value&&!phrase;
      count.textContent=shown.length===games.length?rowCount(t,games.length,lang):t.seen.replace('{n}',shown.length).replace('{all}',games.length);
      el('.log-top').hidden=shown.length<8;
      tbody.replaceChildren();

      if(!shown.length){
        const row=node('tr',undefined,'log-empty');
        const cell=node('td');cell.colSpan=t.headings.length;
        const art=node('div',undefined,'log-inlay');art.setAttribute('aria-hidden','true');
        for(let i=0;i<3;i++)art.append(node('i'));
        const prompt=games.length?t.noMatch:failed?t.error:local?t.blank:t.emptyTitle;
        const sub=games.length?t.retry:failed?'':local?t.author:t.empty;
        cell.append(art,node('strong',prompt),node('p',sub));
        row.append(cell);tbody.append(row);return;
      }
      const fragment=document.createDocumentFragment();
      for(const game of shown){
        const row=node('tr',undefined,'log-record');
        const heading=node('th');heading.scope='row';
        heading.append(node('strong',game.title));
        if(game.genre)heading.append(tag(game,'genre','log-tag'));
        row.append(heading);
        ['platform','frequency','hours','progress','insight'].forEach((key,i)=>{
          const value=displayValue(game,key);
          const cell=node('td',value||'—','col-'+key);
          cell.dataset.label=t.headings[i+1];
          if(key==='frequency'&&value)cell.replaceChildren(tag(game,key,'log-frequency-tag'));
          if(!value){cell.classList.add('log-missing');cell.setAttribute('aria-label',t.noData)}
          row.append(cell);
        });
        fragment.append(row);
      }
      tbody.append(fragment);
    }
    function apply(){
      // Scrolling down a long list must not leave the first match off screen.
      const frame=el('.log-frame');
      const y=frame.getBoundingClientRect().top-viewport.getBoundingClientRect().top;
      const navHeight=viewport.querySelector('.dialog-top').offsetHeight;
      if(y<navHeight)viewport.scrollTop=Math.max(0,viewport.scrollTop+y-navHeight-1);
      display();
    }
    query.addEventListener('input',apply);
    for(const select of [genre,frequency,platform])select.addEventListener('input',apply);
    pills.addEventListener('click',event=>{
      const button=event.target.closest('.log-pill');
      if(!button)return;
      frequency.value=button.value;
      apply();
    });
    tbody.addEventListener('click',event=>{
      const button=event.target.closest('[data-facet]');
      if(!button)return;
      const select=button.dataset.facet==='genre'?genre:frequency;
      select.value=select.value===button.value?'':button.value;
      apply();
      const target=select===frequency&&pills.getClientRects().length?pills.querySelector('[aria-pressed="true"]'):select;
      target.focus({preventScroll:true});
    });
    reset.addEventListener('click',()=>{
      query.value=genre.value=frequency.value=platform.value='';
      apply();
      count.tabIndex=-1;count.focus({preventScroll:true});
    });
    el('.log-top').addEventListener('click',()=>{scrollTop();query.focus({preventScroll:true})});
    if(local){
      const fileInput=el('#log-file'),error=el('.log-error');
      const choose=el('#import-log');
      choose.addEventListener('click',()=>fileInput.click());
      el('#clear-preview').addEventListener('click',()=>{
        preview.rows=null;games=saved;error.hidden=true;refresh();choose.focus({preventScroll:true});scrollTop();
      });
      fileInput.addEventListener('change',async()=>{
        const file=fileInput.files[0];fileInput.value='';
        if(!file)return;
        error.hidden=true;
        try{
          if(file.size>2*1024*1024)throw Error('size');
          const rows=PlayLog.check(JSON.parse(await file.text()));
          if(!active())return;
          preview.rows=rows;
          games=rows;
          refresh();scrollTop();el('.log-count').tabIndex=-1;el('.log-count').focus({preventScroll:true});
        }catch{
          error.textContent=t.invalid;error.hidden=false;
        }
      });
    }
    refresh();
  };
})();
