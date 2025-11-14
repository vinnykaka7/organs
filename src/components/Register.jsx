const Register = () => {
  return (
    <section id="register" className="py-20 px-6 bg-gray-50 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-primary mb-4">Ready to Be a Hero?</h2>
        <p className="text-xl text-gray-600 mb-8">
          Registration takes just a few minutes and could save multiple lives
        </p>
        <a
          href="#"
          className="inline-block bg-secondary text-white px-12 py-5 rounded-full font-semibold text-xl hover:-translate-y-0.5 hover:shadow-xl transition-all mb-4"
        >
          Register Now
        </a>
        <p className="text-sm text-gray-500 mt-4">
          You can also register at your local DMV or healthcare provider
        </p>
      </div>
    </section>
  );
};

export default Register;
