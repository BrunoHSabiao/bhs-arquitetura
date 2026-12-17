// =====================================================================
// TEXTOS DA INTERFACE NOS 6 IDIOMAS
// Ordem de cada lista: [pt-br, en, es, it, fr, el]
// =====================================================================

export const LANGS = ['pt-br', 'en', 'es', 'it', 'fr', 'el'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'pt-br';

export const LANG_META: Record<Lang, { label: string; native: string; html: string; intl: string; og: string }> = {
  'pt-br': { label: 'PT-BR', native: 'Português (Brasil)', html: 'pt-BR', intl: 'pt-BR', og: 'pt_BR' },
  en: { label: 'EN', native: 'English', html: 'en', intl: 'en-GB', og: 'en_GB' },
  es: { label: 'ES', native: 'Español', html: 'es', intl: 'es-ES', og: 'es_ES' },
  it: { label: 'IT', native: 'Italiano', html: 'it', intl: 'it-IT', og: 'it_IT' },
  fr: { label: 'FR', native: 'Français', html: 'fr', intl: 'fr-FR', og: 'fr_FR' },
  el: { label: 'EL', native: 'Ελληνικά', html: 'el', intl: 'el-GR', og: 'el_GR' },
};

type Row = [string, string, string, string, string, string];

const S = {
  // Navegação
  'nav.projects': ['Projetos', 'Projects', 'Proyectos', 'Progetti', 'Projets', 'Έργα'],
  'nav.atlas': ['Atlas', 'Atlas', 'Atlas', 'Atlante', 'Atlas', 'Άτλας'],
  'nav.library': ['Biblioteca', 'Library', 'Biblioteca', 'Biblioteca', 'Bibliothèque', 'Βιβλιοθήκη'],
  'nav.archive': ['Acervo', 'Archive', 'Archivo', 'Archivio', 'Archives', 'Αρχείο'],
  'nav.learn': ['Aprender', 'Learn', 'Aprender', 'Imparare', 'Apprendre', 'Μάθηση'],
  'nav.journal': ['Jornal', 'Journal', 'Revista', 'Giornale', 'Journal', 'Περιοδικό'],
  'nav.studio': ['Estúdio', 'Studio', 'Estudio', 'Studio', 'Atelier', 'Γραφείο'],
  'nav.contact': ['Contato', 'Contact', 'Contacto', 'Contatti', 'Contact', 'Επικοινωνία'],
  'nav.mission': ['Missão', 'Mission', 'Misión', 'Missione', 'Mission', 'Αποστολή'],
  'nav.search': ['Buscar', 'Search', 'Buscar', 'Cerca', 'Rechercher', 'Αναζήτηση'],
  'nav.menu': ['Menu', 'Menu', 'Menú', 'Menu', 'Menu', 'Μενού'],
  'nav.close': ['Fechar', 'Close', 'Cerrar', 'Chiudi', 'Fermer', 'Κλείσιμο'],
  'nav.all': ['Todos os projetos', 'All projects', 'Todos los proyectos', 'Tutti i progetti', 'Tous les projets', 'Όλα τα έργα'],
  'nav.skip': ['Pular para o conteúdo', 'Skip to content', 'Saltar al contenido', 'Vai al contenuto', 'Aller au contenu', 'Μετάβαση στο περιεχόμενο'],

  // Tipologias
  'typ.casas': ['Casas', 'Houses', 'Casas', 'Case', 'Maisons', 'Κατοικίες'],
  'typ.edificios': ['Edifícios', 'Buildings', 'Edificios', 'Edifici', 'Immeubles', 'Κτίρια'],
  'typ.habitacao': ['Habitação', 'Housing', 'Vivienda', 'Abitazione', 'Logement', 'Στέγαση'],
  'typ.comercial': ['Comercial', 'Commercial', 'Comercial', 'Commerciale', 'Commercial', 'Εμπορικά'],
  'typ.institucional': ['Institucional', 'Institutional', 'Institucional', 'Istituzionale', 'Institutionnel', 'Θεσμικά'],
  'typ.urbanismo': ['Urbanismo', 'Urbanism', 'Urbanismo', 'Urbanistica', 'Urbanisme', 'Πολεοδομία'],
  'typ.interiores': ['Interiores', 'Interiors', 'Interiores', 'Interni', 'Intérieurs', 'Εσωτερικοί χώροι'],
  'typ.design': ['Design', 'Design', 'Diseño', 'Design', 'Design', 'Σχεδιασμός'],
  'typ.concursos': ['Concursos', 'Competitions', 'Concursos', 'Concorsi', 'Concours', 'Διαγωνισμοί'],
  'typ.filmes': ['Filmes', 'Films', 'Películas', 'Film', 'Films', 'Ταινίες'],

  // Tema e idioma
  'theme.toggle': ['Alternar tema claro/escuro', 'Toggle light/dark theme', 'Cambiar tema claro/oscuro', 'Cambia tema chiaro/scuro', 'Basculer thème clair/sombre', 'Εναλλαγή φωτεινού/σκοτεινού θέματος'],
  'theme.light': ['Claro', 'Light', 'Claro', 'Chiaro', 'Clair', 'Φωτεινό'],
  'theme.dark': ['Escuro', 'Dark', 'Oscuro', 'Scuro', 'Sombre', 'Σκοτεινό'],
  'lang.label': ['Idioma', 'Language', 'Idioma', 'Lingua', 'Langue', 'Γλώσσα'],
  'lang.ptOnly': ['Conteúdo disponível apenas em português', 'Content available in Portuguese only', 'Contenido disponible solo en portugués', 'Contenuto disponibile solo in portoghese', 'Contenu disponible uniquement en portugais', 'Περιεχόμενο διαθέσιμο μόνο στα πορτογαλικά'],
  'lang.suggest': ['Este site também está disponível em', 'This site is also available in', 'Este sitio también está disponible en', 'Questo sito è disponibile anche in', 'Ce site est aussi disponible en', 'Ο ιστότοπος είναι διαθέσιμος και στα'],
  'lang.switch': ['Mudar', 'Switch', 'Cambiar', 'Cambia', 'Changer', 'Αλλαγή'],
  'lang.available': ['Idiomas disponíveis', 'Available languages', 'Idiomas disponibles', 'Lingue disponibili', 'Langues disponibles', 'Διαθέσιμες γλώσσες'],

  // Home
  'home.manifesto': [
    'Projetar com o tempo: arquitetura que aprende com a tradição e responde ao lugar.',
    'Designing with time: architecture that learns from tradition and answers to place.',
    'Proyectar con el tiempo: arquitectura que aprende de la tradición y responde al lugar.',
    'Progettare con il tempo: architettura che impara dalla tradizione e risponde al luogo.',
    'Concevoir avec le temps : une architecture qui apprend de la tradition et répond au lieu.',
    'Σχεδιάζοντας με τον χρόνο: αρχιτεκτονική που μαθαίνει από την παράδοση και απαντά στον τόπο.',
  ],
  'home.viewProject': ['Ver projeto', 'View project', 'Ver proyecto', 'Vedi progetto', 'Voir le projet', 'Δείτε το έργο'],
  'home.recent': ['Projetos recentes', 'Recent projects', 'Proyectos recientes', 'Progetti recenti', 'Projets récents', 'Πρόσφατα έργα'],
  'home.entryOfDay': ['Verbete do dia', 'Entry of the day', 'Entrada del día', 'Voce del giorno', 'Notice du jour', 'Λήμμα της ημέρας'],
  'home.counters': ['Em números', 'In numbers', 'En cifras', 'In cifre', 'En chiffres', 'Σε αριθμούς'],
  'home.cProjects': ['projetos', 'projects', 'proyectos', 'progetti', 'projets', 'έργα'],
  'home.cEntries': ['verbetes', 'entries', 'entradas', 'voci', 'notices', 'λήμματα'],
  'home.cImages': ['imagens', 'images', 'imágenes', 'immagini', 'images', 'εικόνες'],
  'home.cDocs': ['documentos', 'documents', 'documentos', 'documenti', 'documents', 'έγγραφα'],
  'home.cArea': ['m² projetados', 'm² designed', 'm² proyectados', 'm² progettati', 'm² conçus', 'm² σχεδιασμένα'],
  'home.upcoming': ['Próximos cursos e eventos', 'Upcoming courses and events', 'Próximos cursos y eventos', 'Prossimi corsi ed eventi', 'Cours et événements à venir', 'Επερχόμενα μαθήματα και εκδηλώσεις'],
  'home.fromArchive': ['Do acervo', 'From the archive', 'Del archivo', "Dall'archivio", 'Des archives', 'Από το αρχείο'],
  'home.latest': ['Últimos artigos do Jornal', 'Latest from the Journal', 'Últimos artículos de la Revista', 'Ultimi articoli del Giornale', 'Derniers articles du Journal', 'Τελευταία άρθρα του Περιοδικού'],
  'home.seeAll': ['Ver tudo', 'See all', 'Ver todo', 'Vedi tutto', 'Tout voir', 'Δείτε όλα'],
  'news.title': ['Newsletter', 'Newsletter', 'Boletín', 'Newsletter', 'Lettre d’information', 'Ενημερωτικό δελτίο'],
  'news.text': [
    'Uma carta mensal com projetos, verbetes novos do Atlas e a agenda de cursos.',
    'A monthly letter with projects, new Atlas entries and the course calendar.',
    'Una carta mensual con proyectos, nuevas entradas del Atlas y la agenda de cursos.',
    'Una lettera mensile con progetti, nuove voci dell’Atlante e il calendario dei corsi.',
    'Une lettre mensuelle avec les projets, les nouvelles notices de l’Atlas et l’agenda des cours.',
    'Μια μηνιαία επιστολή με έργα, νέα λήμματα του Άτλαντα και το πρόγραμμα μαθημάτων.',
  ],
  'news.email': ['Seu e-mail', 'Your e-mail', 'Su correo', 'La tua e-mail', 'Votre e-mail', 'Το e-mail σας'],
  'news.subscribe': ['Assinar', 'Subscribe', 'Suscribirse', 'Iscriviti', 'S’abonner', 'Εγγραφή'],

  // Projeto
  'p.city': ['Cidade', 'City', 'Ciudad', 'Città', 'Ville', 'Πόλη'],
  'p.area': ['Área', 'Area', 'Superficie', 'Superficie', 'Surface', 'Εμβαδόν'],
  'p.year': ['Ano', 'Year', 'Año', 'Anno', 'Année', 'Έτος'],
  'p.photos': ['fotos', 'photos', 'fotos', 'foto', 'photos', 'φωτογραφίες'],
  'p.team': ['Equipe', 'Team', 'Equipo', 'Gruppo', 'Équipe', 'Ομάδα'],
  'p.location': ['Local', 'Location', 'Ubicación', 'Luogo', 'Lieu', 'Τοποθεσία'],
  'p.photographer': ['Fotografia', 'Photography', 'Fotografía', 'Fotografia', 'Photographie', 'Φωτογραφία'],
  'p.suppliers': ['Fornecedores', 'Suppliers', 'Proveedores', 'Fornitori', 'Fournisseurs', 'Προμηθευτές'],
  'p.materials': ['Materiais', 'Materials', 'Materiales', 'Materiali', 'Matériaux', 'Υλικά'],
  'p.typology': ['Tipologia', 'Typology', 'Tipología', 'Tipologia', 'Typologie', 'Τυπολογία'],
  'p.status': ['Situação', 'Status', 'Estado', 'Stato', 'Statut', 'Κατάσταση'],
  'p.datasheet': ['Ficha técnica', 'Project data', 'Ficha técnica', 'Scheda tecnica', 'Fiche technique', 'Τεχνικά στοιχεία'],
  'p.memorial': ['Memorial descritivo', 'Design statement', 'Memoria descriptiva', 'Relazione di progetto', 'Note descriptive', 'Τεχνική περιγραφή'],
  'p.drawings': ['Plantas, cortes e detalhes', 'Plans, sections and details', 'Plantas, secciones y detalles', 'Piante, sezioni e dettagli', 'Plans, coupes et détails', 'Κατόψεις, τομές και λεπτομέρειες'],
  'p.video': ['Vídeo', 'Video', 'Vídeo', 'Video', 'Vidéo', 'Βίντεο'],
  'p.related': ['Verbetes do Atlas relacionados', 'Related Atlas entries', 'Entradas del Atlas relacionadas', 'Voci dell’Atlante correlate', 'Notices de l’Atlas associées', 'Σχετικά λήμματα του Άτλαντα'],
  'p.gallery': ['Galeria', 'Gallery', 'Galería', 'Galleria', 'Galerie', 'Συλλογή'],
  'p.fullscreen': ['Abrir em tela cheia', 'Open full screen', 'Abrir a pantalla completa', 'Apri a schermo intero', 'Ouvrir en plein écran', 'Άνοιγμα σε πλήρη οθόνη'],
  'p.prev': ['Anterior', 'Previous', 'Anterior', 'Precedente', 'Précédent', 'Προηγούμενη'],
  'p.next': ['Próxima', 'Next', 'Siguiente', 'Successiva', 'Suivante', 'Επόμενη'],
  'p.back': ['Voltar aos projetos', 'Back to projects', 'Volver a proyectos', 'Torna ai progetti', 'Retour aux projets', 'Πίσω στα έργα'],
  'p.none': ['Nenhum projeto nesta tipologia ainda.', 'No projects in this typology yet.', 'Aún no hay proyectos en esta tipología.', 'Ancora nessun progetto in questa tipologia.', 'Aucun projet dans cette typologie pour le moment.', 'Δεν υπάρχουν ακόμη έργα σε αυτή την τυπολογία.'],
  'p.films': ['Filmes dos projetos', 'Project films', 'Películas de los proyectos', 'Film dei progetti', 'Films des projets', 'Ταινίες των έργων'],

  // Atlas
  'a.intro': [
    'Uma enciclopédia conectada de arquitetura clássica e tradicional: estilos, edifícios, arquitetos, elementos, materiais e ideias.',
    'A connected encyclopaedia of classical and traditional architecture: styles, buildings, architects, elements, materials and ideas.',
    'Una enciclopedia conectada de arquitectura clásica y tradicional.',
    'Un’enciclopedia connessa di architettura classica e tradizionale.',
    'Une encyclopédie connectée d’architecture classique et traditionnelle.',
    'Μια συνδεδεμένη εγκυκλοπαίδεια κλασικής και παραδοσιακής αρχιτεκτονικής.',
  ],
  'cat.estilos': ['Estilos e Movimentos', 'Styles and Movements', 'Estilos y Movimientos', 'Stili e Movimenti', 'Styles et Mouvements', 'Ρυθμοί και Κινήματα'],
  'cat.edificios': ['Edifícios e Estruturas', 'Buildings and Structures', 'Edificios y Estructuras', 'Edifici e Strutture', 'Édifices et Structures', 'Κτίρια και Κατασκευές'],
  'cat.arquitetos': ['Arquitetos', 'Architects', 'Arquitectos', 'Architetti', 'Architectes', 'Αρχιτέκτονες'],
  'cat.elementos': ['Elementos e Materiais', 'Elements and Materials', 'Elementos y Materiales', 'Elementi e Materiali', 'Éléments et Matériaux', 'Στοιχεία και Υλικά'],
  'cat.conceitos': ['Conceitos e Teoria', 'Concepts and Theory', 'Conceptos y Teoría', 'Concetti e Teoria', 'Concepts et Théorie', 'Έννοιες και Θεωρία'],
  'cat.urbanismo': ['Urbanismo', 'Urbanism', 'Urbanismo', 'Urbanistica', 'Urbanisme', 'Πολεοδομία'],
  'cat.instituicoes': ['Instituições e Marcos históricos', 'Institutions and Landmarks', 'Instituciones e Hitos', 'Istituzioni e Tappe storiche', 'Institutions et Jalons', 'Θεσμοί και Ορόσημα'],
  'a.timeline': ['Linha do tempo', 'Timeline', 'Cronología', 'Cronologia', 'Chronologie', 'Χρονολόγιο'],
  'a.facts': ['Fatos', 'Facts', 'Datos', 'Fatti', 'Faits', 'Στοιχεία'],
  'a.source': ['Fonte', 'Source', 'Fuente', 'Fonte', 'Source', 'Πηγή'],
  'a.map': ['Mapa', 'Map', 'Mapa', 'Mappa', 'Carte', 'Χάρτης'],
  'a.connections': ['Conexões', 'Connections', 'Conexiones', 'Connessioni', 'Connexions', 'Συνδέσεις'],
  'a.citedBy': ['Citado por', 'Cited by', 'Citado por', 'Citato da', 'Cité par', 'Αναφέρεται από'],
  'a.original': ['Termo original', 'Original term', 'Término original', 'Termine originale', 'Terme original', 'Πρωτότυπος όρος'],
  'a.period': ['Período', 'Period', 'Período', 'Periodo', 'Période', 'Περίοδος'],
  'a.category': ['Categoria', 'Category', 'Categoría', 'Categoria', 'Catégorie', 'Κατηγορία'],
  'a.compare': ['Comparar', 'Compare', 'Comparar', 'Confronta', 'Comparer', 'Σύγκριση'],
  'a.compareHint': ['Selecione 2 ou 3 verbetes para comparar lado a lado.', 'Select 2 or 3 entries to compare side by side.', 'Seleccione 2 o 3 entradas para comparar.', 'Seleziona 2 o 3 voci da confrontare.', 'Sélectionnez 2 ou 3 notices à comparer.', 'Επιλέξτε 2 ή 3 λήμματα για σύγκριση.'],
  'a.clear': ['Limpar', 'Clear', 'Limpiar', 'Svuota', 'Effacer', 'Καθαρισμός'],
  'a.idxArchitect': ['Por arquiteto', 'By architect', 'Por arquitecto', 'Per architetto', 'Par architecte', 'Ανά αρχιτέκτονα'],
  'a.idxPlace': ['Por lugar', 'By place', 'Por lugar', 'Per luogo', 'Par lieu', 'Ανά τόπο'],
  'a.idxPeriod': ['Por período', 'By period', 'Por período', 'Per periodo', 'Par période', 'Ανά περίοδο'],
  'a.idxKeyword': ['Por palavra-chave', 'By keyword', 'Por palabra clave', 'Per parola chiave', 'Par mot-clé', 'Ανά λέξη-κλειδί'],
  'a.author': ['Autoria', 'Author', 'Autoría', 'Autore', 'Auteur', 'Δημιουργός'],
  'a.soon': ['Verbetes em preparação.', 'Entries in preparation.', 'Entradas en preparación.', 'Voci in preparazione.', 'Notices en préparation.', 'Λήμματα υπό προετοιμασία.'],

  // Biblioteca
  'b.intro': [
    'Ornamento e detalhe: um repertório de imagens para estudo. Filtre, salve em pastas no seu navegador e baixe.',
    'Ornament and detail: a repertoire of images for study. Filter, save to folders in your browser and download.',
    'Ornamento y detalle: un repertorio de imágenes para el estudio.',
    'Ornamento e dettaglio: un repertorio di immagini per lo studio.',
    'Ornement et détail : un répertoire d’images pour l’étude.',
    'Διάκοσμος και λεπτομέρεια: ένα ρεπερτόριο εικόνων για μελέτη.',
  ],
  'b.type': ['Elemento', 'Element', 'Elemento', 'Elemento', 'Élément', 'Στοιχείο'],
  'b.material': ['Material', 'Material', 'Material', 'Materiale', 'Matériau', 'Υλικό'],
  'b.period': ['Período', 'Period', 'Período', 'Periodo', 'Période', 'Περίοδος'],
  'b.style': ['Estilo', 'Style', 'Estilo', 'Stile', 'Style', 'Ρυθμός'],
  'b.technique': ['Técnica', 'Technique', 'Técnica', 'Tecnica', 'Technique', 'Τεχνική'],
  'b.all': ['Todos', 'All', 'Todos', 'Tutti', 'Tous', 'Όλα'],
  'b.favorites': ['Minhas pastas', 'My folders', 'Mis carpetas', 'Le mie cartelle', 'Mes dossiers', 'Οι φάκελοί μου'],
  'b.save': ['Salvar', 'Save', 'Guardar', 'Salva', 'Enregistrer', 'Αποθήκευση'],
  'b.saved': ['Salva em', 'Saved in', 'Guardada en', 'Salvata in', 'Enregistrée dans', 'Αποθηκεύτηκε στο'],
  'b.remove': ['Remover', 'Remove', 'Quitar', 'Rimuovi', 'Retirer', 'Αφαίρεση'],
  'b.download': ['Baixar', 'Download', 'Descargar', 'Scarica', 'Télécharger', 'Λήψη'],
  'b.folder': ['Pasta', 'Folder', 'Carpeta', 'Cartella', 'Dossier', 'Φάκελος'],
  'b.newFolder': ['Nova pasta', 'New folder', 'Nueva carpeta', 'Nuova cartella', 'Nouveau dossier', 'Νέος φάκελος'],
  'b.defaultFolder': ['Favoritos', 'Favourites', 'Favoritos', 'Preferiti', 'Favoris', 'Αγαπημένα'],
  'b.empty': ['Nenhuma imagem salva ainda.', 'No saved images yet.', 'Aún no hay imágenes guardadas.', 'Nessuna immagine salvata.', 'Aucune image enregistrée.', 'Καμία αποθηκευμένη εικόνα.'],
  'b.results': ['imagens', 'images', 'imágenes', 'immagini', 'images', 'εικόνες'],
  'b.localNote': ['As pastas ficam guardadas apenas neste navegador.', 'Folders are stored in this browser only.', 'Las carpetas se guardan solo en este navegador.', 'Le cartelle restano solo in questo browser.', 'Les dossiers sont conservés dans ce navigateur uniquement.', 'Οι φάκελοι αποθηκεύονται μόνο σε αυτό το πρόγραμμα περιήγησης.'],

  // Acervo
  'ac.intro': [
    'Documentos históricos digitalizados — tratados, gravuras e plantas — com ensaios que os contextualizam.',
    'Digitised historical documents — treatises, engravings and plans — with essays that set them in context.',
    'Documentos históricos digitalizados con ensayos de contexto.',
    'Documenti storici digitalizzati con saggi di contesto.',
    'Documents historiques numérisés accompagnés d’essais de contexte.',
    'Ψηφιοποιημένα ιστορικά έγγραφα με δοκίμια που τα πλαισιώνουν.',
  ],
  'ac.title': ['Título', 'Title', 'Título', 'Titolo', 'Titre', 'Τίτλος'],
  'ac.publisher': ['Editor', 'Publisher', 'Editor', 'Editore', 'Éditeur', 'Εκδότης'],
  'ac.city': ['Cidade', 'City', 'Ciudad', 'Città', 'Ville', 'Πόλη'],
  'ac.decade': ['Década', 'Decade', 'Década', 'Decennio', 'Décennie', 'Δεκαετία'],
  'ac.language': ['Idioma original', 'Original language', 'Idioma original', 'Lingua originale', 'Langue originale', 'Γλώσσα πρωτοτύπου'],
  'ac.pages': ['páginas', 'pages', 'páginas', 'pagine', 'pages', 'σελίδες'],
  'ac.page': ['Página', 'Page', 'Página', 'Pagina', 'Page', 'Σελίδα'],
  'ac.zoomIn': ['Aproximar', 'Zoom in', 'Acercar', 'Ingrandisci', 'Zoom avant', 'Μεγέθυνση'],
  'ac.zoomOut': ['Afastar', 'Zoom out', 'Alejar', 'Riduci', 'Zoom arrière', 'Σμίκρυνση'],
  'ac.reset': ['Ajustar', 'Fit', 'Ajustar', 'Adatta', 'Ajuster', 'Προσαρμογή'],
  'ac.essay': ['Ensaio', 'Essay', 'Ensayo', 'Saggio', 'Essai', 'Δοκίμιο'],
  'ac.catalogue': ['Catálogo', 'Catalogue', 'Catálogo', 'Catalogo', 'Catalogue', 'Κατάλογος'],
  'ac.filter': ['Filtrar por título', 'Filter by title', 'Filtrar por título', 'Filtra per titolo', 'Filtrer par titre', 'Φιλτράρισμα κατά τίτλο'],
  'ac.viewer': ['Visualizador', 'Viewer', 'Visor', 'Visualizzatore', 'Visionneuse', 'Προβολή'],

  // Aprender
  'l.intro': [
    'Tutoriais ilustrados e uma agenda de cursos, palestras e eventos sobre arquitetura clássica e tradicional.',
    'Illustrated tutorials and a calendar of courses, lectures and events on classical and traditional architecture.',
    'Tutoriales ilustrados y agenda de cursos y eventos.',
    'Tutorial illustrati e calendario di corsi ed eventi.',
    'Tutoriels illustrés et agenda des cours et événements.',
    'Εικονογραφημένοι οδηγοί και πρόγραμμα μαθημάτων και εκδηλώσεων.',
  ],
  'l.tutorials': ['Tutoriais', 'Tutorials', 'Tutoriales', 'Tutorial', 'Tutoriels', 'Οδηγοί'],
  'l.calendar': ['Calendário', 'Calendar', 'Calendario', 'Calendario', 'Calendrier', 'Ημερολόγιο'],
  'l.tz': ['Horário de Brasília (UTC−3)', 'Brasília time (UTC−3)', 'Hora de Brasilia (UTC−3)', 'Ora di Brasília (UTC−3)', 'Heure de Brasília (UTC−3)', 'Ώρα Μπραζίλια (UTC−3)'],
  'l.where': ['Local', 'Venue', 'Lugar', 'Luogo', 'Lieu', 'Τόπος'],
  'l.steps': ['Passos', 'Steps', 'Pasos', 'Passi', 'Étapes', 'Βήματα'],
  'l.course': ['Curso', 'Course', 'Curso', 'Corso', 'Cours', 'Μάθημα'],
  'l.lecture': ['Palestra', 'Lecture', 'Conferencia', 'Conferenza', 'Conférence', 'Διάλεξη'],
  'l.event': ['Evento', 'Event', 'Evento', 'Evento', 'Événement', 'Εκδήλωση'],

  // Jornal
  'j.intro': [
    'Artigos, entrevistas, ensaios e notícias, reunidos também em edições temáticas.',
    'Articles, interviews, essays and news, also gathered in themed issues.',
    'Artículos, entrevistas, ensayos y noticias.',
    'Articoli, interviste, saggi e notizie.',
    'Articles, entretiens, essais et actualités.',
    'Άρθρα, συνεντεύξεις, δοκίμια και ειδήσεις.',
  ],
  'j.minutes': ['min de leitura', 'min read', 'min de lectura', 'min di lettura', 'min de lecture', 'λεπτά ανάγνωσης'],
  'j.issues': ['Edições temáticas', 'Themed issues', 'Ediciones temáticas', 'Numeri tematici', 'Numéros thématiques', 'Θεματικά τεύχη'],
  'j.issue': ['Edição', 'Issue', 'Edición', 'Numero', 'Numéro', 'Τεύχος'],
  'j.artigo': ['Artigo', 'Article', 'Artículo', 'Articolo', 'Article', 'Άρθρο'],
  'j.entrevista': ['Entrevista', 'Interview', 'Entrevista', 'Intervista', 'Entretien', 'Συνέντευξη'],
  'j.ensaio': ['Ensaio', 'Essay', 'Ensayo', 'Saggio', 'Essai', 'Δοκίμιο'],
  'j.noticia': ['Notícia', 'News', 'Noticia', 'Notizia', 'Actualité', 'Είδηση'],
  'j.by': ['Por', 'By', 'Por', 'Di', 'Par', 'Από'],

  // Missão
  'm.title': ['Missão', 'Mission', 'Misión', 'Missione', 'Mission', 'Αποστολή'],
  'm.educacao': ['Educação', 'Education', 'Educación', 'Educazione', 'Éducation', 'Εκπαίδευση'],
  'm.pesquisa': ['Pesquisa', 'Research', 'Investigación', 'Ricerca', 'Recherche', 'Έρευνα'],
  'm.preservacao': ['Preservação', 'Preservation', 'Preservación', 'Conservazione', 'Préservation', 'Διατήρηση'],
  'm.projeto': ['Projeto', 'Design', 'Proyecto', 'Progetto', 'Projet', 'Σχεδιασμός'],
  'm.educacaoTxt': [
    'Cursos, tutoriais e palestras que tornam acessível o saber da arquitetura clássica e tradicional.',
    'Courses, tutorials and lectures that make the knowledge of classical and traditional architecture accessible.',
    'Cursos, tutoriales y conferencias que hacen accesible el saber de la arquitectura clásica y tradicional.',
    'Corsi, tutorial e conferenze che rendono accessibile il sapere dell’architettura classica e tradizionale.',
    'Des cours, tutoriels et conférences qui rendent accessible le savoir de l’architecture classique et traditionnelle.',
    'Μαθήματα, οδηγοί και διαλέξεις που κάνουν προσιτή τη γνώση της κλασικής και παραδοσιακής αρχιτεκτονικής.',
  ],
  'm.pesquisaTxt': [
    'O Atlas cataloga estilos, edifícios, elementos e ideias com fontes verificáveis.',
    'The Atlas catalogues styles, buildings, elements and ideas with verifiable sources.',
    'El Atlas cataloga estilos, edificios, elementos e ideas con fuentes verificables.',
    'L’Atlante cataloga stili, edifici, elementi e idee con fonti verificabili.',
    'L’Atlas catalogue styles, édifices, éléments et idées avec des sources vérifiables.',
    'Ο Άτλας καταγράφει ρυθμούς, κτίρια, στοιχεία και ιδέες με επαληθεύσιμες πηγές.',
  ],
  'm.preservacaoTxt': [
    'O Acervo digitaliza e contextualiza documentos que contam a história da arquitetura.',
    'The Archive digitises and contextualises documents that tell the history of architecture.',
    'El Archivo digitaliza y contextualiza documentos que cuentan la historia de la arquitectura.',
    'L’Archivio digitalizza e contestualizza documenti che raccontano la storia dell’architettura.',
    'Les Archives numérisent et contextualisent les documents qui racontent l’histoire de l’architecture.',
    'Το Αρχείο ψηφιοποιεί και πλαισιώνει έγγραφα που αφηγούνται την ιστορία της αρχιτεκτονικής.',
  ],
  'm.projetoTxt': [
    'Em Mirassol e na região de São José do Rio Preto, projetamos edifícios e cidades que duram.',
    'In Mirassol and the São José do Rio Preto region, we design buildings and towns that last.',
    'En Mirassol y la región de São José do Rio Preto proyectamos edificios y ciudades que perduran.',
    'A Mirassol e nella regione di São José do Rio Preto progettiamo edifici e città che durano.',
    'À Mirassol et dans la région de São José do Rio Preto, nous concevons des édifices et des villes qui durent.',
    'Στη Μιρασόλ και στην περιοχή του Σάο Ζοζέ ντο Ρίο Πρέτο σχεδιάζουμε κτίρια και πόλεις που διαρκούν.',
  ],
  'm.quote': [
    'A arquitetura deve ter solidez, utilidade e beleza.',
    'Architecture should possess firmness, commodity and delight.',
    'La arquitectura debe tener solidez, utilidad y belleza.',
    'L’architettura deve avere solidità, utilità e bellezza.',
    'L’architecture doit avoir solidité, utilité et beauté.',
    'Η αρχιτεκτονική οφείλει να έχει στερεότητα, χρησιμότητα και ομορφιά.',
  ],
  'm.quoteBy': ['Vitrúvio, De architectura, I, 3, 2 (c. 25 a.C.)', 'Vitruvius, De architectura, I, 3, 2 (c. 25 BC)', 'Vitruvio, De architectura, I, 3, 2 (c. 25 a. C.)', 'Vitruvio, De architectura, I, 3, 2 (c. 25 a.C.)', 'Vitruve, De architectura, I, 3, 2 (v. 25 av. J.-C.)', 'Βιτρούβιος, De architectura, I, 3, 2 (π. 25 π.Χ.)'],

  // Contato
  'c.intro': [
    'Escreva para conversar sobre um projeto, um curso ou uma colaboração com o Atlas e o Acervo.',
    'Write to us about a project, a course or a collaboration with the Atlas and the Archive.',
    'Escríbanos sobre un proyecto, un curso o una colaboración.',
    'Scriveteci per un progetto, un corso o una collaborazione.',
    'Écrivez-nous pour un projet, un cours ou une collaboration.',
    'Γράψτε μας για ένα έργο, ένα μάθημα ή μια συνεργασία.',
  ],
  'c.name': ['Nome', 'Name', 'Nombre', 'Nome', 'Nom', 'Όνομα'],
  'c.email': ['E-mail', 'E-mail', 'Correo electrónico', 'E-mail', 'E-mail', 'E-mail'],
  'c.message': ['Mensagem', 'Message', 'Mensaje', 'Messaggio', 'Message', 'Μήνυμα'],
  'c.send': ['Enviar', 'Send', 'Enviar', 'Invia', 'Envoyer', 'Αποστολή'],
  'c.notConfigured': [
    'Formulário ainda não configurado. Escreva para o e-mail ao lado.',
    'Form not configured yet. Please write to the e-mail address shown.',
    'Formulario aún no configurado. Escriba al correo indicado.',
    'Modulo non ancora configurato. Scrivete all’indirizzo indicato.',
    'Formulaire pas encore configuré. Écrivez à l’adresse indiquée.',
    'Η φόρμα δεν έχει ρυθμιστεί ακόμη. Γράψτε στο e-mail που εμφανίζεται.',
  ],
  'c.address': ['Endereço', 'Address', 'Dirección', 'Indirizzo', 'Adresse', 'Διεύθυνση'],
  'c.phone': ['Telefone / WhatsApp', 'Phone / WhatsApp', 'Teléfono / WhatsApp', 'Telefono / WhatsApp', 'Téléphone / WhatsApp', 'Τηλέφωνο / WhatsApp'],

  // Estúdio
  's.history': ['História', 'History', 'Historia', 'Storia', 'Histoire', 'Ιστορία'],
  's.team': ['Equipe', 'Team', 'Equipo', 'Gruppo', 'Équipe', 'Ομάδα'],
  's.philosophy': ['Filosofia', 'Philosophy', 'Filosofía', 'Filosofia', 'Philosophie', 'Φιλοσοφία'],
  's.region': ['Mirassol e região', 'Mirassol and region', 'Mirassol y región', 'Mirassol e dintorni', 'Mirassol et sa région', 'Μιρασόλ και περιοχή'],
  's.awards': ['Prêmios', 'Awards', 'Premios', 'Premi', 'Prix', 'Βραβεία'],
  's.publications': ['Publicações', 'Publications', 'Publicaciones', 'Pubblicazioni', 'Publications', 'Δημοσιεύσεις'],
  's.cv': ['Currículo do escritório', 'Practice CV', 'Currículum del estudio', 'Curriculum dello studio', 'CV de l’agence', 'Βιογραφικό γραφείου'],

  // Rodapé, busca, 404
  'f.sitemap': ['Mapa do site', 'Site map', 'Mapa del sitio', 'Mappa del sito', 'Plan du site', 'Χάρτης ιστότοπου'],
  'f.social': ['Redes', 'Social', 'Redes', 'Social', 'Réseaux', 'Δίκτυα'],
  'f.example': ['Conteúdo marcado com [EXEMPLO] é fictício.', 'Content marked [EXEMPLO] is fictitious.', 'El contenido marcado [EXEMPLO] es ficticio.', 'I contenuti segnati [EXEMPLO] sono fittizi.', 'Le contenu marqué [EXEMPLO] est fictif.', 'Το περιεχόμενο με σήμανση [EXEMPLO] είναι φανταστικό.'],
  'search.title': ['Busca', 'Search', 'Búsqueda', 'Ricerca', 'Recherche', 'Αναζήτηση'],
  'search.hint': ['A busca procura no idioma desta página.', 'Search looks in the language of this page.', 'La búsqueda se hace en el idioma de esta página.', 'La ricerca avviene nella lingua di questa pagina.', 'La recherche porte sur la langue de cette page.', 'Η αναζήτηση γίνεται στη γλώσσα αυτής της σελίδας.'],
  'nf.title': ['Página não encontrada', 'Page not found', 'Página no encontrada', 'Pagina non trovata', 'Page introuvable', 'Η σελίδα δεν βρέθηκε'],
  'nf.text': ['O endereço pode ter mudado. Volte ao início ou use a busca.', 'The address may have changed. Go back home or use search.', 'La dirección puede haber cambiado.', 'L’indirizzo potrebbe essere cambiato.', 'L’adresse a peut-être changé.', 'Η διεύθυνση μπορεί να έχει αλλάξει.'],
  'nf.home': ['Ir para o início', 'Go to home page', 'Ir al inicio', 'Vai alla home', 'Aller à l’accueil', 'Μετάβαση στην αρχική'],
  'fig': ['Fig.', 'Fig.', 'Fig.', 'Fig.', 'Fig.', 'Εικ.'],
  'readMore': ['Ler', 'Read', 'Leer', 'Leggi', 'Lire', 'Ανάγνωση'],
} satisfies Record<string, Row>;

export type UIKey = keyof typeof S;

export function useT(lang: Lang) {
  const i = LANGS.indexOf(lang);
  return (key: UIKey): string => (S[key] as Row)[i] ?? (S[key] as Row)[0];
}

export function isLang(x: string | undefined): x is Lang {
  return !!x && (LANGS as readonly string[]).includes(x);
}
