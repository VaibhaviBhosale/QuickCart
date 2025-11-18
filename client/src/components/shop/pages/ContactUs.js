import React, { Fragment, useState } from "react";
import Layout from "../layout";

const ContactUsContent = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for reaching out! This is a demo form.");
  };

  return (
    <Fragment>
      <section className="mt-32 m-4 md:mx-8 md:my-6 max-w-2xl">
        <h1 className="text-2xl md:text-3xl font-semibold mb-4">Contact Us</h1>
        <p className="text-gray-600 mb-6">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-600"
              placeholder="Your name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-600"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-600"
              placeholder="How can we help?"
              required
            />
          </div>
          <button type="submit" className="bg-yellow-700 text-white px-4 py-2 rounded hover:bg-yellow-800">Send Message</button>
        </form>
      </section>
    </Fragment>
  );
};

const ContactUs = () => {
  return (
    <Fragment>
      <Layout children={<ContactUsContent />} />
    </Fragment>
  );
};

export default ContactUs;
