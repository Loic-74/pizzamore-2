// Nouvelle carte de Messery (sur place + à emporter) : s'affiche toute seule le 1er janvier 2027.
// Pour la voir avant : ajouter ?apercu à la fin de l'adresse de la page.
(function () {
  const apercu = new URLSearchParams(location.search).has('apercu');
  if (!apercu && new Date() < new Date('2027-01-01T00:00:00+01:00')) return;

  const surPlace = !!document.getElementById('entrees');

  // [nom, ingrédients, prix à emporter, prix sur place]
  const pizzas = {
    classique: [
      ['Marinara', 'Tomate, ail, origan, basilic', '8,00€', '9,00€'],
      ['Marinara Pesto', 'Tomate, pesto, basilic, origan', '10,00€', '11,00€'],
      ['Margherita', 'Tomate, mozza, basilic', '10,00€', '11,00€'],
      ['Napoli', 'Tomate, mozza, anchois, câpres', '13,00€', '14,00€'],
      ['Diavola', 'Tomate, mozza, salami piquant, olives', '13,00€', '14,00€'],
      ['Classique', 'Tomate, mozza, jambon, champignons', '13,00€', '14,00€'],
      ['Végétarienne', 'Tomate, mozza, aubergine, courgette, poivrons', '14,00€', '15,00€'],
      ['Quatre Saisons', 'Tomate, mozza, jambon, champignons, olives, artichaut', '14,50€', '15,50€'],
      ['Italienne', 'Tomate, mozza, thon, oignons', '14,50€', '15,50€']
    ],
    blanche: [
      ['La Carbonara', 'Crème fraîche, œuf, pecorino, poivre, guanciale tostato (joue de porc séchée)', '13,50€', '14,50€'],
      ['La Chèvre', 'Crème fraîche, mozza, chèvre, miel', '13,50€', '14,50€'],
      ['La Quatre Fromages', 'Mozza, mascarpone, gorgonzola, grana padano', '14,50€', '15,50€'],
      ['La Montagnarde', 'Crème fraîche, raclette, patate, jambon', '14,50€', '15,50€'],
      ["L'Étoile Blanche", 'Crème fraîche, mozza, jambon, roquette, grana padano', '15,50€', '16,50€'],
      ['La Genova', 'Pesto, mozza, courgette, roquette, grana padano', '16,50€', '16,50€'],
      ['La Mortadelle', 'Mortadelle, roquette, burrata (AOC), tomates cerises', '16,00€', '17,00€'],
      ['La Provençale', 'Crème fraîche, viande hachée, mozza, poivrons grillés', '16,00€', '17,00€']
    ],
    exclusive: [
      ['La Regina', 'Tomate, bufala, tomates cerises, basilic', '14,00€', '16,00€'],
      ['La Pizza du Terroir', 'Tomate, mozza, saucisse, aubergine, provola fumée (fromage italien)', '15,00€', '16,00€'],
      ["L'Amoureuse", 'Tomate, mozza, jambon cru de Parme, tomates cerises, roquette, burrata', '17,00€', '19,00€'],
      ['La Bœuf', 'Tomate, mozza, viande hachée halal, œuf, roquette, grana padano', '17,00€', '19,00€'],
      ['La Carpaccio Burrata', 'Carpaccio de bœuf, roquette, burrata, parmesan', '19,00€', '20,00€'],
      ['La Burrata Pistachée', 'Crème de pistache, burrata, jambon cru de Parme, éclats de pistache', '19,00€', '20,00€'],
      ['La Sublime', 'Crème de cèpes, saucisse, bufala, tomates confites', '18,00€', '19,00€'],
      ['La Truffe', 'Crème de truffe, mozza, champignons, œuf, burrata truffée, huile truffée · Lamelles de truffe ' + (surPlace ? '+6€' : '+5€'), '18,00€', '19,00€']
    ],
    special: [
      ['La Messeroline', 'Crème fraîche, patates, mozza, oignons frits, noix, jambon de Parme, crème de reblochon' + (surPlace ? '' : ' fondue (miel sur demande)'), '19,00€', '20,00€'],
      ['La Estate', 'Crème fraîche, mozza, roquette, tomates cerises, avocat, saumon fumé, philadelphia', '19,00€', '20,00€'],
      ['La Mexicaine', 'Sauce tomate, mozza, haricots, oignons, saucisse, jalapeño', '17,00€', '18,00€'],
      ['Tartufata', 'Sauce à la truffe, mozza, mortadelle, lamelles de truffe, huile truffée', '22,00€', '23,00€'],
      ['Pizza Fondue', 'Sauce tomate, mozza, patates, fromage à fondue, jambon de Parme', '19,00€', '20,00€']
    ],
    calzone: [
      ['La Classique', 'Tomate, mozza, jambon, œuf', '13,50€', '14,50€'],
      ['La Truffette', 'Crème de truffe, mozza, jambon, gorgonzola, provola fumée, huile truffée', '16,00€', '17,00€']
    ],
    desserts: [
      ['Glace 1 boule', '+1€ avec crème chantilly', '2,50€', '2,50€'],
      ['Tiramisu café', '', '6,00€', '7,00€'],
      ['Tiramisu fruits', '', '6,00€', '7,00€'],
      ['Tiramisu pistache', '', '7,00€', '8,00€'],
      ['Petite Calzone Sucrée', 'Nutella, mascarpone', '6,00€', '7,00€'],
      ['Cannoli Siciliani', '', '6,00€', '7,00€'],
      ['Pizza Nutella', '', '8,00€', '9,00€'],
      ['Bonet', "Dessert du Piémont à l'Amaretto", '9,00€', '10,00€']
    ]
  };

  const plat = (nom, desc, prix) =>
    '<div class="menu-item"><div class="item-info"><div class="item-name">' + nom + '</div>' +
    (desc ? '<div class="item-desc">' + desc + '</div>' : '') +
    '</div><div class="item-price">' + prix + '</div></div>';
  const remplir = (id, html) => { document.querySelector('#' + id + ' .menu-grid').innerHTML = html; };

  if (surPlace) pizzas.desserts.push(['Café Gourmand', '', '', '11,00€']);
  Object.keys(pizzas).forEach((id) => {
    remplir(id, pizzas[id].map(([nom, desc, emporter, place]) => plat(nom, desc, surPlace ? place : emporter)).join(''));
  });

  // Plus de focacce à Messery
  document.getElementById('focacce').remove();
  document.querySelector('.menu-nav a[href="#focacce"]').remove();

  if (surPlace) {
    remplir('entrees', [
      ['Salade verte', '', '4,50€'],
      ['Duo de Bruschetta mix', '', '5,00€'],
      ['Légumes grillés', '', '10,00€'],
      ['Œuf truffé', '', '12,00€'],
      ['Assiette charcuterie &amp; fromage', '1 personne', '13,00€'],
      ['Carpaccio de bœuf', 'Roquette, parmesan, burrata et vinaigre balsamique', '15,00€'],
      ['Salade Caprese', 'Bufala, basilic, tomate', '14,00€'],
      ['Tentacules de poulpe', 'Velouté de légumes et zeste de citron croquant', '15,00€'],
      ['Velouté de légumes de saison', '', '9,50€']
    ].map((p) => plat(...p)).join(''));

    // Premier bloc seulement : les digestifs ne changent pas
    remplir('cocktails', [
      ['Prosecco', '', '5,00€'],
      ['Kir', 'Framboise ou cassis', '7,00€'],
      ['Spritz Aperol / Campari', '', '11,00€'],
      ['Spritz', 'Limoncello, Cassis, Mûre, Italicus ou Hugo', '12,00€']
    ].map((p) => plat(...p)).join(''));

    document.querySelectorAll('#vins .wine-name').forEach((nom) => {
      const verre = nom.nextElementSibling;
      if (nom.textContent.includes('Rosato')) nom.textContent = 'Rosato Remole';
      if (nom.textContent.includes('Lambrusco')) verre.textContent = '—';
      if (nom.textContent.includes('Nero')) verre.textContent = '6,50€';
    });
  }

  document.querySelectorAll('#supplements .suppl-item').forEach((el) => {
    if (el.textContent.includes('Stracchino')) el.remove();
  });

  // Livraison
  const nav = document.querySelector('.menu-nav');
  const livraison = document.createElement('p');
  livraison.innerHTML = "🛵 Aussi en livraison sur la plateforme <strong>Chab' Livraison</strong>";
  livraison.style.cssText = 'text-align:center;color:var(--gold);font-size:0.92rem;margin-bottom:1.5rem';
  nav.before(livraison);

  // Allergènes, tout en bas de la carte
  const allergenes = ['🌾 Gluten', '🥜 Arachides', '🌰 Fruits à coque', '🥚 Œufs', '🥛 Lait', '🐟 Poisson', '🦐 Crustacés', '🐚 Mollusques', '🫘 Soja'];
  const bloc = document.createElement('div');
  bloc.className = 'menu-category';
  bloc.id = 'allergenes';
  bloc.innerHTML = '<div class="cat-header"><h3>⚠️ Allergènes</h3><div class="cat-line"></div></div>' +
    '<p style="color:var(--muted);font-size:0.88rem;margin:-0.6rem 0 1rem">Nos plats peuvent contenir, y compris sous forme de traces :</p>' +
    '<div style="display:flex;flex-wrap:wrap;gap:0.5rem">' + allergenes.map((a) =>
      '<span style="background:var(--card);border:1px solid rgba(212,168,67,0.2);border-radius:6px;padding:0.5rem 0.9rem;font-size:0.88rem">' + a + '</span>').join('') + '</div>' +
    '<p style="color:var(--muted);font-size:0.82rem;margin-top:1rem">Une allergie ? Dites-le-nous avant de commander.</p>';
  const cats = document.querySelectorAll('.menu-category');
  cats[cats.length - 1].after(bloc);
  const lien = document.createElement('a');
  lien.href = '#allergenes';
  lien.className = 'menu-nav-btn';
  lien.textContent = '⚠️ Allergènes';
  nav.append(lien);
})();
