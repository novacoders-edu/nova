import { useRef, useState } from "react";
import { ChevronDown, FileUp, Loader2, Plus, Upload } from "lucide-react";
import { certificateAPI } from "../../api/api";
import { notify } from "../ui/Toastify";

const certificateTypes = [
  "Internship",
  "Employment",
  "Participation",
  "Achievement",
  "Winner",
  "Runner-up",
  "Volunteer",
  "Organizer",
  "Coordinator",
  "Mentorship",
  "Training",
  "Workshop",
  "Course Completion",
  "Community Contribution",
  "Letter of Recommendation",
  "Other",
];

const programTypes = [
  "Event",
  "Internship",
  "Project",
  "Training",
  "Workshop",
  "Community",
  "Employment",
  "Other",
];

const initialCertificate = {
  certificateId: "",
  recipient: { name: "", email: "", college: "" },
  certificateType: "Workshop",
  department: "",
  role: "Participant",
  program: { name: "", type: "Event" },
  endDate: "",
  duration: "",
  issueDate: "",
  issuedBy: "Nova Coders",
  isValid: true,
  certificateUrl: "",
};

const inputClass =
  "w-full rounded-xl border border-slate-700/50 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition-all duration-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30 focus:bg-slate-950/90 hover:border-slate-600";

const FormInput = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder,
  pattern,
}) => (
  <label className="min-w-0 space-y-1.5 text-sm text-slate-300">
    <span>{label}</span>
    <input
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      required={required}
      placeholder={placeholder}
      pattern={pattern}
      className={`${inputClass} min-w-0`}
    />
  </label>
);

const FormSelect = ({ label, name, value, onChange, options }) => (
  <label className="min-w-0 space-y-1.5 text-sm text-slate-300">
    <span>{label}</span>
    <span className="relative block">
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`${inputClass} appearance-none pr-10`}
      >
        {options.map((option) => (
          <option key={option} value={option} className="bg-slate-900">
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        aria-hidden="true"
      />
    </span>
  </label>
);

const CertificateManager = () => {
  const [certificate, setCertificate] = useState(initialCertificate);
  const [bulkText, setBulkText] = useState("");
  const [loading, setLoading] = useState(null);
  const fileInputRef = useRef(null);

  const updateCertificate = (event) => {
    const { name, value } = event.target;
    const [group, field] = name.split(".");

    setCertificate((current) => {
      return {
        ...current,
        [group]: field ? { ...current[group], [field]: value } : value,
      };
    });
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    setLoading("create");

    const payload = {
      ...certificate,
      endDate: certificate.endDate || undefined,
      issueDate: certificate.issueDate || undefined,
      duration: certificate.duration.trim() || undefined,
      certificateUrl: certificate.certificateUrl.trim() || undefined,
    };
    const result = await certificateAPI.addCertificate(payload);

    if (result.success) {
      notify.success(
        result.data?.message || "Certificate created successfully.",
      );
      setCertificate(initialCertificate);
    } else {
      notify.error(
        result.error?.error ||
          result.error?.message ||
          "Failed to create certificate.",
      );
    }
    setLoading(null);
  };

  const parseBulkFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setBulkText(String(reader.result || ""));
    reader.onerror = () => notify.error("Unable to read the selected file.");
    reader.readAsText(file);
    event.target.value = "";
  };

  const handleBulkUpload = async () => {
    let certificates;
    try {
      certificates = JSON.parse(bulkText);
      if (!Array.isArray(certificates) || certificates.length === 0) {
        throw new Error("Bulk data must be a non-empty JSON array.");
      }
    } catch (error) {
      notify.error(error.message || "Enter valid JSON array data.");
      return;
    }

    setLoading("bulk");
    const result = await certificateAPI.bulkUploadCertificates(certificates);
    if (result.success) {
      notify.success(
        result.data?.message || `${certificates.length} certificates uploaded.`,
      );
      setBulkText("");
    } else {
      const details = Array.isArray(result.error?.error)
        ? result.error.error.join(", ")
        : result.error?.message || result.error?.error;
      notify.error(details || "Bulk upload failed.");
    }
    setLoading(null);
  };

  return (
    <div className="grid min-w-0 gap-4 sm:gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <section className="min-w-0 rounded-2xl border border-slate-800/60 bg-slate-900/70 p-4 shadow-xl backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/20 sm:p-6">
        <div className="mb-6 flex items-start gap-3">
          <div className="shrink-0 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-300 shadow-lg shadow-emerald-500/10">
            <Plus className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white sm:text-xl">
              Create certificate
            </h2>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Add one certificate to the database.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleCreate}
          className="grid min-w-0 gap-4 sm:grid-cols-2"
        >
          <FormInput
            label="Certificate ID"
            name="certificateId"
            value={certificate.certificateId}
            onChange={updateCertificate}
            required
            placeholder="e.g., NC-001"
            pattern="[A-Za-z0-9-]+"
          />
          <FormSelect
            label="Certificate type"
            name="certificateType"
            value={certificate.certificateType}
            onChange={updateCertificate}
            options={certificateTypes}
          />
          <FormInput
            label="Recipient name"
            name="recipient.name"
            value={certificate.recipient.name}
            onChange={updateCertificate}
            required
          />
          <FormInput
            label="Recipient email"
            name="recipient.email"
            type="email"
            value={certificate.recipient.email}
            onChange={updateCertificate}
            required
          />
          <FormInput
            label="College / Organization"
            name="recipient.college"
            value={certificate.recipient.college}
            onChange={updateCertificate}
            required
          />
          <FormInput
            label="Role / position"
            name="role"
            value={certificate.role}
            onChange={updateCertificate}
            required
          />
          <FormInput
            label="Department"
            name="department"
            value={certificate.department}
            onChange={updateCertificate}
          />
          <FormInput
            label="Program name"
            name="program.name"
            value={certificate.program.name}
            onChange={updateCertificate}
          />
          <FormSelect
            label="Program type"
            name="program.type"
            value={certificate.program.type}
            onChange={updateCertificate}
            options={programTypes}
          />
          <FormInput
            label="Issue date"
            name="issueDate"
            type="date"
            value={certificate.issueDate}
            onChange={updateCertificate}
            required
          />
          <FormInput
            label="End date"
            name="endDate"
            type="date"
            value={certificate.endDate}
            onChange={updateCertificate}
          />
          <FormInput
            label="Duration"
            name="duration"
            value={certificate.duration}
            onChange={updateCertificate}
          />
          <FormInput
            label="Issued by"
            name="issuedBy"
            value={certificate.issuedBy}
            onChange={updateCertificate}
          />
          <FormInput
            label="Certificate file URL"
            name="certificateUrl"
            type="url"
            value={certificate.certificateUrl}
            onChange={updateCertificate}
          />

          <button
            type="submit"
            disabled={loading !== null}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 transition-all duration-200 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2 sm:text-base"
          >
            {loading === "create" ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Plus className="h-5 w-5" />
            )}
            {loading === "create" ? "Creating..." : "Create certificate"}
          </button>
        </form>
      </section>

      <section className="min-w-0 rounded-2xl border border-slate-800/60 bg-gradient-to-br from-slate-900/70 to-slate-900/50 p-4 shadow-xl backdrop-blur-sm sm:p-6">
        <div className="mb-6 flex items-start gap-3">
          <div className="shrink-0 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-300">
            <Upload className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white sm:text-xl">
              Bulk upload
            </h2>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Upload a JSON array of certificates.
            </p>
          </div>
        </div>

        <textarea
          value={bulkText}
          onChange={(event) => setBulkText(event.target.value)}
          placeholder={
            '[\n  {\n    "certificateId": "NC-001",\n    "recipient": { "name": "Recipient Name", "email": "name@example.com", "college": "College / Organization" },\n    "certificateType": "Workshop",\n    "role": "Participant",\n    "department": "Program Department",\n    "program": { "name": "Workshop Name", "type": "Event" },\n    "issueDate": "2026-09-27",\n    "endDate": "2026-09-27",\n    "duration": "1 day",\n    "issuedBy": "Nova Coders",\n    "certificateUrl": "https://example.com/certificate.pdf"\n  }\n]'
          }
          className={`${inputClass} min-h-48 max-w-full resize-y font-mono text-[11px] sm:min-h-56 sm:text-xs`}
        />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={loading !== null}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-700/50 bg-slate-800/30 px-3 py-3 text-xs font-semibold text-slate-200 transition-all duration-200 hover:border-emerald-400/50 hover:bg-slate-800/50 hover:text-emerald-300 disabled:opacity-60 sm:px-4 sm:text-sm"
          >
            <FileUp className="h-4 w-4" /> Choose JSON file
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={parseBulkFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={handleBulkUpload}
            disabled={loading !== null || !bulkText.trim()}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-3 text-xs font-bold text-white transition-all duration-200 hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4 sm:text-sm"
          >
            {loading === "bulk" ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Upload className="h-5 w-5" />
            )}
            {loading === "bulk" ? "Uploading..." : "Upload certificates"}
          </button>
        </div>
      </section>
    </div>
  );
};

export default CertificateManager;
