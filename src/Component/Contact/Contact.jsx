
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  ToastContainer,
  toast,
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

const EMAIL_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAIL_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAIL_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const Contact = () => {
  const formRef = useRef(null);

  const [isLoading, setIsLoading] = useState(false);

  const sendEmail = async (event) => {
    event.preventDefault();

    if (isLoading || !formRef.current) return;

    const form = formRef.current;

    // Basic configuration validation
    if (
      !EMAIL_SERVICE_ID ||
      !EMAIL_TEMPLATE_ID ||
      !EMAIL_PUBLIC_KEY
    ) {
      toast.error("Contact service is temporarily unavailable.");
      return;
    }

    // Honeypot spam protection
    if (form.website.value.trim() !== "") {
      return;
    }

    const email = form.user_email.value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);

    try {
      await emailjs.sendForm(
        EMAIL_SERVICE_ID,
        EMAIL_TEMPLATE_ID,
        form,
        {
          publicKey: EMAIL_PUBLIC_KEY,
        }
      );

      form.reset();

      toast.success("Message sent successfully!", {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
      });

    } catch (error) {
      console.error("EmailJS Error:", error);

      toast.error(
        "Unable to send your message. Please try again later.",
        {
          position: "top-right",
          autoClose: 4000,
          theme: "dark",
        }
      );

    } finally {
      setIsLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-lg border border-zinc-700 bg-[#111116] px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none transition-colors duration-200 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/20";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-zinc-800 bg-[#0b0c10] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-28"
    >

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="dark"
      />

      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-14 text-center">

          <p className="text-sm font-medium uppercase tracking-[0.2em] text-purple-400">
            Get In Touch
          </p>

          <h2
            id="contact-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Contact Me
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-purple-500" />

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
            Have a project in mind or an exciting opportunity?
            Feel free to reach out. I'd be happy to connect and
            discuss how we can work together.
          </p>

        </div>

        {/* Form Card */}
        <div className="mx-auto max-w-xl rounded-xl border border-zinc-800 bg-[#101116] p-6 shadow-xl shadow-black/10 sm:p-9">

          <h3 className="text-xl font-semibold text-white">
            Send a Message
          </h3>

          <p className="mt-2 text-sm text-zinc-500">
            Fill in the details below and I'll get back to you.
          </p>

          <form
            ref={formRef}
            onSubmit={sendEmail}
            className="mt-8 space-y-5"
          >

            {/* Honeypot: hidden from real visitors */}
            <div
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
            >
              <label htmlFor="website">
                Leave this field empty
              </label>

              <input
                id="website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {/* Name */}
            <div>
              <label
                htmlFor="user_name"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Your Name
              </label>

              <input
                id="user_name"
                type="text"
                name="user_name"
                placeholder="Enter your name"
                autoComplete="name"
                minLength={2}
                maxLength={100}
                required
                className={inputStyle}
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="user_email"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Email Address
              </label>

              <input
                id="user_email"
                type="email"
                name="user_email"
                placeholder="Enter your email address"
                autoComplete="email"
                maxLength={254}
                required
                className={inputStyle}
              />
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Subject
              </label>

              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="Enter subject"
                minLength={3}
                maxLength={150}
                required
                className={inputStyle}
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={5}
                minLength={10}
                maxLength={5000}
                placeholder="Write your message here..."
                required
                className={`${inputStyle} resize-y`}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              aria-busy={isLoading}
              className="flex w-full items-center justify-center rounded-lg bg-purple-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-[#101116] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading
                ? "Sending Message..."
                : "Send Message"}
            </button>

            <p
              aria-live="polite"
              className="text-center text-xs text-zinc-500"
            >
              Thank you for taking the time to connect with me.
            </p>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;
