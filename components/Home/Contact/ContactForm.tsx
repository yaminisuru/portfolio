'use client';

import React, { useRef, useState, FormEvent } from 'react';
import emailjs from '@emailjs/browser';

const ContactForm: React.FC = () => {
  // explicitly type the ref as HTMLFormElement
  const form = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setSuccess('');

    if (!form.current) return; // type guard

    emailjs
      .sendForm(
        'service_zjximnh', // your EmailJS service ID
        'template_k34uu7l', // your EmailJS template ID
        form.current,       // properly typed
        'mq0UDywt5wHgO3AQU' // your EmailJS public key
      )
      .then(
        (result) => {
          console.log(result.text);
          setSending(false);
          setSuccess('Message sent successfully!');
          form.current?.reset();
        },
        (error) => {
          console.error(error.text);
          setSending(false);
          setSuccess('Failed to send message. Please try again.');
        }
      );
  };

  return (
    <div className="bg-[#140c1c] rounded-lg p-4 sm:p-10">
      <h1 className="text-bg text-2xl md:text-3xl lg:text-[2.5rem] font-bold">
        Let&apos;s work together
      </h1>
      <p className="text-gray-200 mt-3 lg:text-base text-xs md:text-sm">
        Let&apos;s create something remarkable together. Whether it&apos;s a question, an idea, or an opportunity, I am just a message away.
      </p>

      <form ref={form} onSubmit={handleSubmit} className="mt-8 block w-full overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <input
            name="firstName"
            type="text"
            placeholder="First Name"
            className="flex-1 bg-black text-white placeholder:text-gray-600 px-6 py-3 rounded-md border-[1.5px] border-gray-200 border-opacity-15 outline-none w-full"
            required
          />
          <input
            name="lastName"
            type="text"
            placeholder="Last Name"
            className="flex-1 bg-black text-white placeholder:text-gray-600 px-6 py-3 rounded-md border-[1.5px] border-gray-200 border-opacity-15 outline-none w-full"
            required
          />
        </div>

        <div className="flex mt-5 flex-col md:flex-row items-center justify-between gap-4">
          <input
            name="email"
            type="email"
            placeholder="Email address"
            className="flex-1 bg-black text-white placeholder:text-gray-600 px-6 py-3 rounded-md border-[1.5px] border-gray-200 border-opacity-15 outline-none w-full"
            required
          />
          <input
            name="phone"
            type="text"
            placeholder="Phone Number"
            className="flex-1 bg-black text-white placeholder:text-gray-600 px-6 py-3 rounded-md border-[1.5px] border-gray-200 border-opacity-15 outline-none w-full"
          />
        </div>

        {/* Employer fields */}
        <div className="flex flex-col md:flex-row gap-4 mt-5">
          <input
            name="company"
            type="text"
            placeholder="Company Name"
            className="flex-1 bg-black text-white placeholder:text-gray-600 px-6 py-3 rounded-md border-[1.5px] border-gray-200 border-opacity-15 outline-none w-full"
          />
          <input
            name="position"
            type="text"
            placeholder="Position/Role"
            className="flex-1 bg-black text-white placeholder:text-gray-600 px-6 py-3 rounded-md border-[1.5px] border-gray-200 border-opacity-15 outline-none w-full"
          />
        </div>

        <textarea
          name="message"
          className="w-full mt-5 bg-black text-white placeholder:text-gray-600 px-4 py-3.5 rounded-md border-[1.5px] border-gray-200 border-opacity-15 outline-none"
          rows={6}
          placeholder="Message"
          required
        ></textarea>

        <div className="mt-4">
          <button
            type="submit"
            disabled={sending}
            className="px-8 py-3.5 bg-[#7947df] text-white hover:bg-[#5c2fb7] transition-all duration-150 rounded-full"
          >
            {sending ? 'Sending...' : 'Send Message'}
          </button>
        </div>
        {success && <p className="mt-3 text-green-400">{success}</p>}
      </form>
    </div>
  );
};

export default ContactForm;
