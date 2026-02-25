import { useState, useEffect, useRef } from "react";
import { Upload, Trash2, FileText, AlertCircle, CheckCircle2, Lock, Users } from "lucide-react";

interface PDF {
  id: number;
  title: string;
  filename: string;
  upload_date: string;
  downloads: number;
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [pdfs, setPdfs] = useState<PDF[]>([]);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [pdfToDelete, setPdfToDelete] = useState<number | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "GR777gulam7079") {
      setIsAuthenticated(true);
      setAuthError("");
    } else {
      setAuthError("Incorrect password");
    }
  };

  const fetchPdfs = () => {
    fetch("/api/pdfs")
      .then((res) => res.json())
      .then((data) => setPdfs(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchPdfs();
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-3xl border border-yellow-200 shadow-sm animate-in fade-in duration-500">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Lock size={32} />
          </div>
          <h1 className="text-2xl font-semibold text-stone-900">Admin Access</h1>
          <p className="text-stone-500 mt-2">Please enter the password to continue</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all text-center text-lg tracking-widest"
              autoFocus
            />
          </div>
          
          {authError && (
            <p className="text-red-500 text-sm text-center font-medium">{authError}</p>
          )}

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl font-medium text-yellow-900 bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-colors"
          >
            Access Dashboard
          </button>
        </form>
      </div>
    );
  }

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setStatus({ type: "error", message: "Please select a file." });
      return;
    }

    setUploading(true);
    setStatus(null);

    const formData = new FormData();
    formData.append("pdf", file);
    formData.append("title", title || file.name);

    try {
      const res = await fetch("/api/pdfs", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Upload failed");
      }

      setStatus({ type: "success", message: "PDF uploaded successfully!" });
      setTitle("");
      setFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      fetchPdfs();
    } catch (error: any) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = (id: number) => {
    setPdfToDelete(id);
  };

  const confirmDelete = async () => {
    if (pdfToDelete === null) return;
    try {
      const res = await fetch(`/api/pdfs/${pdfToDelete}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete");
      
      fetchPdfs();
      setStatus({ type: "success", message: "PDF deleted successfully!" });
    } catch (error) {
      console.error(error);
      setStatus({ type: "error", message: "Failed to delete PDF" });
    } finally {
      setPdfToDelete(null);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-semibold text-stone-900 mb-2">Admin Dashboard</h1>
        <p className="text-stone-500">Manage your PDF collection</p>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-yellow-200 shadow-sm">
        <h2 className="text-xl font-medium text-stone-900 mb-6 flex items-center gap-2">
          <Upload className="text-yellow-500" size={20} />
          Upload New PDF
        </h2>

        <form onSubmit={handleUpload} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Document Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Leave blank to use filename"
              className="w-full px-4 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              PDF File
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-stone-300 border-dashed rounded-xl hover:border-yellow-400 transition-colors bg-stone-50/50">
              <div className="space-y-1 text-center">
                <FileText className="mx-auto h-12 w-12 text-stone-400" />
                <div className="flex text-sm text-stone-600 justify-center">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer rounded-md font-medium text-yellow-600 hover:text-yellow-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-yellow-500"
                  >
                    <span>Upload a file</span>
                    <input
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      accept="application/pdf"
                      className="sr-only"
                      ref={fileInputRef}
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                    />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-stone-500">
                  {file ? file.name : "PDF up to 50MB"}
                </p>
              </div>
            </div>
          </div>

          {status && (
            <div
              className={`p-4 rounded-xl flex items-start gap-3 ${
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-red-50 text-red-800 border border-red-200"
              }`}
            >
              {status.type === "success" ? (
                <CheckCircle2 className="shrink-0 mt-0.5" size={18} />
              ) : (
                <AlertCircle className="shrink-0 mt-0.5" size={18} />
              )}
              <p className="text-sm font-medium">{status.message}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={uploading || !file}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-yellow-900 bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {uploading ? "Uploading..." : "Upload Document"}
          </button>
        </form>
      </div>

      <div>
        <h2 className="text-xl font-medium text-stone-900 mb-6">Manage Documents</h2>
        <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm">
          {pdfs.length === 0 ? (
            <div className="p-8 text-center text-stone-500">
              No PDFs uploaded yet.
            </div>
          ) : (
            <ul className="divide-y divide-stone-100">
              {pdfs.map((pdf) => (
                <li key={pdf.id} className="p-4 sm:px-6 flex items-center justify-between hover:bg-stone-50 transition-colors">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-yellow-50 text-yellow-600 flex items-center justify-center shrink-0">
                      <FileText size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-stone-900 truncate">
                        {pdf.title}
                      </p>
                      <p className="text-xs text-stone-500 truncate flex items-center gap-2 mt-1">
                        <span>{pdf.filename}</span>
                        <span>•</span>
                        <span>{new Date(pdf.upload_date).toLocaleDateString()}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-yellow-600 font-medium bg-yellow-50 px-1.5 py-0.5 rounded">
                          <Users size={12} />
                          {pdf.downloads || 0}
                        </span>
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(pdf.id)}
                    className="ml-4 p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete PDF"
                  >
                    <Trash2 size={18} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {pdfToDelete !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-sm shadow-xl overflow-hidden animate-in zoom-in-95 duration-200 p-6 text-center">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle size={32} />
            </div>
            <h3 className="text-xl font-semibold text-stone-900 mb-2">Delete PDF?</h3>
            <p className="text-stone-500 mb-6">This action cannot be undone. The file will be permanently removed.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setPdfToDelete(null)}
                className="flex-1 py-3 px-4 rounded-xl font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 py-3 px-4 rounded-xl font-medium text-white bg-red-500 hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
