(() => {
  const favoriteKey = "natanimo-favorites";
  const favoriteLinksKey = "natanimo-favorite-links";
  const themeKey = "natanimo-theme";
  const languageKey = "natanimo-language";
  const siteRoot = new URL(".", document.currentScript.src);
  const translationScript = document.createElement("script");
  translationScript.src = new URL("natanimo-translations.js", document.currentScript.src).href;
  document.head.appendChild(translationScript);

  const languages = {
    tr: {
      label: "🇹🇷 Türkçe",
      nav: ["Ana Sayfa", "Anime Listesi"],
      replacements: {
        "Anime rehberi": "Anime rehberi",
        "Anime Listesi": "Anime Listesi",
        "Bu arşivde 97 anime başlığı yer alır. Alttaki arama alanı ile hızlıca bulabilirsin.": "Bu arşivde 97 anime başlığı yer alır. Alttaki arama alanı ile hızlıca bulabilirsin.",
        "Tüm Animelerimiz": "Tüm Animelerimiz",
        "Tüm Animelerimiz | NatAnimo": "Tüm Animelerimiz | NatAnimo",
        "NatAnimo nedir?": "NatAnimo nedir?",
        "Neden NatAnimo?": "Neden NatAnimo?",
        "Anime dünyasını keşfet: Hikâyeler, karakterler ve temalar tek bir yerde.": "Anime dünyasını keşfet: Hikâyeler, karakterler ve temalar tek bir yerde.",
        "NatAnimo, animeleri sadece izlemek değil, anlamak isteyenler için hazırlanmış modern bir rehber.": "NatAnimo, animeleri sadece izlemek değil, anlamak isteyenler için hazırlanmış modern bir rehber.",
        "Arama": "Arama",
        "Favoriler": "Favoriler",
        "Favorilerim": "Favorilerim",
        "Favorilerim | NatAnimo": "Favorilerim | NatAnimo",
        "Kaydettiğin içerikler burada.": "Kaydettiğin içerikler burada.",
        "Henüz favorin yok.": "Henüz favorin yok.",
        "Beğendiğin içerikler kalp simgesine bastığında burada görünür.": "Beğendiğin içerikler kalp simgesine bastığında burada görünür.",
        "Anime listesine göz at": "Anime listesine göz at",
        "Kaydedilmiş favori": "Kaydedilmiş favori",
        "Favori durumunu değiştir": "Favori durumunu değiştir",
        "Temayı değiştir": "Temayı değiştir",
        "Geri": "Geri",
        "Site araçları": "Site araçları",
        "Bu sayfada": "Bu sayfada",
        "Dil seç": "Dil seç",
        "Storeka": "Storeka",
        "404": "404"
      }
    },
    en: {
      label: "🇬🇧 English",
      nav: ["Home", "Anime List"],
      replacements: {
        "Ana Sayfa": "Home",
        "Anime Listesi": "Anime List",
        "Anime rehberi": "Anime guide",
        "Bu arşivde 97 anime başlığı yer alır. Alttaki arama alanı ile hızlıca bulabilirsin.": "This archive contains 97 anime titles. Find them quickly using the search field below.",
        "Tüm Animelerimiz": "All Our Anime",
        "Tüm Animelerimiz | NatAnimo": "All Our Anime | NatAnimo",
        "NatAnimo nedir?": "What is NatAnimo?",
        "Neden NatAnimo?": "Why NatAnimo?",
        "Anime dünyasını keşfet: Hikâyeler, karakterler ve temalar tek bir yerde.": "Explore the anime world: stories, characters and themes in one place.",
        "NatAnimo, animeleri sadece izlemek değil, anlamak isteyenler için hazırlanmış modern bir rehber.": "NatAnimo is a modern guide for those who want to understand anime, not just watch it.",
        "Arama": "Search",
        "Anime ara...": "Search anime...",
        "Varsayılan sıra": "Default order",
        "A'dan Z'ye": "A to Z",
        "Z'den A'ya": "Z to A",
        "Favoriler": "Favorites",
        "Favorilerim": "My favorites",
        "Favorilerim | NatAnimo": "My favorites | NatAnimo",
        "Kaydettiğin içerikler burada.": "Your saved items are all in one place.",
        "Henüz favorin yok.": "No favorites yet.",
        "Beğendiğin içerikler kalp simgesine bastığında burada görünür.": "Items you save with the heart button will appear here.",
        "Anime listesine göz at": "Browse the anime list",
        "Kaydedilmiş favori": "Saved favorite",
        "Favori durumunu değiştir": "Toggle favorite",
        "Temayı değiştir": "Change theme",
        "Geri": "Back",
        "Site araçları": "Site tools",
        "Bu sayfada": "On this page",
        "Dil seç": "Select language",
        "Storeka": "Storeka",
        "NatAnimo": "NatAnimo",
        "NatAnimo | Animelerin sade, hızlı ve modern bir hâli.": "NatAnimo | Anime, in a simple, fast and modern form.",
        "Fatih tarafından hazırlanmıştır.": "Created by Fatih.",
        "NatAnimo, anime dünyasını daha anlaşılır ve düzenli bir şekilde keşfetmek isteyenler için hazırlanmış bir platformdur. Burada yalnızca hikâyeler ve karakterler değil, aynı zamanda temalar, kültürel arka planlar ve serilerin derinlikleri de ele alınır. Amacımız, animeyi sadece izlemekle sınırlı kalmayan; onun felsefesini, duygularını ve anlatım gücünü de tanıtmak. Böylece hem yeni başlayanlar hem de deneyimli izleyiciler için rehber niteliğinde bir kaynak sunuyoruz.": "NatAnimo is a platform created for those who want to explore the anime world in a clear and organized way. It covers not only stories and characters, but also themes, cultural backgrounds and the depth of series. Our goal is to introduce anime beyond watching, including its philosophy, emotions and storytelling power. Thus, we provide a useful guide for beginners and experienced viewers alike.",
        "Çünkü burada animeleri sadece listelemiyoruz; onların dünyasını, mesajlarını ve kültürel etkilerini keşfediyoruz.": "Because we do not just list anime here; we explore their worlds, messages and cultural impact.",
        "Tüm eklenen animeleri tek bir listede bulabilir, kısa tanıtımlarını okuyabilirsiniz.": "You can find all added anime in one list and read their short descriptions.",
        "One Piece Anlatımı": "One Piece Story",
        "Özgürlük, macera ve dostluğun birleştiği efsanevi yolculuğu keşfet.": "Explore the legendary journey where freedom, adventure and friendship come together.",
        "Sasuke Biyografisi": "Sasuke Biography",
        "Sasuke Uchiha'nın karakter gelişimi, motivasyonu ve trajik yolculuğunu oku.": "Read about Sasuke Uchiha's character development, motivation and tragic journey.",
        "Yeni anlatım": "New story",
        "İnsanlık, özgürlük ve tehdit kavramlarını güçlü bir şekilde ele alan bu seriye giriş yap.": "Discover this series that powerfully explores humanity, freedom and the concept of threat.",
        "Karakter biyografisi": "Character biography",
        "Itachi'nin fedakârlığı, sırları ve mirası hakkında kısa ama etkileyici bir profil.": "A short but impressive profile about Itachi's sacrifice, secrets and legacy.",
        "Öne çıkan anlatım": "Featured story",
        "İntikam, adalet ve fedakârlığın keskin çizgilerle anlatıldığı bir hikâyeye göz at.": "Explore a story in which revenge, justice and sacrifice are portrayed with sharp contrasts."
      }
    },
    ja: {
      label: "🇯🇵 日本語",
      nav: ["ホーム", "アニメ一覧"],
      replacements: {
        "Ana Sayfa": "ホーム",
        "Anime Listesi": "アニメ一覧",
        "Anime rehberi": "アニメガイド",
        "Bu arşivde 97 anime başlığı yer alır. Alttaki arama alanı ile hızlıca bulabilirsin.": "このアーカイブには97のアニメ作品があります。下の検索欄ですばやく探せます。",
        "Tüm Animelerimiz": "すべてのアニメ",
        "Tüm Animelerimiz | NatAnimo": "すべてのアニメ | NatAnimo",
        "NatAnimo nedir?": "NatAnimoとは？",
        "Neden NatAnimo?": "なぜNatAnimo？",
        "Anime dünyasını keşfet: Hikâyeler, karakterler ve temalar tek bir yerde.": "アニメの世界を発見：物語、キャラクター、テーマを一か所で。",
        "NatAnimo, animeleri sadece izlemek değil, anlamak isteyenler için hazırlanmış modern bir rehber.": "NatAnimoは、アニメを単に見るだけでなく理解したい人向けのモダンなガイドです。",
        "Arama": "検索",
        "Anime ara...": "アニメを検索...",
        "Varsayılan sıra": "既定の順序",
        "A'dan Z'ye": "AからZへ",
        "Z'den A'ya": "ZからAへ",
        "Favoriler": "お気に入り",
        "Favorilerim": "お気に入り",
        "Favorilerim | NatAnimo": "お気に入り | NatAnimo",
        "Kaydettiğin içerikler burada.": "保存したコンテンツをここで確認できます。",
        "Henüz favorin yok.": "お気に入りはまだありません。",
        "Beğendiğin içerikler kalp simgesine bastığında burada görünür.": "ハートボタンで保存したコンテンツがここに表示されます。",
        "Anime listesine göz at": "アニメ一覧を見る",
        "Kaydedilmiş favori": "保存したお気に入り",
        "Favori durumunu değiştir": "お気に入りを切り替え",
        "Temayı değiştir": "テーマを変更",
        "Geri": "戻る",
        "Site araçları": "サイトツール",
        "Bu sayfada": "このページの内容",
        "Dil seç": "言語を選択",
        "Storeka": "ストア",
        "NatAnimo": "NatAnimo",
        "NatAnimo | Animelerin sade, hızlı ve modern bir hâli.": "NatAnimo | アニメをシンプル、高速、モダンに。",
        "Fatih tarafından hazırlanmıştır.": "Fatihによって作成。",
        "NatAnimo, anime dünyasını daha anlaşılır ve düzenli bir şekilde keşfetmek isteyenler için hazırlanmış bir platformdur. Burada yalnızca hikâyeler ve karakterler değil, aynı zamanda temalar, kültürel arka planlar ve serilerin derinlikleri de ele alınır. Amacımız, animeyi sadece izlemekle sınırlı kalmayan; onun felsefesini, duygularını ve anlatım gücünü de tanıtmak. Böylece hem yeni başlayanlar hem de deneyimli izleyiciler için rehber niteliğinde bir kaynak sunuyoruz.": "NatAnimoは、アニメの世界を分かりやすく整理された形で探求したい人向けに作られたプラットフォームです。物語やキャラクターだけでなく、テーマ、文化的背景、作品の奥深さも紹介します。アニメを単に見るだけでなく、その哲学や感情、表現力を伝えることが目的です。",
        "Çünkü burada animeleri sadece listelemiyoruz; onların dünyasını, mesajlarını ve kültürel etkilerini keşfediyoruz.": "ここではアニメを一覧にするだけでなく、その世界、メッセージ、文化的影響を探求します。",
        "Tüm eklenen animeleri tek bir listede bulabilir, kısa tanıtımlarını okuyabilirsiniz.": "追加されたすべてのアニメを一覧で見つけ、簡単な紹介を読むことができます。",
        "One Piece Anlatımı": "ワンピース解説",
        "Özgürlük, macera ve dostluğun birleştiği efsanevi yolculuğu keşfet.": "自由、冒険、友情が結びつく伝説の旅を発見しよう。",
        "Sasuke Biyografisi": "サスケの人物紹介",
        "Sasuke Uchiha'nın karakter gelişimi, motivasyonu ve trajik yolculuğunu oku.": "うちはサスケの成長、動機、悲劇的な旅について読もう。",
        "Yeni anlatım": "新しい解説",
        "İnsanlık, özgürlük ve tehdit kavramlarını güçlü bir şekilde ele alan bu seriye giriş yap.": "人間性、自由、脅威を力強く描くこの作品へ。",
        "Karakter biyografisi": "キャラクター紹介",
        "Itachi'nin fedakârlığı, sırları ve mirası hakkında kısa ama etkileyici bir profil.": "イタチの犠牲、秘密、遺産をまとめた短い人物紹介。",
        "Öne çıkan anlatım": "おすすめの解説",
        "İntikam, adalet ve fedakârlığın keskin çizgilerle anlatıldığı bir hikâyeye göz at.": "復讐、正義、犠牲が鮮明に描かれる物語をチェック。"
      }
    },
    zh: {
      label: "🇨🇳 中文",
      nav: ["首页", "动漫列表"],
      replacements: {
        "Ana Sayfa": "首页",
        "Anime Listesi": "动漫列表",
        "Anime rehberi": "动漫指南",
        "Bu arşivde 97 anime başlığı yer alır. Alttaki arama alanı ile hızlıca bulabilirsin.": "此资料库收录了97部动漫作品。可使用下方搜索框快速查找。",
        "Tüm Animelerimiz": "全部动漫",
        "Tüm Animelerimiz | NatAnimo": "全部动漫 | NatAnimo",
        "NatAnimo nedir?": "什么是NatAnimo？",
        "Neden NatAnimo?": "为什么选择NatAnimo？",
        "Anime dünyasını keşfet: Hikâyeler, karakterler ve temalar tek bir yerde.": "探索动漫世界：故事、角色和主题尽在一处。",
        "NatAnimo, animeleri sadece izlemek değil, anlamak isteyenler için hazırlanmış modern bir rehber.": "NatAnimo 是为想深入了解而不仅是观看动漫的人打造的现代指南。",
        "Arama": "搜索",
        "Anime ara...": "搜索动漫...",
        "Varsayılan sıra": "默认排序",
        "A'dan Z'ye": "从 A 到 Z",
        "Z'den A'ya": "从 Z 到 A",
        "Favoriler": "收藏",
        "Favorilerim": "我的收藏",
        "Favorilerim | NatAnimo": "我的收藏 | NatAnimo",
        "Kaydettiğin içerikler burada.": "在这里查看你保存的内容。",
        "Henüz favorin yok.": "还没有收藏。",
        "Beğendiğin içerikler kalp simgesine bastığında burada görünür.": "点击心形按钮保存的内容会显示在这里。",
        "Anime listesine göz at": "浏览动漫列表",
        "Kaydedilmiş favori": "已保存的收藏",
        "Favori durumunu değiştir": "切换收藏状态",
        "Temayı değiştir": "切换主题",
        "Geri": "返回",
        "Site araçları": "网站工具",
        "Bu sayfada": "本页内容",
        "Dil seç": "选择语言",
        "Storeka": "商店",
        "NatAnimo": "NatAnimo",
        "NatAnimo | Animelerin sade, hızlı ve modern bir hâli.": "NatAnimo | 简洁、快速、现代的动漫世界。",
        "Fatih tarafından hazırlanmıştır.": "由 Fatih 制作。",
        "NatAnimo, anime dünyasını daha anlaşılır ve düzenli bir şekilde keşfetmek isteyenler için hazırlanmış bir platformdur. Burada yalnızca hikâyeler ve karakterler değil, aynı zamanda temalar, kültürel arka planlar ve serilerin derinlikleri de ele alınır. Amacımız, animeyi sadece izlemekle sınırlı kalmayan; onun felsefesini, duygularını ve anlatım gücünü de tanıtmak. Böylece hem yeni başlayanlar hem de deneyimli izleyiciler için rehber niteliğinde bir kaynak sunuyoruz.": "NatAnimo 是为想清晰、有条理地探索动漫世界的用户打造的平台。这里不仅介绍故事和角色，还涉及主题、文化背景和作品深度。我们的目标不只是让人观看动漫，而是介绍它的哲学、情感和叙事力量。",
        "Çünkü burada animeleri sadece listelemiyoruz; onların dünyasını, mesajlarını ve kültürel etkilerini keşfediyoruz.": "因为我们不只是列出动漫，还会探索它们的世界、信息和文化影响。",
        "Tüm eklenen animeleri tek bir listede bulabilir, kısa tanıtımlarını okuyabilirsiniz.": "你可以在同一个列表中找到所有新增动漫，并阅读简短介绍。",
        "One Piece Anlatımı": "海贼王故事",
        "Özgürlük, macera ve dostluğun birleştiği efsanevi yolculuğu keşfet.": "探索自由、冒险与友谊交织的传奇旅程。",
        "Sasuke Biyografisi": "佐助人物传记",
        "Sasuke Uchiha'nın karakter gelişimi, motivasyonu ve trajik yolculuğunu oku.": "阅读宇智波佐助的成长、动机和悲剧旅程。",
        "Yeni anlatım": "最新故事",
        "İnsanlık, özgürlük ve tehdit kavramlarını güçlü bir şekilde ele alan bu seriye giriş yap.": "了解这部深入展现人性、自由与威胁的作品。",
        "Karakter biyografisi": "角色传记",
        "Itachi'nin fedakârlığı, sırları ve mirası hakkında kısa ama etkileyici bir profil.": "简短而精彩地介绍鼬的牺牲、秘密与遗产。",
        "Öne çıkan anlatım": "精选解说",
        "İntikam, adalet ve fedakârlığın keskin çizgilerle anlatıldığı bir hikâyeye göz at.": "了解一部以鲜明笔触描绘复仇、正义与牺牲的故事。"
      }
    }
  };

  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch { return fallback; }
  };

  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  if (localStorage.getItem(themeKey) === "light") {
    document.body.classList.add("light-theme", "light-mode");
  }

  const taskbar = document.querySelector("nav[data-natanimo-tools]")
    || document.querySelector("header nav:not(.topbar)")
    || document.createElement("nav");
  taskbar.className = "floating-taskbar";
  taskbar.dataset.natanimoTools = "";
  taskbar.setAttribute("aria-label", "Site araçları");
  const navList = document.createElement("ul");
  taskbar.replaceChildren(navList);

  const getTaskbarAsset = path => new URL(path, siteRoot).href;
  const createIconLink = (href, label, iconPath) => {
    const link = document.createElement("a");
    link.className = "taskbar-icon-link";
    link.href = new URL(href, siteRoot).href;
    link.setAttribute("aria-label", label);
    link.title = label;
    if (iconPath) {
      const icon = document.createElement("img");
      icon.src = getTaskbarAsset(iconPath);
      icon.alt = "";
      link.appendChild(icon);
    } else {
      link.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 4H6a2 2 0 0 0-2 2v12"/><rect x="8" y="6" width="12" height="15" rx="2"/><path d="M11 10h6m-6 4h6m-6 4h4"/></svg>';
    }
    return link;
  };
  const appendTaskbarLink = link => {
    const item = document.createElement("li");
    item.appendChild(link);
    navList.appendChild(item);
  };

  const homeUrl = new URL("Giriş Sayfaları/index.html", siteRoot);
  const backButton = document.createElement("button");
  backButton.type = "button";
  backButton.className = "natanimo-tool taskbar-icon-button";
  backButton.setAttribute("aria-label", "Geri");
  backButton.title = "Geri";
  backButton.innerHTML = `<img src="${getTaskbarAsset("Butonlar/kapat_2.svg")}" alt="">`;
  backButton.addEventListener("click", () => {
    if (window.history.length > 1) window.history.back();
    else window.location.assign(homeUrl.href);
  });
  if (location.pathname !== homeUrl.pathname) {
    const backItem = document.createElement("li");
    backItem.appendChild(backButton);
    navList.appendChild(backItem);
  }
  appendTaskbarLink(createIconLink("Giriş Sayfaları/index.html", "Ana Sayfa", "Butonlar/ana_menu.svg"));
  appendTaskbarLink(createIconLink("Giriş Sayfaları/anime_list.html", "Anime Listesi"));
  appendTaskbarLink(createIconLink("Storeka/index.html", "Storeka", "Butonlar/guvenli.svg"));
  document.body.appendChild(taskbar);
  document.body.classList.add("has-taskbar");

  const tools = document.createElement("div");
  tools.className = "natanimo-tools";

  const languagePicker = document.createElement("div");
  languagePicker.className = "natanimo-language-picker";
  const languageTrigger = document.createElement("button");
  languageTrigger.type = "button";
  languageTrigger.className = "natanimo-language-trigger";
  languageTrigger.setAttribute("aria-haspopup", "listbox");
  languageTrigger.setAttribute("aria-expanded", "false");
  languageTrigger.setAttribute("aria-label", "Dil seç");
  const languageLabel = document.createElement("span");
  const languageChevron = document.createElement("span");
  languageChevron.className = "natanimo-language-chevron";
  languageChevron.setAttribute("aria-hidden", "true");
  languageChevron.textContent = "⌄";
  languageTrigger.append(languageLabel, languageChevron);

  const languageMenu = document.createElement("div");
  languageMenu.className = "natanimo-language-menu";
  languageMenu.setAttribute("role", "listbox");
  languageMenu.setAttribute("aria-label", "Dil seç");
  Object.entries(languages).forEach(([code, language]) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "natanimo-language-option";
    option.dataset.language = code;
    option.setAttribute("role", "option");
    option.textContent = language.label;
    languageMenu.appendChild(option);
  });
  languagePicker.append(languageTrigger, languageMenu);
  let controlsContainer;

  const closeLanguageMenu = () => {
    languagePicker.classList.remove("is-open");
    languageTrigger.setAttribute("aria-expanded", "false");
    controlsContainer?.classList.remove("language-menu-open");
    positionLanguageMenu();
  };
  const positionLanguageMenu = () => {
    if (!languagePicker.classList.contains("is-open") || !window.matchMedia("(max-width: 580px)").matches) {
      languageMenu.style.removeProperty("left");
      languageMenu.style.removeProperty("right");
      languageMenu.style.removeProperty("width");
      return;
    }

    const viewportWidth = document.documentElement.clientWidth;
    const triggerRect = languageTrigger.getBoundingClientRect();
    const pickerLeft = languagePicker.getBoundingClientRect().left;
    const width = Math.min(Math.max(triggerRect.width, 176), viewportWidth - 24);
    const left = Math.max(12, Math.min(triggerRect.left, viewportWidth - width - 12));
    languageMenu.style.left = `${left - pickerLeft}px`;
    languageMenu.style.right = "auto";
    languageMenu.style.width = `${width}px`;
  };
  languageTrigger.addEventListener("click", () => {
    const isOpen = languagePicker.classList.toggle("is-open");
    languageTrigger.setAttribute("aria-expanded", String(isOpen));
    controlsContainer?.classList.toggle("language-menu-open", isOpen);
    positionLanguageMenu();
  });
  window.addEventListener("resize", positionLanguageMenu);
  languageMenu.addEventListener("click", event => {
    const option = event.target.closest("[data-language]");
    if (!option) return;
    localStorage.setItem(languageKey, option.dataset.language);
    applyLanguage(option.dataset.language);
    closeLanguageMenu();
    languageTrigger.focus();
  });
  languagePicker.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeLanguageMenu();
      languageTrigger.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!languagePicker.contains(event.target)) closeLanguageMenu();
  });

  const originalTitle = document.title;
  let languageItem;
  if (navList) {
    languageItem = document.createElement("li");
    languageItem.className = "nav-language";
    languageItem.appendChild(languagePicker);
    navList.appendChild(languageItem);
  }

  const originalTexts = new WeakMap();
  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.textContent.trim()) {
      originalTexts.set(node, node.textContent);
      textNodes.push(node);
    }
  }
  document.querySelectorAll("input[placeholder]").forEach(input => {
    input.dataset.originalPlaceholder = input.getAttribute("placeholder") || "";
  });
  document.querySelectorAll("[aria-label]").forEach(element => {
    element.dataset.originalAriaLabel = element.getAttribute("aria-label") || "";
  });
  document.querySelectorAll("img[alt]:not([alt=''])").forEach(image => {
    image.dataset.originalAlt = image.getAttribute("alt") || "";
  });
  document.querySelectorAll("[title]").forEach(element => {
  element.dataset.originalTitle = element.getAttribute("title") || "";
  });

  const translateNode = (node, languageCode) => {
    const original = originalTexts.get(node);
    const trimmed = original.trim();
    const normalized = trimmed.replace(/\s+/g, " ");
    const prefix = original.slice(0, original.indexOf(trimmed));
    const suffix = original.slice(original.indexOf(trimmed) + trimmed.length);
    const translated = languageCode === "tr"
      ? trimmed
      : (window.natanimoTranslations?.[languageCode]?.[normalized]
        || window.natanimoTranslations?.[languageCode]?.[trimmed]
        || languages[languageCode]?.replacements[normalized]
        || languages[languageCode]?.replacements[trimmed]
        || trimmed);
    node.textContent = prefix + translated + suffix;
  };

  const applyLanguage = (languageCode) => {
    const language = languages[languageCode] || languages.tr;
    document.documentElement.lang = languageCode;
    taskbar.setAttribute("aria-label", language.replacements["Site araçları"] || "Site araçları");
    languageLabel.textContent = language.label;
    languageTrigger.setAttribute("aria-label", language.replacements["Dil seç"]);
    languageMenu.setAttribute("aria-label", language.replacements["Dil seç"]);
    languageMenu.querySelectorAll("[data-language]").forEach(option => {
      option.setAttribute("aria-selected", String(option.dataset.language === languageCode));
    });
    document.title = languageCode === "tr"
      ? originalTitle
      : (window.natanimoTranslations?.[languageCode]?.[originalTitle.trim()]
        || language.replacements[originalTitle.trim()]
        || originalTitle);

    textNodes.forEach(node => translateNode(node, languageCode));

    const tocTitle = document.querySelector(".natanimo-toc strong");
    if (tocTitle) tocTitle.textContent = language.replacements["Bu sayfada"] || "Bu sayfada";
    document.querySelectorAll(".natanimo-toc a[data-translation-key]").forEach(link => {
      const key = link.dataset.translationKey;
      link.textContent = languageCode === "tr"
        ? key
        : (window.natanimoTranslations?.[languageCode]?.[key]
          || language.replacements[key]
          || key);
    });

    document.querySelectorAll("input[placeholder]").forEach(input => {
      const original = input.dataset.originalPlaceholder || input.placeholder;
      input.placeholder = languageCode === "tr"
        ? original
        : (window.natanimoTranslations?.[languageCode]?.[original]
          || language.replacements[original]
          || original);
    });

    document.querySelectorAll("[aria-label][data-original-aria-label]").forEach(element => {
      const original = element.dataset.originalAriaLabel || "";
      element.setAttribute("aria-label", languageCode === "tr"
        ? original
        : (window.natanimoTranslations?.[languageCode]?.[original]
          || language.replacements[original]
          || original));
    });

    document.querySelectorAll("[title][data-original-title]").forEach(element => {
      const original = element.dataset.originalTitle || "";
      element.title = languageCode === "tr"
          ? original
          : (window.natanimoTranslations?.[languageCode]?.[original]
            || language.replacements[original]
            || original);
    });

    document.querySelectorAll("img[data-original-alt]").forEach(image => {
      const original = image.dataset.originalAlt || "";
      image.alt = languageCode === "tr"
        ? original
        : (window.natanimoTranslations?.[languageCode]?.[original]
          || language.replacements[original]
          || original);
    });

    document.querySelectorAll(".natanimo-favorite").forEach(button => {
      const heading = button.closest(".anime-card, .image-card, .link-card, .content-card")?.querySelector("h3");
      if (!heading) return;
      const action = language.replacements["Favori durumunu değiştir"] || "Favori durumunu değiştir";
      button.setAttribute("aria-label", `${heading.textContent.trim()} ${action}`);
    });

    if (typeof themeButton !== "undefined") {
      themeButton.setAttribute("aria-label", language.replacements["Temayı değiştir"]);
      themeButton.title = language.replacements["Temayı değiştir"];
    }
    const favoritesLink = document.querySelector(".natanimo-favorites-link");
    if (favoritesLink) {
      favoritesLink.setAttribute("aria-label", language.replacements["Favoriler"]);
      favoritesLink.title = language.replacements["Favoriler"];
    }
  };

  const savedLanguage = localStorage.getItem(languageKey);
  const initialLanguage = languages[savedLanguage] ? savedLanguage : "tr";
  const getSavedLanguage = () => {
    const saved = localStorage.getItem(languageKey);
    return languages[saved] ? saved : "tr";
  };

  const dynamicTextObserver = new MutationObserver(records => {
    const addedTextNodes = new Set();
    const collect = (node, isRemoved = false) => {
      if (node.nodeType === Node.TEXT_NODE) {
        if (isRemoved) {
          if (originalTexts.has(node)) {
            originalTexts.delete(node);
            const index = textNodes.indexOf(node);
            if (index !== -1) textNodes.splice(index, 1);
          }
          return;
        }
        if (!node.textContent.trim() || originalTexts.has(node)) return;
        originalTexts.set(node, node.textContent);
        textNodes.push(node);
        addedTextNodes.add(node);
        return;
      }

      if (node.nodeType !== Node.ELEMENT_NODE) return;
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) collect(walker.currentNode, isRemoved);
    };

    records.forEach(record => {
      record.removedNodes.forEach(node => collect(node, true));
      record.addedNodes.forEach(node => {
        const roots = new Set();
        if (node.nodeType === Node.TEXT_NODE) {
          const root = node.parentElement?.closest(".store-modal");
          if (root) collect(node);
          return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE) return;
        if (node.matches(".store-modal")) roots.add(node);
        const parentRoot = node.parentElement?.closest(".store-modal");
        if (parentRoot) roots.add(node);
        node.querySelectorAll(".store-modal").forEach(root => roots.add(root));
        roots.forEach(root => collect(root));
      });
    });

    addedTextNodes.forEach(node => translateNode(node, getSavedLanguage()));
  });
  dynamicTextObserver.observe(document.body, { childList: true, subtree: true });

  const themeButton = document.createElement("button");
  themeButton.type = "button";
  themeButton.className = "natanimo-tool";
  themeButton.setAttribute("aria-label", "Temayı değiştir");
  themeButton.title = "Temayı değiştir";
  themeButton.innerHTML = `<img src="${getTaskbarAsset("Butonlar/ayarlar.svg")}" alt="">`;
  const setThemeIcon = () => {
    themeButton.setAttribute("aria-pressed", String(document.body.classList.contains("light-theme")));
  };
  setThemeIcon();
  themeButton.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-theme");
    document.body.classList.toggle("light-mode", isLight);
    setThemeIcon();
    localStorage.setItem(themeKey, isLight ? "light" : "dark");
  });

  const favoritesButton = document.createElement("a");
  favoritesButton.className = "natanimo-tool natanimo-favorites-link";
  favoritesButton.href = new URL("Giriş Sayfaları/favoriler.html", siteRoot).href;
  favoritesButton.setAttribute("aria-label", languages[getSavedLanguage()].replacements["Favoriler"]);
  favoritesButton.title = languages[getSavedLanguage()].replacements["Favoriler"];
  favoritesButton.innerHTML = `<img src="${getTaskbarAsset("Butonlar/favoriler.svg")}" alt="">`;

  if (window.natanimoTranslations) {
    applyLanguage(initialLanguage);
  } else {
    translationScript.onload = () => applyLanguage(getSavedLanguage());
  }
  if (!navList) {
    tools.prepend(languagePicker);
  }
  tools.append(themeButton, favoritesButton);

  let toolsItem;
  const topbar = document.querySelector("header .topbar");
  if (navList) {
    toolsItem = document.createElement("li");
    toolsItem.className = "nav-tools-item";
    toolsItem.appendChild(tools);
    navList.appendChild(toolsItem);
  } else if (topbar) {
    topbar.insertBefore(tools, topbar.querySelector(".back-link"));
  } else if (document.querySelector("header")) {
    document.querySelector("header").appendChild(tools);
  } else {
    (document.querySelector("main") || document.body).prepend(tools);
  }
  controlsContainer = languagePicker.closest("header, main, .floating-taskbar");
  const syncLanguagePlacement = () => {
    if (!navList) return;
    if (window.matchMedia("(max-width: 580px)").matches) {
      tools.prepend(languagePicker);
      languageItem.remove();
    } else {
      languageItem.append(languagePicker);
      if (toolsItem?.parentElement === navList) navList.insertBefore(languageItem, toolsItem);
    }
    positionLanguageMenu();
  };
  syncLanguagePlacement();
  window.addEventListener("resize", syncLanguagePlacement);

  const favoriteCardSelector = ".anime-card, .image-card, .link-card, .content-card";
  const savedFavorites = read(favoriteKey, []);
  const favorites = Array.isArray(savedFavorites)
    ? savedFavorites.filter(item => typeof item === "string")
    : [];
  const savedFavoriteLinks = read(favoriteLinksKey, {});
  const favoriteLinks = savedFavoriteLinks && typeof savedFavoriteLinks === "object" && !Array.isArray(savedFavoriteLinks)
    ? savedFavoriteLinks
    : {};

  const getFavoriteName = heading => {
    if (heading.dataset.natanimoFavoriteName) return heading.dataset.natanimoFavoriteName;
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const parts = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      parts.push(originalTexts.get(node) || node.textContent);
    }
    const name = parts.join("").replace(/\s+/g, " ").trim();
    heading.dataset.natanimoFavoriteName = name;
    return name;
  };

  const getFavoritePath = (card, name) => {
    const link = card.matches("a[href]") ? card : card.querySelector("a[href]");
    const target = link ? new URL(link.href, location.href) : new URL(location.href);
    if (!link) {
      const slug = name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
        .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "content";
      if (!card.id) {
        const baseId = `natanimo-favorite-${slug}`;
        let candidate = baseId;
        let suffix = 2;
        while (document.getElementById(candidate) && document.getElementById(candidate) !== card) {
          candidate = `${baseId}-${suffix}`;
          suffix += 1;
        }
        card.id = candidate;
      }
      target.hash = card.id;
    }

    if (target.protocol !== siteRoot.protocol || target.host !== siteRoot.host ||
        !target.pathname.startsWith(siteRoot.pathname)) return null;
    return `${target.pathname.slice(siteRoot.pathname.length)}${target.search}${target.hash}`;
  };

  const restoreFavoriteTarget = (card, name) => {
    const savedPath = favoriteLinks[name];
    if (!favorites.includes(name) || typeof savedPath !== "string") return;

    try {
      const target = new URL(savedPath, siteRoot);
      if (target.protocol !== siteRoot.protocol || target.host !== siteRoot.host ||
          !target.pathname.startsWith(siteRoot.pathname) || target.pathname !== location.pathname || !target.hash) return;
      const targetId = decodeURIComponent(target.hash.slice(1));
      if (!card.id && !document.getElementById(targetId)) card.id = targetId;
    } catch {
      return;
    }
  };

  const updateFavoriteButton = (button, isFavorite, name) => {
    const action = languages[getSavedLanguage()].replacements["Favori durumunu değiştir"] || "Favori durumunu değiştir";
    button.textContent = isFavorite ? "♥" : "♡";
    button.classList.toggle("active", isFavorite);
    button.setAttribute("aria-label", `${name} ${action}`);
  };

  const addFavoriteButton = card => {
    if (card.querySelector(".natanimo-favorite")) return;
    const heading = card.querySelector("h3");
    if (!heading) return;

    const name = getFavoriteName(heading);
    if (!name) return;
    restoreFavoriteTarget(card, name);
    const savedValue = read(favoriteKey, []);
    const currentFavorites = Array.isArray(savedValue)
      ? savedValue.filter(item => typeof item === "string")
      : [];
    const isFavorite = currentFavorites.includes(name);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "natanimo-favorite";
    button.dataset.favoriteName = name;
    updateFavoriteButton(button, isFavorite, name);

    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      const currentValue = read(favoriteKey, []);
      const currentFavorites = Array.isArray(currentValue)
        ? currentValue.filter(item => typeof item === "string")
        : [];
      const exists = currentFavorites.includes(name);
      const next = exists
        ? currentFavorites.filter(item => item !== name)
        : [...currentFavorites, name];
      write(favoriteKey, next);

      const currentLinksValue = read(favoriteLinksKey, {});
      const currentLinks = currentLinksValue && typeof currentLinksValue === "object" && !Array.isArray(currentLinksValue)
        ? currentLinksValue
        : {};
      if (exists) {
        delete currentLinks[name];
      } else {
        const path = getFavoritePath(card, name);
        if (path) currentLinks[name] = path;
      }
      write(favoriteLinksKey, currentLinks);

      document.querySelectorAll(".natanimo-favorite").forEach(candidate => {
        if (candidate.dataset.favoriteName === name) updateFavoriteButton(candidate, !exists, name);
      });

      if (exists && document.body.classList.contains("favorites-page")) {
        card.remove();
        const emptyState = document.getElementById("favorites-empty");
        const grid = document.getElementById("favorites-grid");
        if (emptyState && grid && !grid.querySelector(favoriteCardSelector)) emptyState.hidden = false;
      }
    });

    card.appendChild(button);
  };

  const scanFavoriteCards = root => {
    if (root instanceof Element && root.matches(favoriteCardSelector)) addFavoriteButton(root);
    root.querySelectorAll?.(favoriteCardSelector).forEach(addFavoriteButton);
  };

  let favoriteLinksChanged = false;
  document.querySelectorAll(favoriteCardSelector).forEach(card => {
    const heading = card.querySelector("h3");
    if (!heading) return;
    const name = getFavoriteName(heading);
    if (favorites.includes(name) && !favoriteLinks[name]) {
      const path = getFavoritePath(card, name);
      if (path) {
        favoriteLinks[name] = path;
        favoriteLinksChanged = true;
      }
    }
    addFavoriteButton(card);
  });
  if (favoriteLinksChanged) write(favoriteLinksKey, favoriteLinks);

  const favoriteCardObserver = new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(node => {
      if (node instanceof Element) scanFavoriteCards(node);
    }));
  });
  favoriteCardObserver.observe(document.body, { childList: true, subtree: true });

  document.documentElement.style.scrollBehavior = "smooth";

  document.querySelectorAll("img").forEach(image => {
    if (!image.hasAttribute("loading")) image.setAttribute("loading", "lazy");
  });

  const article = document.querySelector(".anime-page-body");
  if (article) {
    const headings = [...article.querySelectorAll(":scope > .card h3")];
    if (headings.length > 2) {
      const toc = document.createElement("nav");
      toc.className = "natanimo-toc";
      toc.setAttribute("aria-label", "Sayfa içeriği");
      const tocHeading = document.createElement("strong");
      tocHeading.textContent = "Bu sayfada";
      toc.appendChild(tocHeading);
      headings.forEach((heading, index) => {
        const id = `natanimo-section-${index}`;
        heading.id = id;
        const link = document.createElement("a");
        link.href = `#${id}`;
        link.dataset.translationKey = [...heading.childNodes]
          .filter(node => node.nodeType === Node.TEXT_NODE)
          .map(node => (originalTexts.get(node) || node.textContent).trim())
          .join("")
          .trim();
        link.textContent = link.dataset.translationKey;
        toc.appendChild(link);
      });
      article.prepend(toc);
      applyLanguage(getSavedLanguage());
    }
  }
})();
