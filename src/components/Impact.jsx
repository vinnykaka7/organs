const Impact = () => {
  const stats = [
    {
      number: '100K+',
      label: 'People on Waiting List',
    },
    {
      number: '8',
      label: 'Lives Saved per Donor',
    },
    {
      number: '75',
      label: 'People Helped per Donor',
    },
    {
      number: '17',
      label: 'Die Daily Waiting',
    },
  ];

  return (
    <section id="impact" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">Our Impact</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-5xl font-bold text-secondary mb-2">{stat.number}</div>
              <div className="text-lg text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;
