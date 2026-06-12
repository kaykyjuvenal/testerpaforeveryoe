import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { ArrowLeft, CheckCircle2, AlertTriangle, Sparkles, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/diagnostico")({
  head: () => ({
    meta: [
      { title: "Diagnóstico de Automação — RPA For Everyone" },
      { name: "description", content: "Responda 10 perguntas e descubra o nível de necessidade de automação (RPA) na sua empresa." },
      { property: "og:title", content: "Diagnóstico de Automação RPA" },
      { property: "og:description", content: "Quantifique em minutos o quanto sua empresa pode ganhar com RPA." },
    ],
  }),
  component: Diagnostico,
});

const QUESTIONS = [
  "Volume de tarefas repetitivas executadas manualmente por colaboradores no dia a dia",
  "Quantidade de planilhas preenchidas ou consolidadas manualmente",
  "Volume de cópia e colagem de dados entre sistemas diferentes",
  "Quantidade de e-mails padronizados enviados ou tratados manualmente",
  "Volume de relatórios recorrentes gerados manualmente",
  "Quantidade de processos que dependem de login em múltiplos sistemas",
  "Volume de erros operacionais causados por digitação ou retrabalho",
  "Quantidade de horas gastas em conciliação e validação de dados",
  "Volume de processos com prazos rígidos que dependem de pessoas para serem cumpridos",
  "Quantidade de tarefas executadas fora do horário comercial por necessidade do processo",
];

const OPTIONS = [
  { label: "Quantidade Muito Elevada", value: 10 },
  { label: "Quantidade Elevada", value: 8 },
  { label: "Quantidade Média", value: 6 },
  { label: "Quantidade Baixa", value: 4 },
  { label: "Quantidade Muito Baixa", value: 2 },
];

function Diagnostico() {
  const [answers, setAnswers] = useState<(number | null)[]>(Array(QUESTIONS.length).fill(null));
  const [submitted, setSubmitted] = useState(false);

  const answered = answers.filter((a) => a !== null).length;
  const total = useMemo(() => answers.reduce<number>((s, v) => s + (v ?? 0), 0), [answers]);
  const allAnswered = answered === QUESTIONS.length;

  const verdict = useMemo(() => {
    if (total >= 85) return { level: "Crítico", color: "text-red-600", bg: "bg-red-50 border-red-200", icon: AlertTriangle, msg: "Sua empresa apresenta um nível altíssimo de trabalho manual. A automação pode gerar ganhos imediatos e significativos em horas e qualidade." };
    if (total >= 65) return { level: "Alto", color: "text-orange-600", bg: "bg-orange-50 border-orange-200", icon: Sparkles, msg: "Há grande oportunidade de automação. Vários processos podem ser robotizados com retorno rápido." };
    if (total >= 45) return { level: "Médio", color: "text-yellow-700", bg: "bg-yellow-50 border-yellow-200", icon: Sparkles, msg: "Existem oportunidades pontuais de automação que podem trazer ganho relevante em produtividade." };
    return { level: "Baixo", color: "text-green-700", bg: "bg-green-50 border-green-200", icon: CheckCircle2, msg: "Seu nível de trabalho manual é baixo. Ainda assim, automações pontuais podem liberar horas estratégicas." };
  }, [total]);

  const setAnswer = (i: number, v: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[i] = v;
      return next;
    });
  };

  const reset = () => {
    setAnswers(Array(QUESTIONS.length).fill(null));
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const VerdictIcon = verdict.icon;

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900">
            <ArrowLeft className="h-4 w-4" /> Voltar ao site
          </Link>
          <span className="text-sm font-semibold text-slate-900">Diagnóstico RPA</span>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-10">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          Diagnóstico de Nível de Trabalho Manual
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Responda 10 perguntas rápidas e descubra, de forma objetiva, o quanto a sua empresa
          precisa (e pode ganhar) com automação robótica de processos.
        </p>

        <div className="mt-6 rounded-lg border bg-white p-4">
          <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
            <span>Progresso</span>
            <span className="font-medium text-slate-900">{answered}/{QUESTIONS.length}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: `${(answered / QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>

        <form
          className="mt-8 space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (allAnswered) {
              setSubmitted(true);
              setTimeout(() => {
                document.getElementById("resultado")?.scrollIntoView({ behavior: "smooth" });
              }, 50);
            }
          }}
        >
          {QUESTIONS.map((q, i) => (
            <fieldset key={i} className="rounded-xl border bg-white p-5 shadow-sm">
              <legend className="px-2 text-sm font-semibold text-blue-700">Questão {i + 1}</legend>
              <p className="mb-4 text-slate-900">{q}</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {OPTIONS.map((opt) => {
                  const selected = answers[i] === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm transition ${
                        selected
                          ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name={`q-${i}`}
                          className="h-4 w-4 accent-blue-600"
                          checked={selected}
                          onChange={() => setAnswer(i, opt.value)}
                          required
                        />
                        <span className={selected ? "font-medium text-slate-900" : "text-slate-700"}>
                          {opt.label}
                        </span>
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        selected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"
                      }`}>
                        {opt.value} pts
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <div className="flex flex-col items-center justify-between gap-4 rounded-xl border bg-white p-5 shadow-sm sm:flex-row">
            <div className="text-sm text-slate-600">
              Pontuação parcial:{" "}
              <span className="font-semibold text-slate-900">{total}</span> / 100
            </div>
            <button
              type="submit"
              disabled={!allAnswered}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Ver meu diagnóstico
            </button>
          </div>
        </form>

        {submitted && allAnswered && (
          <div id="resultado" className={`mt-10 rounded-2xl border p-6 shadow-sm ${verdict.bg}`}>
            <div className="flex items-start gap-4">
              <VerdictIcon className={`mt-1 h-8 w-8 flex-none ${verdict.color}`} />
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600">Seu resultado</p>
                <h2 className={`text-2xl font-bold ${verdict.color}`}>
                  Nível de necessidade de automação: {verdict.level}
                </h2>
                <p className="mt-1 text-sm text-slate-700">
                  Pontuação final:{" "}
                  <span className="font-semibold text-slate-900">{total}</span> de 100
                </p>
                <p className="mt-3 text-slate-800">{verdict.msg}</p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/5516981565435?text=${encodeURIComponent(
                      `Olá! Acabei de fazer o diagnóstico RPA e minha pontuação foi ${total}/100 (nível ${verdict.level}). Gostaria de conversar.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-green-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Falar com um especialista
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Refazer diagnóstico
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-4">
              {[
                { range: "85–100", label: "Crítico" },
                { range: "65–84", label: "Alto" },
                { range: "45–64", label: "Médio" },
                { range: "20–44", label: "Baixo" },
              ].map((b) => (
                <div key={b.label} className="rounded-lg border border-white/60 bg-white/70 p-3 text-center text-xs">
                  <div className="font-semibold text-slate-900">{b.label}</div>
                  <div className="text-slate-600">{b.range} pts</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
