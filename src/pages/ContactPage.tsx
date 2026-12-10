import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from '../context/RouterContext';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [subject, setSubject] = useState('Order & UK Delivery Enquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid UK or international email address.';
    }
    if (message.trim().length < 15) {
      nextErrors.message = 'Please enter a detailed message (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRef(`SUP-${Math.floor(10000 + Math.random() * 90000)}`);
    setName('');
    setEmail('');
    setOrderNumber('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#111318]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-[#111318]">Contact Us</li>
        </ol>
      </nav>

      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-wider text-[#0F766E] uppercase">
          UK Customer Care
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#111318] sm:text-4xl">
          Contact U Vape Cart UK Support
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Need help choosing the right coil resistance, tracking a Royal Mail Tracked 24 parcel, or
          submitting a hardware warranty claim? Our Manchester support team responds within 1
          working day.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Interactive Contact Form */}
        <div className="rounded-xl border border-[#E2E5E9] bg-white p-6 sm:p-8 lg:col-span-7">
          {submittedRef ? (
            <div className="space-y-4 py-6">
              <div className="flex items-center gap-3 text-[#0F766E]">
                <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Enquiry Received
                  </p>
                  <h2 className="text-xl font-bold text-[#111318]">
                    Ticket #{submittedRef}
                  </h2>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                Thank you for contacting U Vape Cart UK Support. A specialist will review your
                enquiry and reply via email during UK office hours (Mon–Fri, 09:00–17:30 GMT/BST).
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="cursor-pointer rounded-lg bg-[#111318] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0F766E]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Amelia Clarke"
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none ${
                      errors.name
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#E2E5E9] focus:border-[#0F766E]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.co.uk"
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none ${
                      errors.email
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#E2E5E9] focus:border-[#0F766E]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-order" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Order Number (Optional)
                  </label>
                  <input
                    id="contact-order"
                    type="text"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    placeholder="e.g. UVC-482910"
                    className="w-full rounded-lg border border-[#E2E5E9] px-3.5 py-2.5 font-mono text-sm focus:border-[#0F766E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E5E9] bg-white px-3.5 py-2.5 text-sm focus:border-[#0F766E] focus:outline-none"
                  >
                    <option>Order &amp; UK Delivery Enquiry</option>
                    <option>18+ Age Verification Support</option>
                    <option>Hardware Warranty / DOA Claim</option>
                    <option>Product &amp; Coil Advice</option>
                    <option>TPD / MHRA Compliance Query</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can our UK team help you today?"
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none ${
                    errors.message
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-[#E2E5E9] focus:border-[#0F766E]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D9488]"
              >
                Submit Support Request
              </button>
            </form>
          )}
        </div>

        {/* UK Support Details & Quick Links */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-[#E2E5E9] bg-white p-6">
            <h2 className="text-base font-bold text-[#111318]">UK Support Office Details</h2>
            <dl className="mt-5 space-y-4 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#111318]">Registered Fulfilment Address</dt>
                  <dd className="mt-0.5">
                    U Vape Cart Ltd, Unit 4, Trafford Park Logistics Hub, Manchester, M17 1AB, UK
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#111318]">Support Email</dt>
                  <dd className="mt-0.5">
                    <a href="mailto:support@uvapecart.co.uk" className="text-[#0F766E] underline">
                      support@uvapecart.co.uk
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#111318]">UK Telephone</dt>
                  <dd className="mt-0.5 font-mono">+44 (0) 20 7946 0821</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#111318]">Support Hours</dt>
                  <dd className="mt-0.5">Monday – Friday: 09:00 – 17:30 GMT / BST</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-[#E2E5E9] bg-[#F1F3F5] p-6">
            <h2 className="text-sm font-bold text-[#111318]">Quick Policy &amp; FAQ Links</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/terms-and-conditions" className="text-[#0F766E] hover:underline">
                  UK Shipping Cutoff &amp; Returns Policy (Consumer Rights Act 2015)
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-[#0F766E] hover:underline">
                  18+ Age Verification &amp; UK GDPR Data Handling
                </Link>
              </li>
              <li>
                <Link to="/" className="text-[#0F766E] hover:underline">
                  View TPD &amp; Delivery FAQs on Home
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
