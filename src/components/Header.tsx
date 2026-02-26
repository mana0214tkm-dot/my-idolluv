"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "投稿" },
  { href: "/new", label: "書く" },
  { href: "/profile", label: "プロフィール" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="container" style={{ paddingTop: 18 }}>
      <div
        className="card"
        style={{
          padding: 16,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <Link href="/" className="pill">
          ☀️ Hinata Blog
          <span style={{ color: "var(--muted)", fontWeight: 700, fontSize: 12 }}>陽だまり日記</span>
        </Link>

        <nav style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {items.map((it) => {
            const active = pathname === it.href;
            return (
              <Link
                key={it.href}
                href={it.href}
                className="pill"
                style={{
                  borderColor: active ? "rgba(255,213,74,.85)" : "rgba(0,0,0,.08)",
                  background: active ? "rgba(255,213,74,.22)" : "rgba(255,255,255,.75)",
                }}
              >
                {active ? "🌼" : "🫧"} {it.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}