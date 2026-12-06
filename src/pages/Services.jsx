
import { Link } from "react-router-dom";

function Services() {

  const services = [
    {
      icon: "💻",
      title: "Web Development",
      description:
        "Build modern, responsive and high-performance websites.",
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description:
        "Design attractive and user-friendly interfaces.",
    },
    {
      icon: "⚛️",
      title: "React Development",
      description:
        "Create interactive applications using React.",
    },
    {
      icon: "📱",
      title: "Responsive Design",
      description:
        "Websites that work smoothly on mobile, tablet and desktop.",
    },
    {
      icon: "⚙️",
      title: "Backend Development",
      description:
        "Develop APIs and server-side applications.",
    },
    {
      icon: "🔒",
      title: "Web Security",
      description:
        "Build secure applications with reliable authentication.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-600 px-6 py-20 text-center">
        <h1 className="text-4xl font-bold text-white md:text-5xl">
          Our Services
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
          We provide modern web development solutions
          to help bring your ideas to life.
        </p>
      </section>

      {/* Services Cards */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">

        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            What We Do
          </h2>

          <p className="mt-3 text-slate-500">
            Explore our professional services.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-blue-50 text-4xl">
                {service.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-800">
                {service.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                {service.description}
              </p>

              <Link
                to="/contact"
                className="mt-6 inline-block font-semibold text-blue-600 hover:text-blue-800"
              >
                Learn More →
              </Link>
            </div>
          ))}

        </div>

      </section>

      {/* CTA */}
      <section className="bg-slate-800 px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-white">
          Have a Project in Mind?
        </h2>

        <p className="mt-4 text-slate-300">
          Let's work together and build something amazing.
        </p>

        <Link
          to="/contact"
          className="mt-7 inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Get in Touch →
        </Link>
      </section>

    </div>
  );
}

export default Services;
