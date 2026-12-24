(() => {
  const favoriteKey = "natanimo-favorites";
  const favoriteLinksKey = "natanimo-favorite-links";
  const root = new URL("../", document.currentScript.src);
  const grid = document.getElementById("favorites-grid");
  const emptyState = document.getElementById("favorites-empty");

  const read = key => {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  };

  const savedFavorites = read(favoriteKey);
  const favorites = Array.isArray(savedFavorites)
    ? [...new Set(savedFavorites.filter(item => typeof item === "string" && item.trim()))]
    : [];
  const savedLinks = read(favoriteLinksKey);
  const favoriteLinks = savedLinks && typeof savedLinks === "object" && !Array.isArray(savedLinks)
    ? savedLinks
    : {};

  const legacyRoutes = {
    "Akame": "Biyografiler/Akame_biyografi.html",
    "Akame ga Kill": "Anlatımlar/akame_ga_kill.html",
    "Anime Listesi": "Giriş Sayfaları/anime_list.html",
    "Attack on Titan": "Anlatımlar/attack_on_titan_anlatım.html",
    "Golden Boy": "Anlatımlar/goldenboyy.html",
    "Golden Boy - Kintaro Oe": "Biyografiler/kintaro-biyografi.html",
    "Hikâye Özeti": "Anlatımlar/one_piece_anlatım.html#natanimo-favorite-hikaye-ozeti",
    "Itachi Uchiha": "Biyografiler/itachi_biyografi.html",
    "Itachi Uchiha Biyografisi": "Biyografiler/itachi_biyografi.html",
    "JP": "Biyografiler/redlineJP.html",
    "Kakashi": "Biyografiler/Naruto_biyografi.html#natanimo-section-0",
    "Kintaro Oe": "Biyografiler/kintaro-biyografi.html",
    "Naruto": "Anlatımlar/naruto_anlatım.html",
    "Night Raid": "Anlatımlar/akame_ga_kill.html#natanimo-section-3",
    "One Piece": "Anlatımlar/one_piece_anlatım.html",
    "One Piece Anlatımı": "Anlatımlar/one_piece_anlatım.html",
    "Redline Pilot": "Anlatımlar/Redline.html",
    "Redline Yarışı": "Anlatımlar/Redline.html#natanimo-section-3",
    "Sakura": "Biyografiler/Naruto_biyografi.html#natanimo-section-0",
    "Sasuke Uchiha": "Biyografiler/sasuke_biyografi.html",
    "Sasuke": "Biyografiler/sasuke_biyografi.html",
    "Sasuke Biyografisi": "Biyografiler/sasuke_biyografi.html",
    "Sonoshee": "Biyografiler/Sonoshee_biyografi.html",
    "Tatsumi": "Anlatımlar/akame_ga_kill.html#natanimo-section-3"
  };

  const getFavoriteHref = name => {
    const storedPath = favoriteLinks[name] || legacyRoutes[name];
    if (typeof storedPath === "string") {
      try {
        const url = new URL(storedPath, root);
        if (url.protocol === root.protocol && url.host === root.host && url.pathname.startsWith(root.pathname)) {
          return url.href;
        }
      } catch {
        // Fall back to the anime search for malformed legacy paths.
      }
    }

    const search = new URL("Giriş Sayfaları/anime_list.html", root);
    search.searchParams.set("search", name);
    return search.href;
  };

  favorites.forEach(name => {
    const card = document.createElement("a");
    card.className = "content-card";
    card.href = getFavoriteHref(name);

    const heading = document.createElement("h3");
    heading.textContent = name;
    const description = document.createElement("p");
    description.textContent = "Kaydedilmiş favori";
    card.append(heading, description);
    grid.appendChild(card);
  });

  emptyState.hidden = favorites.length > 0;
})();
