// Auto-synced from touched.page Verified Public Domains registry (starter.json + curated catalog hosts).
const VERIFIED_HOST_PATTERNS: readonly string[] = [
  "*.itch.io",
  "*.wikipedia.org",
  "amazon.ca",
  "amazon.cn",
  "amazon.co.jp",
  "amazon.co.uk",
  "amazon.com",
  "amazon.de",
  "amazon.fr",
  "anilist.co",
  "bangumi.tv",
  "bgm.tv",
  "bilibili.com",
  "book.douban.com",
  "book.qidian.com",
  "books.com.tw",
  "books.google.co.jp",
  "books.google.co.uk",
  "books.google.com",
  "books.google.com.hk",
  "books.google.com.tw",
  "bookwalker.com.tw",
  "bookwalker.jp",
  "chii.in",
  "discogs.com",
  "dlsite.com",
  "dlsoft.dmm.co.jp",
  "dmm.co.jp",
  "douban.com",
  "epicgames.com",
  "erogamescape.dyndns.org",
  "erogamescape.org",
  "fanza.com",
  "getchu.com",
  "global.bookwalker.jp",
  "gog.com",
  "goodreads.com",
  "howlongtobeat.com",
  "igdb.com",
  "imdb.com",
  "itch.io",
  "itunes.apple.com",
  "letterboxd.com",
  "m.bilibili.com",
  "m.douban.com",
  "m.imdb.com",
  "m.qidian.com",
  "metacritic.com",
  "moegirl.org",
  "moegirl.org.cn",
  "movie.douban.com",
  "music.163.com",
  "music.apple.com",
  "music.douban.com",
  "musicbrainz.org",
  "myanimelist.net",
  "mzh.moegirl.org.cn",
  "open.spotify.com",
  "opencritic.com",
  "qidian.com",
  "rateyourmusic.com",
  "spotify.com",
  "steamcommunity.com",
  "steampowered.com",
  "store.epicgames.com",
  "store.steampowered.com",
  "taptap.cn",
  "taptap.io",
  "themoviedb.org",
  "vndb.org",
  "weread.qq.com",
  "wikipedia.org",
  "www.amazon.ca",
  "www.amazon.cn",
  "www.amazon.co.jp",
  "www.amazon.co.uk",
  "www.amazon.com",
  "www.amazon.de",
  "www.amazon.fr",
  "www.anilist.co",
  "www.bilibili.com",
  "www.books.com.tw",
  "www.bookwalker.com.tw",
  "www.discogs.com",
  "www.dlsite.com",
  "www.dmm.co.jp",
  "www.douban.com",
  "www.epicgames.com",
  "www.fanza.com",
  "www.getchu.com",
  "www.gog.com",
  "www.goodreads.com",
  "www.howlongtobeat.com",
  "www.igdb.com",
  "www.imdb.com",
  "www.letterboxd.com",
  "www.metacritic.com",
  "www.musicbrainz.org",
  "www.myanimelist.net",
  "www.opencritic.com",
  "www.qidian.com",
  "www.rateyourmusic.com",
  "www.spotify.com",
  "www.taptap.cn",
  "www.taptap.io",
  "www.themoviedb.org",
  "www.vndb.org",
  "zh.moegirl.org",
  "zh.moegirl.org.cn"
];

function hostMatchesRule(hostname: string, pattern: string): boolean {
  if (pattern.startsWith('*.')) {
    const suffix = pattern.slice(1);
    return hostname.endsWith(suffix) && hostname.length > suffix.length;
  }
  return hostname === pattern;
}

export function isVerifiedSourceUrl(rawUrl?: string | null): boolean {
  const trimmed = (rawUrl ?? '').trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase().replace(/\.$/, '');
    if (!host) return false;
    return VERIFIED_HOST_PATTERNS.some(pattern => hostMatchesRule(host, pattern));
  } catch (error) {
    void error;
    return false;
  }
}
