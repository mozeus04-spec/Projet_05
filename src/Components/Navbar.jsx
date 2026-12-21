const liens = [
  { id: "accueil", label: "Accueil" },
  { id: "catalogue", label: "Catalogue" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ page, setPage }) {
  return (
    <nav className="bg-slate-900">
      <div className="max-w-5xl mx-auto px-6 h-12 flex items-center justify-between">
        <span className="font-bold text-emerald-400">MonApp</span>
        <ul className="flex gap-4 text-sm">
          {liens.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => setPage(l.id)}
                className={page === l.id ? "text-emerald-400" : "text-white hover:text-emerald-300"}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}