import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Οδηγός PDF: Συνένωση, Διαχωρισμός, Μετατροπή και Συμπίεση",
  description: "Μάθετε να συνενώνετε, διαχωρίζετε, συμπιέζετε και μετατρέπετε PDF — δωρεάν, στο πρόγραμμα περιήγησής σας.",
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
        <h1 style={s.h1}>Οδηγός PDF: Συνένωση, Διαχωρισμός, Μετατροπή και Συμπίεση</h1>
        <p style={s.meta}>Δεκέμβριος 2026 · 7 λεπτά ανάγνωση</p>

        <p style={s.p}>Τα PDF είναι η παγκόσμια μορφή εγγράφων — συμβάσεις, τιμολόγια, αναφορές, παρουσιάσεις και φόρμες ζουν ως PDF. Αλλά η εργασία με αυτά μπορεί να είναι απογοητευτική: δεν μπορείτε να τα επεξεργαστείτε εύκολα, είναι συχνά πολύ μεγάλα για email, και ο συνδυασμός ή η εξαγωγή σελίδων απαιτεί συνήθως ακριβό λογισμικό. Αυτός ο οδηγός δείχνει πώς να χειριστείτε κάθε συνηθισμένη εργασία PDF χρησιμοποιώντας δωρεάν εργαλεία browser που διατηρούν τα έγγραφά σας ιδιωτικά.</p>
        <h2 style={s.h2}>Συνένωση: Συνδυάστε Πολλαπλά PDF</h2>
        <p style={s.p}>Η πιο συνηθισμένη εργασία PDF είναι η συνένωση. Είτε συνδυάζετε κεφάλαια αναφοράς, συγκροτείτε portfolio ή πακετάρετε deliverables, το <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> το χειρίζεται αμέσως. Σύρετε και αφήστε αρχεία, αναδιατάξτε τα με drag thumbnails και κατεβάστε το ενοποιημένο PDF. Η επεξεργασία γίνεται στο πρόγραμμα περιήγησης — τα έγγραφά σας δεν φεύγουν ποτέ από τη συσκευή σας, ιδιαίτερα σημαντικό για ευαίσθητα αρχεία.</p>
        <h2 style={s.h2}>Διαχωρισμός: Εξαγωγή Σελίδων</h2>
        <p style={s.p}>Μερικές φορές χρειάζεστε μόνο λίγες σελίδες — μια συγκεκριμένη ενότητα, ορισμένες σελίδες σύμβασης ή ένα μόνο γράφημα. Το <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF Split</Link> σας επιτρέπει να εξάγετε μεμονωμένες σελίδες ή εύρη σελίδων. Επιλέξτε οπτικά, διαχωρίστε και κατεβάστε. Χωρίς εκτύπωση και σάρωση.</p>
        <h2 style={s.h2}>Συμπίεση: Μείωση Μεγέθους</h2>
        <p style={s.p}>Τα μεγάλα PDF αποτυγχάνουν στα όρια email, επιβραδύνουν τα συστήματα διαχείρισης εγγράφων και σπαταλούν αποθηκευτικό χώρο. Ο <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>PDF Compressor</Link> μειώνει τα μεγέθη αρχείων βελτιστοποιώντας ενσωματωμένες εικόνες και αφαιρώντας διπλότυπους πόρους. Ένα σαρωμένο έγγραφο 20 MB μπορεί να μειωθεί σε 3 MB χωρίς ορατή απώλεια ποιότητας.</p>
        <h2 style={s.h2}>Μετατροπή: PDF σε Word και Word σε PDF</h2>
        <p style={s.p}>Χρειάζεστε να επεξεργαστείτε ένα PDF; Μετατρέψτε το πρώτα σε Word. Ο <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF to Word Converter</Link> διατηρεί μορφοποίηση, πίνακες και εικόνες ενώ καθιστά το περιεχόμενο επεξεργάσιμο. Αντίστροφα, ο <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word to PDF Converter</Link> δημιουργεί καθολικά αναγνώσιμα PDF από τα έγγραφα Word σας — απαραίτητο για τελικά deliverables και επίσημα έγγραφα.</p>
        <h2 style={s.h2}>Δημιουργία: Εικόνες και Κείμενο σε PDF</h2>
        <p style={s.p}>Χρειάζεστε να στείλετε ένα έγγραφο σε μορφή εικόνας; Ο <Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Image to PDF Converter</Link> μετατρέπει φωτογραφίες εγγράφων, σαρωμένες σελίδες και screenshots σε σωστά αρχεία PDF. Για γρήγορα κειμενικά έγγραφα, ο <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Text to PDF Converter</Link> δημιουργεί καθαρά PDF από απλό κείμενο. Και για χρήστες Markdown, ο <Link href="/tools/markdown-to-pdf" style={{ color: "#0D9488" }}>Markdown to PDF Converter</Link> αποδίδει μορφοποιημένα έγγραφα.</p>
        <h2 style={s.h2}>Ασφάλεια: Γιατί Τα Εργαλεία Browser Είναι Σημαντικά</h2>
        <p style={s.p}>Τα περισσότερα online εργαλεία PDF ανεβάζουν αρχεία στους servers τους. Αυτό σημαίνει ότι τα εμπιστευτικά συμβόλαια, οικονομικές καταστάσεις και προσωπικά έγγραφά σας ταξιδεύουν στο internet. Τα δικά μας εργαλεία PDF επεξεργάζονται τα πάντα τοπικά στο πρόγραμμα περιήγησής σας χρησιμοποιώντας JavaScript libraries. Τα αρχεία σας δεν φεύγουν ποτέ από τη συσκευή σας, κάτι ιδιαίτερα σημαντικό για τη συμμόρφωση με τον GDPR στην Ελλάδα και την ΕΕ.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>Συνενώστε PDF Δωρεάν →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
