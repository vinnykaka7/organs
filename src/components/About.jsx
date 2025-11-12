const About = () => {
  const cards = [
    {
      icon: '❤️',
      title: 'Save Lives',
      description:
        'Every day, 17 people die waiting for an organ transplant. Your decision to donate can save and transform lives.',
    },
    {
      icon: '🤝',
      title: 'Anyone Can Help',
      description:
        'People of all ages and backgrounds can register as organ donors. One person can help up to 75 people through organ and tissue donation.',
    },
    {
      icon: '🏥',
      title: 'Safe & Ethical',
      description:
        'Organ donation is carefully regulated and follows strict medical and ethical guidelines to ensure dignity and respect.',
    },
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">
          About Organ Donation
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg text-center shadow-md hover:-translate-y-1 transition-transform"
            >
              <div className="text-5xl mb-4">{card.icon}</div>
              <h3 className="text-xl font-semibold text-primary mb-4">{card.title}</h3>
              <p className="text-gray-600 leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
