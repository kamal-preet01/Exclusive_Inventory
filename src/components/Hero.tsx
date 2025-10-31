export const Hero = () => {
  return (
    <section className="relative py-12 md:py-16 bg-gradient-to-br from-background via-secondary to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Exclusive Properties from <span className="bg-gradient-gold bg-clip-text text-transparent">Aadhunik Estates</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked premium properties, updated monthly. 35 years of trusted excellence.
          </p>
        </div>
      </div>
    </section>
  );
};
