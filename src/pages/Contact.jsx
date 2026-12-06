import { useState } from "react";


export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact Form Data:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-600 px-6 py-20 text-center">

        <h1 className="text-4xl font-bold text-white md:text-5xl">
          Contact Us
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
          Have questions or want to work with us?
          We'd love to hear from you.
        </p>

      </section>

      {/* Contact Section */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:px-12">

        {/* Contact Information */}
        <div>

          <span className="font-semibold uppercase tracking-widest text-blue-600">
            Get In Touch
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            Let's Talk About Your Project
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Whether you have a question, feedback or project idea,
            feel free to contact us. Our team will be happy to help.
          </p>

          <div className="mt-10 space-y-7">

            <div className="flex items-center gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                📍
              </div>

              <div>
                <h3 className="font-bold text-slate-800">
                  Our Location
                </h3>
                <p className="mt-1 text-slate-500">
                  Bengaluru, Karnataka, India
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                📧
              </div>

              <div>
                <h3 className="font-bold text-slate-800">
                  Email Address
                </h3>
                <p className="mt-1 text-slate-500">
                  info@example.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                📞
              </div>

              <div>
                <h3 className="font-bold text-slate-800">
                  Phone Number
                </h3>
                <p className="mt-1 text-slate-500">
                  +91 98765 43210
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Contact Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg md:p-10">

          <h2 className="text-2xl font-bold text-slate-900">
            Send Us a Message
          </h2>

          <p className="mt-2 text-slate-500">
            Fill in the details below.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="5"
                required
                className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Send Message →
            </button>

            {submitted && (
              <p className="rounded-lg bg-green-50 p-3 text-center font-medium text-green-700">
                Your message has been submitted successfully!
              </p>
            )}

          </form>

        </div>

      </section>

    </div>
  );
}
