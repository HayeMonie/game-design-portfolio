// This view is requested only when a visitor opens the résumé piece.
// The profile and the two optional PDFs are public editions, not access control.
(() => {
  'use strict';
  const locales = {
    "zh": {
      "lang": "zh-CN",
      "langSwitch": "档案语言",
      "role": "AI 玩法策划",
      "tag": "系统设计 · 可玩原型",
      "github": "GitHub 主页",
      "message": "留言",
      "note": "留言会在 GitHub Issues 公开显示。请不要填写电话、邮箱或其他私人信息。",
      "send": "前往 GitHub 留言",
      "about": "关于我",
      "intro": "我喜欢从玩家犹豫的那一刻开始设计：手里最后一枚硬币，是再投一次，还是留下来补兵？我把这样的选择做成原型，观察试玩的人在哪里停顿、什么时候改变主意。",
      "focus": "精选作品",
      "jobs": "工作经历",
      "education": "教育经历",
      "degree": "软件工程 · 学士",
      "school": "浙江水利水电学院",
      "skills": "技能与工具",
      "toolText": "点击技能查看对应作品",
      "buttons": [
        [
          "核心循环",
          "coin-legion"
        ],
        [
          "关卡设计",
          "crown-sprint"
        ],
        [
          "多人玩法",
          "warducks"
        ],
        [
          "经济系统",
          "crunch"
        ],
        [
          "技能系统",
          "warrior"
        ],
        [
          "战斗反馈",
          "vergil"
        ]
      ],
      "papers": "简历文件",
      "file": "在新标签页查看",
      "save": "下载",
      "play": "游戏经历",
      "playLink": "打开游戏经历",
      "cards": [
        "同一笔军费，推币还是补兵？",
        "挪动一根横杆，名次会变吗？",
        "带着核心减速，怎样选撤离路线？"
      ],
      "jobsData": [
        [
          "AI 玩法策划",
          "腾讯集团 · 腾娱互动科技有限公司",
          "2026.07 – 至今",
          "我负责设计核心循环、制作原型，再把触发条件和边界情况交给开发团队。已有 7 个原型进入开发。我搭建的美术和音频工作流也用于 11 个项目。"
        ],
        [
          "AI 玩法与系统策划实习生",
          "腾讯互娱 · 光子工作室群",
          "2025.10 – 2026.04",
          "完成 6 个小游戏原型，其中 4 个方案被主项目采纳，2 个通过内部评审进入开发。组建原型小组，协调 3 个项目。"
        ],
        [
          "系统与技术策划实习生",
          "火花幻境",
          "2025.07 – 2025.09",
          "负责挖掘系统设计，与后端一起梳理功能规则，编写策划案，并参与竞品和玩家调研。"
        ]
      ],
      "reflection": "一次试玩复盘：新手怎么面对 46 种道具？",
      "reflectionText": "在一款棋牌原型里，连胜积分既能换道具改手牌，也能投资未来常用的牌型。和同事试玩时，我发现新玩家很难在第一局做出选择。我保留牌局与惩罚规则，按可用道具的数量拆出三种模式。",
      "question": "改版还没复测。下一次我想记录新手在哪一步求助，以及熟手是否会因为道具变多而换打法。",
      "top": "回到顶部",
      "visit": "查看案例",
      "now": "当前任职",
      "jump": "查看工作经历"
    },
    "en": {
      "lang": "en",
      "langSwitch": "Profile language",
      "role": "AI Gameplay Designer",
      "tag": "Systems & playable prototypes",
      "github": "GitHub",
      "message": "Message",
      "note": "GitHub Issues are public. Please leave out phone numbers, email addresses and other personal details.",
      "send": "Write on GitHub",
      "about": "About",
      "intro": "I start with a moment of hesitation. Would you spend the last coin on one more push or keep it for reinforcements? I turn decisions like this into prototypes and watch where players pause or change their minds.",
      "focus": "Featured work",
      "jobs": "Experience",
      "education": "Education",
      "degree": "B.S. in Software Engineering",
      "school": "Zhejiang University of Water Resources and Electric Power",
      "skills": "Skills & tools",
      "toolText": "Choose a skill to see it in a project.",
      "buttons": [
        [
          "Core loops",
          "coin-legion"
        ],
        [
          "Level design",
          "crown-sprint"
        ],
        [
          "Multiplayer",
          "warducks"
        ],
        [
          "Economies",
          "crunch"
        ],
        [
          "Ability systems",
          "warrior"
        ],
        [
          "Combat feedback",
          "vergil"
        ]
      ],
      "papers": "Résumé files",
      "file": "Open in new tab",
      "save": "Download",
      "play": "Play log",
      "playLink": "Open play log",
      "cards": [
        "One budget for drops and reinforcements.",
        "Does moving a single rail change the race?",
        "Carry the core. Lose speed. Pick a way out."
      ],
      "jobsData": [
        [
          "AI Gameplay Designer",
          "Tencent Group · Tengyu Interactive Technology",
          "Jul 2026 – Present",
          "I design core loops, build prototypes and document triggers and edge cases for the development team. Seven prototypes went into development. Eleven projects have used my art and audio workflows."
        ],
        [
          "AI Gameplay & Systems Design Intern",
          "Tencent Games · LIGHTSPEED STUDIOS",
          "Oct 2025 – Apr 2026",
          "I prototyped six minigames. The team adopted four and two passed internal review for development. I formed a prototyping group and coordinated three projects."
        ],
        [
          "Systems & Technical Design Intern",
          "SparkGame",
          "Jul – Sep 2025",
          "I designed a digging system, wrote feature specifications with backend engineers, and helped research players and competing games."
        ]
      ],
      "reflection": "Playtest note: 46 items in a first game?",
      "reflectionText": "In a card game prototype, streak points could buy a better hand now or improve future hands. Watching colleagues play, I saw how many choices beginners had to process. I kept the rules and penalties and split the item pool into three modes.",
      "question": "I have not retested this change yet. Next I would record where beginners ask for help and whether a wider pool changes how experienced players play.",
      "top": "Back to top",
      "visit": "View case",
      "now": "Current role",
      "jump": "View experience"
    },
    "ja": {
      "lang": "ja",
      "langSwitch": "プロフィールの言語",
      "role": "AI ゲームプランナー",
      "tag": "システム設計・プロトタイプ制作",
      "github": "GitHub",
      "message": "メッセージ",
      "note": "GitHub Issues への投稿は公開されます。電話番号、メールアドレスなどの個人情報を記入しないでください。",
      "send": "GitHub に投稿する",
      "about": "自己紹介",
      "intro": "最後のコインで、もう一度押すか、増援を呼ぶか。そんなふうにプレイヤーが迷う瞬間から設計を始めます。試作を遊んでもらい、手が止まる場面や気持ちが変わるきっかけを探ります。",
      "focus": "注目の作品",
      "jobs": "職歴",
      "education": "学歴",
      "degree": "ソフトウェア工学・学士",
      "school": "浙江水利水電学院",
      "skills": "スキルとツール",
      "toolText": "スキルを選ぶと、関連する作品を開きます。",
      "buttons": [
        [
          "コアループ",
          "coin-legion"
        ],
        [
          "レベル設計",
          "crown-sprint"
        ],
        [
          "マルチプレイ",
          "warducks"
        ],
        [
          "経済設計",
          "crunch"
        ],
        [
          "スキル設計",
          "warrior"
        ],
        [
          "戦闘演出",
          "vergil"
        ]
      ],
      "papers": "履歴書のファイル",
      "file": "新しいタブで開く",
      "save": "保存",
      "play": "ゲーム遍歴",
      "playLink": "ゲーム遍歴を開く",
      "cards": [
        "コインを落とすか、増援を呼ぶか。",
        "バーを 1 本動かすと順位はどう変わる？",
        "コアを持つと減速する。どう脱出する？"
      ],
      "jobsData": [
        [
          "AI ゲームプランナー",
          "Tencent グループ · 騰娯互動科技",
          "2026.07 – 現在",
          "コアループの設計から試作までを担当し、発動条件や例外を開発チームに伝えています。試作のうち 7 件が開発に進み、アートと音響の制作フローは 11 件のプロジェクトで使われました。"
        ],
        [
          "AI ゲーム・システム企画インターン",
          "Tencent Games · LIGHTSPEED STUDIOS",
          "2025.10 – 2026.04",
          "ミニゲームの試作は 6 件。そのうち 4 件が採用され、2 件が社内審査を経て開発へ。試作チームを立ち上げ、3 件のプロジェクトを取りまとめました。"
        ],
        [
          "システム・技術企画インターン",
          "火花幻境",
          "2025.07 – 2025.09",
          "採掘システムを設計し、サーバー担当者と仕様書を作成しました。競合タイトルとプレイヤーの調査にも参加しました。"
        ]
      ],
      "reflection": "テストプレイ記録：初心者に 46 種類のアイテムは多すぎる？",
      "reflectionText": "カードゲームの試作では、連勝ポイントで手札を変えるか、次の対局に備えるかを選べます。同僚が遊ぶ様子を見ると、初めての人は選択肢の多さに迷っていました。そこで対局とペナルティのルールは変えず、アイテムの数でモードを 3 つに分けました。",
      "question": "変更後の検証はこれからです。初心者が助けを求める場面と、選択肢が増えたときに熟練者が戦い方を変えるかを記録します。",
      "top": "トップに戻る",
      "visit": "作品を開く",
      "now": "現在の所属",
      "jump": "職歴を見る"
    }
  };
  const destinations = [
    ['zh-CN','中文','resume/adrian-xia-zh.pdf?v=20261227','Adrian-Xia-CV-ZH.pdf'],
    ['en','English','resume/adrian-xia-en-2026-12.pdf','Adrian-Xia-CV-EN.pdf']
  ];
  const featured = [
    ['coin-legion','assets/evidence/coin-field.webp','Godot'],
    ['crown-sprint','videos/crown-sprint.webp','UE5'],
    ['warducks','videos/warducks.webp','Godot']
  ];
  const titles={
    zh:['推币军团','弹珠竞赛工坊','战鸭','Crunch','Warrior','维吉尔动作 Demo'],
    en:['Coin Legion','Crown Sprint Workshop','Warducks','Crunch','Warrior','Vergil Combat Study'],
    ja:['コイン軍団','Crown Sprint Workshop','Warducks','Crunch','Warrior','バージル アクションデモ']
  };
  const icon=(d,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const arrow=icon('<path d="M6 18 18 6M6.5 6H18v11.5"/>','p-arrow');
  const download=icon('<path d="M12 3v12M7 10l5 5 5-5M4 15v5h16v-5"/>');
  const more=icon('<path d="M5 12h14m-6-6 6 6-6 6"/>');
  const up=icon('<path d="M5 12l7-7 7 7M12 5v14"/>');
  const message=icon('<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4V6ZM9 10h6"/>');
  const fileIcon=icon('<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h5"/>');
  const school=icon('<path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v6"/>');
  const spark=icon('<path d="m9 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 3v5m-2.5-2.5h5M19 16v5m-2.5-2.5h5"/>');
  const work=icon('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V3h8v4M2 12q10 4 20 0m-10 1v3"/>');
  const skills=icon('<path d="M3 8l9-5 9 5-9 5zM3 12l9 5 9-5m-18 4 9 5 9-5"/>');
  const heading=(symbol,label)=>`<h3 class="p-heading">${symbol}${label}</h3>`;
  const cover=`<div class="p-cover" aria-hidden="true">
    <svg viewBox="0 0 820 150" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <pattern id="weave" height="54" width="96" patternUnits="userSpaceOnUse"><path d="M0 27 48 0 96 27 48 54Z" stroke="#fff" stroke-opacity=".16"/></pattern>
        <linearGradient id="tile-top" x2="1" y2="1"><stop stop-color="#fffef9"/><stop offset="1" stop-color="#dfcaf8"/></linearGradient>
        <g id="p-step"><path d="M0 27 48 0 96 27 48 54Z" fill="url(#tile-top)"/><path d="M0 27v17l48 27V54Z" fill="#ac94d3"/><path d="M96 27v17L48 71V54Z" fill="#63558e"/></g>
        <path id="p-star" d="M0-22Q2-2 22 0 2 2 0 22-2 2-22 0-2-2 0-22" fill="#fff3c5"/>
      </defs>
      <rect width="820" height="150" fill="url(#weave)"/>
      <path d="M-100 71Q80-32 239 70T564 52T885 55" stroke="#fff1df" stroke-opacity=".6" stroke-dasharray="4 6"/>
      <ellipse cx="484" cy="77" rx="219" ry="52" stroke="#ffd892" stroke-opacity=".72" transform="rotate(-13 484 77)"/>
      <g transform="translate(146 67)">
        <use href="#p-step" x="0" y="58"/><use href="#p-step" x="48" y="31"/>
        <use href="#p-step" x="96" y="4"/><use href="#p-step" x="96" y="-13"/>
        <use href="#p-step" x="144" y="31"/><use href="#p-step" x="192" y="58"/>
        <use href="#p-step" x="288" y="58"/><use href="#p-step" x="336" y="31"/>
        <use href="#p-step" x="384" y="4"/><use href="#p-step" x="384" y="-13"/>
        <use href="#p-step" x="432" y="31"/><use href="#p-step" x="432" y="14"/>
        <use href="#p-step" x="480" y="58"/><use href="#p-step" x="528" y="31"/>
        <use href="#p-step" x="576" y="4"/><use href="#p-step" x="576" y="-13"/>
        <use href="#p-step" x="624" y="31"/><use href="#p-step" x="624" y="14"/>
      </g>
      <circle cx="240" cy="87" r="4" fill="#ffefa6"/><circle cx="417" cy="33" r="3" fill="#fdeda6"/>
      <use href="#p-star" x="577" y="42" class="p-wink"/>
      <use href="#p-star" transform="translate(325 33) scale(.45)"/>
      <use href="#p-star" transform="translate(562 29) scale(.27)"/>
    </svg>
  </div>`;
  document.currentScript.mount=({body,cvLocale,change,navigate,scrollTop})=>{
    body.classList.add('profile-grid');
    function render(code) {
      if(!Object.hasOwn(locales,code))code='zh';
      const t=locales[code];
      const names=titles[code];
      body.lang=t.lang;
      // All template text is a fixed part of the public edition. No URL
      // parameter, user response or private record is interpolated here.
      body.innerHTML=`
      <div class="profile-stream">
        <section class="profile-card p-identity" aria-labelledby="p-name">
          ${cover}
          <div class="p-content">
            <div class="p-row">
              <div class="p-avatar"><img alt="" src="assets/pieces/resume.webp" width="126" height="138"></div>
              <div class="p-langs" role="group" aria-label="${t.langSwitch}">
                ${[['zh','中文'],['en','EN'],['ja','日本語']].map(([key,label])=>`<button type="button" lang="${locales[key].lang}" data-cv="${key}" id="profile-lang-${key}" aria-pressed="${code===key}">${label}</button>`).join('')}
              </div>
            </div>
            <div class="p-person">
              <div class="p-titles">
                <h3 id="p-name" lang="en">Adrian Xia</h3>
                <p><b>${t.role}</b><span>${t.tag}</span></p>
              </div>
              <div class="p-contact">
                <a class="p-outline p-fill" href="https://github.com/HayeMonie" target="_blank" rel="noopener noreferrer">${t.github} ${arrow}</a>
                <button type="button" class="p-outline" id="p-toggle" aria-expanded="false" aria-controls="p-contact-alert">${message}${t.message}</button>
              </div>
            </div>
            <div class="p-alert" id="p-contact-alert" hidden>
              <p id="p-privacy">${t.note}</p>
              <a href="https://github.com/HayeMonie/game-design-portfolio/issues/new" target="_blank" rel="noopener noreferrer" aria-describedby="p-privacy">${t.send}${arrow}</a>
            </div>
            <div class="p-intro"><div class="p-about-row"><h3>${t.about}</h3><button type="button" class="p-career-link" id="career-jump-small">${t.jump}${more}</button></div><p>${t.intro}</p></div>
          </div>
        </section>
        <section class="profile-card p-featured">
          ${heading(spark,t.focus)}
          <div class="p-gallery">
            ${featured.map(([id,picture,engine],i)=>`<button type="button" id="featured-${id}" data-from-cv="${id}" aria-label="${t.visit} · ${names[i]}">
              <span class="p-photo"><img alt="" width="320" height="180" decoding="async" src="${picture}"><small>${engine}</small></span>
              <strong>${names[i]}${arrow}</strong>
              <span class="p-caption">${t.cards[i]}</span>
            </button>`).join('')}
          </div>
        </section>
        <section class="profile-card p-experience" aria-labelledby="career-title">
          <h3 class="p-heading" tabindex="-1" id="career-title">${work}${t.jobs}</h3>
          <ol class="p-jobs">
          ${t.jobsData.map(([role,org,dates,story],i)=>`
            <li><span class="p-dot" aria-hidden="true"></span>
              <div class="p-role"><h4>${role}</h4><small>${dates}</small></div>
              <p class="p-org">${org}</p>
              <p>${story}</p>
              ${i===0?`<details><summary>${t.reflection}</summary><p>${t.reflectionText}</p><p>${t.question}</p></details>`:''}
            </li>`).join('')}
          </ol>
          <button type="button" class="p-top">${t.top}${up}</button>
        </section>
      </div>
      <div class="profile-rail">
        <section class="profile-card p-background">
          ${heading(work,t.now)}
          <h4>${t.jobsData[0][1]}</h4>
          <p>${t.jobsData[0][2]}</p>
          <button type="button" id="career-jump" class="p-career-link">${t.jump}${more}</button>
          <div class="p-school">
            ${heading(school,t.education)}
            <h4>${t.school}</h4>
            <p>${t.degree}</p>
            <small>2022 – 2026</small>
          </div>
        </section>
        <section class="profile-card p-abilities">
          ${heading(skills,t.skills)}
          <p>${t.toolText}</p>
          <div class="p-chip-list">
          ${t.buttons.map(([skill,id],i)=>`<button id="skill-${id}" type="button" data-from-cv="${id}" title="${names[i]}" aria-label="${skill} · ${names[i]}">${skill}${arrow}</button>`).join('')}
          </div>
          <p class="p-tools" lang="en">Godot <i>·</i> Unreal Engine <i>·</i> Blender</p>
        </section>
        <section class="profile-card p-files">
          ${heading(fileIcon,t.papers)}
          ${destinations.map(([lang,label,file,save])=>`<div class="p-doc">
            <a href="${file}" target="_blank" rel="noopener noreferrer" aria-label="${t.file} · ${label} PDF"><strong lang="${lang}">${label}</strong><small>PDF</small>${arrow}</a>
            <a href="${file}" download="${save}" aria-label="${t.save} · ${label} PDF" title="${t.save} · ${label} PDF">${download}</a>
          </div>`).join('')}
        </section>
        <button type="button" class="profile-card p-log" data-from-cv="games" id="profile-play-log" aria-label="${t.playLink}">
          <img src="assets/pieces/games.webp" width="45" height="50" alt=""><strong>${t.play}</strong>${more}
        </button>
      </div>`;
    }
    render(cvLocale);
    body.addEventListener('click',event=>{
      const trigger=event.target.closest('button');
      if(!trigger)return;
      if(trigger.dataset.fromCv){
        navigate(trigger.dataset.fromCv,trigger);
      }else if(trigger.dataset.cv){
        const code=trigger.dataset.cv;
        change(code);render(code);scrollTop();
        body.querySelector('#profile-lang-'+code).focus({preventScroll:true});
      }else if(trigger.id==='p-toggle'){
        const alert=body.querySelector('#p-contact-alert');
        alert.hidden=!alert.hidden;
        trigger.setAttribute('aria-expanded',String(!alert.hidden));
        if(!alert.hidden)alert.scrollIntoView({block:'nearest'});
      }else if(trigger.classList.contains('p-career-link')){
        const goal=body.querySelector('#career-title');
        goal.focus({preventScroll:true});
        goal.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
      }else if(trigger.classList.contains('p-top')){
        scrollTop();body.querySelector('[data-cv][aria-pressed="true"]').focus({preventScroll:true});
      }
    });
  };
})();
