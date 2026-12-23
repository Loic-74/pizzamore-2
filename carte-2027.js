// Nouvelle carte du foodtruck (Massongy) : s'affiche toute seule le 1er janvier 2027.
// Pour la voir avant : www.pizzamore74.fr/Massongy.html?apercu
(function () {
  const grille = (id) => document.querySelector('#' + id + ' .menu-grid');

  // Tout de suite : plus d'alcool au foodtruck
  document.querySelectorAll('#boissons .menu-item').forEach((el) => {
    if (el.textContent.includes('Peroni')) el.remove();
  });

  const apercu = new URLSearchParams(location.search).has('apercu');
  if (!apercu && new Date() < new Date('2027-01-01T00:00:00+01:00')) return;

  // 🍕 à la fin du nom = pizza à 10€ le mercredi
  const carte = {
    classique: [
      ['Marinara 🍕', 'Tomate, ail, origan, basilic', '8,00€'],
      ['Marinara Pesto 🍕', 'Tomate, pesto, basilic, origan', '10,00€'],
      ['Margherita 🍕', 'Tomate, mozza, basilic', '10,00€'],
      ['La Patatina 🍕', 'Tomate, mozza, frites', '12,50€'],
      ['Napoli 🍕', 'Tomate, mozza, anchois, câpres', '13,00€'],
      ['Diavola 🍕', 'Tomate, mozza, salami piquant, olives', '13,00€'],
      ['Classique 🍕', 'Tomate, mozza, jambon, champignons', '13,00€'],
      ['Végétarienne 🍕', 'Tomate, mozza, aubergines, courgette, poivrons', '14,00€'],
      ['Quatre Saisons 🍕', 'Tomate, mozza, jambon, champignons, olives, artichaut', '14,50€'],
      ['Italienne 🍕', 'Tomate, mozza, thon, oignons', '14,50€']
    ],
    blanche: [
      ['La Chèvre 🍕', 'Crème fraîche, mozza, chèvre, miel', '13,50€'],
      ['La Paysanne 🍕', 'Crème fraîche, oignons, lardons fumés, Abondance AOP', '14,50€'],
      ['La Quatre Fromages 🍕', 'Mozza, mascarpone, gorgonzola, grana padano', '14,50€'],
      ['La Montagnarde 🍕', 'Crème fraîche, raclette, patate, jambon', '14,50€'],
      ["L'Étoile Blanche 🍕", 'Crème fraîche, mozza, jambon, roquette, grana padano', '15,00€'],
      ['La Genova 🍕', 'Pesto, mozza, courgette, roquette, grana padano', '15,50€'],
      ['La Tonnella 🍕', 'Crème, mozza, thon, gorgonzola', '15,50€']
    ],
    exclusive: [
      ['Feu & Verte 🍕', 'Tomate, mozza, nduja, courgette', '14,00€'],
      ['La Regina 🍕', 'Tomate, bufala, tomates cerises, basilic', '14,00€'],
      ['La Pizza du Terroir 🍕', 'Tomate, mozza, saucisse, aubergine, provola fumée (fromage italien)', '15,00€'],
      ['La Provençale', 'Crème fraîche, viande hachée (halal), mozza, poivrons grillés', '16,00€'],
      ['La Mortadella', 'Mortadella, roquette, burrata, tomates cerises', '16,00€'],
      ["La Crème d'Asperges", "Crème d'asperges, mozza, gorgonzola, noix, miel", '16,00€'],
      ["L'Nduja & Burrata", 'Tomate, mozza, nduja, oignons, burrata', '16,50€'],
      ["L'Amoureuse", 'Tomate, mozza, jambon cru de Parme, tomates cerises, roquette, burrata', '17,00€'],
      ['La Bœuf', 'Tomate, mozza, viande hachée (halal), œuf, roquette, grana padano', '17,00€'],
      ['La Fitness', 'Tomate, mozza, bresaola, mascarpone, noix', '17,50€'],
      ['La Sublime', 'Crème de cèpes, mozza, saucisse, bufala, tomates confites', '18,00€'],
      ['La Truffe', 'Crème de truffe, mozza, champignons, œuf, burrata truffée, huile truffée', '18,00€'],
      ['La Burrata Pistachée', 'Crème de pistache, mozza, jambon cru de Parme, burrata, éclats de pistache', '19,50€'],
      ['La Raffinée', "Crème d'asperges, mozza, gorgonzola, bresaola, tomates confites", '20,00€']
    ],
    calzone: [
      ['La Classique 🍕', 'Tomate, mozza, jambon, œuf', '13,50€'],
      ['Le Quatre Fromages 🍕', 'Mozzarella, gorgonzola, mascarpone, parmesan', '14,50€'],
      ['La Truffette 🍕', 'Crème de truffe, mozza, jambon, gorgonzola, provola fumée, huile truffée', '16,00€']
    ],
    farinata: [
      ['Farinata Classique', '', '11,00€'],
      ['Farinata aux Oignons', '', '12,00€'],
      ['Farinata au Gorgonzola', '', '13,00€']
    ],
    focacce: [
      ['Focaccia Emy', 'Burrata, jambon', '14,50€'],
      ['Focaccia Zio', 'Crème truffe, mozzarella, jambon, œuf, grana padano, huile truffe', '17,00€']
    ],
    hamburger: [
      ['Le Savoyard', 'Pain maison, steak, abondance (AOP), pickles, oignons frits, sauce BBQ, roquette', '16,00€'],
      ['Le Mediterraneo', 'Pain maison, steak, provola fumée, tomates cerises, aubergine, sauce BBQ, roquette', '16,00€'],
      ['Le Truffé', 'Pain maison, steak, raclette, œuf, mayonnaise, crème truffée, huile truffée', '19,00€']
    ]
  };

  const categorie = (id, titre, contenu) => {
    const div = document.createElement('div');
    div.className = 'menu-category';
    div.id = id;
    div.innerHTML = '<div class="cat-header"><h3>' + titre + '</h3><div class="cat-line"></div></div>' + contenu;
    return div;
  };
  const bouton = (id, texte) => {
    const a = document.createElement('a');
    a.href = '#' + id;
    a.className = 'menu-nav-btn';
    a.textContent = texte;
    return a;
  };

  // Nouvelle catégorie Farinata, après les calzones
  document.getElementById('calzone').after(categorie('farinata', '🫓 Farinata',
    '<p style="color:var(--gold);font-size:0.88rem;font-style:italic;margin:-0.6rem 0 1rem">Spécialité italienne à base de farine de pois chiches – Naturellement sans gluten</p>' +
    '<div class="menu-grid"></div>'));
  document.querySelector('.menu-nav a[href="#calzone"]').after(bouton('farinata', '🫓 Farinata'));

  // Remplissage de la carte
  Object.keys(carte).forEach((id) => {
    grille(id).innerHTML = carte[id].map(([nom, desc, prix]) =>
      '<div class="menu-item"><div class="item-info"><div class="item-name">' + nom.replace('&', '&amp;') + '</div>' +
      (desc ? '<div class="item-desc">' + desc + '</div>' : '') +
      '</div><div class="item-price">' + prix + '</div></div>').join('');
  });

  // Supplément stracchino retiré
  document.querySelectorAll('#supplements .suppl-item').forEach((el) => {
    if (el.textContent.includes('Stracchino')) el.remove();
  });

  // Allergènes, après les suppléments
  const allergenes = ['🌾 Gluten', '🥜 Arachides', '🌰 Fruits à coque', '🥚 Œufs', '🥛 Lait', '🐟 Poisson', '🦐 Crustacés', '🐚 Mollusques', '🫘 Soja'];
  document.getElementById('supplements').after(categorie('allergenes', '⚠️ Allergènes',
    '<p style="color:var(--muted);font-size:0.88rem;margin:-0.6rem 0 1rem">Nos plats peuvent contenir, y compris sous forme de traces :</p>' +
    '<div class="suppl-grid">' + allergenes.map((a) => '<div class="suppl-item" style="font-size:0.88rem"><span style="color:var(--text)">' + a + '</span></div>').join('') + '</div>' +
    '<p style="color:var(--muted);font-size:0.82rem;margin-top:1rem">Une allergie ? Dites-le-nous avant de commander.</p>'));
  document.querySelector('.menu-nav').append(bouton('allergenes', '⚠️ Allergènes'));
})();
