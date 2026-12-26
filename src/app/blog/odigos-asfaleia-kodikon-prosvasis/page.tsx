import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Οδηγός Ασφάλειας Κωδικών: Προστατεύστε τους Λογαριασμούς σας 2026",
  description: "Μάθετε πώς να δημιουργήσετε ισχυρούς κωδικούς και να προστατεύσετε τους λογαριασμούς σας. Δωρεάν password generator.",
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
        <h1 style={s.h1}>Οδηγός Ασφάλειας Κωδικών: Πώς να Προστατεύσετε τους Λογαριασμούς σας το 2026</h1>
        <p style={s.meta}>Δεκέμβριος 2026 · 7 λεπτά ανάγνωση</p>

        <p style={s.p}>Το 2026, ο μέσος χρήστης διαχειρίζεται πάνω από 100 online λογαριασμούς. Email, τραπεζική, social media, αγορές, streaming, εργαλεία εργασίας — καθένας είναι δυνητικό σημείο εισόδου για hackers. Παραβιάσεις δεδομένων εξέθεσαν πάνω από 6 δισεκατομμύρια εγγραφές τον τελευταίο χρόνο, και το πιο συχνό attack vector παραμένει το απλούστερο: αδύναμοι ή επαναχρησιμοποιημένοι κωδικοί. Αυτός ο οδηγός εξηγεί πώς να προστατευτείτε.</p>
        <h2 style={s.h2}>Γιατί Αποτυγχάνουν οι Περισσότεροι Κωδικοί</h2>
        <p style={s.p}>Οι πιο συχνοί κωδικοί το 2026 παραμένουν &quot;123456&quot;, &quot;password&quot; και &quot;qwerty&quot;. Μπορούν να σπάσουν σε λιγότερο από ένα δευτερόλεπτο. Ακόμα και φαινομενικά έξυπνοι κωδικοί όπως &quot;P@ssw0rd!&quot; πέφτουν σε λίγα λεπτά σε dictionary attacks. Το θεμελιώδες πρόβλημα είναι ότι οι άνθρωποι είναι προβλέψιμοι — χρησιμοποιούμε ονόματα, ημερομηνίες και μοτίβα που φαίνονται τυχαία σε εμάς αλλά είναι τετριμμένα για υπολογιστές.</p>
        <h2 style={s.h2}>Τι Κάνει έναν Κωδικό Ισχυρό</h2>
        <p style={s.p}>Ένας ισχυρός κωδικός έχει τρεις ιδιότητες: μήκος (τουλάχιστον 16 χαρακτήρες), τυχαιότητα (χωρίς λέξεις λεξικού ή μοτίβα) και μοναδικότητα (ποτέ επαναχρησιμοποίηση). Ο <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> δημιουργεί κωδικούς αμέσως. Δημιουργήστε μοναδικό κωδικό για κάθε λογαριασμό.</p>
        <h2 style={s.h2}>Η Λύση Password Manager</h2>
        <p style={s.p}>Κανείς δεν μπορεί να θυμάται 100 μοναδικούς 16-χαρακτήρων τυχαίους κωδικούς. Γι&apos; αυτό υπάρχουν οι password managers. Εργαλεία όπως Bitwarden (δωρεάν), 1Password ή οι ενσωματωμένοι managers Chrome, Safari και Firefox αποθηκεύουν τους κωδικούς σας σε encrypted vault, τους συμπληρώνουν αυτόματα σε login pages και τους συγχρονίζουν μεταξύ συσκευών. Αν κάνετε μόνο ένα πράγμα μετά από αυτόν τον οδηγό, ξεκινήστε να χρησιμοποιείτε password manager.</p>
        <h2 style={s.h2}>Two-Factor Authentication (2FA)</h2>
        <p style={s.p}>Ακόμα και ο ισχυρότερος κωδικός μπορεί να παραβιαστεί αν η υπηρεσία δεχτεί breach. Η 2FA προσθέτει δεύτερο στρώμα: μετά τον κωδικό, επιβεβαιώνετε ταυτότητα με κωδικό από authenticator app (Google Authenticator, Authy), hardware key (YubiKey) ή SMS. Ενεργοποιήστε 2FA σε κάθε λογαριασμό που το υποστηρίζει — ειδικά email, τραπεζική και social media.</p>
        <h2 style={s.h2}>Τι να Κάνετε Μετά από Παραβίαση</h2>
        <p style={s.p}>Αν μια υπηρεσία ανακοινώσει data breach, δράστε αμέσως: αλλάξτε τον κωδικό χρησιμοποιώντας τον <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> για νέο τυχαίο κωδικό. Αν χρησιμοποιήσατε τον ίδιο κωδικό αλλού, αλλάξτε τον παντού. Ενεργοποιήστε 2FA. Ελέγξτε στο haveibeenpwned.com αν το email σας εμφανίζεται σε γνωστές παραβιάσεις. Και παρακολουθήστε τους λογαριασμούς σας για ασυνήθιστη δραστηριότητα.</p>
        <h2 style={s.h2}>Το Μέλλον με Passkeys</h2>
        <p style={s.p}>Τα passkeys είναι η αναδυόμενη αντικατάσταση κωδικών — κρυπτογραφικά κλειδιά στη συσκευή σας που πιστοποιούνται μέσω βιομετρικών (δακτυλικό αποτύπωμα, αναγνώριση προσώπου). Google, Apple και Microsoft υποστηρίζουν τώρα passkeys. Δεν μπορούν να κλαπούν, επαναχρησιμοποιηθούν ή σπαστούν βίαια. Μέχρι την πλήρη υιοθέτηση, ισχυροί μοναδικοί κωδικοί + 2FA παραμένουν το χρυσό standard.</p>
        <h2 style={s.h2}>Εργαλειοθήκη Ασφάλειας</h2>
        <p style={s.p}>Κρυπτογραφήστε ευαίσθητο κείμενο πριν το μοιραστείτε με το <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>Text Encryption</Link> — χρησιμοποιεί κρυπτογράφηση AES-256-GCM στο πρόγραμμα περιήγησής σας. Δημιουργήστε ισχυρούς κωδικούς με τον <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link>. Και προστατέψτε τα δεδομένα επισκεπτών υλοποιώντας μια σωστή <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Πολιτική Απορρήτου</Link>.</p>

        <Link href="/tools/password-generator" style={s.cta}>Δημιουργήστε Ισχυρό Κωδικό Δωρεάν →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
