import React, { useState } from "react";
import axios from "axios";
import { FiSend } from "react-icons/fi";
import Title from "../home/Title";
import { useLanguage } from "../../i18n/LanguageContext";

const FORM_ENDPOINT = "https://getform.io/f/bjjjyqkb";

// Accepts dots, plus signs and long domains (e.g. grace.astrid@site.studio).
const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

const InfoRow = ({ label, children }) => (
  <p className="flex gap-6 justify-between w-full text-lg text-[#ccc] py-4 border-b-[1px] border-b-zinc-800">
    <span className="bg-designColor text-slate-950 text-sm font-titleFont font-medium px-2 rounded-md flex items-center justify-center">
      {label}
    </span>
    {children}
  </p>
);

const fieldClass = (hasError) =>
  `${
    hasError
      ? "border-red-600 focus-visible:border-red-600"
      : "border-zinc-700 focus-visible:border-designColor"
  } w-full bg-surfaceColor border px-4 py-3 text-base text-gray-200 outline-none duration-300 rounded-xl`;

const Contact = () => {
  const { t } = useLanguage();
  const c = t.contact;

  const [clientName, setClientName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | "sending" | {ok, name}

  const handleSend = (e) => {
    e.preventDefault();
    const newErrors = {
      name: !clientName.trim(),
      email: !isValidEmail(email),
      message: !message.trim(),
    };
    setErrors(newErrors);
    if (newErrors.name || newErrors.email || newErrors.message) return;

    setStatus("sending");
    axios
      .post(FORM_ENDPOINT, { name: clientName, email, message })
      .then(() => {
        setStatus({ ok: true, name: clientName });
        setClientName("");
        setEmail("");
        setMessage("");
      })
      .catch((error) => {
        console.error("Error sending message:", error);
        setStatus({ ok: false });
      });
  };

  return (
    <section id="contact" className="w-full">
      <Title title={t.titles.contact[0]} subTitle={t.titles.contact[1]} />
      <div className="p-6 w-full flex flex-col md:flex-row justify-between gap-4 md:gap-10 lgl:gap-20">
        <div className="w-full lgl:w-1/2">
          <InfoRow label={c.address}>Ouagadougou</InfoRow>
          <InfoRow label={c.phone}>+226 72438345</InfoRow>
        </div>
        <div className="w-full lgl:w-1/2">
          <InfoRow label={c.email}>
            <a href="mailto:astridgansonre@gmail.com" className="break-all hover:text-designColor">
              astridgansonre@gmail.com
            </a>
          </InfoRow>
          <InfoRow label={c.freelance}>{c.available}</InfoRow>
        </div>
      </div>

      <div className="w-full mt-10">
        <Title title={t.titles.send[0]} subTitle={t.titles.send[1]} />
        {status && status.ok ? (
          <p className="text-center text-base font-titleFont p-10 text-designColor bg-designColor/10 rounded-2xl mx-6">
            {c.success(status.name)}
          </p>
        ) : (
          <form className="p-6 flex flex-col gap-6" onSubmit={handleSend} noValidate>
            <div className="w-full flex flex-col lgl:flex-row gap-4 lgl:gap-10 justify-between">
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-sm text-textColor/70">
                  {c.name}
                  <input
                    onChange={(e) => {
                      setClientName(e.target.value);
                      setErrors((err) => ({ ...err, name: false }));
                    }}
                    value={clientName}
                    className={`${fieldClass(errors.name)} mt-2`}
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder={c.namePlaceholder}
                  />
                </label>
                {errors.name && <span className="text-sm text-red-500">{c.errName}</span>}
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-sm text-textColor/70">
                  {c.email}
                  <input
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((err) => ({ ...err, email: false }));
                    }}
                    value={email}
                    className={`${fieldClass(errors.email)} mt-2`}
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder={c.emailPlaceholder}
                  />
                </label>
                {errors.email && <span className="text-sm text-red-500">{c.errEmail}</span>}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-textColor/70">
                {c.message}
                <textarea
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setErrors((err) => ({ ...err, message: false }));
                  }}
                  value={message}
                  className={`${fieldClass(errors.message)} mt-2 resize-none`}
                  placeholder={c.messagePlaceholder}
                  name="message"
                  rows="4"
                ></textarea>
              </label>
              {errors.message && <span className="text-sm text-red-500">{c.errMessage}</span>}
            </div>
            {status && status.ok === false && (
              <p className="text-sm text-red-500">{c.failure}</p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="text-base px-6 w-fit h-12 flex items-center gap-2 justify-center text-slate-950 bg-designColor rounded-xl hover:shadow-greenShadow duration-200 font-semibold disabled:opacity-60"
            >
              {c.send} <FiSend />
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Contact;
