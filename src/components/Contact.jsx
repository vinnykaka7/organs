const Contact = () => {
  const contactItems = [
    {
      title: 'Call Us',
      info: '1-800-DONATE-LIFE',
    },
    {
      title: 'Email',
      info: 'info@hopelives.org',
    },
    {
      title: 'Hours',
      info: '24/7 Support Available',
    },
  ];

  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">
          Have Questions?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {contactItems.map((item, index) => (
            <div key={index}>
              <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
              <p className="text-lg text-gray-600">{item.info}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
