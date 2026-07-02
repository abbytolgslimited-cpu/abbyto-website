export default function AirlinePartners() {
  const partners = [
    "Emirates", "Lufthansa", "Qatar Airways", "Delta", "Turkish Airlines", "British Airways"
  ];

  return (
    <section className="py-12 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-gray-400 mb-8 uppercase tracking-wider">
          Trusted to coordinate flights with major airlines
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
          {partners.map((partner) => (
            <div 
              key={partner} 
              className="text-xl md:text-2xl font-heading font-bold text-gray-300 hover:text-primary transition-colors cursor-default"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
