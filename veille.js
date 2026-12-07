/* ============================================
   VEILLE.JS — Fenêtre modale des articles
   ============================================ */

/* Les éléments de la fenêtre modale */
const modale       = document.getElementById('veille-modal');
const boite        = modale.querySelector('.veille-modal-box');
const corps        = modale.querySelector('.veille-modal-body');
const imgModale    = document.getElementById('veille-modal-img');
const siteModale   = document.getElementById('veille-modal-site');
const titreModale  = document.getElementById('veille-modal-titre');
const dateModale   = document.getElementById('veille-modal-date');
const resumeModale = document.getElementById('veille-modal-resume');
const lienModale   = document.getElementById('veille-modal-lien');
const boutonX      = modale.querySelector('.veille-modal-close');

/* Mémorise la vignette cliquée pour lui rendre le focus à la fermeture */
let carteOuverte = null;

/* Si l'image ne charge pas (mauvais chemin, fichier absent...), on cache la bannière */
imgModale.addEventListener('error', () => boite.classList.add('sans-image'));

/* Récupère le texte d'un élément de la vignette */
function texteDe(carte, classe) {
    const el = carte.querySelector(classe);
    return el ? el.textContent.trim() : '';
}

/* ---------- OUVRIR ---------- */
function ouvrirModale(carte) {
    carteOuverte = carte;

    /* Titre, site et date : lus directement sur la vignette */
    siteModale.textContent  = texteDe(carte, '.veille-source-site');
    titreModale.textContent = texteDe(carte, '.veille-source-titre');
    dateModale.textContent  = texteDe(carte, '.veille-source-date');

    /* Résumé (on garde les <br> et <strong> éventuels) */
    const resume = carte.querySelector('.veille-source-resume');
    resumeModale.innerHTML = resume ? resume.innerHTML.trim() : '';
    resumeModale.hidden = (resumeModale.innerHTML === '');

    /* Bannière : data-image sur la vignette */
    const image = carte.dataset.image;
    if (image) {
        boite.classList.remove('sans-image');
        imgModale.alt = titreModale.textContent;
        imgModale.src = image;
    } else {
        boite.classList.add('sans-image');
        imgModale.removeAttribute('src');
    }

    /* Bouton "Voir l'article d'origine" : le href de la vignette.
       Tant que le lien est "#" (pas encore rempli), on cache le bouton. */
    const href = carte.getAttribute('href');
    const lienReel = href && !href.startsWith('#');
    lienModale.hidden = !lienReel;
    if (lienReel) lienModale.href = href;

    /* Bloque le défilement de la page.
       On compense la largeur de la barre de défilement pour que la page ne "saute" pas. */
    const largeurBarre = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    const margeBase = parseFloat(getComputedStyle(document.body).paddingRight) || 0;
    document.body.style.paddingRight = (margeBase + largeurBarre) + 'px';
    document.body.classList.add('veille-modale-ouverte');

    corps.scrollTop = 0;
    modale.classList.add('ouverte');

    /* Petit délai : la fenêtre doit être visible pour pouvoir recevoir le focus */
    setTimeout(() => boutonX.focus({ preventScroll: true }), 50);
}

/* ---------- FERMER ---------- */
function fermerModale() {
    if (!modale.classList.contains('ouverte')) return;

    modale.classList.remove('ouverte');
    document.body.classList.remove('veille-modale-ouverte');
    document.body.style.paddingRight = '';

    if (carteOuverte) {
        carteOuverte.focus({ preventScroll: true });
        carteOuverte = null;
    }
}

/* ---------- ÉVÉNEMENTS ---------- */

/* Clic sur une vignette d'article → ouvre la fenêtre */
document.addEventListener('click', (e) => {
    const carte = e.target.closest('.veille-source-card');
    if (!carte) return;

    /* Pas de résumé écrit dans la vignette → pas de fenêtre :
       le clic ouvre directement l'article (nouvel onglet) */
    const resume = carte.querySelector('.veille-source-resume');
    if (!resume || resume.textContent.trim() === '') return;

    /* Ctrl / Cmd / Maj + clic : on laisse le navigateur ouvrir le lien normalement */
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;

    e.preventDefault();
    ouvrirModale(carte);
});

/* Clic sur la croix, sur "Fermer" ou sur le fond assombri → ferme */
modale.addEventListener('click', (e) => {
    if (e.target === modale || e.target.closest('[data-fermer]')) {
        fermerModale();
    }
});

/* Touche Échap → ferme. Tab reste à l'intérieur de la fenêtre. */
document.addEventListener('keydown', (e) => {
    if (!modale.classList.contains('ouverte')) return;

    if (e.key === 'Escape') {
        fermerModale();
        return;
    }

    if (e.key === 'Tab') {
        const focusables = Array.from(modale.querySelectorAll('button, a[href]'))
            .filter(el => !el.hidden);
        const premier = focusables[0];
        const dernier = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === premier) {
            e.preventDefault();
            dernier.focus();
        } else if (!e.shiftKey && document.activeElement === dernier) {
            e.preventDefault();
            premier.focus();
        }
    }
});
