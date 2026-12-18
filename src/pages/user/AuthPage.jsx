import React, { useState } from "react";

const roleOptions = [
  { value: "user", label: "Attendee" },
  { value: "organizer", label: "Organizer" },
  { value: "admin", label: "Admin" },
];

export function AuthPage({ onLogin, onCancel }) {
  const [role, setRole] = useState("user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.trim().length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }
    const displayName = name.trim() || email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
    onLogin({ name: displayName, email: email.trim(), role });
  };

  return (
    <section className="flex min-h-[75vh] items-center bg-light-surface-container-low py-12 lg:py-16">
      <div className="mx-auto w-full max-w-md px-4">
        <div className="rounded-xl border border-light-outline-variant bg-light-surface p-6 shadow-sm sm:p-8">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-md bg-light-primary text-pure-white">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">account_circle</span>
            </div>
            <h1 className="font-headline text-headline-md text-deep-navy">Sign in to EventSphere</h1>
            <p className="mt-1 font-body text-body-md text-light-on-surface-variant">Choose a role to preview its EventSphere screens.</p>
          </div>
          <div className="mb-6 grid grid-cols-3 gap-1 rounded-lg bg-light-surface-container p-1">
            {roleOptions.map((option) => (
              <button key={option.value} type="button" onClick={() => setRole(option.value)} className={`rounded-md py-2 font-label text-label-sm transition-colors ${role === option.value ? "bg-light-surface text-deep-navy shadow-sm" : "text-light-on-surface-variant hover:text-deep-navy"}`} aria-pressed={role === option.value}>{option.label}</button>
            ))}
          </div>
          <form onSubmit={submit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="auth-name" className="mb-1 block font-label text-label-md text-deep-navy">Full Name (optional)</label>
              <input id="auth-name" type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder={role === "organizer" ? "e.g. Vadodara Arts Guild" : "e.g. Aarav Patel"} className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md text-deep-navy focus:border-brand-purple focus:outline-none" />
            </div>
            <div>
              <label htmlFor="auth-email" className="mb-1 block font-label text-label-md text-deep-navy">Email Address</label>
              <input id="auth-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md text-deep-navy focus:border-brand-purple focus:outline-none" />
            </div>
            <div>
              <label htmlFor="auth-password" className="mb-1 block font-label text-label-md text-deep-navy">Password</label>
              <input id="auth-password" type="password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter password" className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md text-deep-navy focus:border-brand-purple focus:outline-none" />
            </div>
            {error && <p className="rounded-md bg-error-soft p-2.5 font-body text-body-sm text-error" role="alert">{error}</p>}
            <button type="submit" className="w-full cursor-pointer rounded-md bg-light-primary py-3 font-label text-label-lg text-light-on-primary transition-colors hover:bg-brand-purple">Continue as {roleOptions.find((option) => option.value === role)?.label}</button>
          </form>
          <p className="mt-4 text-center font-body text-body-sm text-light-on-surface-variant">Frontend preview only. Sign-in is not connected to a backend.</p>
          <button type="button" onClick={onCancel} className="mt-5 w-full cursor-pointer font-label text-label-md text-light-on-surface-variant hover:text-deep-navy">Return to Home</button>
        </div>
      </div>
    </section>
  );
}
