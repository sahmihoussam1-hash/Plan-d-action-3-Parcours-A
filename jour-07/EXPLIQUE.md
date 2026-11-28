# Jour 07 : Page blanche (recherche d'articles)

jai vider la liste avant chaque affichage,sinon les articles s'accumulent a chaque frappe.
jai met en minuscule le texte tape, et le titre d article, sinon la recherche depend des majuscules.
le cas <aucun article> se gere dans la fonction afficher, avec 'if(liste.length === 0)' et un 'return' pour ne pqs continuer.
jai appeler 'afficher(articles)' une fois au chargement, sinon la page est vide qu'on n'a rien tape.
