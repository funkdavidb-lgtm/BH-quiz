import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";

/**
 * BH/VT Lern-App – zentriert, farbig, Kapitelwahl
 * - Fragen erscheinen erst nach Kapitel-/Auswahl
 * - Prüfungsmodus mischt alle Fragen der gewählten Kapitel (auch „Alle Kapitel“)
 * - 2×-Regel ("prüfungsbereit"), Lösungen nach Fehler anzeigen
 * - Responsive, zentriert, Farbverlauf
 */

/* ------------------ Kapitel-Daten ------------------ */
// Kapitel 1 – komplett
const chapter1 = {
  id: "kap1",
  title: "Kapitel 1 – Struktur des SV",
  questions: [
    { q: "In welchem Jahr wurde der SV gegründet?", opts: ["1949", "1929", "1899"], correct: [2] },
    { q: "Wer hat den Verein für Deutsche Schäferhunde gegründet?", opts: ["Rittmeister Max von Stephanitz", "Dr. Christoph Rummel", "Konrad Adenauer"], correct: [0] },
    { q: "In welchem Ort hat der SV seinen Sitz?", opts: ["Karlsruhe", "Augsburg", "Frankfurt/Main"], correct: [1] },
    { q: "Wieviele Landesgruppen umfasst der SV?", opts: ["15", "17", "19"], correct: [2] },
    { q: "Die Fédération Cynologique Internationale (F.C.I.) ist…", opts: ["Der Weltverband einzelner Rassehunde-Zuchtvereine.", "Der Weltverband der kynologischen Verbände (wie z. B. des VDH).", "Eine internationale kynologische Organisation mit Einzelmitgliedern."], correct: [1] },
    { q: "Wer ist Mitglied in der WUSV?", opts: ["Einzelpersonen", "Schäferhundvereine aus aller Welt", "Beides zusammen"], correct: [1] },
    { q: "Welche Rassen, bzw. deren Verbände, gehören der F.C.I. an?", opts: ["Alle inklusive Mischlinge", "Nur Deutsche Schäferhunde", "Ca. 340 Hunderassen weltweit"], correct: [2] },
    { q: "Wann wurden die Rassekennzeichen des Deutschen Schäferhundes festgelegt?", opts: ["1999", "1965", "1899"], correct: [2] },
    { q: "Welches ist der größte Rassehundzuchtverein der Welt?", opts: ["Klub für Terrier e.V.", "Verein für Deutsche Schäferhunde (SV) e.V.", "Deutscher Teckelklub e.V."], correct: [1] },
    { q: "Wie viele Ortsgruppen bietet der SV in Deutschland an?", opts: ["Ca. 2000", "Ca. 1100", "Ca. 1750"], correct: [2] },
    { q: "Worüber verfügen die Ortsgruppen des SV in der Regel?", opts: ["Übungsplatz", "Übungsgeräte", "Vereinsheim", "Öffentliche Gastwirtschaft"], correct: [0, 1, 2] },
    { q: "Wer war der erste Präsident des SV?", opts: ["Arthur Meyer", "Rittmeister Max von Stephanitz", "Dr. Kurt Roesebeck"], correct: [1] },
    { q: "Was verbirgt sich hinter der Abkürzung VDH?", opts: ["Verein der Hundefreunde", "Verband für das Deutsche Hundewesen", "Vereinigung der Hundehalter Deutschlands"], correct: [1] },
    { q: "Welche Grundvoraussetzung muss erfüllt sein, um Mitglied einer SV-Ortsgruppe zu werden?", opts: ["6 Monate Übungsstunden", "Mitgliedschaft im SV", "Mitgliedschaft im VDH"], correct: [1] },
    { q: "Was bedeutet WUSV?", opts: ["Europa-Union der Schäferhundvereine", "Weltunion der Schäferhundvereine", "World Union of German Shepherd Associations"], correct: [1] },
    { q: "Was ist der VDH?", opts: ["Internationaler Dachverband", "Nationaler Dachverband", "Vereinigung Diensthundewesen"], correct: [1] },
    { q: "Ist der SV…", opts: ["ein Gebrauchshundeverein", "ein Rassehundzuchtverein", "eine Vereinigung für alle Schäferhunde", "ein Dachverband"], correct: [1] },
    { q: "Dem VDH gehören als Mitglieder an:", opts: ["Einzelpersonen & Vereine", "Vereine/Verbände", "Einzelpersonen"], correct: [1] },
  ],
};

// Kapitel 2–4: Struktur + Beispiele (funktioniert sofort). Ich kann sie dir als nächsten Schritt komplett füllen.
const chapter2 = {
  id: "kap2",
  title: "Kapitel 2 – Pflege, Fütterung, Krankheiten",
  questions: [
    { q: "Welches Gesetz/Verordnung regelt Mindestanforderungen an eine tierartgerechte Haltung von Hunden im Freien?", opts: ["Tierzuchtgesetz", "Tierschutz-Hundeverordnung", "Landeshundeverordnung", "Tiertransport-Verordnung"], correct: [1] },
    { q: "In welchem Alter sollten Welpen frühestens abgegeben werden?", opts: ["5. Lebenswoche", "8. Lebenswoche", "12. Lebenswoche"], correct: [1] },
    { q: "Welches Getränk muss Hunden immer zur Verfügung stehen?", opts: ["Tee", "Wasser", "Milch"], correct: [1] },
  ],
};
const chapter3 = {
  id: "kap3",
  title: "Kapitel 3 – Verhalten, Erziehen & Ausbilden",
  questions: [
    { q: "Die Sozialisierungsphase des Welpen findet statt:", opts: ["bis zur 3. Lebenswoche", "ca. von der 8. bis 12. Lebenswoche", "ca. vom 7. bis 12. Lebensmonat"], correct: [1] },
    { q: "Was sind die wichtigsten Dinge im Umgang mit dem Hund?", opts: ["Geduld, Lob und Konsequenz", "Ständige Unterdrückung", "Der tägliche, häufige Kontakt"], correct: [0, 2] },
  ],
};
const chapter4 = {
  id: "kap4",
  title: "Kapitel 4 – Fragen aus der BH/VT-Prüfungsordnung",
  questions: [
    { q: "Welche Grundhörzeichen sollte ein Hund beherrschen?", opts: ["Sitz oder Platz", "Aus", "Pfötchen geben", "Komm oder Hier", "Türe öffnen"], correct: [0, 3] },
  ],
};

const ALL_ID = "ALL";
const chapters = [chapter1, chapter2, chapter3, chapter4];

/* ------------------ Utils ------------------ */
const arraysEqual = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
const lcKey = (id) => `bh_vt_progress_${id}_v2`;

/* Progress je Kapitel */
function useProgressForChapter(chapter) {
  const key = useMemo(() => lcKey(chapter.id), [chapter.id]);
  const [progress, setProgress] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(key) || "null");
      if (Array.isArray(raw) && raw.length === chapter.questions.length) return raw;
    } catch {}
    return Array(chapter.questions.length).fill(0);
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(progress)); }, [key, progress]);
  const reset = () => setProgress(Array(chapter.questions.length).fill(0));
  return { progress, setProgress, reset };
}

/* ------------------ UI-Helfer ------------------ */
function Pill({ children }) {
  return (
    <span className="inline-block text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700 mr-2">
      {children}
    </span>
  );
}

/* Kapitel-Auswahl (mit "Alle Kapitel") */
function ChapterPicker({ selectedIds, setSelectedIds }) {
  const allSelected = selectedIds.includes(ALL_ID);
  const toggle = (id) => {
    if (id === ALL_ID) return setSelectedIds([ALL_ID]);
    const base = allSelected ? [] : [...selectedIds];
    const has = base.includes(id);
    setSelectedIds(has ? base.filter((x) => x !== id) : [...base, id]);
  };
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-4 space-y-3">
        <h2 className="text-lg font-semibold">Kapitel</h2>
        <button
          onClick={() => toggle(ALL_ID)}
          className={`w-full text-left rounded-xl px-3 py-2 transition
            ${allSelected ? "bg-blue-600 text-white" : "bg-white border border-blue-200 hover:bg-blue-50"}`}
        >
          Alle Kapitel
        </button>
        <div className="space-y-2">
          {chapters.map((c) => {
            const active = !allSelected && selectedIds.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => toggle(c.id)}
                className={`w-full text-left rounded-xl px-3 py-2 transition
                  ${active ? "bg-blue-600 text-white" : "bg-white border border-gray-200 hover:bg-gray-50"}`}
              >
                {c.title}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-gray-500 leading-relaxed">
          Wähle einzelne Kapitel oder „Alle Kapitel“. Fragen erscheinen erst nach Auswahl.
        </p>
      </CardContent>
    </Card>
  );
}

/* Quiz (arbeitet über „pool“ aller gewählten Kapitel) */
function Quiz({ pool, perChapterProgress }) {
  const [mode, setMode] = useState("learn"); // "learn" | "exam"
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState([]);
  const [feedback, setFeedback] = useState(null);

  const order = useMemo(() => {
    const base = pool.map((_, i) => i);
    if (mode === "exam") {
      for (let i = base.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [base[i], base[j]] = [base[j], base[i]];
      }
    }
    return base;
  }, [pool, mode]);

  const entry = pool[order[idx]];
  const q = entry?.q;

  // Gesamtstatistik über alle aktuell gewählten Kapitel
  const totals = useMemo(() => {
    let totalQuestions = 0, ready = 0, atLeastOnce = 0;
    for (const { chapter, progress } of perChapterProgress) {
      totalQuestions += chapter.questions.length;
      ready += progress.filter((p) => p === 2).length;
      atLeastOnce += progress.reduce((a, p) => a + (p > 0 ? 1 : 0), 0);
    }
    return { totalQuestions, ready, atLeastOnce };
  }, [perChapterProgress]);

  const progressPct = totals.totalQuestions ? Math.round((totals.ready / totals.totalQuestions) * 100) : 0;

  const toggle = (i) => setSelected((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  const check = () => {
    if (!q) return;
    const ans = [...selected].sort((a, b) => a - b);
    const sol = [...q.correct].sort((a, b) => a - b);
    const ok = arraysEqual(ans, sol);
    setFeedback({ ok, reveal: ok ? [] : sol });
    // Fortschritt nur im Kapitel der Frage
    const progObj = perChapterProgress.find((p) => p.chapter.id === entry.chapterId);
    if (progObj) {
      progObj.setProgress((prev) => {
        const next = [...prev];
        const idxInChap = entry.indexInChapter;
        next[idxInChap] = ok ? Math.min((next[idxInChap] || 0) + 1, 2) : 0;
        return next;
      });
    }
  };

  const next = () => {
    setSelected([]); setFeedback(null); setIdx((i) => (i + 1) % order.length);
  };

  return (
    <div className="space-y-6">
      {/* Modus & Progress */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Button variant={mode === "learn" ? "default" : "outline"} onClick={() => setMode("learn")}>Lernmodus</Button>
          <Button variant={mode === "exam" ? "default" : "outline"} onClick={() => setMode("exam")}>Prüfungsmodus</Button>
        </div>
        <div className="w-full h-2 bg-blue-100 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600" style={{ width: `${progressPct}%` }} />
        </div>
        <div className="text-sm text-blue-800">
          <Pill>✔️ prüfungsbereit: {totals.ready}/{totals.totalQuestions}</Pill>
          <Pill>mind. 1× richtig: {totals.atLeastOnce}/{totals.totalQuestions}</Pill>
          <Pill>offen: {totals.totalQuestions - totals.atLeastOnce}/{totals.totalQuestions}</Pill>
        </div>
      </div>

      {/* Nichts gewählt → Hinweis */}
      {!q ? (
        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <p className="text-gray-700">Wähle links Kapitel (oder „Alle Kapitel“), um zu starten.</p>
          </CardContent>
        </Card>
      ) : (
        <Card className="rounded-2xl border border-blue-100">
          <CardContent className="p-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold">Frage {idx + 1} von {order.length}</h3>
              <p className="text-sm text-gray-600">Modus: {mode === "learn" ? "Lernen" : "Prüfung"}</p>
            </div>

            <p className="text-base leading-relaxed">{q.q}</p>

            <div className="space-y-2">
              {q.opts.map((opt, i) => {
                const isSelected = selected.includes(i);
                let extra = "";
                if (feedback) {
                  const isCorrectOpt = feedback.reveal?.includes(i);
                  if (feedback.ok && isSelected) extra = " ring-2 ring-green-500";
                  if (!feedback.ok && isCorrectOpt) extra = " ring-2 ring-green-500";
                  if (!feedback.ok && isSelected && !isCorrectOpt) extra = " ring-2 ring-red-500";
                }
                return (
                  <Button
                    key={i}
                    onClick={() => !feedback && toggle(i)}
                    variant={isSelected ? "default" : "outline"}
                    className={`w-full justify-start ${extra}`}
                    disabled={!!feedback}
                  >
                    {opt}
                  </Button>
                );
              })}
            </div>

            {feedback && (
              <div className={`text-sm font-semibold ${feedback.ok ? "text-green-700" : "text-red-700"}`}>
                {feedback.ok ? "✅ Richtig!" : (
                  <div>
                    ❌ Falsch. Richtige Lösung{q.correct.length > 1 ? "en" : ""}:{" "}
                    {q.correct.map(i => q.opts[i]).join(", ")}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-2 pt-2">
              {!feedback && <Button onClick={check}>Antwort prüfen</Button>}
              <Button onClick={next} variant="secondary">Nächste Frage</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

/* ------------------ App-Wrapper (zentriert & farbig) ------------------ */
export default function App() {
  const [selectedIds, setSelectedIds] = useState([]); // [] = nichts gewählt, [ALL] = alle
  const hooks = chapters.map((c) => ({ chapter: c, ...useProgressForChapter(c) }));

  // Fragenpool abhängig von Auswahl
  const pool = useMemo(() => {
    let chosen = selectedIds.includes(ALL_ID) ? chapters : chapters.filter((c) => selectedIds.includes(c.id));
    const flat = [];
    for (const c of chosen) c.questions.forEach((q, i) => flat.push({ chapterId: c.id, indexInChapter: i, q }));
    return flat;
  }, [selectedIds]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="w-full max-w-6xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-8 text-center space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-indigo-800">BH/VT Lern-App</h1>
          <p className="text-indigo-900/70">
            Wähle Kapitel (oder „Alle Kapitel“) & starte. Prüfungsmodus mischt alle Fragen der Auswahl.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4">
            <div className="sticky top-6">
              <ChapterPicker selectedIds={selectedIds} setSelectedIds={setSelectedIds} />
            </div>
          </div>
          <div className="md:col-span-8">
            <Quiz
              pool={pool}
              perChapterProgress={hooks
                .filter(h => selectedIds.includes(ALL_ID) || selectedIds.includes(h.chapter.id))
                .map(h => ({ chapter: h.chapter, progress: h.progress, setProgress: h.setProgress }))}
            />
          </div>
        </div>

        <div className="mt-10 text-center text-xs text-indigo-900/60">
          Fortschritt (2×-Regel) je Kapitel wird lokal im Browser gespeichert.
        </div>
      </div>
    </div>
  );
}
