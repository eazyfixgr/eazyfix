export interface PricingPlan {
  name: { el: string; en: string };
  badge?: { el: string; en: string };
  setup: string;
  monthly: string;
  highlight?: boolean;
  note?: { el: string; en: string };
}

export interface PricingBlock {
  eyebrow?: { el: string; en: string };
  title: { el: string; en: string };
  lead?: { el: string; en: string };
  plans: PricingPlan[];
  includes?: { el: string[]; en: string[] };
  footnote?: { el: string; en: string };
}

export interface ServiceBlock {
  title: { el: string; en: string };
  body: { el: string; en: string };
  priceLabel: { el: string; en: string };
  note?: { el: string; en: string };
}

export interface CtaBlock {
  title: { el: string; en: string };
  body: { el: string; en: string };
  primary: { label: { el: string; en: string }; href: string };
  secondary?: { label: { el: string; en: string }; href: string };
}

export interface SeoBlock {
  title?: { el: string; en: string };
  description?: { el: string; en: string };
  keywords?: { el: string; en: string };
}

export interface Project {
  id: string;
  slug: string;
  category: string;
  name: string;
  enabled: boolean;
  description: { el: string; en: string };
  body: { el: string; en: string };
  features: { el: string[]; en: string[] };
  tags: string[];
  url?: string;
  linkLabel?: { el: string; en: string };
  downloadUrl?: string;
  downloadLabel?: { el: string; en: string };
  downloadName?: string;
  downloadSize?: number;
  screenshots: string[];
  coverImage?: string;
  featureIcons?: string[];
  pricing?: PricingBlock;
  service?: ServiceBlock;
  cta?: CtaBlock;
  seo?: SeoBlock;
}

const empty = { el: '', en: '' };

export const defaultProjects: Project[] = [
  /* ---------------- Repairs ---------------- */
  {
    id: 'repair-computers',
    slug: 'episkeyi-ypologiston',
    category: 'repairs',
    name: 'Επισκευή υπολογιστών',
    enabled: true,
    description: { el: 'Διάγνωση και επισκευή desktop & all-in-one.', en: 'Diagnosis and repair of desktops and all-in-ones.' },
    body: {
      el: 'Αναλαμβάνω τη διάγνωση και επισκευή σταθερών υπολογιστών και all-in-one. Αντικαθιστώ ελαττωματικά εξαρτήματα, καθαρίζω το σύστημα και εγκαθιστώ λογισμικό, με δωρεάν διάγνωση πριν από κάθε εργασία.',
      en: 'I diagnose and repair desktop computers and all-in-ones. I replace faulty components, clean the system and install software, with free diagnosis before any work.',
    },
    features: { el: ['Δωρεάν διάγνωση', 'Αντικατάσταση εξαρτημάτων', 'Εγκατάσταση λογισμικού', 'Εγγύηση 30 ημερών'], en: ['Free diagnosis', 'Component replacement', 'Software installation', '30-day warranty'] },
    tags: ['από 30€'],
    screenshots: [],
  },
  {
    id: 'repair-laptops',
    slug: 'episkeyi-laptop',
    category: 'repairs',
    name: 'Επισκευή λάπτοπ',
    enabled: true,
    description: { el: 'Οθόνη, πληκτρολόγιο, μπαταρία, μητρική, αναβαθμίσεις.', en: 'Screen, keyboard, battery, motherboard, upgrades.' },
    body: {
      el: 'Επισκευάζω λάπτοπ κάθε μάρκας: αλλαγή οθόνης, πληκτρολογίου, μπαταρίας και θύρας φόρτισης, επισκευή μητρικής, καθώς και αναβάθμιση RAM και δίσκου σε SSD για μεγάλη διαφορά στην ταχύτητα.',
      en: 'I repair laptops of any brand: screen, keyboard, battery and charging port replacement, motherboard repair, plus RAM and SSD upgrades for a big speed boost.',
    },
    features: { el: ['Αλλαγή οθόνης & μπαταρίας', 'Αναβάθμιση SSD / RAM', 'Καθαρισμός & πάστα', 'Εγγύηση 30 ημερών'], en: ['Screen & battery replacement', 'SSD / RAM upgrade', 'Cleaning & thermal paste', '30-day warranty'] },
    tags: ['από 40€'],
    screenshots: [],
  },
  {
    id: 'repair-mobile',
    slug: 'episkeyi-kiniton',
    category: 'repairs',
    name: 'Επισκευή κινητών & tablets',
    enabled: true,
    description: { el: 'Αλλαγή οθόνης, μπαταρίας και θύρας φόρτισης.', en: 'Screen, battery and charging port replacement.' },
    body: {
      el: 'Επισκευές σε smartphones και tablets: αντικατάσταση οθόνης, μπαταρίας και θύρας φόρτισης, καθώς και έλεγχος λογισμικού.',
      en: 'Smartphone and tablet repairs: screen, battery and charging port replacement, plus software checks.',
    },
    features: { el: ['Αλλαγή οθόνης', 'Αλλαγή μπαταρίας', 'Θύρα φόρτισης', 'Έλεγχος λογισμικού'], en: ['Screen replacement', 'Battery replacement', 'Charging port', 'Software check'] },
    tags: ['από 25€'],
    screenshots: [],
  },
  {
    id: 'repair-virus',
    slug: 'katharismos-ion',
    category: 'repairs',
    name: 'Καθαρισμός ιών & malware',
    enabled: true,
    description: { el: 'Αφαίρεση ιών και ενίσχυση ασφάλειας.', en: 'Virus removal and security hardening.' },
    body: {
      el: 'Αφαιρώ ιούς, malware και ανεπιθύμητο λογισμικό, και ρυθμίζω το σύστημα ώστε να είναι προστατευμένο και γρήγορο.',
      en: 'I remove viruses, malware and unwanted software, and configure the system to stay protected and fast.',
    },
    features: { el: ['Αφαίρεση ιών', 'Καθαρισμός προγραμμάτων εκκίνησης', 'Ρυθμίσεις ασφάλειας', 'Βελτιστοποίηση ταχύτητας'], en: ['Virus removal', 'Startup cleanup', 'Security settings', 'Performance tuning'] },
    tags: ['από 35€'],
    screenshots: [],
  },
  {
    id: 'repair-data',
    slug: 'anaktisi-dedomenon',
    category: 'repairs',
    name: 'Ανάκτηση δεδομένων',
    enabled: true,
    description: { el: 'Ανάκτηση αρχείων από HDD, SSD, USB, κάρτες.', en: 'File recovery from HDDs, SSDs, USB, cards.' },
    body: {
      el: 'Ανακτώ χαμένα αρχεία από σκληρούς δίσκους, SSD, USB και κάρτες μνήμης. Πάντα με σεβασμό στα δεδομένα και ενημέρωση για την πιθανότητα επιτυχίας πριν την εργασία.',
      en: 'I recover lost files from hard drives, SSDs, USB drives and memory cards. Always with respect for your data and an honest success estimate beforehand.',
    },
    features: { el: ['Δίσκοι & SSD', 'USB & κάρτες μνήμης', 'Φωτογραφίες & έγγραφα', 'Διακριτική διαχείριση'], en: ['Drives & SSDs', 'USB & memory cards', 'Photos & documents', 'Confidential handling'] },
    tags: ['από 50€'],
    screenshots: [],
  },
  {
    id: 'repair-maintenance',
    slug: 'syntirisi-anavathmisi',
    category: 'repairs',
    name: 'Συντήρηση & αναβάθμιση',
    enabled: true,
    description: { el: 'Καθαρισμός, αναβάθμιση RAM/SSD, επιδόσεις.', en: 'Cleaning, RAM/SSD upgrades, performance.' },
    body: {
      el: 'Γενική συντήρηση υπολογιστή: καθαρισμός σκόνης, αλλαγή θερμικής πάστας, αναβάθμιση μνήμης και δίσκου, και βελτιστοποίηση λειτουργικού.',
      en: 'General computer maintenance: dust cleaning, thermal paste replacement, memory and storage upgrades, and OS optimisation.',
    },
    features: { el: ['Καθαρισμός & πάστα', 'Αναβάθμιση RAM / SSD', 'Βελτιστοποίηση λειτουργικού', 'Έλεγχος θερμοκρασιών'], en: ['Cleaning & paste', 'RAM / SSD upgrade', 'OS optimisation', 'Temperature check'] },
    tags: ['από 20€'],
    screenshots: [],
  },

  /* ---------------- Websites ---------------- */
  {
    id: 'web-vivinails',
    slug: 'vivinails',
    category: 'websites',
    name: 'ViviNails',
    enabled: true,
    description: { el: 'Studio περιποίησης νυχιών με online ραντεβού.', en: 'Nail studio with online booking.' },
    body: {
      el: 'Πλήρης ιστοσελίδα για studio νυχιών: υπηρεσίες με τιμές, gallery, αξιολογήσεις και online ραντεβού. Responsive σχεδιασμός, γρήγορη φόρτωση και admin για διαχείριση.',
      en: 'A complete nail studio website: services with prices, gallery, reviews and online booking. Responsive design, fast loading and an admin panel.',
    },
    features: { el: ['Online ραντεβού', 'Υπηρεσίες & τιμές', 'Gallery έργων', 'Αξιολογήσεις πελατών'], en: ['Online booking', 'Services & pricing', 'Work gallery', 'Customer reviews'] },
    tags: ['Astro', 'Cloudflare'],
    url: 'https://www.vivinails.workers.dev/',
    linkLabel: { el: 'Δείτε το site', en: 'Visit site' },
    screenshots: [],
  },
  {
    id: 'web-rita',
    slug: 'rita-samothraki',
    category: 'websites',
    name: 'Ρίτα Σαμοθράκη — Μεσιτικό Γραφείο',
    enabled: true,
    description: { el: 'Αγγελίες ακινήτων με φίλτρα και 6 γλώσσες.', en: 'Real estate listings with filters and 6 languages.' },
    body: {
      el: 'Ιστοσελίδα μεσιτικού γραφείου με αγγελίες αγοράς και ενοικίασης, κατηγορίες ακινήτων, φίλτρα αναζήτησης και υποστήριξη σε 6 γλώσσες. Περιλαμβάνει σελίδα λεπτομέρειας αγγελίας με gallery και στοιχεία επικοινωνίας, καθώς και admin διαχείριση.',
      en: 'Real estate website with sale and rental listings, property categories, search filters and 6-language support. Includes a listing detail page with gallery and contact details, plus admin management.',
    },
    features: { el: ['Αγγελίες αγοράς & ενοικίασης', 'Φίλτρα & κατηγορίες', '6 γλώσσες', 'Admin διαχείριση'], en: ['Sale & rental listings', 'Filters & categories', '6 languages', 'Admin management'] },
    tags: ['Astro', 'Supabase', 'i18n'],
    url: 'https://realestate-samothraki.gr/',
    linkLabel: { el: 'Δείτε το site', en: 'Visit site' },
    screenshots: [],
  },
  {
    id: 'web-online-menu',
    slug: 'online-menu',
    category: 'websites',
    name: 'Online Menu',
    enabled: true,
    description: { el: 'Ψηφιακό μενού καφετέριας με live ενημέρωση.', en: 'Digital café menu with live updates.' },
    body: {
      el: 'Ψηφιακό μενού για καφετέριες και εστιατόρια, με κατηγορίες προϊόντων και δυνατότητα άμεσης ενημέρωσης. Ιδανικό για προβολή μέσω QR code στο τραπέζι.',
      en: 'Digital menu for cafés and restaurants, with product categories and instant updates. Ideal for QR-code display on the table.',
    },
    features: { el: ['Κατηγορίες προϊόντων', 'Εύκολη ενημέρωση', 'Mobile-first', 'QR friendly'], en: ['Product categories', 'Easy updates', 'Mobile-first', 'QR friendly'] },
    tags: ['Web app', 'Firebase'],
    url: 'https://online-menu-de5ed.web.app/',
    linkLabel: { el: 'Δείτε το site', en: 'Visit site' },
    screenshots: [],
  },
  {
    id: 'web-automotolog',
    slug: 'automotolog-landing',
    category: 'websites',
    name: 'AutoMotoLog — Landing',
    enabled: true,
    description: { el: 'Σελίδα παρουσίασης Android εφαρμογής (EL/EN).', en: 'Android app landing page (EL/EN).' },
    body: {
      el: 'Landing page για την εφαρμογή AutoMotoLog, με διγλωσσικό περιεχόμενο (EL/EN), παρουσίαση χαρακτηριστικών, screenshots και σύνδεσμο στο Google Play.',
      en: 'Landing page for the AutoMotoLog app, with bilingual content (EL/EN), feature highlights, screenshots and a Google Play link.',
    },
    features: { el: ['EL / EN', 'Google Play σύνδεσμος', 'Παρουσίαση χαρακτηριστικών', 'SEO'], en: ['EL / EN', 'Google Play link', 'Feature highlights', 'SEO'] },
    tags: ['Landing', 'i18n'],
    url: 'https://automotolog.github.io/',
    linkLabel: { el: 'Δείτε το site', en: 'Visit site' },
    screenshots: [],
  },
  {
    id: 'web-eazyfix',
    slug: 'eazyfix',
    category: 'websites',
    name: 'EazyFix',
    enabled: true,
    description: { el: 'Η δική μας σελίδα: portfolio & πρότυπα.', en: 'This very site: portfolio & templates.' },
    body: {
      el: 'Η προσωπική σελίδα του EazyFix: portfolio με projects, live demos έτοιμων προτύπων ιστοσελίδων, δίγλωσσο περιεχόμενο και admin panel βασισμένο σε Cloudflare Workers και D1.',
      en: 'The EazyFix personal site: project portfolio, live demos of ready-made website templates, bilingual content and an admin panel powered by Cloudflare Workers and D1.',
    },
    features: { el: ['Portfolio & demos', 'Δίγλωσσο (EL/EN)', 'Admin panel', 'Cloudflare Workers + D1'], en: ['Portfolio & demos', 'Bilingual (EL/EN)', 'Admin panel', 'Cloudflare Workers + D1'] },
    tags: ['Astro', 'Cloudflare', 'D1'],
    url: '/',
    linkLabel: { el: 'Δείτε το site', en: 'Visit site' },
    screenshots: [],
  },
  /* ---------------- Android apps ---------------- */
  {
    id: 'app-automotolog',
    slug: 'automotolog',
    category: 'android-apps',
    name: 'AutoMotoLog',
    enabled: true,
    description: { el: 'Tracker συντήρησης οχήματος με υποστήριξη EV.', en: 'Vehicle maintenance tracker with EV support.' },
    body: {
      el: 'Εφαρμογή διαχείρισης συντήρησης οχήματος. Δείχνει με μια ματιά τι πλησιάζει σε αλλαγή (όχι μόνο λάδια), υπενθυμίσεις για ΚΤΕΟ, ασφάλεια και τέλη, αναλυτικό κόστος ανά εργασία και πλήρη υποστήριξη ηλεκτρικών οχημάτων με μετρικές kWh.',
      en: 'Vehicle maintenance app. It shows at a glance everything nearing the end of its service life (not just oil), reminders for MOT, insurance and registration, detailed cost per job and full EV support with kWh metrics.',
    },
    features: { el: ['Smart dashboard', 'Υπενθυμίσεις εγγράφων', 'Καταγραφή κόστους', 'Υποστήριξη EV'], en: ['Smart dashboard', 'Document reminders', 'Cost tracking', 'EV support'] },
    tags: ['Kotlin', 'Google Play'],
    url: 'https://play.google.com/store/apps/details?id=com.automotolog.app',
    linkLabel: { el: 'Google Play', en: 'Google Play' },
    screenshots: [],
  },
  {
    id: 'app-agendix',
    slug: 'agendix',
    category: 'android-apps',
    name: 'Agendix',
    enabled: true,
    description: { el: 'Έξυπνο all-in-one ημερολόγιο και business assistant: ραντεβού, πελάτες, εργασίες, οικονομικά, εργοδότες και μισθοδοσία σε μία εφαρμογή.', en: 'Smart all-in-one calendar and business assistant: appointments, clients, tasks, finances, employers and payroll in one app.' },
    body: {
      el: 'Το Agendix (SmartAgenda) είναι μια ολοκληρωμένη εφαρμογή οργάνωσης για επαγγελματίες και εργαζόμενους. Διαχειρίζεται ραντεβού, πελάτες, εργασίες και υπενθυμίσεις, με ημερολόγιο, χάρτη και βέλτιστη διαδρομή. Ο AI Assistant καταλαβαίνει φυσική γλώσσα σε Ελληνικά, Αγγλικά, Ρωσικά και Greeklish και δημιουργεί ραντεβού, πελάτες ή εργασίες με έλεγχο συγκρούσεων.\n\nΣτην έκδοση 1.5.0 προστέθηκαν: διαχείριση εργοδοτών και εργασιών με έσοδα και μισθοδοσία, εκτιμήσεις ελληνικών επιδομάτων (Δώρο Χριστουγέννων/Πάσχα, επίδομα άδειας), νέο finance dashboard με έξοδα, τζίρο, κέρδος και εκκρεμότητες, onboarding, καιρός, προσαρμογή αρχικής οθόνης, υπενθυμίσεις δραστηριοτήτων, εξαγωγή επαφών και βελτιωμένη αναζήτηση τοποθεσιών.\n\nΠεριλαμβάνει offline λειτουργία, backup/restore (Google Drive ή export JSON/CSV), προσαρμογή εμφάνισης και υποστήριξη Ελληνικών, Αγγλικών και Ρωσικών. Διανέμεται ως APK για Android 8.0+.',
      en: 'Agendix (SmartAgenda) is a complete organisation app for professionals and employees. It manages appointments, clients, tasks and reminders, with a calendar, map and best-route planning. The AI Assistant understands natural language in Greek, English, Russian and Greeklish and creates appointments, clients or tasks with conflict detection.\n\nVersion 1.5.0 adds employer and employment management with income and payroll, estimates for Greek benefits (Christmas/Easter bonus, leave allowance), a new finance dashboard with expenses, revenue, profit and pending amounts, onboarding, weather, home-screen customisation, activity reminders, contacts export and improved location search.\n\nIt includes offline operation, backup/restore (Google Drive or JSON/CSV export), appearance customisation and Greek, English and Russian support. It is distributed as an APK for Android 8.0+.',
    },
    features: { el: ['Ραντεβού, πελάτες & εργασίες', 'AI Assistant (EL/EN/RU/Greeklish)', 'Χάρτης & βέλτιστη διαδρομή', 'Έσοδα, έξοδα & κέρδος', 'Εργοδότες & μισθοδοσία', 'Εκτιμήσεις ελληνικών επιδομάτων', 'Υπενθυμίσεις & offline λειτουργία', 'Backup/export & 3 γλώσσες'], en: ['Appointments, clients & tasks', 'AI Assistant (EL/EN/RU/Greeklish)', 'Map & best-route planning', 'Revenue, expenses & profit', 'Employers & payroll', 'Greek benefit estimates', 'Reminders & offline use', 'Backup/export & 3 languages'] },
    tags: ['Kotlin', 'AI', 'v1.5'],
    downloadUrl: '/media/files/1797204394876-Agendix-1.5.0.apk',
    downloadName: 'Agendix-1.5.0.apk',
    downloadSize: 25490088,
    screenshots: ['/media/img/1791102337267-n0pm52.jpg'],
    coverImage: '/media/img/1791102337267-n0pm52.jpg',
  },
  {
    id: 'app-delivery-organizer',
    slug: 'delivery-organizer',
    category: 'android-apps',
    name: 'Delivery Organizer',
    enabled: true,
    description: { el: 'Διαχείριση παραγγελιών: Android app + Electron desktop.', en: 'Order management: Android app + Electron desktop.' },
    body: {
      el: 'Σύστημα διαχείρισης παραγγελιών με δύο μέρη: Android εφαρμογή για τον διανομέα με χάρτη και ειδοποιήσεις, και desktop εφαρμογή (Electron) για τον διαχειριστή. Η σύνδεση γίνεται μέσω Firebase (Firestore, Auth, Push Notifications), με ειδοποιήσεις και backup στο Google Drive.',
      en: 'Order management system with two parts: an Android app for the driver with map and notifications, and a desktop app (Electron) for the manager. They are connected through Firebase (Firestore, Auth, Push Notifications), with notifications and Google Drive backup.',
    },
    features: { el: ['Android app για διανομείς', 'Electron desktop για διαχείριση', 'Firebase (Firestore, Auth, Push)', 'Backup στο Google Drive'], en: ['Android app for drivers', 'Electron desktop for managers', 'Firebase (Firestore, Auth, Push)', 'Google Drive backup'] },
    tags: ['Kotlin', 'Electron', 'Firebase', 'Ημιτελές'],
    screenshots: [],
  },
  {
    id: 'app-retrocam',
    slug: 'retrocam-36',
    category: 'android-apps',
    name: 'RetroCam 36',
    enabled: true,
    description: { el: '“Slow photography”: 36 λήψεις ανά φιλμ, χωρίς preview.', en: '“Slow photography”: 36 exposures, no preview.' },
    body: {
      el: 'Εφαρμογή φωτογραφίας με φιλοσοφία “slow photography”: 36 λήψεις ανά φιλμ, χωρίς preview και με χειροκίνητες ρυθμίσεις, για μια πιο συνειδητή εμπειρία φωτογράφισης.',
      en: 'A photography app with a “slow photography” philosophy: 36 exposures per roll, no preview and manual settings, for a more mindful shooting experience.',
    },
    features: { el: ['36 λήψεις ανά φιλμ', 'Χωρίς preview', 'Χειροκίνητες ρυθμίσεις', 'Retro αίσθηση'], en: ['36 exposures per roll', 'No preview', 'Manual controls', 'Retro feel'] },
    tags: ['Kotlin', 'Camera'],
    screenshots: [],
  },
  {
    id: 'app-deepnotes',
    slug: 'deepnotes',
    category: 'android-apps',
    name: 'DeepNotes',
    enabled: true,
    description: { el: 'Έξυπνο notepad που οργανώνει τις σημειώσεις σου.', en: 'Smart notepad that organizes your notes.' },
    body: {
      el: 'Έξυπνο notepad για πολυάσχολους γονείς: πληκτρολογείς ελεύθερα κείμενο και το DeepNotes το μετατρέπει σε οργανωμένες λίστες, θυμάται πράγματα για τη ζωή σου και προτείνει χρήσιμες ιδέες.',
      en: 'A smart notepad for busy parents: type anything and DeepNotes turns it into organized lists, remembers facts about your life and suggests useful ideas.',
    },
    features: { el: ['Οργάνωση σε λίστες', 'Απομνημόνευση πληροφοριών', 'Έξυπνες προτάσεις', 'Απλό UI'], en: ['List organization', 'Remembers facts', 'Smart suggestions', 'Simple UI'] },
    tags: ['Kotlin', 'AI'],
    screenshots: [],
  },

  /* ---------------- Android games ---------------- */
  {
    id: 'game-chromafall',
    slug: 'chromafall',
    category: 'android-games',
    name: 'ChromaFall',
    enabled: true,
    description: { el: 'Πολύχρωμο puzzle πτώσης blocks με combos.', en: 'Colorful falling-block puzzle with combos.' },
    body: {
      el: 'Πολύχρωμο puzzle πτώσης blocks για Android. Συνδύασε χρώματα, καθάρισε γραμμές και δημιούργησε chains για μεγάλα σκορ.',
      en: 'A colorful falling-block puzzle for Android. Match colors, clear lines and chain cascades for massive scores.',
    },
    features: { el: ['Chains & combos', 'Πολύχρωμα γραφικά', 'Άπειρο gameplay'], en: ['Chains & combos', 'Colorful graphics', 'Endless gameplay'] },
    tags: ['Puzzle', 'Android'],
    screenshots: [],
  },
  {
    id: 'game-vector-buster',
    slug: 'vector-buster',
    category: 'android-games',
    name: 'Vector Buster',
    enabled: true,
    description: { el: 'Idle neon tower-defense, 100% code-generated.', en: 'Idle neon tower-defense, fully code-generated.' },
    body: {
      el: 'Πλήρες idle neon tower-defense για Android, γραμμένο σε Kotlin, με γραφικά που δημιουργούνται 100% από κώδικα.',
      en: 'A complete idle neon tower-defense for Android, written in Kotlin, with graphics generated 100% from code.',
    },
    features: { el: ['Idle progression', 'Neon αισθητική', '100% code graphics'], en: ['Idle progression', 'Neon style', '100% code graphics'] },
    tags: ['Tower defense', 'Android'],
    screenshots: [],
  },
  {
    id: 'game-atelioto',
    slug: 'atelioto',
    category: 'android-games',
    name: 'Atelioto',
    enabled: true,
    description: { el: 'Endless roguelike dungeon crawler.', en: 'Endless roguelike dungeon crawler.' },
    body: {
      el: 'Endless, procedural 2D dungeon-crawler / roguelike για Android, φτιαγμένο σε Kotlin με Canvas + SurfaceView. Κάθε πίστα είναι διαφορετική.',
      en: 'An endless, procedurally generated 2D dungeon-crawler / roguelike for Android, built in Kotlin with Canvas + SurfaceView. Every run is different.',
    },
    features: { el: ['Procedural levels', 'Endless gameplay', 'Canvas rendering'], en: ['Procedural levels', 'Endless gameplay', 'Canvas rendering'] },
    tags: ['Roguelike', 'Android'],
    screenshots: [],
  },
  {
    id: 'game-moba-master',
    slug: 'moba-master',
    category: 'android-games',
    name: 'MOBA Master',
    enabled: true,
    description: { el: 'Top-down idle MOBA manager για Android.', en: 'Top-down idle MOBA manager for Android.' },
    body: {
      el: '2D top-down idle MOBA manager: διαχειρίσου ήρωες και ομάδες, με auto-battles και progression ακόμα και όταν δεν παίζεις.',
      en: 'A 2D top-down idle MOBA manager: manage heroes and teams, with auto-battles and progression even while you are away.',
    },
    features: { el: ['Idle auto-battles', 'Διαχείριση ομάδας', 'Progression'], en: ['Idle auto-battles', 'Team management', 'Progression'] },
    tags: ['Idle', 'Android'],
    screenshots: [],
  },
  {
    id: 'game-god-of-nose',
    slug: 'god-of-nose',
    category: 'android-games',
    name: 'God of Nose: Sneeze and Thunder',
    enabled: true,
    description: { el: '2D action παιχνίδι με Jetpack Compose.', en: '2D action game with Jetpack Compose.' },
    body: {
      el: '2D action παιχνίδι για Android, φτιαγμένο με Kotlin και Jetpack Compose, με χιουμοριστικό χαρακτήρα και γρήγορη δράση.',
      en: 'A 2D action game for Android, built with Kotlin and Jetpack Compose, with a humorous character and fast action.',
    },
    features: { el: ['Jetpack Compose', 'Γρήγορη δράση', 'Χιουμοριστικό στυλ'], en: ['Jetpack Compose', 'Fast action', 'Humorous style'] },
    tags: ['Action', 'Android'],
    screenshots: [],
  },
  {
    id: 'game-nemesis-strike',
    slug: 'nemesis-strike',
    category: 'android-games',
    name: 'Nemesis Strike',
    enabled: true,
    description: { el: 'Action παιχνίδι για Android.', en: 'Action game for Android.' },
    body: {
      el: 'Action παιχνίδι για Android με έντονη δράση και εχθρούς που ανεβάζουν συνεχώς τον βαθμό δυσκολίας.',
      en: 'An action game for Android with intense combat and enemies that keep raising the challenge.',
    },
    features: { el: ['Action gameplay', 'Αυξανόμενη δυσκολία'], en: ['Action gameplay', 'Rising difficulty'] },
    tags: ['Action', 'Android'],
    screenshots: [],
  },
  {
    id: 'game-tilted-defence',
    slug: 'tilted-defence',
    category: 'android-games',
    name: 'Tilted Defence',
    enabled: true,
    description: { el: 'Tower defense παιχνίδι για Android.', en: 'Tower defense game for Android.' },
    body: {
      el: 'Tower defense παιχνίδι για Android: στήσε άμυνες, αναβάθμισε πύργους και σταμάτα τα κύματα των εχθρών.',
      en: 'A tower defense game for Android: set up defenses, upgrade towers and stop the enemy waves.',
    },
    features: { el: ['Tower upgrades', 'Κύματα εχθρών', 'Στρατηγική'], en: ['Tower upgrades', 'Enemy waves', 'Strategy'] },
    tags: ['Tower defense', 'Android'],
    screenshots: [],
  },
  {
    id: 'game-oteemou',
    slug: 'o-tee-mou',
    category: 'android-games',
    name: 'O tee mou',
    enabled: true,
    description: { el: 'AI παιχνίδι αγορών με αποτελέσματα από AI μοντέλα.', en: 'AI shopping game with AI-generated results.' },
    body: {
      el: 'Διαδραστικό AI παιχνίδι αγορών: ψάχνεις «απίθανα» προϊόντα και ο αλγόριθμος (μέσω AI providers όπως DeepSeek, OpenRouter, Gemini) δημιουργεί τα αποτελέσματα. Ο χρήστης βάζει το δικό του API key, το οποίο αποθηκεύεται μόνο τοπικά στον browser.',
      en: 'An interactive AI shopping game: search for “incredible” products and the algorithm (via AI providers such as DeepSeek, OpenRouter, Gemini) generates the results. The user supplies their own API key, stored only locally in the browser.',
    },
    features: { el: ['AI-generated προϊόντα', 'Multi-provider AI', 'Τοπικό API key'], en: ['AI-generated products', 'Multi-provider AI', 'Local API key'] },
    tags: ['Web game', 'AI'],
    url: 'https://chook-games.github.io/oteemou/',
    linkLabel: { el: 'Παίξτε', en: 'Play' },
    screenshots: [],
  },
  {
    id: 'game-lingo-greek',
    slug: 'lingo-greek',
    category: 'web-games',
    name: 'Lingo Greek',
    enabled: true,
    description: { el: 'Παιχνίδι λέξεων στα ελληνικά, single & multiplayer.', en: 'Greek word game, single & multiplayer.' },
    body: {
      el: 'Διαδικτυακό παιχνίδι λέξεων στα ελληνικά, με λέξεις 4, 5 και 6 γραμμάτων, χρονόμετρο, single player και multiplayer λειτουργία.',
      en: 'A Greek word game for the web, with 4, 5 and 6-letter words, timer, single player and multiplayer modes.',
    },
    features: { el: ['Λέξεις 4–6 γραμμάτων', 'Χρονόμετρο', 'Multiplayer'], en: ['4–6 letter words', 'Timer', 'Multiplayer'] },
    tags: ['Web game', 'Puzzle'],
    url: 'https://chook-games.github.io/lingo-greek/',
    linkLabel: { el: 'Παίξτε', en: 'Play' },
    screenshots: [],
  },
  {
    id: 'game-xaos-rpg',
    slug: 'xaos-rpg',
    category: 'android-games',
    name: 'Χάος RPG',
    enabled: true,
    description: { el: 'RPG εμπνευσμένο από το Torn City (Vue 3 + Pinia).', en: 'RPG inspired by Torn City (Vue 3 + Pinia).' },
    body: {
      el: 'Χάος — RPG εμπνευσμένο από το Torn City, με οικονομία, αποστολές και progression. Φτιαγμένο σε Vue 3 + Pinia.',
      en: 'Xaos — an RPG inspired by Torn City, with economy, missions and progression. Built with Vue 3 + Pinia.',
    },
    features: { el: ['Οικονομία & αποστολές', 'Progression', 'Vue 3 + Pinia'], en: ['Economy & missions', 'Progression', 'Vue 3 + Pinia'] },
    tags: ['Web game', 'RPG'],
    url: 'https://xaos-rpg.github.io/live/',
    linkLabel: { el: 'Παίξτε', en: 'Play' },
    screenshots: [],
  },
  {
    id: 'game-chook',
    slug: 'chook-games',
    category: 'android-games',
    name: 'Chook Games — Συλλογή',
    enabled: true,
    description: { el: 'Σειρά web παιχνιδιών: Empire Forge, Die Trying, Change Spotter.', en: 'A series of web games: Empire Forge, Die Trying, Change Spotter.' },
    body: {
      el: 'Το στούντιο Chook Games περιλαμβάνει μια σειρά από web παιχνίδια, όπως Empire Forge, Die Trying και Change Spotter.',
      en: 'The Chook Games studio includes a series of web games such as Empire Forge, Die Trying and Change Spotter.',
    },
    features: { el: ['Πολλαπλά παιχνίδια', 'Web-based', 'Custom γραφικά'], en: ['Multiple games', 'Web-based', 'Custom graphics'] },
    tags: ['Web games'],
    url: 'https://github.com/chook-games?tab=repositories',
    linkLabel: { el: 'Όλα τα παιχνίδια', en: 'All games' },
    screenshots: [],
  },

  /* ---------------- Windows & Python ---------------- */
  {
    id: 'win-smart-backup',
    slug: 'smart-backup',
    category: 'windows-apps',
    name: 'Smart Backup',
    enabled: true,
    description: { el: 'Νέα, απλή εφαρμογή backup για Windows: αντιγραφή φακέλων από/προς USB με μεγάλα κουμπιά και καθαρή ένδειξη.', en: 'A new, simple Windows backup app: copy folders to/from USB with large buttons and clear status.' },
    body: {
      el: 'Το Smart Backup 1.2.2 έχει νέα εμφάνιση με μεγάλα κουμπιά και καθαρή ένδειξη κατάστασης, σχεδιασμένη για εύκολη χρήση. Αντιγράφει φακέλους από τον υπολογιστή στο USB και από το USB στον υπολογιστή, με επιλογή πολλών φακέλων, αντιγραφή με ή χωρίς τον γονικό φάκελο και ρυθμίσεις για ένα ή δύο κουμπιά.\n\nΗ αντιγραφή γίνεται με πρόοδο, εκτίμηση χρόνου, ακύρωση και λεπτομερές log. Παραλείπει αρχεία που υπάρχουν ήδη (μέγεθος + ημερομηνία), αγνοεί προσωρινά/συστημικά αρχεία και χειρίζεται με ασφάλεια αποσύνδεση USB ή γεμάτο δίσκο. Δεν διαγράφει ποτέ αρχεία. Στην 1.2.2 το παράθυρο επιβεβαίωσης μεγάλωσε και η λίστα φακέλων έχει scroll, ώστε τα κουμπιά να μένουν πάντα ορατά. Διανέμεται ως φορητό EXE για Windows, χωρίς εγκατάσταση.',
      en: 'Smart Backup 1.2.2 has a new look with large buttons and clear status, designed for easy use. It copies folders from PC to USB and from USB to PC, with multiple source folders, copying with or without the parent folder, and a setting for one or two action buttons.\n\nCopying shows progress, remaining time, cancel and a detailed log. It skips files that already exist (size + date), ignores temporary/system files, and safely handles USB disconnects or a full disk. It never deletes files. In 1.2.2 the confirmation window is larger and the folder list scrolls, so the buttons stay visible. It ships as a portable Windows EXE with no installation required.',
    },
    features: { el: ['Νέα απλή εμφάνιση', 'Αντιγραφή PC ↔ USB', 'Πολλαπλοί φάκελοι', 'Με ή χωρίς γονικό φάκελο', 'Έξυπνη παράλειψη & πρόοδος', 'Scrollable επιβεβαίωση', 'Φορητό EXE χωρίς εγκατάσταση'], en: ['New simple interface', 'PC ↔ USB copying', 'Multiple folders', 'With or without parent folder', 'Smart skip & progress', 'Scrollable confirmation', 'Portable EXE, no installation'] },
    tags: ['Backup', 'Windows', 'v1.2.2'],
    url: 'https://github.com/eazyfixgr/smart-backup',
    linkLabel: { el: 'GitHub', en: 'GitHub' },
    downloadUrl: 'https://github.com/eazyfixgr/smart-backup/releases/download/v1.2.2/SmartBackup-1.2.2-windows.exe',
    downloadName: 'SmartBackup-1.2.2-windows.exe',
    downloadSize: 12602596,
    screenshots: ['/project-shots/smart-backup.jpg'],
    coverImage: '/project-shots/smart-backup.jpg',
  },
  {
    id: 'win-slideshow',
    slug: 'slideshow-video-generator',
    category: 'windows-apps',
    name: 'Slideshow Video Generator',
    enabled: true,
    description: { el: 'Δημιουργία βίντεο slideshow με timeline, audio editor με waveform, Talk to AI, AI Director και draft preview.', en: 'Create slideshow videos with a timeline, waveform audio editor, Talk to AI, AI Director and draft preview.' },
    body: {
      el: 'Το Slideshow Video Creator Pro μετατρέπει εικόνες, βίντεο και μουσική σε έτοιμο βίντεο. Η έκδοση 4.7 φέρνει αναζήτηση σε όλα τα projects, νέο audio editor με Play/Pause, γραμμή θέσης, fade in/out, ένταση σε dB και waveform, πιο απλό video editor με επιλογή περιοχής και crop/rotate/reset, draft preview στο 1/4 της ανάλυσης για ομαλή αναπαραγωγή και παράθυρο σφάλματος με πλήρες traceback και αντιγραφή.\n\nΠεριλαμβάνει επίσης διορθώσεις στο κόψιμο βίντεο, ταχύτερο preview με persistent frame reader και κρυφή κονσόλα εκκίνησης. Η λήψη είναι φορητό ZIP για Windows, χωρίς Python. Αποσυμπιέστε το σε φάκελο όπου έχετε δικαίωμα εγγραφής και εκτελέστε το SlideshowVideoCreator.exe, κρατώντας τον φάκελο _internal δίπλα του. Οι ενημερώσεις γίνονται μέσα από την εφαρμογή (Settings → Ενημερώσεις).',
      en: 'Slideshow Video Creator Pro turns images, video and music into a finished video. Version 4.7 adds search across all projects, a new audio editor with Play/Pause, position bar, fade in/out, dB volume and waveform, a simpler video editor with region selection and crop/rotate/reset, a quarter-size draft preview for smoother playback, and an error window with the full traceback and copy button.\n\nIt also fixes video cutting, speeds up preview with a persistent frame reader and hides the startup console. The download is a portable Windows ZIP with no Python required. Extract it to a folder you can write to and run SlideshowVideoCreator.exe, keeping the _internal folder next to it. Updates are handled inside the app (Settings → Updates).',
    },
    features: { el: ['Αναζήτηση σε όλα τα projects', 'Νέος audio editor με waveform', 'Απλοποιημένος video editor', 'Draft preview 1/4', 'Talk to AI & AI Director', 'Portable Windows ZIP με FFmpeg'], en: ['Search across all projects', 'New waveform audio editor', 'Simplified video editor', 'Quarter-size draft preview', 'Talk to AI & AI Director', 'Portable Windows ZIP with FFmpeg'] },
    tags: ['Video', 'AI', 'Windows', 'v4.7'],
    url: 'https://github.com/eazyfixgr/slideshow-video-generator',
    linkLabel: { el: 'GitHub', en: 'GitHub' },
    downloadUrl: 'https://github.com/eazyfixgr/slideshow-video-generator/releases/download/v4.7.0/SlideshowVideoCreator_v4.7.0_windows.zip',
    downloadName: 'SlideshowVideoCreator_v4.7.0_windows.zip',
    downloadSize: 256895351,
    screenshots: [],
  },
  {
    id: 'win-universal-downloader',
    slug: 'universal-downloader',
    category: 'windows-apps',
    name: 'Universal Downloader',
    enabled: true,
    description: { el: 'Κατέβασε βίντεο και ήχο από χιλιάδες sites με ένα απλό, φορητό EXE.', en: 'Download video and audio from thousands of sites with a simple, portable EXE.' },
    body: { el: 'Το Universal Downloader είναι ένα απλό γραφικό περιβάλλον για το yt-dlp. Βάζεις ένα ή πολλά links, διαλέγεις φάκελο και ξεκινάς μαζική λήψη. Υποστηρίζει χιλιάδες sites, δείχνει ζωντανή πρόοδο ανά αρχείο, επιτρέπει ακύρωση και κρατά λεπτομερές log. Το EXE περιλαμβάνει ενσωματωμένο το yt-dlp, οπότε δεν χρειάζεται Python ή εγκατάσταση.', en: 'Universal Downloader is a simple GUI for yt-dlp. Paste one or many links, choose a folder and start a batch download. It supports thousands of sites, shows live progress per file, allows cancelling and keeps a detailed log. The EXE includes yt-dlp, so no Python or installation is required.' },
    features: { el: ['Μαζική λήψη πολλών links', 'Χιλιάδες sites μέσω yt-dlp', 'Επιλογή φακέλου λήψης', 'Πρόοδος, ακύρωση & log', 'Bundled yt-dlp', 'Portable EXE χωρίς εγκατάσταση'], en: ['Batch download multiple links', 'Thousands of sites via yt-dlp', 'Choose download folder', 'Progress, cancel & log', 'Bundled yt-dlp', 'Portable EXE, no installation'] },
    tags: ['Downloader', 'Windows', 'v1.0'],
    url: 'https://github.com/eazyfixgr/universal-downloader',
    linkLabel: { el: 'GitHub', en: 'GitHub' },
    downloadUrl: 'https://github.com/eazyfixgr/universal-downloader/releases/download/v1.0.0/UniversalDownloader-1.0.0-windows.exe',
    downloadName: 'UniversalDownloader-1.0.0-windows.exe',
    downloadSize: 35828879,
    screenshots: ['/project-shots/universal-downloader.jpg'],
    coverImage: '/project-shots/universal-downloader.jpg',
  },
  {
    id: 'win-pdf-tools',
    slug: 'pdf-tools',
    category: 'windows-apps',
    name: 'PDF Tools Desktop',
    enabled: true,
    description: { el: 'Desktop εργαλείο PDF για συμπίεση, επεξεργασία σελίδων και μετατροπή εικόνων σε PDF.', en: 'Desktop PDF tool to compress, edit pages and convert images to PDF.' },
    body: { el: 'Το PDF Tools Desktop συγκεντρώνει τα βασικά εργαλεία PDF σε μία φορητή εφαρμογή Windows: συμπίεση, επεξεργασία σελίδων και μετατροπή εικόνων σε PDF, με απλή χρήση και τοπική επεξεργασία.', en: 'PDF Tools Desktop brings the essential PDF tools into a portable Windows app: compression, page editing and image-to-PDF conversion, with simple use and local processing.' },
    features: { el: ['Συμπίεση PDF', 'Επεξεργασία σελίδων', 'Εικόνες → PDF', 'Portable Windows EXE'], en: ['PDF compression', 'Page editing', 'Images → PDF', 'Portable Windows EXE'] },
    tags: ['PDF', 'Windows', 'v2.0'],
    url: 'https://github.com/eazyfixgr/pdf-tools-desktop',
    linkLabel: { el: 'GitHub', en: 'GitHub' },
    downloadUrl: 'https://github.com/eazyfixgr/pdf-tools-desktop/releases/download/v2.0.0/PDFTools-2.0.0-windows.exe',
    downloadName: 'PDFTools-2.0.0-windows.exe',
    downloadSize: 48533639,
    screenshots: ['/project-shots/pdf-tools.jpg'],
    coverImage: '/project-shots/pdf-tools.jpg',
  },
  {
    id: 'win-image-tools',
    slug: 'image-tools',
    category: 'windows-apps',
    name: 'Image Tools Desktop',
    enabled: true,
    description: { el: 'Desktop εργαλείο επεξεργασίας εικόνων: αλλαγή μεγέθους, μετατροπή μορφής και μαζική επεξεργασία.', en: 'Desktop image tool: resize, convert formats and batch processing.' },
    body: { el: 'Το Image Tools Desktop προσφέρει γρήγορη επεξεργασία εικόνων σε Windows: αλλαγή μεγέθους, μετατροπή μορφής και μαζική επεξεργασία, με καθαρή και απλή εφαρμογή.', en: 'Image Tools Desktop offers fast image editing on Windows: resize, format conversion and batch processing in a clean, simple app.' },
    features: { el: ['Αλλαγή μεγέθους', 'Μετατροπή μορφής', 'Μαζική επεξεργασία', 'Portable Windows EXE'], en: ['Resize', 'Format conversion', 'Batch processing', 'Portable Windows EXE'] },
    tags: ['Images', 'Windows', 'v2.0'],
    url: 'https://github.com/eazyfixgr/image-tools-desktop',
    linkLabel: { el: 'GitHub', en: 'GitHub' },
    downloadUrl: 'https://github.com/eazyfixgr/image-tools-desktop/releases/download/v2.0.0/ImageTools-2.0.0-windows.exe',
    downloadName: 'ImageTools-2.0.0-windows.exe',
    downloadSize: 20712989,
    screenshots: ['/project-shots/image-tools.jpg'],
    coverImage: '/project-shots/image-tools.jpg',
  },
  {
    id: 'win-ai-comedy-studio',
    slug: 'ai-comedy-studio',
    category: 'windows-apps',
    name: 'AI Comedy Studio',
    enabled: true,
    description: { el: 'Desktop εφαρμογή για παραγωγή κωμικών επεισοδίων από AI εικόνες, με χαρακτήρες, τοποθεσίες και έλεγχο συνέπειας.', en: 'Desktop app for producing comedy episodes from AI images, with characters, locations and consistency control.' },
    body: { el: 'Το AI Comedy Studio οργανώνει σειρές, χαρακτήρες, τοποθεσίες και αντικείμενα, και δημιουργεί/επεξεργάζεται εικόνες μέσω OpenAI ή Gemini και φωνή μέσω ElevenLabs, με offline Mock providers. Περιλαμβάνει Image Studio, references, version history, consistency engine, job queue και τοπική βάση SQLite. Η έκδοση 0.3.0 διατίθεται ως portable EXE για Windows, χωρίς εγκατάσταση Python. Οι λειτουργίες AI Director, Voice Studio, Video Editor και Export βρίσκονται σε ενεργή ανάπτυξη.', en: 'AI Comedy Studio organises series, characters, locations and props, and generates/edits images through OpenAI or Gemini and voice through ElevenLabs, with offline Mock providers. It includes Image Studio, references, version history, a consistency engine, a job queue and a local SQLite database. Version 0.3.0 ships as a portable Windows EXE with no Python installation. AI Director, Voice Studio, Video Editor and Export are under active development.' },
    features: { el: ['Series & Character Studio', 'Image Studio', 'Consistency engine', 'OpenAI / Gemini / ElevenLabs', 'Offline Mock providers', 'Portable Windows EXE', 'Τοπική SQLite βάση'], en: ['Series & Character Studio', 'Image Studio', 'Consistency engine', 'OpenAI / Gemini / ElevenLabs', 'Offline Mock providers', 'Portable Windows EXE', 'Local SQLite database'] },
    tags: ['AI', 'Video', 'Windows', 'v0.3'],
    url: 'https://github.com/eazyfixgr/ai-comedy-studio',
    linkLabel: { el: 'GitHub', en: 'GitHub' },
    downloadUrl: 'https://github.com/eazyfixgr/ai-comedy-studio/releases/download/v0.3.0/AIComedyStudio-0.3.0-windows.exe',
    downloadName: 'AIComedyStudio-0.3.0-windows.exe',
    downloadSize: 69079637,
    screenshots: ['/project-shots/ai-comedy-studio.jpg'],
    coverImage: '/project-shots/ai-comedy-studio.jpg',
  },
  {
    id: 'win-greenscreen',
    slug: 'greenscreen-photo-remover',
    category: 'windows-apps',
    name: 'Greenscreen Photo Remover',
    enabled: true,
    description: { el: 'Αφαίρεση φόντου / greenscreen από φωτογραφίες.', en: 'Remove greenscreen / background from photos.' },
    body: { el: 'Εργαλείο αφαίρεσης φόντου και greenscreen από φωτογραφίες, για καθαρές εικόνες χωρίς κόπο.', en: 'A tool that removes the background and greenscreen from photos for clean images with no effort.' },
    features: { el: ['Αφαίρεση φόντου', 'Αυτόματο & manual', 'Καθαρό αποτέλεσμα'], en: ['Background removal', 'Auto & manual', 'Clean result'] },
    tags: ['AI', 'Images'],
    url: 'https://github.com/eazyfixgr/greenscreen-photo-remover',
    linkLabel: { el: 'GitHub', en: 'GitHub' },
    screenshots: [],
  },
  {
    id: 'win-transcriber',
    slug: 'transcriber',
    category: 'windows-apps',
    name: 'Transcriber',
    enabled: true,
    description: { el: 'Μετατροπή ομιλίας σε κείμενο.', en: 'Speech to text transcription.' },
    body: { el: 'Εργαλείο μετατροπής ομιλίας σε κείμενο, για γρήγορη απομαγνητοφώνηση.', en: 'A speech-to-text tool for fast transcription.' },
    features: { el: ['Ομιλία → κείμενο', 'Υποστήριξη αρχείων', 'Γρήγορο'], en: ['Speech → text', 'File support', 'Fast'] },
    tags: ['AI', 'Audio'],
    url: 'https://github.com/eazyfixgr/transcriber',
    linkLabel: { el: 'GitHub', en: 'GitHub' },
    screenshots: [],
  },
  {
    id: 'win-inventory',
    slug: 'inventory-helper',
    category: 'windows-apps',
    name: 'Inventory Helper',
    enabled: true,
    description: { el: 'Εργαλείο διαχείρισης αποθέματος.', en: 'Inventory management tool.' },
    body: { el: 'Εργαλείο διαχείρισης αποθέματος για μικρές επιχειρήσεις, με εισαγωγή προϊόντων και ελέγχους.', en: 'An inventory management tool for small businesses, with product entry and stock checks.' },
    features: { el: ['Προϊόντα & ποσότητες', 'Αναζήτηση', 'Αναφορές'], en: ['Products & quantities', 'Search', 'Reports'] },
    tags: ['Business'],
    url: 'https://github.com/eazyfixgr/Inventory-helper',
    linkLabel: { el: 'GitHub', en: 'GitHub' },
    screenshots: [],
  },
];

export { empty as emptyText };
