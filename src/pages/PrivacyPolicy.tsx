import { ShieldCheck } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-4 mb-12">
        <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <ShieldCheck size={32} />
        </div>
        <h1 className="text-4xl font-semibold tracking-tight text-stone-900">
          Privacy Policy
        </h1>
        <p className="text-stone-500 text-lg">
          Simple, transparent, and secure.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-10 border border-yellow-100 shadow-sm space-y-8 text-stone-700 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">Data Collection</h2>
          <p>
            We collect basic user information, such as your name, email address, and country. This happens only when you request access to our PDF roadmaps and resources.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">Data Protection</h2>
          <p>
            Your privacy is our priority. We do not sell, trade, or share your personal data with any third parties under any circumstances.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">Data Usage</h2>
          <p>
            The information we collect is used strictly for communication purposes. We use it to send you the requested resources and important updates regarding our platform.
          </p>
        </section>
      </div>
    </div>
  );
}
