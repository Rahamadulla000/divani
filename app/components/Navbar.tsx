import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="border-b border-softIvory/10 bg-deepBlack sticky top-0 z-50 backdrop-blur-md bg-opacity-90">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold tracking-widest text-gold font-playfair uppercase">
          Divani
        </Link>
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest text-softIvory/80">
          <Link href="#collections" className="hover:text-gold transition-colors">Collections</Link>
          <Link href="#story" className="hover:text-gold transition-colors">Our Story</Link>
          <Link href="#experience" className="hover:text-gold transition-colors">The Experience</Link>
          <Link href="#contact" className="hover:text-gold transition-colors">Contact</Link>
        </div>
      </div>
    </nav>
  );
}