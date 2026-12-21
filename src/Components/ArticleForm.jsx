import { useState } from "react";

const CATEGORIES = ["Informatique", "Périphériques", "Accessoires"];

export default function ArticleForm({ onSave, onCancel }) {
  const [nom, setNom] = useState("");
  const [categorie, setCategorie] = useState(CATEGORIES[0]);
  const [prix, setPrix] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ nom, categorie, prix: Number(prix), description });
  };

  const champ = "w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500";

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 max-w-md space-y-4">
      <h1 className="text-xl font-bold text-slate-900">Ajouter un nouvel article</h1>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Nom de l'article</label>
        <input required value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Ex: Souris" className={champ} />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Catégorie</label>
        <select value={categorie} onChange={(e) => setCategorie(e.target.value)} className={champ}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Prix (en FCFA)</label>
        <input required type="number" min="0" value={prix} onChange={(e) => setPrix(e.target.value)} placeholder="Ex: 15000" className={champ} />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
        <textarea rows="3" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Caractéristiques principales..." className={champ} />
      </div>

      <div className="flex justify-end items-center gap-3">
        <button type="button" onClick={onCancel} className="text-sm text-slate-600 hover:text-slate-900">Annuler</button>
        <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-lg">
          Enregistrer l'article
        </button>
      </div>
    </form>
  );
}