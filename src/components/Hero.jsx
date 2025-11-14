const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-primary to-[#1a3a52] text-white py-32 text-center">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-5xl font-bold mb-4">One Donor Can Save Eight Lives</h1>
        <p className="text-xl mb-8 opacity-90">
          Join thousands of heroes who have given the gift of life through organ donation
        </p>
        <a
          href="#register"
          className="inline-block bg-secondary text-white px-10 py-4 rounded-full font-semibold text-lg hover:-translate-y-0.5 hover:shadow-xl transition-all"
        >
          Register as a Donor
        </a>
      </div>
    </section>
  );
};

export default Hero;
