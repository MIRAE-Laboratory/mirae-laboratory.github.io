// Achievements 페이지에 보여줄 성과 목록을 만든다.
//
// 내용의 출처는 두 가지다.
//   - professor.json      : Professor 페이지와 같은 논문·특허·프로그램·수상·저서 목록
//   - archive-index.json  : 논문 소개 글. 목록의 논문과 짝이 맞으면 그 카드에 요약이 붙는다.
// 그래서 public/contents/professor.md 의 목록만 고치면 Achievements 도 함께 바뀐다.

export const ACHIEVEMENT_TYPES = ["paper", "patent", "software", "award", "book"];

// 소개 글 가운데 본인이 저자인 것만 쓴다.
const OWN_NAMES = ["hogeon seo", "서호건", "hogeon", "seo"];

const norm = (text) =>
  String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]/g, "");

const urlOf = (text) => {
  const found = String(text || "").match(/https?:\/\/\S+/);
  return found ? found[0] : null;
};

const withoutUrl = (text) =>
  String(text || "")
    .replace(/\s*https?:\/\/\S+/g, "")
    .trim();

const doiKey = (url) => norm(String(url || "").replace(/^https?:\/\/(dx\.)?doi\.org\//i, ""));

const isOwnWriteUp = (item) =>
  (Array.isArray(item.authors) ? item.authors : []).some((author) =>
    OWN_NAMES.some((name) => String(author).toLowerCase().includes(name))
  );

const summaryLines = (writeUp) =>
  String(writeUp.TLDR || writeUp.abstract || "")
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*-\s*/, "").trim())
    .filter(Boolean);

// 논문 한 줄("제목, 학술지 (연도) 링크")에 해당하는 소개 글을 찾는다. 링크(DOI)가 같거나 제목이 같으면 짝이다.
const matchWriteUps = (citation, url, writeUps) => {
  const key = doiKey(url);
  const text = norm(citation);
  return writeUps.filter((writeUp) => {
    if (key && writeUp.source && doiKey(writeUp.source) === key) return true;
    const title = norm(writeUp.title).slice(0, 40);
    return title.length >= 20 && text.startsWith(title);
  });
};

// 최신순 정렬용 값. "2025" → "2025-00-00", "2025-11" → "2025-11-00"
const sortKey = (date) => {
  const parts = String(date || "").split("-");
  return [parts[0] || "0000", parts[1] || "00", parts[2] || "00"].join("-");
};

export const buildAchievements = (profile, archive, lang) => {
  const en = lang === "en" && profile && profile.en ? profile.en : null;
  // 영어 화면에서는 professor.md 의 en 아래 목록을 쓰고, 없으면 원래 목록을 쓴다.
  const list = (key) => {
    const value = en && Array.isArray(en[key]) ? en[key] : profile && profile[key];
    return Array.isArray(value) ? value : [];
  };
  const writeUps = (Array.isArray(archive) ? archive : []).filter(isOwnWriteUp);
  const used = new Set();
  const items = [];
  const add = (item) =>
    items.push({ meta: "", url: null, slug: null, authors: [], summary: [], ...item });

  [...list("publicationsInternational"), ...list("publicationsDomestic")].forEach((line, i) => {
    const url = urlOf(line);
    const text = withoutUrl(line);
    const years = text.match(/\((\d{4})\)/g) || [];
    const year = years.length > 0 ? years[years.length - 1].slice(1, 5) : "";
    const matches = matchWriteUps(text, url, writeUps);
    matches.forEach((writeUp) => used.add(writeUp.slug));
    const writeUp = matches[0] || null;
    const cut = text.indexOf(", ");
    add({
      id: `paper-${i}`,
      type: "paper",
      date: writeUp && writeUp.date ? String(writeUp.date) : year,
      title: cut > 0 ? text.slice(0, cut) : text,
      meta: cut > 0 ? text.slice(cut + 2) : "",
      url,
      slug: writeUp ? writeUp.slug : null,
      authors: writeUp && Array.isArray(writeUp.authors) ? writeUp.authors : [],
      summary: writeUp ? summaryLines(writeUp) : [],
    });
  });

  // 목록에는 없지만 소개 글만 있는 논문
  writeUps
    .filter((writeUp) => !used.has(writeUp.slug))
    .forEach((writeUp) => {
      add({
        id: `writeup-${writeUp.slug}`,
        type: "paper",
        date: String(writeUp.date || ""),
        title: writeUp.title,
        url: writeUp.source || null,
        slug: writeUp.slug,
        authors: Array.isArray(writeUp.authors) ? writeUp.authors : [],
        summary: summaryLines(writeUp),
      });
    });

  list("patents").forEach((line, i) => {
    const m = String(line).match(/^(.*?) \((\d{4})\) (.*)$/);
    add({
      id: `patent-${i}`,
      type: "patent",
      date: m ? m[2] : "",
      title: m ? m[3] : String(line),
      meta: m ? `${m[1]} (${m[2]})` : "",
    });
  });

  list("software").forEach((line, i) => {
    const m = String(line).match(/^(C-(\d{4})-\d+) (.*)$/);
    add({
      id: `software-${i}`,
      type: "software",
      date: m ? m[2] : "",
      title: m ? m[3] : String(line),
      meta: m ? m[1] : "",
    });
  });

  list("awards").forEach((line, i) => {
    const m = String(line).match(/^((\d{4})\.(\d{2})(?: - \d{4}\.\d{2})?) (.*)$/);
    add({
      id: `award-${i}`,
      type: "award",
      date: m ? `${m[2]}-${m[3]}` : "",
      title: m ? m[4] : String(line),
      meta: m ? m[1] : "",
    });
  });

  list("books").forEach((line, i) => {
    const text = withoutUrl(line);
    const m = text.match(/\((\d{4})(?:\.(\d{2}))?/);
    add({
      id: `book-${i}`,
      type: "book",
      date: m ? (m[2] ? `${m[1]}-${m[2]}` : m[1]) : "",
      title: text,
      url: urlOf(line),
    });
  });

  // 최신순. 날짜가 같으면 목록에 적힌 순서를 따른다.
  return items
    .map((item, index) => ({ item, index, key: sortKey(item.date) }))
    .sort((a, b) => (a.key < b.key ? 1 : a.key > b.key ? -1 : a.index - b.index))
    .map((entry) => entry.item);
};
