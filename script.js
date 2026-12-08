/* ============================================
   SCRIPT.JS — Portfolio Marie-Dominique
   ============================================ */


/* --- MACHINE À ÉCRIRE (section Accueil) --- */
const text = "Bienvenue sur mon Portfolio";
const el = document.getElementById('typed-text');
let i = 0;
let deleting = false;
let paused = false;

function type() {
    if (paused) return;

    if (!deleting) {
        // On ajoute une lettre à la fois
        el.textContent = text.slice(0, i + 1);
        i++;
        if (i === text.length) {
            // Texte complet : pause de 2.8s avant d'effacer
            paused = true;
            setTimeout(() => { paused = false; deleting = true; setTimeout(type, 80); }, 2800);
            return;
        }
        setTimeout(type, 75);
    } else {
        // On efface une lettre à la fois
        el.textContent = text.slice(0, i - 1);
        i--;
        if (i === 0) {
            deleting = false;
            setTimeout(type, 500);
            return;
        }
        setTimeout(type, 35);
    }
}

// Délai avant le démarrage au chargement
setTimeout(type, 800);


/* --- FILTRE DES COMPÉTENCES (section Compétences) --- */
function filterSkills(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.cat-block').forEach(block => {
        if (cat === 'all' || block.id === 'cat-' + cat) {
            block.style.display = 'flex';
            block.style.animation = 'none';
            block.offsetHeight;
            block.style.animation = '';
        } else {
            block.style.display = 'none';
        }
    });
}

/* --- DONNÉES DES COMPÉTENCES --- */
/* Modifie ici le niveau, le savoir-faire et le contexte pour chaque compétence */
const skillsData = {
    'PHP': {
        niveau: 'Intermédiaire',
        savoir: 'Créer des pages dynamiques, manipuler des formulaires, interagir avec une base de données MySQL, structurer une application en MVC.',
        contexte: 'Utilisé en cours de développement web et lors de projets scolaires avec le framework MVC maison.',
        projets: [{ nom: 'Mini Nagios', url: 'projet/projet_MiniNagios.html' }, { nom: 'Stage 1 : inscription ENC', url: 'projet/projet_stageENC.html' }]
    },
    'Java': {
        niveau: 'Notions',
        savoir: 'Écrire des programmes orientés objet simples, comprendre les classes, méthodes et héritage.',
        contexte: 'Abordé en cours de programmation orientée objet lors de la première année de BTS.'
    },
    'Python': {
        niveau: 'Débutant',
        savoir: 'Manipuler des variables, boucles, fonctions, fichiers et structures de données. Notions de POO.',
        contexte: 'Étudié en cours et via la certification Cisco Python Essentials.',
        projets: [{ nom: 'Stage 2 : site alumni', url: 'projet/projet_stageAlumni.html' }]
    },
    'JavaScript': {
        niveau: 'Débutant',
        savoir: 'Manipuler le DOM, gérer des événements, faire des animations simples.',
        contexte: 'Utilisé pour les interactions frontend dans les projets web.',
        projets: [{ nom: 'Mon Portfolio', url: 'projet/projet_Portfolio.html' }]
    },
    'HTML / CSS': {
        niveau: 'Intermédiaire',
        savoir: 'Structurer des pages web sémantiques, créer des layouts avec Flexbox et Grid, intégrer des animations CSS.',
        contexte: 'Pratiqué régulièrement depuis le début de la formation, notamment sur ce portfolio.',
        projets: [{ nom: 'Mon Portfolio', url: 'projet/projet_Portfolio.html' }]
    },
    'MySQL': {
        niveau: 'Intermédiaire',
        savoir: 'Créer des tables, écrire des requêtes SELECT, INSERT, UPDATE, DELETE, faire des jointures simples.',
        contexte: 'Utilisé dans les projets scolaires en lien avec le développement PHP.',
        projets: [{ nom: 'Mini Nagios', url: 'projet/projet_MiniNagios.html' }, { nom: 'Stage 1 : inscription ENC', url: 'projet/projet_stageENC.html' }]
    },
    'VS Code': {
        niveau: 'Avancé',
        savoir: 'Utiliser les extensions, le terminal intégré, le débogueur et le contrôle de version Git intégré.',
        contexte: 'Éditeur principal utilisé au quotidien pour tous les projets.'
    },
    'PHPStorm': {
        niveau: 'Intermédiaire',
        savoir: 'Utiliser l\'autocomplétion intelligente, le débogueur et les outils de refactoring.',
        contexte: 'Utilisé pour les projets PHP en cours.'
    },
    'PyCharm': {
        niveau: 'Intermédiaire',
        savoir: 'Ouvrir et exécuter un projet Python, utiliser le débogueur et l\'intégration Git.',
        contexte: 'Environnement utilisé pendant mon second stage, sur le site alumni.',
        projets: [{ nom: 'Stage 2 : site alumni', url: 'projet/projet_stageAlumni.html' }]
    },
    'Eclipse': {
        niveau: 'Notions',
        savoir: 'Créer et exécuter des projets Java simples.',
        contexte: 'Utilisé en cours de programmation Java.'
    },
    'Git / GitHub': {
        niveau: 'Intermédiaire',
        savoir: 'Initialiser un dépôt, committer, pusher, gérer des branches simples.',
        contexte: 'Utilisé pour versionner ce portfolio et les projets scolaires.',
        projets: [{ nom: 'Stage 2 : site alumni', url: 'projet/projet_stageAlumni.html' }, { nom: 'Mon Portfolio', url: 'projet/projet_Portfolio.html' }]
    },
    'Laragon': {
        niveau: 'Intermédiaire',
        savoir: 'Configurer un environnement local Apache/PHP/MySQL, gérer des virtual hosts.',
        contexte: 'Environnement de développement local utilisé pour les projets PHP.'
    },
    'BurpSuite': {
        niveau: 'Notions',
        savoir: 'Intercepter des requêtes HTTP, analyser des vulnérabilités web basiques.',
        contexte: 'Découvert en cours de sensibilisation à la sécurité web.'
    },
    'Django': {
        niveau: 'En cours d\'acquisition',
        savoir: 'Développer des pages avec les gabarits Django, personnaliser l\'interface d\'administration (actions de modération, champs en lecture seule) et gérer les contenus des utilisateurs.',
        contexte: 'Découvert pendant mon second stage, sur le site alumni, en équipe de 6.',
        projets: [{ nom: 'Stage 2 : site alumni', url: 'projet/projet_stageAlumni.html' }]
    },
    'Expressions régulières': {
        niveau: 'Débutant',
        savoir: 'Valider le format d\'un mot de passe avec une expression régulière (un motif à respecter).',
        contexte: 'Vu en cours de cybersécurité (bloc 3) et appliqué dans Mini Nagios.',
        projets: [{ nom: 'Mini Nagios', url: 'projet/projet_MiniNagios.html' }]
    },
    'PostgreSQL': {
        niveau: 'En cours d\'acquisition',
        savoir: 'Utiliser une base PostgreSQL pour un projet et migrer une base depuis MySQL.',
        contexte: 'Utilisé dans Mini Nagios (bloc 3) et sur le site alumni pendant mon second stage.',
        projets: [{ nom: 'Mini Nagios', url: 'projet/projet_MiniNagios.html' }, { nom: 'Stage 2 : site alumni', url: 'projet/projet_stageAlumni.html' }]
    },
    'Modélisation de données': {
        niveau: 'Notions',
        savoir: 'Comprendre les cardinalités, les clés primaires et étrangères, les tables d\'association et les règles ON DELETE (CASCADE, RESTRICT, SET NULL).',
        contexte: 'Vu en cours de cybersécurité (bloc 3) et appliqué dans Mini Nagios.',
        projets: [{ nom: 'Mini Nagios', url: 'projet/projet_MiniNagios.html' }]
    },
    'Docker': {
        niveau: 'En cours d\'acquisition',
        savoir: 'Lancer un projet avec Docker et Docker Compose (site, base de données, serveur de mails de test).',
        contexte: 'Utilisé dans Mini Nagios (bloc 3) et sur le site alumni pendant mon second stage.',
        projets: [{ nom: 'Mini Nagios', url: 'projet/projet_MiniNagios.html' }, { nom: 'Stage 2 : site alumni', url: 'projet/projet_stageAlumni.html' }]
    },
    'Hachage des mots de passe': {
        niveau: 'Débutant',
        savoir: 'Hacher les mots de passe avec Argon2id (password_hash / password_verify), imposer une politique de mot de passe par expression régulière et limiter l\'énumération de comptes à la connexion (hash leurre, message identique).',
        contexte: 'Vu en cours de cybersécurité (bloc 3) et appliqué dans Mini Nagios.',
        projets: [{ nom: 'Mini Nagios', url: 'projet/projet_MiniNagios.html' }]
    },
    'Prévention des injections SQL': {
        niveau: 'Débutant',
        savoir: 'Utiliser des requêtes préparées avec PDO (paramètres nommés) au lieu de concaténer les saisies dans le SQL, et comprendre pourquoi une injection fonctionne.',
        contexte: 'Vu en cours de cybersécurité (bloc 3) et appliqué dans Mini Nagios.',
        projets: [{ nom: 'Mini Nagios', url: 'projet/projet_MiniNagios.html' }]
    },
    'Journalisation': {
        niveau: 'Débutant',
        savoir: 'Enregistrer en base les événements (connexions, échecs, accès refusés) sans jamais y écrire de secret, et repérer des échecs répétés (force brute).',
        contexte: 'Vu en cours de cybersécurité (bloc 3) et appliqué dans Mini Nagios.',
        projets: [{ nom: 'Mini Nagios', url: 'projet/projet_MiniNagios.html' }]
    },
    'Droits et sécurité': {
        niveau: 'Débutant',
        savoir: 'Appliquer le moindre privilège : comptes PostgreSQL distincts (application, audit) avec des droits limités, et un modèle de droits par fonction, opération et table.',
        contexte: 'Vu en cours de cybersécurité (bloc 3) et appliqué dans Mini Nagios.',
        projets: [{ nom: 'Mini Nagios', url: 'projet/projet_MiniNagios.html' }]
    },
};

/* Ouvre le panneau détail d'une compétence */
function openSkillDetail(skillName) {
    const data = skillsData[skillName];
    if (!data) return;

    /* Rempli le panneau */
    document.getElementById('skill-detail-name').textContent    = skillName;
    document.getElementById('skill-detail-niveau').textContent  = data.niveau;
    document.getElementById('skill-detail-savoir').textContent  = data.savoir;
    document.getElementById('skill-detail-contexte').textContent = data.contexte;

    /* "Utilisé dans" : liens vers les projets (bloc masqué s'il n'y en a pas) */
    const blocProjets = document.getElementById('skill-detail-projets-bloc');
    const listeProjets = document.getElementById('skill-detail-projets');
    listeProjets.innerHTML = '';
    if (data.projets && data.projets.length) {
        data.projets.forEach(p => {
            const a = document.createElement('a');
            a.href = p.url;
            a.textContent = p.nom;
            listeProjets.appendChild(a);
        });
        blocProjets.style.display = '';
    } else {
        blocProjets.style.display = 'none';
    }

    /* Active le badge cliqué */
    document.querySelectorAll('.badge').forEach(b => {
        b.classList.toggle('active-badge', b.textContent.trim() === skillName);
    });

    /* Passe en 3 colonnes */
    document.getElementById('comp-layout').classList.add('detail-open');
}

/* Ferme le panneau et revient en 2 colonnes */
function closeSkillDetail() {
    document.getElementById('comp-layout').classList.remove('detail-open');
    document.querySelectorAll('.badge').forEach(b => b.classList.remove('active-badge'));
}


/* --- CARROUSEL CERTIFICATIONS --- */

/* Les données — modifie ici pour mettre les tiennes */
const certifications = [
    {
        icon: "image/Python.png",
        org: "Cisco",
        title: "Python Essentials",
        date: "2024",
        desc: "Formation aux fondamentaux du langage Python : variables, boucles, fonctions, manipulation de fichiers et notions de programmation orientée objet.",
        img: "",   /* Chemin vers l'image du certificat ex: "certs/cisco-python.jpg" */
        lien: "#"  /* Lien vers le justificatif */
    },
    {
         icon: "image/Anssi.png",
    org: "ANSSI",
    title: "SecNumAcadémie",
    date: "2024",
    desc: "Parcours de sensibilisation à la cybersécurité proposé par l'Agence Nationale de la Sécurité des Systèmes d'Information, couvrant les bonnes pratiques et les menaces numériques.",
    img: "image/Certification_ANSSI.jpg",  /* ← chemin corrigé */
    lien: "image/Certification_ANSSI.pdf"  /* ← le PDF pour télécharger */
    },
    {
        icon: "image/Pix.png",
        org: "GIP",
        title: "PIX",
        date: "En cours",
        desc: "Évaluation et certification du profil numérique (gestion de données, sécurité, traitement de l'information et environnement numérique)",
        img: "",  
        lien: "#"
    },
    {
        icon: "image/PortSwigger.png",
        org: "PortSwigger",
        title: "PortSwigger",
        date: "2026",
        desc: "Formation pratique à l'analyse et à la résolution de vulnérabilités web (SQLi, XSS, CSRF, gestion des sessions et contrôle d'accès).",
        img: "",
        lien: "#"
    },
    {
        icon: "image/ebios.png",
        org: "Ebios",
        title: "Ebios Risk Manager",
        date: "2026",
        desc: "Apprentissage de la méthode d'analyse de risques de l'ANSSI pour identifier les menaces, évaluer les impacts et définir des mesures de sécurité.",
        img: "",
        lien: "#"
    }
];

/* Duplique les cartes pour l'effet de défilement infini */
window.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('carrousel-track');
    if (!track) return;
    track.innerHTML += track.innerHTML;
});

/* Défilement manuel avec les flèches */
function scrollCarrousel(direction) {
    const container = document.getElementById('carrousel');
    container.scrollBy({ left: direction * 220, behavior: 'smooth' });
}

/* Ouvre le panneau détail en dessous du carrousel */
function openDetail(index) {
    const cert = certifications[index];
    const panel = document.getElementById('cert-detail');

    // Gère logo image OU emoji
    const iconEl = document.getElementById('detail-icon');
    if (cert.icon.endsWith('.png') || cert.icon.endsWith('.jpg') || cert.icon.endsWith('.svg')) {
        // C'est une image → on crée une balise img
        iconEl.innerHTML = `<img src="${cert.icon}" alt="${cert.org}"/>`;
    } else {
        // C'est un emoji → on met juste le texte
        iconEl.textContent = cert.icon;
    }

    document.getElementById('detail-org').textContent   = cert.org;
    document.getElementById('detail-title').textContent = cert.title;
    document.getElementById('detail-desc').textContent  = cert.desc;
    document.getElementById('detail-img').src           = cert.img;

    /* Bouton lien : téléchargement si c'est un PDF, sinon ouverture */
    const linkEl = document.getElementById('detail-link');
    linkEl.href = cert.lien;
    if (cert.lien.endsWith('.pdf')) {
        linkEl.textContent = '⬇ Télécharger la certification';
        linkEl.setAttribute('download', '');
    } else {
        linkEl.textContent = 'Voir le justificatif →';
        linkEl.removeAttribute('download');
    }

    document.querySelectorAll('.cert-card').forEach((c, idx) => {
        c.classList.toggle('active', idx === index || idx === index + certifications.length);
    });

    panel.classList.add('visible');
    setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
}

/* Ferme le panneau détail */
function closeDetail() {
    document.getElementById('cert-detail').classList.remove('visible');
    document.querySelectorAll('.cert-card').forEach(c => c.classList.remove('active'));
}

/* Ferme aussi avec la touche Échap */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDetail();
});

function zoomImg(src) {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed; inset: 0;
        background: rgba(0,0,0,0.85);
        display: flex; align-items: center; justify-content: center;
        z-index: 9999; cursor: zoom-out;
    `;
    overlay.innerHTML = `<img src="${src}" style="max-width:90%; max-height:90vh; border-radius:12px; box-shadow: 0 20px 60px rgba(0,0,0,0.5);">`;
    overlay.onclick = () => overlay.remove();
    document.body.appendChild(overlay);
}


/* Déplie/replie la description du stage */
function toggleStageDesc(btn) {
    const section = btn.parentElement;
    const full = section.querySelector('.stage-text-full');
    const preview = section.querySelector('.stage-text-preview');
    const isOpen = full.style.display !== 'none';

    full.style.display = isOpen ? 'none' : 'block';
    preview.style.display = isOpen ? 'block' : 'none';
    btn.textContent = isOpen ? 'Voir plus ↓' : 'Voir moins ↑';
}

/* Déplie/replie les missions du stage */
function toggleMission(btn) {
    const desc = btn.parentElement.nextElementSibling;
    const isOpen = desc.style.display !== 'none';
    desc.style.display = isOpen ? 'none' : 'block';
    btn.textContent = isOpen ? '+ Détail' : '− Détail';
}











/* test arrière plan */

const canvas = document.getElementById('solarpunk-bg');
const ctx = canvas.getContext('2d');

let particles = [];

// Ajuste la taille du Canvas à la fenêtre
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Génération des particules (verts végétaux & dorés solaires)
const colors = [
  'rgba(74, 93, 79, 0.35)',   // Vert sauge
  'rgba(142, 169, 128, 0.3)',  // Vert feuille
  'rgba(212, 160, 23, 0.4)',   // Or / Lumière
  'rgba(224, 186, 118, 0.35)'  // Ambre doux
];

for (let i = 0; i < 30; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2.5 + 0.8,
    color: colors[Math.floor(Math.random() * colors.length)],
    speedY: Math.random() * 0.35 + 0.1, // Monte doucement
    speedX: (Math.random() - 0.5) * 0.2  // Légère oscillation horizontale
  });
}

// Animation
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  particles.forEach(p => {
    p.y -= p.speedY;
    p.x += p.speedX;
    
    // Recyclage quand la particule sort de l'écran
    if (p.y < 0) p.y = canvas.height;
    if (p.x < 0 || p.x > canvas.width) p.x = Math.random() * canvas.width;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  });
  
  requestAnimationFrame(animate);
}

animate();