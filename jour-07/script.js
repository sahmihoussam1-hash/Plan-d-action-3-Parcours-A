const articles =  [
    { titre: "Pc portable", prix: 3000 },
    { titre: "Casque bleutoth", prix: 1000 },
    { titre: "Souris bleutoth", prix: 100 },
    { titre: "Webcam", prix: 500 },
    { titre: "Ecran", prix: 1300 },
];

const champ = document.getElementById("recherche");
const ul = document.getElementById("liste");

function afficher(liste) {
    ul.textContent = ""; 

    if (liste.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Aucun article";
        ul.appendChild(li);
        return;
    }

    liste.forEach((article)=> {
        const li = document.createElement("li");
        li.textContent = `${article.titre} - ${article.prix} DH`;
        ul.appendChild(li);
    });
}

champ.addEventListener("input", () => {
    const texte = champ.value.toLowerCase();
    const resultats = articles.filter((a) => 
    a.titre.toLocaleLowerCase().includes(texte)
    );
    afficher(resultats);
});

afficher(articles); 