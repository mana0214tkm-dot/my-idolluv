type Post = {
  id: string;
  title: string;
  body: string;
  createdAt: string; // ISO
  mood?: "sunny" | "smile" | "calm";
};

const demo: Post[] = [
  {
    id: "1",
    title: "02/26 うれしいことがあった日🌼",
    body: "小さな達成があって、ふわっと気持ちが明るくなった☀️\n明日も少しずつ進みたい。",
    createdAt: new Date().toISOString(),
    mood: "sunny",
  },
  {
    id: "2",
    title: "ちいさな達成、あつめ中🍋",
    body: "できたところをちゃんと褒める日。\n“昨日よりちょっと前へ”。",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    mood: "smile",
  },
];

function formatJa(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("ja-JP", { year: "numeric", month: "2-digit", day: "2-digit" });
}

function moodBadge(m?: Post["mood"]) {
  if (m === "sunny") return "☀️ ひなた";
  if (m === "smile") return "🌼 にこ";
  if (m === "calm") return "🫧 しずか";
  return "🍋 きぶん";
}

export default function HomePage() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      {/* ヒーロー */}
      <section className="card" style={{ padding: 18, position: "relative", overflow: "hidden" }}>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: -40,
            background:
              "radial-gradient(380px 220px at 25% 10%, rgba(255,213,74,.45), transparent 60%)," +
              "radial-gradient(360px 220px at 85% 0%, rgba(126,200,255,.35), transparent 60%)",
            filter: "blur(10px)",
          }}
        />
        <div style={{ position: "relative", display: "grid", gap: 10 }}>
          <div className="pill">☀️ きょうの自分に、やさしく</div>
          <h1 style={{ margin: 0, fontSize: 26, letterSpacing: 0.2 }}>陽だまり日記</h1>
          <p style={{ margin: 0, color: "var(--muted)", fontWeight: 700 }}>
            明るい気持ちも、ちょっとの不安も。ぜんぶここに置いていこう。
          </p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 6 }}>
            <a href="/new" className="btn">
              ✍️ きょうを書く
            </a>
            <span className="pill" style={{ background: "rgba(255,255,255,.6)" }}>
              🌼 更新を続けるだけでえらい
            </span>
          </div>
        </div>
      </section>

      {/* 一覧 */}
      <section style={{ display: "grid", gap: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>🌼 投稿</h2>
          <span className="pill" style={{ color: "var(--muted)" }}>
            {demo.length} 件
          </span>
        </div>

        <div style={{ display: "grid", gap: 12 }}>
          {demo.map((p) => (
            <article key={p.id} className="card" style={{ padding: 16 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                <span className="pill">{moodBadge(p.mood)}</span>
                <span className="pill" style={{ color: "var(--muted)" }}>
                  🗓 {formatJa(p.createdAt)}
                </span>
              </div>

              <h3 style={{ margin: "12px 0 6px", fontSize: 18 }}>{p.title}</h3>
              <p style={{ margin: 0, color: "var(--muted)", fontWeight: 700, whiteSpace: "pre-wrap" }}>
                {p.body.length > 90 ? p.body.slice(0, 90) + "…" : p.body}
              </p>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
                <a className="pill" href={`/posts/${p.id}`} style={{ borderColor: "rgba(255,213,74,.85)" }}>
                  🌻 読む
                </a>
                <a className="pill" href={`/posts/${p.id}/edit`}>
                  🫧 編集
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}