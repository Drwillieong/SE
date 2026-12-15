"use client";

import Link from "next/link";
import { ArrowRight, KeyRound, MapPin, Phone, Mail, UserRound, CheckCircle2, AlertCircle, Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";

type Status = { tone: "success" | "error"; text: string } | null;

const inputClass =
  "h-11 w-full rounded-xl border border-[#E2DAD6] bg-white px-3 text-sm text-[#303039] placeholder:text-[#9A949A] outline-none transition focus:border-[#D9829A] focus:ring-2 focus:ring-[#D9829A]/25";
const primaryBtn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#D9829A] px-5 text-sm font-extrabold text-[#303039] transition hover:bg-[#cf7490] disabled:cursor-not-allowed disabled:opacity-50";
const secondaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-xl border border-[#E2DAD6] bg-white px-5 text-sm font-bold text-[#303039] transition hover:bg-[#F7F3F1]";

function Card({
  icon,
  title,
  description,
  action,
  children,
  className = "",
}: {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-3xl border border-[#E8E4E1] bg-white p-5 shadow-[0_10px_34px_-28px_rgba(48,48,57,.35)] sm:p-6 ${className}`}>
      <header className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#F7ECEF] text-[#8E4259]">{icon}</span>
          <div>
            <h2 className="font-heading text-lg font-extrabold leading-tight text-[#303039]">{title}</h2>
            {description && <p className="mt-0.5 text-sm text-[#6B656B]">{description}</p>}
          </div>
        </div>
        {action}
      </header>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function StatusMessage({ status }: { status: Status }) {
  return (
    <div aria-live="polite">
      {status && (
        <p
          className={`mb-4 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${
            status.tone === "success" ? "bg-[#EAF5EE] text-[#2F6B45]" : "bg-[#FBEAEA] text-[#A03A3A]"
          }`}
        >
          {status.tone === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          {status.text}
        </p>
      )}
    </div>
  );
}

function Field({
  label,
  hint,
  className = "",
  ...props
}: { label: string; hint?: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#6B656B]">{label}</span>
      <input {...props} className={inputClass} />
      {hint && <span className="mt-1 block text-xs text-[#8A848A]">{hint}</span>}
    </label>
  );
}

function PasswordField({
  label,
  className = "",
  ...props
}: { label: string; className?: string } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">) {
  const [visible, setVisible] = useState(false);
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#6B656B]">{label}</span>
      <span className="relative block">
        <input {...props} type={visible ? "text" : "password"} className={`${inputClass} pr-11`} />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          aria-pressed={visible}
          className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-xl text-[#6B656B] transition hover:text-[#8E4259] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9829A]/40"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </span>
    </label>
  );
}

function Detail({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <dt className="text-xs font-bold uppercase tracking-wide text-[#8A848A]">{label}</dt>
      <dd className="mt-1 text-sm font-semibold text-[#303039]">{value || <span className="font-normal text-[#9A949A]">Not provided</span>}</dd>
    </div>
  );
}

function EditButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="rounded-lg px-3 py-1.5 text-sm font-bold text-[#8E4259] transition hover:bg-[#F7ECEF]"
    >
      Edit
    </button>
  );
}

function FormActions({ saving, onCancel, submitLabel = "Save changes" }: { saving: boolean; onCancel?: () => void; submitLabel?: string }) {
  return (
    <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
      {onCancel && (
        <button type="button" onClick={onCancel} className={secondaryBtn}>
          Cancel
        </button>
      )}
      <button type="submit" disabled={saving} className={primaryBtn}>
        {saving ? "Saving…" : submitLabel}
      </button>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <main className="mx-auto w-full max-w-[96rem] animate-pulse px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-12 2xl:px-16" aria-busy="true">
      <div className="h-28 rounded-[1.8rem] bg-[#F1ECE9]" />
      <div className="mt-6 grid gap-6 lg:grid-cols-[300px_1fr] xl:grid-cols-[340px_1fr]">
        <div className="h-64 rounded-3xl bg-[#F1ECE9]" />
        <div className="space-y-6">
          <div className="h-48 rounded-3xl bg-[#F1ECE9]" />
          <div className="h-48 rounded-3xl bg-[#F1ECE9]" />
        </div>
      </div>
    </main>
  );
}

export default function ProfilePage() {
  const data = useQuery(api.users.me, {});
  const updateProfile = useMutation(api.users.updateProfile);
  const updateAddress = useMutation(api.users.updateAddress);
  const changePassword = useMutation(api.auth.changePassword);

  const profile = data?.profile;
  const address = data?.addresses?.[0];

  // Contact details
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [editing, setEditing] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileStatus, setProfileStatus] = useState<Status>(null);

  // Address
  const [barangay, setBarangay] = useState("");
  const [street, setStreet] = useState("");
  const [blockLot, setBlockLot] = useState("");
  const [landmark, setLandmark] = useState("");
  const [addressEditing, setAddressEditing] = useState(false);
  const [savingAddress, setSavingAddress] = useState(false);
  const [addressStatus, setAddressStatus] = useState<Status>(null);

  // Password
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState<Status>(null);

  function startEditProfile() {
    if (!profile) return;
    setFirstName(profile.firstName);
    setLastName(profile.lastName);
    setPhone(profile.phone);
    setProfileStatus(null);
    setEditing(true);
  }

  function startEditAddress() {
    if (!address) return;
    setBarangay(address.barangay);
    setStreet(address.street);
    setBlockLot(address.blockLot || "");
    setLandmark(address.landmark || "");
    setAddressStatus(null);
    setAddressEditing(true);
  }

  async function saveProfile(e: FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    setProfileStatus(null);
    try {
      await updateProfile({ firstName, lastName, phone });
      setProfileStatus({ tone: "success", text: "Contact details updated." });
      setEditing(false);
    } catch (err) {
      setProfileStatus({ tone: "error", text: err instanceof Error ? err.message : "Unable to update profile." });
    } finally {
      setSavingProfile(false);
    }
  }

  async function saveAddress(e: FormEvent) {
    e.preventDefault();
    if (!address) return;
    setSavingAddress(true);
    setAddressStatus(null);
    try {
      await updateAddress({
        addressId: address._id,
        label: address.label,
        barangay,
        street,
        blockLot: blockLot || undefined,
        landmark: landmark || undefined,
      });
      setAddressStatus({ tone: "success", text: "Pickup address updated." });
      setAddressEditing(false);
    } catch (err) {
      setAddressStatus({ tone: "error", text: err instanceof Error ? err.message : "Unable to update address." });
    } finally {
      setSavingAddress(false);
    }
  }

  async function savePassword(e: FormEvent) {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setPasswordStatus({ tone: "error", text: "New passwords do not match." });
      return;
    }
    setSavingPassword(true);
    setPasswordStatus(null);
    try {
      await changePassword({ currentPassword, newPassword });
      setPasswordStatus({ tone: "success", text: "Password changed." });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPasswordStatus({ tone: "error", text: err instanceof Error ? err.message : "Unable to change password." });
    } finally {
      setSavingPassword(false);
    }
  }

  if (!data) return <ProfileSkeleton />;

  const initials = profile
    ? `${profile.firstName?.[0] ?? ""}${profile.lastName?.[0] ?? ""}`.toUpperCase()
    : "";

  return (
    <main className="mx-auto w-full max-w-[96rem] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-12 2xl:px-16">
      {/* Header */}
      <section className="relative isolate overflow-hidden rounded-[1.8rem] border border-[#E7DDD8] bg-white px-5 py-7 shadow-[0_14px_44px_-30px_rgba(48,48,57,.25)] sm:px-8 sm:py-9">
        <div aria-hidden="true" className="absolute -right-14 -top-24 -z-10 size-64 rounded-full bg-[#F4E5E8] sm:size-80" />
        <p className="inline-flex items-center gap-2 rounded-full bg-[#F7ECEF] px-3 py-1.5 text-xs font-bold text-[#8E4259]">Your account</p>
        <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-[-.045em] text-[#303039] sm:text-4xl">Your profile</h1>
        <p className="mt-2 max-w-xl text-sm text-[#6B656B]">Keep your contact details, pickup address and password up to date so bookings go smoothly.</p>
      </section>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-7 xl:grid-cols-[340px_minmax(0,1fr)] xl:gap-9">
        {/* Summary sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-6">
          <div className="rounded-3xl border border-[#E8E4E1] bg-[#FCFBFA] p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <span className="grid size-16 shrink-0 place-items-center rounded-full bg-[#D9829A] font-heading text-xl font-extrabold text-[#303039]">
                {initials || <UserRound size={26} />}
              </span>
              <div className="min-w-0">
                <p className="truncate font-heading text-lg font-extrabold text-[#303039]">{profile?.fullName}</p>
                <p className="text-xs font-semibold text-[#8E4259]">Customer</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 border-t border-[#E8E4E1] pt-5 text-sm text-[#303039]">
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-[#8E4259]" />
                <span className="min-w-0 break-words">{profile?.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-[#8E4259]" />
                <span>{profile?.phone || "No phone added"}</span>
              </li>
              {address && (
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-[#8E4259]" />
                  <span>
                    {address.street}, {address.barangay}
                  </span>
                </li>
              )}
            </ul>
          </div>

          <Link href="/app/book" className={`${primaryBtn} w-full`}>
            Review booking details <ArrowRight size={16} />
          </Link>
        </aside>

        {/* Main content */}
        <div className="grid items-start gap-6 2xl:grid-cols-2">
          <Card
            icon={<UserRound size={20} />}
            title="Contact details"
            description="How we reach you about your bookings."
            action={profile && !editing ? <EditButton onClick={startEditProfile} label="Edit contact details" /> : undefined}
          >
            <StatusMessage status={profileStatus} />
            {profile && !editing ? (
              <dl className="grid gap-5 sm:grid-cols-2">
                <Detail label="Full name" value={profile.fullName} />
                <Detail label="Mobile number" value={profile.phone} />
                <Detail label="Email" value={profile.email} />
              </dl>
            ) : (
              <form onSubmit={saveProfile} className="grid gap-4 sm:grid-cols-2">
                <Field label="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} autoComplete="given-name" required />
                <Field label="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} autoComplete="family-name" required />
                <Field
                  label="Mobile number"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                  className="sm:col-span-2"
                  required
                />
                <div className="sm:col-span-2">
                  <FormActions saving={savingProfile} onCancel={() => setEditing(false)} />
                </div>
              </form>
            )}
          </Card>

          <Card
            icon={<MapPin size={20} />}
            title="Pickup address"
            description="Where we collect your items."
            action={address && !addressEditing ? <EditButton onClick={startEditAddress} label="Edit pickup address" /> : undefined}
          >
            <StatusMessage status={addressStatus} />
            {!address ? (
              <p className="rounded-xl bg-[#F7F3F1] px-4 py-3 text-sm text-[#6B656B]">
                You haven’t saved a pickup address yet. It will appear here after your first booking.
              </p>
            ) : !addressEditing ? (
              <dl className="grid gap-5 sm:grid-cols-2">
                <Detail label="Street" value={address.street} />
                <Detail label="Barangay" value={address.barangay} />
                <Detail label="Block / lot" value={address.blockLot} />
                <Detail label="Landmark" value={address.landmark} />
              </dl>
            ) : (
              <form onSubmit={saveAddress} className="grid gap-4 sm:grid-cols-2">
                <Field label="Street" value={street} onChange={(e) => setStreet(e.target.value)} autoComplete="address-line1" required />
                <Field label="Barangay" value={barangay} onChange={(e) => setBarangay(e.target.value)} required />
                <Field label="Block / lot" hint="Optional" value={blockLot} onChange={(e) => setBlockLot(e.target.value)} autoComplete="address-line2" />
                <Field label="Landmark" hint="Optional — helps our rider find you" value={landmark} onChange={(e) => setLandmark(e.target.value)} />
                <div className="sm:col-span-2">
                  <FormActions saving={savingAddress} onCancel={() => setAddressEditing(false)} />
                </div>
              </form>
            )}
          </Card>

          <Card className="2xl:col-span-2" icon={<KeyRound size={20} />} title="Change password" description="Use a strong password you don’t use elsewhere.">
            <StatusMessage status={passwordStatus} />
            <form onSubmit={savePassword} className="grid gap-4 sm:grid-cols-2">
              <PasswordField
                label="Current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                autoComplete="current-password"
                className="sm:col-span-2"
                required
              />
              <PasswordField label="New password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} autoComplete="new-password" required />
              <PasswordField
                label="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                required
              />
              <div className="sm:col-span-2">
                <FormActions saving={savingPassword} submitLabel="Change password" />
              </div>
            </form>
          </Card>
        </div>
      </div>
    </main>
  );
}