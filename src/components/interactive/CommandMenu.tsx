import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  FileText,
  FlaskConical,
  Home,
  Languages,
  Moon,
  NotebookPen,
  Search,
  Sparkles,
  UserCheck,
  Download,
} from "lucide-react";

export interface SearchItem {
  type: "writing" | "note" | "lab";
  title: string;
  description: string;
  href: string;
  meta: string;
  tags: string[];
}

interface CommandMenuProps {
  locale: "zh" | "en";
  altUrl: string;
  cvPdfPath: string;
  items: SearchItem[];
  labels: {
    placeholder: string;
    empty: string;
    hint: string;
    groupPages: string;
    groupWriting: string;
    groupLabs: string;
    groupActions: string;
    toggleTheme: string;
    switchLang: string;
    downloadCv: string;
    navHome: string;
    navWriting: string;
    navNotes: string;
    navLabs: string;
    navCv: string;
  };
}

interface PaletteEntry {
  id: string;
  group: string;
  title: string;
  subtitle?: string;
  meta?: string;
  icon: "home" | "writing" | "note" | "lab" | "cv" | "theme" | "lang" | "pdf";
  onSelect: () => void;
  keywords: string;
}

export default function CommandMenu({
  locale,
  altUrl,
  cvPdfPath,
  items,
  labels,
}: CommandMenuProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [pfResults, setPfResults] = useState<
    Array<{ url: string; title: string; excerpt: string }>
  >([]);
  const pfRef = useRef<any>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const prefix = locale === "en" ? "/en" : "";

  const entries = useMemo<PaletteEntry[]>(() => {
    const go = (url: string) => {
      setOpen(false);
      window.location.href = url;
    };

    const toggleTheme = () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      window.dispatchEvent(new CustomEvent("site-theme-change", { detail: { theme: next } }));
      setOpen(false);
    };

    const navEntries: PaletteEntry[] = [
      {
        id: "nav-home",
        group: labels.groupPages,
        title: labels.navHome,
        subtitle: prefix || "/",
        icon: "home",
        onSelect: () => go(prefix ? `${prefix}/` : "/"),
        keywords: "home index 首页",
      },
      {
        id: "nav-writing",
        group: labels.groupPages,
        title: labels.navWriting,
        subtitle: `${prefix}/writing/`,
        icon: "writing",
        onSelect: () => go(`${prefix}/writing/`),
        keywords: "writing blog posts articles 6g 5g 文章 博客",
      },
      {
        id: "nav-notes",
        group: labels.groupPages,
        title: labels.navNotes,
        subtitle: `${prefix}/notes/`,
        icon: "note",
        onSelect: () => go(`${prefix}/notes/`),
        keywords: "notes garden thoughts 短记 笔记",
      },
      {
        id: "nav-labs",
        group: labels.groupPages,
        title: labels.navLabs,
        subtitle: `${prefix}/labs/`,
        icon: "lab",
        onSelect: () => go(`${prefix}/labs/`),
        keywords: "labs demos interactive simulation pilot dmrs 实验 示波器",
      },
      {
        id: "nav-cv",
        group: labels.groupPages,
        title: labels.navCv,
        subtitle: `${prefix}/cv/`,
        icon: "cv",
        onSelect: () => go(`${prefix}/cv/`),
        keywords: "cv resume career patents publications oppo sony samsung nec 履历 简历 专利 论文",
      },
    ];

    const labEntries: PaletteEntry[] = items
      .filter(i => i.type === "lab")
      .map(i => ({
        id: `lab-${i.href}`,
        group: labels.groupLabs,
        title: i.title,
        subtitle: i.description,
        meta: i.meta,
        icon: "lab",
        onSelect: () => go(i.href),
        keywords: `${i.title} ${i.description} ${i.tags.join(" ")}`,
      }));

    const writingEntries: PaletteEntry[] = items
      .filter(i => i.type === "writing" || i.type === "note")
      .map(i => ({
        id: `doc-${i.href}`,
        group: labels.groupWriting,
        title: i.title,
        subtitle: i.description,
        meta: i.meta,
        icon: i.type === "note" ? "note" : "writing",
        onSelect: () => go(i.href),
        keywords: `${i.title} ${i.description} ${i.tags.join(" ")}`,
      }));

    const actionEntries: PaletteEntry[] = [
      {
        id: "act-theme",
        group: labels.groupActions,
        title: labels.toggleTheme,
        icon: "theme",
        onSelect: toggleTheme,
        keywords: "theme dark light mode 主题 深色 浅色 暗黑",
      },
      {
        id: "act-lang",
        group: labels.groupActions,
        title: labels.switchLang,
        icon: "lang",
        onSelect: () => go(altUrl),
        keywords: "language chinese english 中文 英文 语言",
      },
      {
        id: "act-pdf",
        group: labels.groupActions,
        title: labels.downloadCv,
        meta: "PDF",
        icon: "pdf",
        onSelect: () => {
          setOpen(false);
          window.open(cvPdfPath, "_blank", "noopener,noreferrer");
        },
        keywords: "pdf download cv resume 简历 下载",
      },
    ];

    return [...labEntries, ...writingEntries, ...navEntries, ...actionEntries];
  }, [items, labels, prefix, altUrl, cvPdfPath]);

  useEffect(() => {
    const q = query.trim();
    if (!open || q.length < 2) {
      setPfResults([]);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        if (!pfRef.current) {
          const pfPath = "/pagefind/pagefind.js";
          pfRef.current = await import(/* @vite-ignore */ pfPath);
        }
        const search = await pfRef.current.search(q);
        const top = await Promise.all(
          search.results.slice(0, 5).map((r: any) => r.data())
        );
        if (!cancelled) {
          setPfResults(
            top.map((d: any) => ({
              url: d.url,
              title: d.meta?.title || d.url,
              excerpt: (d.excerpt || "").replace(/<[^>]+>/g, ""),
            }))
          );
        }
      } catch {
        // Pagefind index only exists after production build; fall back silently in dev
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    const tokens = q.split(/\s+/);
    const local = entries.filter(e => {
      const hay = `${e.title} ${e.subtitle ?? ""} ${e.keywords}`.toLowerCase();
      return tokens.every(tok => hay.includes(tok));
    });
    const seen = new Set(local.map(e => e.title));
    const extra: PaletteEntry[] = pfResults
      .filter(r => !seen.has(r.title))
      .map(r => ({
        id: `pf-${r.url}`,
        group: labels.groupWriting,
        title: r.title,
        subtitle: r.excerpt,
        meta: "FULLTEXT",
        icon: "writing" as const,
        onSelect: () => {
          setOpen(false);
          window.location.href = r.url;
        },
        keywords: "",
      }));
    return [...local, ...extra];
  }, [entries, query, pfResults, labels.groupWriting]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(prev => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-menu", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-menu", onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 10);
    } else {
      setQuery("");
    }
  }, [open]);

  if (!open) return null;

  const grouped = filtered.reduce<Record<string, PaletteEntry[]>>((acc, entry) => {
    if (!acc[entry.group]) acc[entry.group] = [];
    acc[entry.group].push(entry);
    return acc;
  }, {});

  const flatOrder = Object.values(grouped).flat();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex(i => (flatOrder.length ? (i + 1) % flatOrder.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(i =>
        flatOrder.length ? (i - 1 + flatOrder.length) % flatOrder.length : 0
      );
    } else if (e.key === "Enter" && flatOrder[activeIndex]) {
      e.preventDefault();
      flatOrder[activeIndex].onSelect();
    }
  };

  const renderIcon = (icon: PaletteEntry["icon"]) => {
    const cls = "h-4 w-4 shrink-0 text-[var(--fg-faint)]";
    switch (icon) {
      case "home":
        return <Home className={cls} />;
      case "writing":
        return <FileText className={cls} />;
      case "note":
        return <NotebookPen className={cls} />;
      case "lab":
        return <FlaskConical className={cls} />;
      case "cv":
        return <UserCheck className={cls} />;
      case "theme":
        return <Moon className={cls} />;
      case "lang":
        return <Languages className={cls} />;
      case "pdf":
        return <Download className={cls} />;
      default:
        return <Sparkles className={cls} />;
    }
  };

  let runningIdx = -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-[14vh] backdrop-blur-[2px]"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
    >
      <div
        className="w-full max-w-[540px] overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
        onClick={e => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--fg-faint)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={labels.placeholder}
            className="w-full bg-transparent text-[14px] text-[var(--fg)] outline-none placeholder:text-[var(--fg-faint)]"
          />
          <kbd className="font-mono-meta rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10.5px] text-[var(--fg-faint)]">
            ESC
          </kbd>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {flatOrder.length === 0 ? (
            <div className="py-10 text-center text-[13.5px] text-[var(--fg-muted)]">
              {labels.empty}
            </div>
          ) : (
            Object.entries(grouped).map(([groupName, groupEntries]) => (
              <div key={groupName} className="mb-2 last:mb-0">
                <div className="px-2.5 py-1.5 text-[11px] font-medium tracking-wide text-[var(--fg-faint)] uppercase">
                  {groupName}
                </div>
                {groupEntries.map(entry => {
                  runningIdx += 1;
                  const idx = runningIdx;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={entry.onSelect}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors ${
                        active
                          ? "bg-[var(--bg-hover)] text-[var(--fg)]"
                          : "text-[var(--fg-secondary)]"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        {renderIcon(entry.icon)}
                        <div className="min-w-0">
                          <div className="truncate text-[13.5px] font-medium text-[var(--fg)]">
                            {entry.title}
                          </div>
                          {entry.subtitle && (
                            <div className="truncate text-[12px] text-[var(--fg-muted)]">
                              {entry.subtitle}
                            </div>
                          )}
                        </div>
                      </div>
                      {entry.meta && (
                        <span className="font-mono-meta shrink-0 text-[11px] text-[var(--fg-faint)]">
                          {entry.meta}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2 text-[11.5px] text-[var(--fg-faint)]">
          <span>{labels.hint}</span>
          <span className="font-mono-meta">Jeffrey Cao · 6GR</span>
        </div>
      </div>
    </div>
  );
}
