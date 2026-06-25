export default function Footer() {
  return (
    <footer className="border-t border-softIvory/10 bg-deepBlack py-8 mt-auto">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs tracking-widest text-softIvory/40 space-y-4 md:space-y-0">
        <p>&copy; {new Date().getFullYear()} DIVANI FASHION. ALL RIGHTS RESERVED.</p>
        <p className="text-gold/60">CINEMATIC FABRIC HERITAGE</p>
      </div>
    </footer>
  );
}