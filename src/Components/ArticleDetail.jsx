export default function ArticleDetail({ article, onRetour }) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 max-w-md">
      <span className="inline-block text-[10px] font-semibold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded mb-3">
        {article.categorie}
      </span>
      <h1 className="text-2xl font-bold text-slate-900">{article.nom}</h1>
      <p className="text-emerald-600 font-semibold text-lg mb-4">
        {article.prix.toLocaleString("fr-FR")} FCFA
      </p>
      <p className="text-sm text-slate-600 mb-6">{article.description}</p>
      <button onClick={onRetour} className="text-sm text-slate-700 hover:text-slate-900">
        ← Retour au catalogue
      </button>
    </div>
  );
}