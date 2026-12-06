
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="w-full bg-slate-50">

      {/* Hero Section */}
      <section className="min-h-[500px] bg-gradient-to-br from-blue-50 to-cyan-100 px-6 py-20 md:px-16 lg:px-28">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 md:flex-row">

          <div className="max-w-xl">
            <span className="text-sm font-bold tracking-[3px] text-blue-600">
              WELCOME TO OUR WEBSITE
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              Build Something
              <span className="block text-blue-600">
                Amazing With React
              </span>
            </h1>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Explore our website and discover modern web development,
              creative solutions and powerful technologies.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/about"
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Explore More →
              </Link>

              <Link
                to="/services"
                className="rounded-lg border border-blue-600 px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-100"
              >
                Our Services
              </Link>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="flex h-72 w-full max-w-sm rotate-2 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-xl">
            <div className="-rotate-2 rounded-2xl bg-white px-12 py-10 text-center shadow-lg">
              <div className="text-6xl">🚀</div>
              <h2 className="mt-4 text-xl font-bold text-slate-800">
                React Development
              </h2>
              <p className="mt-2 text-slate-500">
                Learn. Build. Grow.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 md:px-16 lg:px-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              What We Offer
            </h2>
            <p className="mt-3 text-slate-500">
              Everything you need to build amazing applications.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="mb-5 text-4xl">💻</div>
              <h3 className="mb-3 text-xl font-bold text-slate-800">
                Web Development
              </h3>
              <p className="leading-7 text-slate-500">
                Build responsive and modern websites using the latest technologies.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="mb-5 text-4xl">🎨</div>
              <h3 className="mb-3 text-xl font-bold text-slate-800">
                UI/UX Design
              </h3>
              <p className="leading-7 text-slate-500">
                Create beautiful and user-friendly interfaces for everyone.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="mb-5 text-4xl">⚡</div>
              <h3 className="mb-3 text-xl font-bold text-slate-800">
                React Development
              </h3>
              <p className="leading-7 text-slate-500">
                Develop fast and interactive applications using React.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-slate-800 px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Ready to Get Started?
        </h2>

        <p className="mt-4 text-slate-300">
          Explore our services and learn more about us.
        </p>

        <Link
          to="/contact"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Contact Us →
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-6 text-center text-sm text-slate-400">
        © 2026 React Router Demo. All Rights Reserved.
      </footer>

    </div>
  );
}

export default Home;
