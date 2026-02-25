import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Download, Search, Youtube, Instagram, X, Users } from "lucide-react";

interface PDF {
  id: number;
  title: string;
  filename: string;
  upload_date: string;
  downloads: number;
}

export default function Home() {
  const navigate = useNavigate();
  const [pdfs, setPdfs] = useState<PDF[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState<PDF | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", country: "" });
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/pdfs")
      .then((res) => res.json())
      .then((data) => {
        setPdfs(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });

    const hasAccess = localStorage.getItem("nextra_access");
    const popupShown = localStorage.getItem("nextra_popup_shown");
    
    if (!hasAccess && !popupShown) {
      const timer = setTimeout(() => {
        setShowModal(true);
        localStorage.setItem("nextra_popup_shown", "true");
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [navigate]);

  const filteredPdfs = pdfs.filter((pdf) =>
    pdf.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleDownloadClick = (pdf: PDF) => {
    const hasAccess = localStorage.getItem("nextra_access");
    if (hasAccess) {
      triggerDownload(pdf);
    } else {
      setSelectedPdf(pdf);
      setShowModal(true);
    }
  };

  const triggerDownload = async (pdf: PDF) => {
    try {
      await fetch(`/api/pdfs/${pdf.id}/download`, { method: "POST" });
      setPdfs(pdfs.map(p => p.id === pdf.id ? { ...p, downloads: (p.downloads || 0) + 1 } : p));
    } catch (error) {
      console.error("Failed to increment download count:", error);
    }

    const link = document.createElement("a");
    link.href = `/uploads/${pdf.filename}`;
    link.download = pdf.filename;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.country) {
      setFormError("All fields are required.");
      return;
    }
    if (!formData.email.toLowerCase().endsWith("@gmail.com")) {
      setFormError("Email must be a @gmail.com address.");
      return;
    }

    setIsSubmitting(true);
    setFormError("");

    try {
      await fetch("https://script.google.com/macros/s/AKfycbyMQLTbq6Vl2QU8kxvMVPxvaRlXQ5cWHe7WUP0GGmN5hDf-Az4wD4Dl0Y5cdIUd48n-/exec", {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          fullName: formData.name,
          full_name: formData.name,
          "Full Name": formData.name,
          email: formData.email,
          country: formData.country,
          pdf_title: selectedPdf?.title || "Unknown PDF"
        })
      });

      localStorage.setItem("nextra_access", "true");
      setShowModal(false);
      if (selectedPdf) {
        triggerDownload(selectedPdf);
      }
    } catch (error: any) {
      console.error("Error submitting form:", error);
      setFormError("Failed to submit your details. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center max-w-2xl mx-auto space-y-6">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-stone-900">
            Free Knowledge, <span className="text-yellow-600">Accessible to All</span>
          </h1>
          <p className="text-stone-600 text-lg">
            Browse and download our collection of high-quality PDF resources.
          </p>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="https://youtube.com/@nextratutor?si=yv7alEwEpx9H-xG9"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-white border border-stone-200 text-stone-700 hover:text-red-600 hover:border-red-200 hover:bg-red-50 rounded-full text-sm font-medium transition-all shadow-sm"
          >
            <Youtube size={16} />
            YouTube Channel
          </a>
          <a
            href="https://instagram.com/nextra_777"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-white border border-stone-200 text-stone-700 hover:text-pink-600 hover:border-pink-200 hover:bg-pink-50 rounded-full text-sm font-medium transition-all shadow-sm"
          >
            <Instagram size={16} />
            Instagram
          </a>
        </div>
      </div>

      <div className="relative max-w-md mx-auto">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-stone-400" />
        </div>
        <input
          type="text"
          placeholder="Search PDFs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-2xl border border-yellow-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-yellow-200 border-t-yellow-500 rounded-full animate-spin" />
        </div>
      ) : filteredPdfs.length === 0 ? (
        <div className="text-center py-12 text-stone-500 bg-white/50 rounded-3xl border border-yellow-100">
          <FileText className="h-12 w-12 mx-auto text-yellow-300 mb-3" />
          <p>No PDFs found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPdfs.map((pdf) => (
            <div
              key={pdf.id}
              className="group bg-white rounded-3xl p-6 border border-yellow-100 shadow-sm hover:shadow-md hover:border-yellow-300 transition-all duration-300 flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded-2xl bg-yellow-50 flex items-center justify-center text-yellow-600 mb-4 group-hover:scale-110 transition-transform">
                <FileText size={24} />
              </div>
              <h3 className="font-medium text-lg text-stone-900 mb-2 line-clamp-2">
                {pdf.title}
              </h3>
              <div className="flex items-center justify-between mt-auto mb-6">
                <p className="text-xs text-stone-400">
                  Added {new Date(pdf.upload_date).toLocaleDateString()}
                </p>
                <p className="text-xs font-medium text-yellow-700 bg-yellow-50 px-2 py-1 rounded-md flex items-center gap-1">
                  <Users size={12} />
                  {pdf.downloads || 0} accesses
                </p>
              </div>
              <button
                onClick={() => handleDownloadClick(pdf)}
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-yellow-100 text-yellow-800 rounded-xl font-medium hover:bg-yellow-200 transition-colors"
              >
                <Download size={18} />
                Download PDF
              </button>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between bg-stone-50/50">
              <h3 className="font-semibold text-lg text-stone-900">Request Access</h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 text-stone-400 hover:text-stone-600 hover:bg-stone-100 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
              <p className="text-sm text-stone-600 mb-2">
                Please provide your details to access the PDF roadmaps. You only need to do this once.
              </p>
              
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@gmail.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Country</label>
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  placeholder="Your country"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all"
                />
              </div>

              {formError && (
                <p className="text-red-500 text-sm font-medium">{formError}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 py-3 px-4 rounded-xl font-medium text-yellow-900 bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-yellow-900/30 border-t-yellow-900 rounded-full animate-spin" />
                ) : (
                  selectedPdf ? "Get Access & Download" : "Get Access"
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
