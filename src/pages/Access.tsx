import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export default function Access() {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPdf = location.state?.pdf;

  const [formData, setFormData] = useState({ name: "", email: "", country: "" });
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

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
          pdf_title: selectedPdf?.title || "Requested Access"
        })
      });

      localStorage.setItem("nextra_access", "true");
      
      navigate("/");
      
      if (selectedPdf) {
        setTimeout(() => {
          const link = document.createElement("a");
          link.href = `/uploads/${selectedPdf.filename}`;
          link.download = selectedPdf.filename;
          link.target = "_blank";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }, 500);
      }
    } catch (error: any) {
      console.error("Error submitting form:", error);
      setFormError("Failed to submit your details. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 animate-in fade-in duration-500">
      <Link to="/" className="inline-flex items-center gap-2 text-stone-500 hover:text-stone-900 mb-8 transition-colors">
        <ArrowLeft size={16} />
        Back to Home
      </Link>

      <div className="bg-white rounded-3xl p-8 border border-yellow-200 shadow-sm">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShieldCheck size={32} />
          </div>
          <h1 className="text-2xl font-semibold text-stone-900">Request Access</h1>
          <p className="text-stone-500 mt-2">
            Please provide your details to access the PDF roadmaps. You only need to do this once.
          </p>
          {selectedPdf && (
            <p className="text-sm font-medium text-yellow-700 bg-yellow-50 py-2 px-4 rounded-lg mt-4 inline-block">
              Unlocking: {selectedPdf.title}
            </p>
          )}
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your full name"
              className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="name@gmail.com"
              className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Country</label>
            <input
              type="text"
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              placeholder="Your country"
              className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 transition-all"
            />
          </div>

          {formError && (
            <p className="text-red-500 text-sm text-center font-medium">{formError}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-4 py-3.5 px-4 rounded-xl font-medium text-yellow-900 bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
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
  );
}
