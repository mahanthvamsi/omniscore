export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
      <h1 className="text-2xl font-black tracking-tight text-stone-800 mb-2">About OmniScore</h1>
      <div className="space-y-6 text-sm text-stone-600 leading-relaxed">
        <p>OmniScore is a university capstone project demonstrating real-time sports data delivery, AI-powered match insights, and modern cloud infrastructure on Microsoft Azure.</p>
        <p>The platform delivers live scores, fixtures, standings and news across Rugby, Football, Cricket and Formula 1 — with an Azure OpenAI-powered assistant that answers match-specific questions in natural language.</p>
        <div className="bg-white border border-stone-100 rounded-2xl p-5 space-y-3">
          <h2 className="text-sm font-black text-stone-800">Tech Stack</h2>
          {[["Framework","Next.js 14 · App Router"],["Styling","Tailwind CSS · Geist Font"],["AI","Azure OpenAI · GPT-4o"],["Hosting","Vercel + Azure CDN"],["Data","Mock data · simulated live updates"]].map(([k,v]) => (
            <div key={k} className="flex items-start justify-between text-xs gap-4">
              <span className="text-stone-400 shrink-0">{k}</span>
              <span className="text-stone-700 font-mono text-right">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}