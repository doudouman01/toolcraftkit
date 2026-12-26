import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Πλήρης Οδηγός Βελτιστοποίησης Εικόνων για το Web (2026)",
  description: "Μάθετε πώς να βελτιστοποιήσετε εικόνες για ταχύτερα websites. Συμπίεση, αλλαγή μεγέθους και μετατροπή με δωρεάν εργαλεία.",
};

export default function Page() {
  const s = {
    page: { maxWidth: 720, margin: "0 auto", padding: "32px 20px 60px" } as const,
    h1: { fontSize: 26, fontWeight: 700, color: "#1C1917", marginBottom: 8, lineHeight: 1.3 } as const,
    meta: { fontSize: 13, color: "#A8A29E", marginBottom: 28 } as const,
    h2: { fontSize: 19, fontWeight: 600, color: "#1C1917", marginTop: 32, marginBottom: 10 } as const,
    p: { fontSize: 15, color: "#44403C", lineHeight: 1.8, marginBottom: 14 } as const,
    cta: { display: "inline-block", background: "#0D9488", color: "#fff", borderRadius: 8, padding: "12px 24px", fontSize: 15, fontWeight: 600, textDecoration: "none", marginTop: 8, marginBottom: 8 } as const,
  };

  return (
    <>
      <Header />
      <main style={s.page}>
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Πίσω στο Blog</Link>
        <h1 style={s.h1}>Πλήρης Οδηγός Βελτιστοποίησης Εικόνων για το Web (2026)</h1>
        <p style={s.meta}>Δεκέμβριος 2026 · 7 λεπτά ανάγνωση</p>

        <p style={s.p}>Οι εικόνες αποτελούν πάνω από το 50% του συνολικού βάρους μιας μέσης ιστοσελίδας. Οι μη βελτιστοποιημένες εικόνες είναι ο νούμερο ένα λόγος που τα websites φορτώνουν αργά, κατατάσσονται χαμηλότερα στο Google και χάνουν επισκέπτες λόγω bounce rate. Η λύση είναι απλή: συμπίεσε, αλλαξε μέγεθος και μετέτρεψε τις εικόνες σου πριν τις ανεβάσεις. Αυτός ο οδηγός σε καθοδηγεί σε όλη τη διαδικασία με δωρεάν εργαλεία — χωρίς Photoshop.</p>

        <h2 style={s.h2}>Γιατί Η Βελτιστοποίηση Εικόνων Είναι Σημαντική</h2>
        <p style={s.p}>Η Google χρησιμοποιεί τα Core Web Vitals ως παράγοντα κατάταξης, και το Largest Contentful Paint (LCP) — ο χρόνος που χρειάζεται για να φορτώσει το μεγαλύτερο ορατό στοιχείο (συνήθως μια εικόνα) — επηρεάζει άμεσα τη θέση σου στην αναζήτηση. Μια σελίδα που φορτώνει σε 2,5 δευτερόλεπτα ή λιγότερο παίρνει βαθμολογία &quot;Good&quot; στο LCP. Πάνω από 4 δευτερόλεπτα, τιμωρείσαι. Η βελτιστοποίηση εικόνων είναι ο ταχύτερος τρόπος βελτίωσης χωρίς να αγγίξεις κώδικα.</p>
        <p style={s.p}>Πέρα από το SEO, κάθε δευτερόλεπτο χρόνου φόρτωσης σου κοστίζει χρήματα. Έρευνες δείχνουν ότι μια καθυστέρηση 1 δευτερολέπτου μειώνει τις μετατροπές κατά 7%. Για ένα ηλεκτρονικό κατάστημα στην Ελλάδα που κάνει 10.000€ τον μήνα, αυτά είναι 700€ χαμένα έσοδα μόνο από αργές εικόνες.</p>

        <h2 style={s.h2}>Βήμα 1: Συμπιέστε τις Εικόνες</h2>
        <p style={s.p}>Η συμπίεση μειώνει το μέγεθος αρχείου χωρίς να αλλάζει ορατά την ποιότητα. Ο <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> χρησιμοποιεί έξυπνους αλγορίθμους για να αφαιρέσει περιττά metadata και να μειώσει τα δεδομένα χρώματος διατηρώντας την εικόνα ίδια στο ανθρώπινο μάτι. Οι περισσότερες φωτογραφίες μπορούν να συμπιεστούν κατά 60-80% χωρίς αισθητή απώλεια ποιότητας. Η batch επεξεργασία σας επιτρέπει να συμπιέσετε ολόκληρους φακέλους ταυτόχρονα.</p>

        <h2 style={s.h2}>Βήμα 2: Αλλαγή Μεγέθους στις Σωστές Διαστάσεις</h2>
        <p style={s.p}>Το ανέβασμα φωτογραφίας 4000×3000 pixel για μια περιοχή εμφάνισης 800×600 σπαταλά bandwidth σε pixels που ο χρήστης δεν βλέπει ποτέ. Ο <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> κλιμακώνει τις εικόνες σε ακριβείς διαστάσεις διατηρώντας την αναλογία. Για εικόνες blog, 1200px πλάτος είναι ένα καλό μέγιστο. Για thumbnails, 400×400px καλύπτει τις περισσότερες ανάγκες.</p>

        <h2 style={s.h2}>Βήμα 3: Επιλέξτε τη Σωστή Μορφή</h2>
        <p style={s.p}>JPEG είναι ιδανικό για φωτογραφίες — χειρίζεται καλά gradients και πολύπλοκα χρώματα σε μικρά μεγέθη αρχείων. PNG είναι ιδανικό για γραφικά με διαφάνεια — λογότυπα, εικονίδια και screenshots. Το WebP προσφέρει 25-30% μικρότερα αρχεία από JPEG και PNG με παρόμοια ποιότητα, και υποστηρίζεται από όλα τα σύγχρονα προγράμματα περιήγησης. Χρησιμοποιήστε τον <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Image Format Converter</Link> για εναλλαγή μεταξύ μορφών χωρίς απώλεια ποιότητας. Για τα περισσότερα ελληνικά websites το 2026, το WebP είναι η βέλτιστη προεπιλογή.</p>

        <h2 style={s.h2}>Βήμα 4: Ειδικές Περιπτώσεις</h2>
        <p style={s.p}>Οι φωτογραφίες iPhone σε μορφή HEIC χρειάζονται μετατροπή πριν τη χρήση στο web — ο <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC to JPG Converter</Link> το χειρίζεται με ένα κλικ. Τα αρχεία SVG για εικονίδια και λογότυπα πρέπει να μετατραπούν σε PNG για καθολική συμβατότητα χρησιμοποιώντας τον <Link href="/tools/svg-to-png" style={{ color: "#0D9488" }}>SVG to PNG Converter</Link> με κλιμάκωση 2x ή 4x για retina displays. Για εικόνες με αποσπαστικά φόντα, ο <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> δημιουργεί καθαρές, διαφανείς εικόνες προϊόντων.</p>

        <h2 style={s.h2}>Λίστα Ελέγχου Βελτιστοποίησης</h2>
        <p style={s.p}>Πριν ανεβάσετε οποιαδήποτε εικόνα, ελέγξτε: Είναι συμπιεσμένη; Έχει το σωστό μέγεθος (όχι μεγαλύτερο); Είναι στη βέλτιστη μορφή (WebP για φωτογραφίες, PNG για διαφάνεια, SVG για εικονίδια); Έχει περιγραφικό όνομα αρχείου (όχι IMG_4523.jpg αλλά galazia-athlitika-papoutsia.webp); Έχει alt text για προσβασιμότητα και SEO; Αν ναι σε όλα, η εικόνα είναι έτοιμη.</p>

        <h2 style={s.h2}>Ροή Εργασίας Μαζικής Βελτιστοποίησης</h2>
        <p style={s.p}>Για μεγάλα websites με εκατοντάδες εικόνες, η πιο γρήγορη ροή: συγκεντρώστε όλες τις εικόνες σε ένα φάκελο, batch συμπίεση με τον <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link>, batch αλλαγή μεγέθους με τον <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link>, μετατροπή σε WebP όπου χρειάζεται, μετονομασία αρχείων με λέξεις-κλειδιά, και ανέβασμα. Η όλη διαδικασία για 50 εικόνες παίρνει λιγότερο από 10 λεπτά.</p>

        <Link href="/tools/image-compressor" style={s.cta}>Συμπιέστε τις Εικόνες Δωρεάν →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
