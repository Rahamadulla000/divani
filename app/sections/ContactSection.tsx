export default function ContactSection() {
  return (
    <section id="contact" className="py-24 text-center max-w-2xl mx-auto space-y-6">
      <h2 className="text-3xl md:text-5xl font-playfair text-softIvory">Acquire The Masterpiece</h2>
      <p className="text-softIvory/60 text-sm font-light">
        Are you a fashion house, designer, or fabric collector looking for custom luxury textiles? Connect with our premium desk.
      </p>
      <div className="pt-4">
        <a href="mailto:concierge@divani.com" className="inline-block border border-gold text-gold hover:bg-gold hover:text-deepBlack uppercase tracking-widest text-xs px-8 py-4 transition-all duration-300">
          Contact Concierge
        </a>
      </div>
    </section>
  );
}