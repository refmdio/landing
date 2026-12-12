(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme toggle (light / dark)
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const root = document.documentElement;
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const current = root.dataset.theme || (prefersDark ? 'dark' : 'light');
      const next = current === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try {
        localStorage.setItem('refmd-landing-theme', next);
      } catch (_) {}
    });
  }

  // Showcase tab switcher (Editor / Wire / MCP)
  const showcaseTabs = document.querySelectorAll('[data-showcase]');
  const showcasePanels = {
    editor: document.getElementById('panel-editor'),
    wire: document.getElementById('panel-wire'),
    mcp: document.getElementById('panel-mcp'),
  };

  showcaseTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-showcase');
      showcaseTabs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      Object.entries(showcasePanels).forEach(([key, panel]) => {
        if (!panel) return;
        panel.hidden = key !== target;
      });
    });
  });

  // Editor sub-mode switcher (WYSIWYG / Markdown / Neovim)
  const modeButtons = document.querySelectorAll('[data-editor-mode]');
  const modeViews = document.querySelectorAll('[data-mode-view]');
  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-editor-mode');
      modeButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      modeViews.forEach((view) => {
        view.classList.toggle('is-hidden', view.getAttribute('data-mode-view') !== mode);
      });
    });
  });

  // Copy button for Docker Compose snippet
  const copyBtn = document.getElementById('copy-compose');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const targetId = copyBtn.getAttribute('data-copy-target');
      const el = targetId ? document.getElementById(targetId) : null;
      if (!el) return;
      try {
        await navigator.clipboard.writeText(el.innerText.trim());
        const prev = copyBtn.textContent;
        copyBtn.textContent = currentLang === 'ja' ? 'コピー済み' : 'Copied';
        setTimeout(() => {
          copyBtn.textContent = prev;
        }, 1800);
      } catch (_) {}
    });
  }

  // Bilingual EN / JA copy switcher
  const translations = {
    ja: {
      skip: '本文へ移動',
      'nav.features': '機能',
      'nav.security': 'セキュリティ',
      'nav.clients': 'クライアント',
      'nav.selfhost': 'セルフホスト',
      'nav.docs': 'ドキュメント',
      'nav.openApp': 'アプリを開く',
      'hero.badge': 'オープンソース · 耐量子 E2EE · ローカルファースト',
      'hero.title': '共に書き、<br>すべてを暗号化する。',
      'hero.lead':
        'NIST 耐量子暗号（ML-KEM-1024 / ML-DSA-87 / AES-256-GCM）と Loro CRDT を採用した、エンドツーエンド暗号化・ローカルファーストの Markdown ワークスペース。Web・デスクトップ・CLI・MCP に対応。',
      'hero.ctaWeb': 'Web アプリを開く',
      'hero.ctaDownload': 'デスクトップ & CLI をダウンロード',
      'hero.ctaDocs': 'ドキュメント',
      'showcase.tabEditor': 'ワークスペース編集',
      'showcase.tabWire': 'ゼロ知識通信の仕組み',
      'showcase.tabMcp': 'CLI & MCP 連携',
      'features.eyebrow': 'ワークスペース',
      'features.title': 'オフラインの軽快さと、チームの協調編集を両立。',
      'features.lead':
        'すべての操作はローカル優先。検索も切り替えも即座に動作し、再接続時に自動でマージされます。',
      'features.c1Title': 'オフラインファースト & リアルタイム協調編集',
      'features.c1Body':
        '編集は Desktop の SQLCipher と Web の OPFS へ即座に暗号化保存。オフライン編集も再接続時に Loro CRDT が自動マージし、暗号化されたプレゼンス表示やインラインコメントにも対応します。',
      'features.c2Title': '4 つの編集モード + WASI Neovim',
      'features.c2Body':
        'WYSIWYG・プレーン Markdown・スプリット・閲覧専用に加え、WASI サンドボックス化された Neovim モードをシームレスに切替。Wiki リンク（[[Note]]）・数式・図表も標準サポート。',
      'features.c3Title': '暗号化共有リンク & 公開ページ',
      'features.c3Body':
        '復号鍵を URL フラグメント内に留めた暗号化共有リンクやワークスペース単位のロール権限管理、カスタムテーマ付きの公開ページ配信に対応。',
      'features.c4Title': 'WASM プラグイン & 同期テーマ',
      'features.c4Body':
        '権限分離された WebAssembly プラグイン（Git 同期・ジャーナル・カンバン・Mermaid・スライド等）と、デバイス間で暗号化同期される .refmd-theme パッケージで安全に拡張できます。',
      'security.eyebrow': 'セキュリティ & 暗号設計',
      'security.title': '設計段階からの耐量子ゼロ知識アーキテクチャ。',
      'security.lead':
        '暗号化は上位プラン限定機能ではありません。すべてのワークスペース鍵はあなたのデバイス内に留まり、プロトコルは ProVerif で形式検証されています。',
      'security.s1Title': 'NIST 耐量子暗号プリミティブ',
      'security.s1Body':
        'ML-KEM-1024 鍵カプセル化と ML-DSA-87 署名、AES-256-GCM 認証付き暗号により、将来的な量子計算機による解読リスクにも備えます。',
      'security.s2Title': 'メタデータまでゼロ知識リレー',
      'security.s2Body':
        '本文だけでなくドキュメント名・フォルダ構造・添付ファイルも端末側で暗号化してから送信。サーバーは平文を一切閲覧できません。',
      'security.s3Title': '検証済みデバイス登録 & リカバリ鍵',
      'security.s3Body':
        '新しい端末は検証済みの端末間登録で安全に参加。すべての端末を紛失しても、暗号化されたリカバリ鍵からワークスペースを復元できます。',
      'security.s4Title': '公開仕様と継続的な形式検証',
      'security.s4Body':
        'ワークスペース単位の RBAC と鍵階層・ワイヤフォーマットをすべて公開し、CI 上で ProVerif によるモデル検証を実行しています。',
      'security.specsLabel': 'セキュリティ仕様書:',
      'clients.eyebrow': 'クライアント',
      'clients.title': 'ひとつの暗号化ワークスペースを、あらゆる環境で。',
      'clients.lead':
        '共通の Rust コアを基盤に、Web・ネイティブデスクトップ・CLI・AI エージェントが同一プロトコルで動作します。',
      'clients.webBody':
        'Rust 暗号エンジンと Loro CRDT をブラウザ内 WASM + OPFS で実行。セットアップ不要で PWA インストールにも対応。',
      'clients.webCta': 'app.refmd.io を開く →',
      'clients.desktopBody':
        'GPUI による高速ネイティブクライアント（Linux / macOS / Windows）。公式 WASM プラグインと refmd CLI を同梱。',
      'clients.desktopCta': 'GitHub Releases から取得 →',
      'clients.cliBody':
        'シェルからの自動化や refmd mcp（stdio）による AI エージェント連携に対応。承認したワークスペースの復号鍵だけを安全に渡せます。',
      'clients.cliCta': 'CLI & MCP ドキュメント →',
      'selfhost.eyebrow': 'セルフホスト',
      'selfhost.title': 'ゼロ知識サーバーを数分で自社環境へ。',
      'selfhost.lead':
        'Cosign 署名済みの単一コンテナイメージ（linux/amd64・linux/arm64）と PostgreSQL だけで運用できます。',
      'selfhost.p1': 'Passkey（WebAuthn）・OIDC・GitHub OAuth2・メールコード・パスワード認証に対応',
      'selfhost.p2': 'DNS または PostgreSQL ディスカバリによるマルチノード Erlang クラスタリング',
      'selfhost.p3': '暗号化済み添付チャンク向けの S3 互換オブジェクトストレージ対応',
      'selfhost.opsBtn': '運用ガイドを見る',
      'faq.title': 'よくある質問',
      'faq.q1': 'RefMD サーバーはドキュメントやタイトルを読めますか？',
      'faq.a1':
        'いいえ。本文だけでなくタイトルやフォルダ構造、添付ファイルも送信前に端末上で ML-KEM-1024・ML-DSA-87・AES-256-GCM により暗号化されます。サーバーは暗号文の保存と中継のみを行います。',
      'faq.q2': 'すべての端末を紛失した場合はどうなりますか？',
      'faq.a2':
        '初期設定時に発行される暗号化リカバリ鍵を使うことで、すべての登録済み端末を失ってもワークスペースへのアクセスを復元できます。',
      'faq.q3': 'エンドツーエンド暗号化と MCP サーバーはどう両立していますか？',
      'faq.a3':
        'refmd mcp はローカルの refmd CLI 上で stdio サーバーとして動作します。エージェントへ復号鍵を渡すワークスペースを明示的に指定できるため、他のプライベート領域は隔離されたままです。',
      'faq.q4': 'RefMD は無料でオープンソースですか？',
      'faq.a4':
        'はい。Apache-2.0 と MIT のデュアルライセンスで公開しています。ホスト版の app.refmd.io を利用することも、公式コンテナでセルフホストすることもできます。',
      'faq.q5': '以前の RefMD v1 のワークスペースはどこにありますか？',
      'faq.a5':
        'RefMD v1 のワークスペースは引き続き legacy.refmd.io からアクセスできます。新しい E2EE 対応の RefMD v2 は app.refmd.io で提供しています。',
      'cta.title': '暗号化されたワークスペースで書き始めよう。',
      'cta.lead': 'Web アプリなら数秒で開始。ネイティブデスクトップやセルフホストも選べます。',
      'cta.openWeb': 'Web アプリを開く',
      'cta.download': 'デスクトップ & CLI をダウンロード',
      'legacy.title': 'RefMD v1 をお探しですか？',
      'legacy.body': '従来の RefMD v1 ワークスペースは legacy.refmd.io で引き続きご利用いただけます。',
      'legacy.cta': 'legacy.refmd.io へ移動 →',
      'footer.tagline': 'エンドツーエンド暗号化・ローカルファーストの Markdown ワークスペース。',
      'footer.product': 'プロダクト',
      'footer.docs': 'ドキュメント',
      'footer.community': 'コミュニティ',
    },
  };

  const originals = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) originals[key] = el.innerHTML;
  });

  let currentLang = 'en';
  const langBtn = document.getElementById('lang-toggle');

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      if (lang === 'ja' && translations.ja[key]) {
        el.innerHTML = translations.ja[key];
      } else if (originals[key]) {
        el.innerHTML = originals[key];
      }
    });
    if (langBtn) {
      langBtn.textContent = lang === 'ja' ? 'EN' : '日本語';
    }
    try {
      localStorage.setItem('refmd-landing-lang', lang);
    } catch (_) {}
  }

  try {
    const savedLang = localStorage.getItem('refmd-landing-lang');
    if (savedLang === 'ja') {
      applyLang('ja');
    }
  } catch (_) {}

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      applyLang(currentLang === 'en' ? 'ja' : 'en');
    });
  }
})();
