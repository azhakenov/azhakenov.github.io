import type { ReactNode } from "react";

// INSPIRE returns titles with inline TeX ("spin-$s$", "$\mathscr{PT}$") and
// journal references without spaces ("Phys.Rev.B"). These helpers turn both
// into something readable without pulling in a TeX renderer.

/** Renders inline `$...$` math as italics, dropping font commands and backslashes. */
export function formatTitle(title: string): ReactNode {
  return title.split(/\$([^$]*)\$/).map((part, i) => {
    if (i % 2 === 0) return part;
    const math = part
      .replace(/\\(?:mathscr|mathcal|mathrm|mathbf|text)\s*\{([^}]*)\}/g, "$1")
      .replace(/[\\{}]/g, "")
      .trim();
    return (
      <i key={i} className="font-[inherit]">
        {math}
      </i>
    );
  });
}

/** "Phys.Rev.B 113, 165130 (2026)" -> "Phys. Rev. B 113, 165130 (2026)" */
export function formatJournal(journal: string): string {
  return journal.replace(/\.(?=[A-Za-z])/g, ". ");
}

/** "Pasnoori, Parameshwar R." -> "P. R. Pasnoori" */
export function formatAuthor(fullName: string): string {
  const [last, first = ""] = fullName.split(",").map((s) => s.trim());
  const initials = first
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((name) => `${name[0]}.`)
    .join(" ");
  return initials ? `${initials} ${last}` : last;
}

/** Year of publication from a formatted journal reference, e.g. "... (2026)". */
export function journalYear(journal: string | null): number {
  const match = journal?.match(/\((\d{4})\)\s*$/);
  return match ? Number(match[1]) : 0;
}
