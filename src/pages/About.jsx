
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-600 px-6 py-20 text-center">
        <h1 className="text-4xl font-bold text-white md:text-5xl">
          About Us
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
          We are passionate about building modern websites and
          creating amazing digital experiences.
        </p>
      </section>

      {/* About Content */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-12">

        <div>
          <span className="font-semibold uppercase tracking-widest text-blue-600">
            Who We Are
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
            We Build Digital Experiences That Matter
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Welcome to our website! We focus on creating
            responsive, user-friendly and modern web applications
            using the latest technologies.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Our goal is to make technology simple, useful and
            accessible for everyone.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Contact Us →
          </Link>
        </div>

        <div className="flex min-h-80 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-200">
          <div className="text-center">
            <div className="text-8xl">🌐</div>
            <h3 className="mt-5 text-2xl font-bold text-slate-800">
              Innovation & Creativity
            </h3>
            <p className="mt-2 text-slate-600">
              Building better digital solutions
            </p>
          </div>
        </div>

      </section>

      {/* Mission Section */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">

          <div className="rounded-2xl border border-slate-200 p-8 shadow-sm">
            <div className="text-4xl">🎯</div>
            <h3 className="mt-4 text-2xl font-bold text-slate-800">
              Our Mission
            </h3>
            <p className="mt-3 leading-7 text-slate-600">
              To develop meaningful digital experiences that
              solve real-world problems.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-8 shadow-sm">
            <div className="text-4xl">🚀</div>
            <h3 className="mt-4 text-2xl font-bold text-slate-800">
              Our Vision
            </h3>
            <p className="mt-3 leading-7 text-slate-600">
              To become a trusted destination for innovative
              and reliable web solutions.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default About;
