import { useState } from "react";
import ArticleForm from "../Components/ArticleForm";
import ArticleDetail from "../Components/ArticleDetail";

export default function Catalogue({ articles, onAjouter }) {
  const [vue, setVue] = useState("liste"); // "liste" | "formulaire" | "detail"
  const [selection, setSelection] = useState(null);

  if (vue === "formulaire") {
    return (
      <ArticleForm
        onSave={(article) => { onAjouter(article); setVue("liste"); }}
        onCancel={() => setVue("liste")}
      />
    );
  }

  if (vue === "detail") {
    return <ArticleDetail article={selection} onRetour={() => setVue("liste")} />;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-2xl font-bold text-slate-900">Notre Catalogue</h1>
        <button
          onClick={() => setVue("formulaire")}
          className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-lg"
        >
          + Nouvel article
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {articles.map((a) => (
          <div key={a.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
            <span className="inline-block text-[10px] font-semibold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded mb-2">
              {a.categorie}
            </span>
            <h2 className="font-bold text-slate-900">{a.nom}</h2>
            <p className="text-sm text-slate-600 mb-3">{a.prix.toLocaleString("fr-FR")} FCFA</p>
            <button
              onClick={() => { setSelection(a); setVue("detail"); }}
              className="w-full bg-slate-900 hover:bg-slate-700 text-white text-sm font-semibold py-2 rounded-lg"
            >
              Voir les détails
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}