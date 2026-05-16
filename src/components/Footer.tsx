export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] border-t border-[#333] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-white font-black text-sm tracking-tight mb-1">
              Omni<span className="text-[#c9a84c]">Score</span>
            </p>
            <p className="text-[#666] text-xs">Live sports intelligence platform</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            {[
              { label: "Home",      href: "/" },
              { label: "Rugby",     href: "/rugby" },
              { label: "Football",  href: "/football" },
              { label: "Cricket",   href: "/cricket" },
              { label: "Formula 1", href: "/f1" },
              { label: "About",     href: "/about" },
            ].map((l) => (
              <a key={l.label} href={l.href} className="text-[#888] hover:text-white text-xs transition-colors">
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2.5 rounded-xl px-4 py-2.5">
            <div className="grid grid-cols-2 gap-[2px] w-4 h-4 shrink-0">
              <div className="bg-[#f25022] rounded-[1px]" />
              <div className="bg-[#7fba00] rounded-[1px]" />
              <div className="bg-[#00a4ef] rounded-[1px]" />
              <div className="bg-[#ffb900] rounded-[1px]" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#0078d4] leading-none"></p>
              <p className="text-[10px] text-[#555] leading-none mt-0.5">Powered by Azure OpenAI · GPT-4o</p>
            </div>
          </div>
        </div>
        <div className="mt-6 pt-5 border-t border-[#2a2a2a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-[11px] text-[#444]">© 2026 OmniScore</p>
          <p className="text-[11px] text-[#444] font-mono">42 ms avg latency · Azure CDN</p>
        </div>
      </div>
    </footer>
  );
}