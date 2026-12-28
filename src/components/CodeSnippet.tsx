import { motion } from "framer-motion";

export function CodeSnippet() {
  const lines = [
    [{ text: "class ", cls: "text-brand-violet" }, { text: "AbdoEngineer", cls: "text-brand-gold" }, { text: " {", cls: "text-gray-300" }],
    [{ text: "  val handle = ", cls: "text-gray-300" }, { text: '"CYBERFOX2005"', cls: "text-brand-amber" }],
    [{ text: "  val location = ", cls: "text-gray-300" }, { text: '"Alger, Algérie"', cls: "text-brand-amber" }],
    [{ text: "  val nextMilestone = ", cls: "text-gray-300" }, { text: '"Ooredoo · Février 2027"', cls: "text-brand-amber" }],
    [{ text: "", cls: "" }],
    [{ text: "  fun ", cls: "text-brand-violet" }, { text: "build", cls: "text-brand-gold" }, { text: "(idea: ", cls: "text-gray-300" }, { text: "Idea", cls: "text-brand-lavender" }, { text: "): ", cls: "text-gray-300" }, { text: "Product", cls: "text-brand-lavender" }, { text: " {", cls: "text-gray-300" }],
    [{ text: "    return idea", cls: "text-gray-300" }],
    [{ text: "      .designUx()", cls: "text-brand-gold/90" }],
    [{ text: "      .architectSystem()", cls: "text-brand-lavender" }],
    [{ text: "      .shipToProduction()", cls: "text-brand-amber" }],
    [{ text: "  }", cls: "text-gray-300" }],
    [{ text: "}", cls: "text-gray-300" }],
  ];

  return (
    <section className="py-16 sm:py-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="hud-card rounded-2xl p-6 sm:p-9 overflow-hidden"
        >
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <span className="text-xs font-mono text-brand-gold tracking-widest uppercase">
              AbdoEngineer.kt
            </span>
            <span className="text-[11px] font-mono text-gray-500">Kotlin</span>
          </div>

          <pre className="font-mono text-xs sm:text-sm leading-7 overflow-x-auto custom-scrollbar text-left" dir="ltr">
            <code>
              {lines.map((tokens, i) => (
                <div key={i} className="flex gap-5">
                  <span className="w-5 text-gray-600 text-right select-none shrink-0">{i + 1}</span>
                  <span>
                    {tokens.map((tok, j) => (
                      <span key={j} className={tok.cls}>
                        {tok.text}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
