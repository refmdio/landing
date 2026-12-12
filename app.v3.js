(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const mql = window.matchMedia('(prefers-color-scheme: dark)');

  function effectiveTheme() {
    const t = document.documentElement.dataset.theme;
    if (t === 'dark' || t === 'light') return t;
    return mql.matches ? 'dark' : 'light';
  }

  // Bilingual EN / JA copy
  const translations = {
    ja: {
      pageTitle: 'RefMD — 耐量子暗号で守られた Markdown ワークスペース',
      skip: '本文へ移動',
      'nav.collaborate': '共同編集',
      'nav.customize': 'プラグイン',
      'nav.ai': 'AI 連携',
      'nav.security': 'セキュリティ',
      'nav.download': 'ダウンロード',
      'nav.docs': 'ドキュメント',
      'nav.openApp': 'アプリを開く',
      'hero.badge': '最新の耐量子エンドツーエンド暗号化 · オープンソース',
      'hero.title': '暗号化で守りながら、<br>共同編集も、拡張も、AI 連携も。',
      'hero.lead':
        'RefMD は、最新の耐量子暗号でサーバーにすら中身を読まれない Markdown ワークスペースです。それでいて、チームでのリアルタイム共同編集、プラグインによる自由なカスタマイズ、安全な AI 連携まで妥協なく使えます。',
      'hero.ctaWeb': 'ブラウザで始める',
      'hero.ctaDownload': 'デスクトップ & CLI をダウンロード',
      'gallery.tabWorkspace': 'Markdown 編集',
      'gallery.tabShare': '暗号化共有 & AI',
      'gallery.tabCommand': 'クイック検索',
      'gallery.capWorkspace':
        '実際の RefMD 画面 — ライブプレビュー・ソース・分割表示、プロパティ、コールアウト、オフライン同期に対応。',
      'gallery.capShare':
        '実際の共有画面 — 復号鍵を URL フラグメント内に留めた暗号化共有、権限・パスワード設定、「AI 用に作成」に対応。',
      'gallery.capCommand':
        '実際のコマンドパレット — ノート移動・検索・ワークスペース切替をキーボード操作だけで高速に完結。',
      'pillars.eyebrow': '妥協のない設計',
      'pillars.title': '安全性のために、使いやすさを諦めない。',
      'pillars.lead':
        '暗号化対応のノートアプリは「1人で閉じこもる」「拡張できない」「AI とつなげない」ことが当たり前でした。RefMD は耐量子暗号で守りながら、その 3 つをすべて両立します。',
      'pillars.p1Title': '安全だけど、チームで共同編集できる',
      'pillars.p1Body':
        '本文もタイトルも暗号化したまま、チームでリアルタイム同時編集・インラインコメント・オフライン作業・暗号化リンク共有ができます。',
      'pillars.p2Title': '安全だけど、プラグインで自由に拡張できる',
      'pillars.p2Body':
        '隔離された安全なプラグイン機構と同期テーマで、キャンバス・データベース・スライド・ジャーナル・図表・Git 連携まで自分好みに構築できます。',
      'pillars.p3Title': '安全だけど、AI と安心して連携できる',
      'pillars.p3Body':
        'MCP や専用の AI 共有リンクで、許可したワークスペースやノートだけを AI に接続。プライベートな領域は鍵をかけたまま守れます。',
      'collab.eyebrow': '01 · 安全な共同編集',
      'collab.title': '中身は守ったまま、チームと自然に共同編集。',
      'collab.lead':
        'ロール権限つきの共有ワークスペースで複数人が同時に編集。オフラインで書いた内容も再接続時に自動で統合され、コメントや暗号化リンクでのレビューもスムーズです。',
      'collab.b1': 'リアルタイム共同編集、カーソル表示、インラインコメント',
      'collab.b2': '閲覧 / コメント / 編集権限・有効期限・パスワード付きの暗号化共有リンク',
      'collab.b3': 'オープンに公開したいページはワンクリックで Web 公開も可能',
      'custom.eyebrow': '02 · プラグイン & テーマ',
      'custom.title': '安全なまま、自分のワークフローに合わせて拡張。',
      'custom.lead':
        'ライブプレビュー・ソース・分割表示・閲覧専用・Vim/Neovim 操作を自在に切替。さらに権限分離されたプラグインとカスタムテーマ（デバイス間で暗号化同期）で、思い通りの環境を作れます。',
      'custom.chip1': 'キャンバス',
      'custom.chip2': 'データベース (Bases)',
      'custom.chip3': 'ジャーナル',
      'custom.chip4': 'スライド',
      'custom.chip5': 'Mermaid 図表',
      'custom.chip6': '数式 (LaTeX)',
      'custom.chip7': 'PDF',
      'custom.chip8': 'Git 同期',
      'custom.chip9': 'カスタムテーマ',
      'custom.pluginDocs': 'プラグイン一覧を見る →',
      'custom.themeDocs': 'テーマ機能を見る →',
      'ai.eyebrow': '03 · 安全な AI 連携',
      'ai.title': '渡したいノートだけを、安全に AI へつなぐ。',
      'ai.lead':
        'AI を使うために大切なメモ全体をクラウドへ預ける必要はありません。標準搭載の MCP サーバーや AI 用共有リンクで、許可したワークスペースや文書だけを安全に連携できます。',
      'ai.b1': 'スコープ制御：AI に閲覧・編集を許可するワークスペースを明示的に限定',
      'ai.b2': '端末側で復号：AI ツールは手元の端末で接続し、RefMD サーバーへ平文を送信しない',
      'ai.b3': '安全なマージ：人との同時編集も壊さず統合、大きな上書きや削除には確認を要求',
      'ai.docs': 'MCP 連携ガイドを見る →',
      'ai.codeTitle': '許可したワークスペースだけを AI ツールへ接続する例',
      'ai.copy': 'コピー',
      'ai.snippet': `# 1. AI ツール専用の制限付きデバイスとしてログイン
refmd --data-dir ~/.local/share/refmd-mcp \\
  login --restricted --server https://app.refmd.io

# 2. 許可するワークスペースだけを指定して承認
refmd device add --restricted --workspace Notes --edit

# 3. AI クライアント向けに内蔵 MCP サーバーを起動
refmd --data-dir ~/.local/share/refmd-mcp mcp`,
      'security.eyebrow': 'セキュリティ',
      'security.title': '最新の耐量子暗号で、いまも将来も守り抜く。',
      'security.lead':
        'データは端末を出る前にすべて暗号化されます。現在の盗聴だけでなく、将来の量子計算機による解読リスクにも備えた設計です。',
      'security.s1Title': '本文もタイトルもサーバーには見えない',
      'security.s1Body':
        'ドキュメント本文・タイトル・フォルダ構造・添付ファイルまで端末側で暗号化。サーバーは暗号化されたデータの保存と中継のみを行います。',
      'security.s2Title': '耐量子暗号を採用',
      'security.s2Body':
        'NIST 標準の耐量子暗号（ML-KEM-1024・ML-DSA-87）と AES-256-GCM を組み合わせ、長期保管する知識資産を保護します。',
      'security.s3Title': '絵文字確認で端末追加 & リカバリ鍵',
      'security.s3Body':
        '新しい端末は既存端末との絵文字照合で安全に追加。万が一すべての端末を紛失しても、暗号化されたリカバリ鍵から復元できます。',
      'security.s4Title': 'オープンソースで検証可能',
      'security.s4Body':
        'Apache-2.0 / MIT のデュアルライセンスで公開。脅威モデルや暗号仕様もドキュメントとして公開しています。',
      'security.specsLabel': 'セキュリティ詳細ドキュメント:',
      'security.linkThreat': '脅威モデル',
      'security.linkCrypto': '暗号仕様',
      'security.linkKeys': '鍵階層',
      'security.linkDocs': 'ドキュメント一覧 (HexDocs)',
      'download.eyebrow': 'はじめ方',
      'download.title': 'ブラウザでも、デスクトップでも、自社サーバーでも。',
      'download.webTitle': 'Web アプリ',
      'download.webBody':
        'インストール不要で今すぐブラウザから開始。オフラインでも動作し、PC やスマホへアプリとして追加できます。',
      'download.webCta': 'app.refmd.io を開く →',
      'download.desktopTitle': 'デスクトップアプリ & CLI',
      'download.desktopBody':
        'Linux / macOS / Windows 向けの高速ネイティブアプリ。公式プラグインと自動化・AI 連携用の <code>refmd</code> CLI を同梱。',
      'download.desktopCta': 'GitHub Releases から取得 →',
      'download.selfhostTitle': 'セルフホスト',
      'download.selfhostBody':
        'Docker コンテナ 1 つと PostgreSQL だけで自社運用が可能。パスキー・OIDC・GitHub ログイン・S3 保存に対応。',
      'download.selfhostCta': 'セルフホスト手順を見る →',
      'faq.eyebrow': 'よくある質問',
      'faq.title': 'よくある質問',
      'faq.q1': 'RefMD サーバーはノートの内容やタイトルを読めますか？',
      'faq.a1':
        'いいえ。本文だけでなくタイトル・フォルダ構造・添付ファイルも送信前に端末上で耐量子エンドツーエンド暗号化されるため、サーバーから中身を読むことはできません。',
      'faq.q2': 'すべて暗号化されているのに、どうやってリアルタイム共同編集できるのですか？',
      'faq.a2':
        'ワークスペースの鍵は承認されたメンバーの端末間だけで共有されます。編集内容はリアルタイムに同期され、オフライン編集後も自動でマージされます。サーバーは暗号文の中継のみを行います。',
      'faq.q3': '暗号化ワークスペースでプラグインを使っても安全ですか？',
      'faq.a3':
        'はい。プラグインは隔離されたサンドボックス内で明示的な権限のもと動作するため、キャンバス・データベース・スライド・ジャーナル・Mermaid 図表・Git 連携などを安全に追加できます。',
      'faq.q4': 'プライベートなノートを見せずに AI 連携できますか？',
      'faq.a4':
        'はい。制限付きデバイスによるローカル MCP 接続、または専用の AI 用暗号化共有リンクを使い、許可したワークスペースや文書だけを AI へ渡せます。他の領域はロックされたままです。',
      'faq.q5': '以前の RefMD v1 のワークスペースはどこにありますか？',
      'faq.a5':
        '従来の RefMD v1 ワークスペースは引き続き <a href="https://legacy.refmd.io">legacy.refmd.io</a> から利用できます。新しい E2EE 対応のワークスペースは <a href="https://app.refmd.io">app.refmd.io</a> です。',
      'cta.title': '自分の知識を守りながら、自由に活用しよう。',
      'cta.lead': 'ブラウザからすぐ無料で開始できます。デスクトップアプリやセルフホストも選べます。',
      'cta.openWeb': 'ブラウザで始める',
      'cta.download': 'デスクトップ & CLI をダウンロード',
      'legacy.title': 'RefMD v1 をお探しですか？',
      'legacy.body': '従来の RefMD v1 ワークスペースは legacy.refmd.io で引き続きご利用いただけます。',
      'legacy.cta': 'legacy.refmd.io へ移動 →',
      'footer.tagline': '耐量子エンドツーエンド暗号化対応の Markdown ワークスペース。',
      'footer.license': 'Apache-2.0 / MIT ライセンス',
      'footer.product': 'プロダクト',
      'footer.webApp': 'Web アプリ',
      'footer.desktopCli': 'デスクトップ & CLI',
      'footer.legacy': '旧バージョン (v1)',
      'footer.docs': 'ドキュメント',
      'footer.security': 'セキュリティ・脅威モデル',
      'footer.mcp': 'MCP & AI ガイド',
      'footer.selfhost': 'セルフホスト',
      'footer.community': 'コミュニティ',
    },
  };

  const originals = {};
  const originalTitle = document.title;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) originals[key] = el.innerHTML;
  });

  const captionMap = {
    workspace: {
      en: 'Actual RefMD interface — Live preview, source mode, split view, properties, callouts, and instant offline sync.',
      ja: translations.ja['gallery.capWorkspace'],
    },
    share: {
      en: 'Actual RefMD share dialog — Encrypted links keep the decryption key in the URL fragment, with role controls, passwords, and Create for AI.',
      ja: translations.ja['gallery.capShare'],
    },
    command: {
      en: 'Actual RefMD command palette — Jump to notes, search across workspaces, and switch documents without leaving the keyboard.',
      ja: translations.ja['gallery.capCommand'],
    },
  };

  let currentLang = 'en';
  let currentShot = 'workspace';
  const captionEl = document.getElementById('shot-caption');

  function updateCaption() {
    if (!captionEl || !captionMap[currentShot]) return;
    captionEl.textContent = captionMap[currentShot][currentLang] || captionMap[currentShot].en;
  }

  function updateScreenshots() {
    const theme = effectiveTheme();
    const lang = currentLang;
    document.querySelectorAll('img[data-shot-base]').forEach((img) => {
      const base = img.getAttribute('data-shot-base');
      if (!base) return;
      const nextSrc = `/assets/${lang}-${base}-${theme}.png`;
      if (img.getAttribute('src') !== nextSrc) {
        img.setAttribute('src', nextSrc);
      }
    });
  }

  // Theme toggle
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem('refmd-landing-theme', next);
      } catch (_) {}
      updateScreenshots();
    });
  }

  mql.addEventListener('change', () => {
    if (!document.documentElement.dataset.theme) {
      updateScreenshots();
    }
  });

  // Real screenshot tab switcher
  const shotTabs = document.querySelectorAll('[data-shot]');
  const shotPanels = {
    workspace: document.getElementById('shot-workspace'),
    share: document.getElementById('shot-share'),
    command: document.getElementById('shot-command'),
  };

  shotTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-shot');
      if (!target) return;
      currentShot = target;
      shotTabs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      Object.entries(shotPanels).forEach(([key, panel]) => {
        if (panel) panel.hidden = key !== target;
      });
      updateCaption();
    });
  });

  // Copy buttons
  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-copy-target');
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      try {
        await navigator.clipboard.writeText(el.innerText.trim());
        btn.textContent = currentLang === 'ja' ? 'コピー済み' : 'Copied';
        setTimeout(() => {
          btn.textContent = currentLang === 'ja' ? 'コピー' : 'Copy';
        }, 1800);
      } catch (_) {}
    });
  });

  const langBtn = document.getElementById('lang-toggle');

  function applyLang(lang, persist = true) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = lang === 'ja' ? translations.ja.pageTitle : originalTitle;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      if (lang === 'ja' && translations.ja[key]) {
        if (key === 'ai.snippet') {
          el.textContent = translations.ja[key];
        } else {
          el.innerHTML = translations.ja[key];
        }
      } else if (originals[key]) {
        el.innerHTML = originals[key];
      }
    });
    updateCaption();
    updateScreenshots();
    if (langBtn) {
      langBtn.textContent = lang === 'ja' ? 'EN' : '日本語';
    }
    if (persist) {
      try {
        localStorage.setItem('refmd-landing-lang', lang);
      } catch (_) {}
    }
  }

  // Determine initial language (saved preference -> browser locale -> English)
  let initialLang = 'en';
  try {
    const saved = localStorage.getItem('refmd-landing-lang');
    if (saved === 'ja' || saved === 'en') {
      initialLang = saved;
    } else if (navigator.language && navigator.language.toLowerCase().startsWith('ja')) {
      initialLang = 'ja';
    }
  } catch (_) {}

  applyLang(initialLang, false);

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      applyLang(currentLang === 'en' ? 'ja' : 'en', true);
    });
  }
})();
