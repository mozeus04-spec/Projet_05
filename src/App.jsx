import { useState } from "react";
import Navbar from "./Components/Navbar";
import Accueil from "./page/Accueil";
import Catalogue from "./page/Catalogue";
import Contact from "./page/Contact";

const ARTICLES_INITIAUX = [
  { id: 1, nom: "Ordinateur Portable Pro 14", categorie: "Informatique", prix: 450000,
    description: "Processeur rapide, 16 Go de RAM et SSD 512 Go, idéal pour le développement." },
  { id: 2, nom: "Écran IPS 27 pouces", categorie: "Périphériques", prix: 135000,
    description: "Dalle IPS 27 pouces, résolution Full HD, angles de vision larges." },
  { id: 3, nom: "Clavier Mécanique Sans Fil", categorie: "Accessoires", prix: 45000,
    description: "Clavier mécanique Bluetooth, rétroéclairé, autonomie de plusieurs semaines." },
];

export default function App() {
  const [page, setPage] = useState("accueil");
  const [articles, setArticles] = useState(ARTICLES_INITIAUX);

  const ajouterArticle = (article) => {
    setArticles([...articles, { ...article, id: Date.now() }]);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar page={page} setPage={setPage} />
      <main className="max-w-5xl mx-auto p-6">
        {page === "accueil" && <Accueil />}
        {page === "catalogue" && <Catalogue articles={articles} onAjouter={ajouterArticle} />}
        {page === "contact" && <Contact />}
      </main>
    </div>
  );
}