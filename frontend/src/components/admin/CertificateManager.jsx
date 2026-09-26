import { useRef, useState } from "react";
import { FileUp, Loader2, Plus, Upload } from "lucide-react";
import { certificateAPI } from "../../api/api";
import { notify } from "../ui/Toastify";

const initialCertificate = {
  certificateId: "",
  name: "",
  email: "",
  college: "",
  eventName: "",
  role: "Participant",
  issueDate: "",
  isValid: true,
  issuedBy: "Nova Coders",
};

const CertificateManager = () => {
  const [certificate, setCertificate] = useState(initialCertificate);
  const [bulkText, setBulkText] = useState("");
  const [loading, setLoading] = useState(null);
  const fileInputRef = useRef(null);

  const updateCertificate = (event) => {
    const { name, value, type, checked } = event.target;
    setCertificate((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    setLoading("create");

    const payload = {
      ...certificate,
      issueDate: certificate.issueDate || undefined,
    };
    const result = await certificateAPI.addCertificate(payload);

    if (result.success) {
      notify.success(result.data?.message || "Certificate created successfully.");
      setCertificate(initialCertificate);
    } else {
      notify.error(result.error?.error || result.error?.message || "Failed to create certificate.");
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
      notify.success(result.data?.message || `${certificates.length} certificates uploaded.`);
      setBulkText("");
    } else {
      const details = Array.isArray(result.error?.error)
        ? result.error.error.join(", ")
        : result.error?.message || result.error?.error;
      notify.error(details || "Bulk upload failed.");
    }
    setLoading(null);
  };

  const inputClass =
    "w-full rounded-xl border border-slate-700/50 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition-all duration-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30 focus:bg-slate-950/90 hover:border-slate-600";

  return (
    <div className="grid min-w-0 gap-4 sm:gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <section className="min-w-0 rounded-2xl border border-slate-800/60 bg-slate-900/70 p-4 shadow-xl backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/20 sm:p-6">
        <div className="mb-6 flex items-start gap-3">
          <div className="shrink-0 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-300 shadow-lg shadow-emerald-500/10">
            <Plus className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white sm:text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Create certificate</h2>
            <p className="text-xs text-slate-400 sm:text-sm mt-1">Add one certificate to the database.</p>
          </div>
        </div>

        <form onSubmit={handleCreate} className="grid min-w-0 gap-4 sm:grid-cols-2">
          {[
            ["certificateId", "Certificate ID", "text"],
            ["name", "Recipient name", "text"],
            ["email", "Recipient email", "email"],
            ["college", "College / institution", "text"],
            ["eventName", "Event name", "text"],
            ["role", "Role", "text"],
            ["issueDate", "Issue date", "date"],
            ["issuedBy", "Issued by", "text"],
          ].map(([name, label, type]) => (
            <label key={name} className="space-y-1.5 text-sm text-slate-300">
              <span>{label}</span>
              <input
                required={!["eventName", "issueDate", "role", "issuedBy"].includes(name)}
                name={name}
                type={type}
                value={certificate[name]}
                onChange={updateCertificate}
                className={`${inputClass} min-w-0`}
              />
            </label>
          ))}

          <label className="flex items-start gap-2 text-xs text-slate-300 sm:col-span-2 sm:text-sm">
            <input
              name="isValid"
              type="checkbox"
              checked={certificate.isValid}
              onChange={updateCertificate}
              className="h-4 w-4 accent-emerald-400"
            />
            Certificate is valid and publicly verifiable
          </label>

          <button
            type="submit"
            disabled={loading !== null}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/30 transition-all duration-200 hover:bg-emerald-400 hover:shadow-emerald-500/50 hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 sm:col-span-2 sm:text-base"
          >
            {loading === "create" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Plus className="h-5 w-5" />}
            {loading === "create" ? "Creating..." : "Create certificate"}
          </button>
        </form>
      </section>

      <section className="min-w-0 rounded-2xl border border-slate-800/60 bg-gradient-to-br from-slate-900/70 to-slate-900/50 p-4 shadow-xl backdrop-blur-sm sm:p-6 hover:border-emerald-500/20 transition-all duration-300">
        <div className="mb-6 flex items-start gap-3">
          <div className="shrink-0 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 p-3 text-emerald-300 border border-emerald-500/20 shadow-lg shadow-emerald-500/10">
            <Upload className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white sm:text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Bulk upload</h2>
            <p className="text-xs text-slate-400 sm:text-sm mt-1">Upload a JSON array of certificates.</p>
          </div>
        </div>

        <textarea
          value={bulkText}
          onChange={(event) => setBulkText(event.target.value)}
          placeholder='[{"certificateId":"NC-001","name":"...","email":"...","college":"..."}]'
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
          <input ref={fileInputRef} type="file" accept="application/json,.json" onChange={parseBulkFile} className="hidden" />
          <button
            type="button"
            onClick={handleBulkUpload}
            disabled={loading !== null || !bulkText.trim()}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-3 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-500/30 transition-all duration-200 hover:shadow-emerald-500/50 hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 sm:px-4 sm:text-sm"
          >
            {loading === "bulk" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" />}
            {loading === "bulk" ? "Uploading..." : "Upload certificates"}
          </button>
        </div>
      </section>
    </div>
  );
};

export default CertificateManager;
