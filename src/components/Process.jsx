const Process = () => {
  const steps = [
    {
      number: 1,
      title: 'Register',
      description: 'Sign up online or at your local DMV to become a registered organ donor',
    },
    {
      number: 2,
      title: 'Inform Family',
      description: 'Share your decision with loved ones so they understand your wishes',
    },
    {
      number: 3,
      title: 'Medical Evaluation',
      description: 'When the time comes, medical professionals evaluate which organs can be donated',
    },
    {
      number: 4,
      title: 'Save Lives',
      description: 'Organs are matched with recipients who need them most urgently',
    },
  ];

  return (
    <section id="process" className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">
          The Donation Process
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center p-8">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
