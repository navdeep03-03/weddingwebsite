import { useEffect, useRef, useState } from "react";
import { Check, Download } from "lucide-react";
import { experiences, studio, studioName } from "./content.js";
import { Botanical, Ornament, Reveal, TextLink } from "./ui.jsx";

const budgets = [
  "₹15–30 lakh",
  "₹30–60 lakh",
  "₹60 lakh–1 crore",
  "₹1 crore and above",
  "Still deciding",
];
const types = [
  ...experiences.map(({ weddingType }) => weddingType),
  "Traditional Indian wedding",
  "Still deciding",
];
const labels = {
  name: "Full name",
  email: "Email address",
  phone: "Phone number",
  date: "Wedding date",
  location: "Wedding location",
  budget: "Estimated budget",
  type: "Wedding type",
  guests: "Number of guests",
  message: "Additional details",
};

function SelectField({ name, options, value, onChange }) {
  const selection = onChange
    ? { value, onChange }
    : { defaultValue: value || "" };

  return (
    <label>
      {labels[name]} <span aria-hidden="true">*</span>
      <select name={name} {...selection} required>
        <option value="" disabled>
          Select {labels[name].toLowerCase()}
        </option>
        {options.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
    </label>
  );
}

export default function Enquiry({ interest }) {
  const [draft, setDraft] = useState({});
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const [type, setType] = useState("");
  const confirmation = useRef(null);
  const nameField = useRef(null);
  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  useEffect(() => {
    if (confirmed) confirmation.current?.focus();
    else if (draft.name) nameField.current?.focus();
  }, [confirmed, draft]);

  useEffect(() => {
    if (interest) {
      setType(interest.type);
      setConfirmed(false);
    }
  }, [interest]);

  function submit(event) {
    event.preventDefault();
    const fields = event.currentTarget.elements;
    const values = Object.fromEntries(
      [...new FormData(event.currentTarget)].map(([key, value]) => [
        key,
        value.trim(),
      ]),
    );
    const digits = values.phone.replace(/\D/g, "");
    if (!values.name || !values.location) {
      setError("Please add your name and preferred wedding location.");
      fields.namedItem(values.name ? "location" : "name").focus();
      return;
    }
    if (
      !/^\+?[\d(). -]+$/.test(values.phone) ||
      digits.length < 7 ||
      digits.length > 15
    ) {
      setError(
        "Enter a phone number with 7 to 15 digits, including the country code if applicable.",
      );
      fields.namedItem("phone").focus();
      return;
    }
    setError("");
    setDraft(values);
    setConfirmed(true);
  }

  function download() {
    const details = Object.entries(labels)
      .filter(([key]) => draft[key])
      .map(([key, label]) => label + ": " + draft[key]);
    const brief =
      studioName.toUpperCase() + " | WEDDING BRIEF\n\n" + details.join("\n");
    const url = URL.createObjectURL(
      new Blob([brief], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-wedding-brief.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section id="contact" className="section-space enquiry">
      <div className="wrap enquiry-grid">
        <Reveal className="enquiry-intro">
          <p className="eyebrow">Wedding enquiries</p>
          <h2>Tell us what you’re dreaming of.</h2>
          <Ornament />
          <p>
            A destination you love, a date you’re considering, or simply the
            people you want around you. Start wherever you are.
          </p>
          <Botanical />
        </Reveal>
        <div className="enquiry-card">
          {confirmed ? (
            <div className="confirmation" ref={confirmation} tabIndex={-1}>
              <span className="confirmation-icon">
                <Check strokeWidth={1.4} />
              </span>
              <h3>Your wedding brief is ready.</h3>
              <p>
                {draft.name.split(/\s+/)[0]}, your plans for {draft.location}{" "}
                are ready to download. Your details will stay on this page until
                you leave.
              </p>
              <p className="confirmation-summary">
                {draft.type} <span>·</span> {draft.guests} guests
              </p>
              <button className="button" type="button" onClick={download}>
                Download wedding brief <Download size={16} />
              </button>
              {studio.email && (
                <TextLink href={"mailto:" + studio.email}>
                  Email the studio
                </TextLink>
              )}
              <TextLink onClick={() => setConfirmed(false)}>
                Edit details
              </TextLink>
            </div>
          ) : (
            <form onSubmit={submit} aria-describedby="form-note">
              <div className="form-grid">
                <label>
                  Full name <span aria-hidden="true">*</span>
                  <input
                    name="name"
                    ref={nameField}
                    autoComplete="name"
                    maxLength={100}
                    defaultValue={draft.name}
                    placeholder="Your full name"
                    required
                  />
                </label>
                <label>
                  Email address <span aria-hidden="true">*</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    defaultValue={draft.email}
                    placeholder="you@example.com"
                    required
                  />
                </label>
                <label>
                  Phone number <span aria-hidden="true">*</span>
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={25}
                    defaultValue={draft.phone}
                    placeholder="+91"
                    required
                  />
                </label>
                <label>
                  Wedding date
                  <input
                    name="date"
                    type="date"
                    min={minDate}
                    defaultValue={draft.date}
                  />
                </label>
                <label>
                  Wedding location <span aria-hidden="true">*</span>
                  <input
                    name="location"
                    maxLength={150}
                    defaultValue={draft.location}
                    placeholder="City or venue"
                    required
                  />
                </label>
                <SelectField
                  name="budget"
                  options={budgets}
                  value={draft.budget}
                />
                <SelectField
                  name="type"
                  options={types}
                  value={type}
                  onChange={(event) => setType(event.target.value)}
                />
                <label>
                  Number of guests <span aria-hidden="true">*</span>
                  <input
                    name="guests"
                    type="number"
                    inputMode="numeric"
                    min="1"
                    step="1"
                    defaultValue={draft.guests}
                    placeholder="Approximate guest count"
                    required
                  />
                </label>
                <label className="full-width">
                  Additional details
                  <textarea
                    name="message"
                    rows={4}
                    maxLength={3000}
                    defaultValue={draft.message}
                    placeholder="What would make the celebration feel like yours?"
                  />
                </label>
              </div>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <button className="button" type="submit">
                Prepare Wedding Brief
              </button>
              <p className="form-note" id="form-note">
                The form prepares a brief on this page for you to download and
                share yourself.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
