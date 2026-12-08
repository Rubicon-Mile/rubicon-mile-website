"use client";

import { FormEvent, useState } from "react";

const OPERATIONS_EMAIL = "operations@rubiconmile.com";

type FormState = {
  name: string;
  contact: string;
  homeBase: string;
  equipment: string;
  trailer: string;
  lanes: string;
};

const initialState: FormState = {
  name: "",
  contact: "",
  homeBase: "",
  equipment: "tractor",
  trailer: "",
  lanes: "",
};

export function LeaseInquiryForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [help, setHelp] = useState("");
  const [invalid, setInvalid] = useState<Partial<Record<keyof FormState, boolean>>>(
    {},
  );

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextInvalid: Partial<Record<keyof FormState, boolean>> = {
      name: form.name.trim().length < 2,
      contact: form.contact.trim().length < 5,
      homeBase: form.homeBase.trim().length < 2,
      equipment: form.equipment.trim().length < 1,
    };

    setInvalid(nextInvalid);

    if (Object.values(nextInvalid).some(Boolean)) {
      setHelp("Add name, contact, base, and truck type.");
      return;
    }

    const body = [
      "Lease-on inquiry",
      "",
      `Name: ${form.name.trim()}`,
      `Email or phone: ${form.contact.trim()}`,
      `Home base: ${form.homeBase.trim()}`,
      `Truck type: ${form.equipment}`,
      `Trailer type: ${form.trailer.trim() || "Not specified"}`,
      `Preferred lanes: ${form.lanes.trim() || "Not specified"}`,
    ].join("\n");

    window.location.href = `mailto:${OPERATIONS_EMAIL}?subject=${encodeURIComponent(
      "Lease-on inquiry",
    )}&body=${encodeURIComponent(body)}`;
    setHelp("Opening email draft.");
  }

  return (
    <form className="inquiry entry" onSubmit={onSubmit} noValidate>
      <header className="entry__head">
        <span>Inquiry</span>
        <span className="num">ops desk</span>
      </header>
      <div className="notebook inquiry__grid">
        <label className="field">
          <span>Name</span>
          <input
            name="name"
            autoComplete="name"
            value={form.name}
            aria-invalid={invalid.name || undefined}
            onChange={(event) => update("name", event.target.value)}
            required
          />
        </label>
        <label className="field">
          <span>Email or phone</span>
          <input
            name="contact"
            autoComplete="email"
            value={form.contact}
            aria-invalid={invalid.contact || undefined}
            onChange={(event) => update("contact", event.target.value)}
            required
          />
        </label>
        <label className="field field--wide">
          <span>Home base</span>
          <input
            name="homeBase"
            value={form.homeBase}
            aria-invalid={invalid.homeBase || undefined}
            onChange={(event) => update("homeBase", event.target.value)}
            required
          />
        </label>
        <label className="field">
          <span>Truck</span>
          <select
            name="equipment"
            value={form.equipment}
            aria-invalid={invalid.equipment || undefined}
            onChange={(event) => update("equipment", event.target.value)}
            required
          >
            <option value="tractor">Tractor</option>
            <option value="box-truck">Box truck</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="field">
          <span>Trailer</span>
          <input
            name="trailer"
            value={form.trailer}
            onChange={(event) => update("trailer", event.target.value)}
          />
        </label>
        <label className="field field--wide">
          <span>Lanes</span>
          <textarea
            name="lanes"
            value={form.lanes}
            onChange={(event) => update("lanes", event.target.value)}
            rows={2}
          />
        </label>
      </div>
      <div className="entry__foot inquiry__actions">
        <button className="btn btn--primary" type="submit">
          Open email draft
        </button>
        <p className="inquiry__help" aria-live="polite">
          {help}
        </p>
      </div>
    </form>
  );
}
