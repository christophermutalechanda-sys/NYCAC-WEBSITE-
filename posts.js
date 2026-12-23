function youtubeId(url) {
  const m = (url || "").match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/);
  return m ? m[1] : null;
}
function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
}
(async () => {
  const box = document.querySelector("[data-posts]");
  if (!box) return;
  let data;
  try { data = await (await fetch("api.php", { cache: "no-store" })).json(); } catch { return; }
  if (box.dataset.posts === "projects") data = data.filter(p => p.type === "project");
  if (box.dataset.limit) data = data.slice(0, Number(box.dataset.limit));
  if (!data.length) return;
  box.replaceChildren(...data.map(post => {
    const card = el("article", { className: "news-card" });
    const video = youtubeId(post.video_url);
    if (video) card.append(el("iframe", { className: "post-media", src: "https://www.youtube-nocookie.com/embed/" + video, title: post.title, allowFullscreen: true }));
    else if (post.kind === "video") card.append(el("video", { className: "post-media", src: post.media, controls: true, preload: "metadata" }));
    else if (post.media) card.append(el("img", { className: "post-media", src: post.media, alt: post.title, loading: "lazy" }));
    card.append(el("div", {},
      el("h3", { textContent: post.title }),
      el("p", { className: "post-date", textContent: new Date(post.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) }),
      el("p", { className: "post-body", textContent: post.body || "" })));
    return card;
  }));
})();
