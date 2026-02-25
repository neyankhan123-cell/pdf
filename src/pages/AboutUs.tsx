import { Globe } from "lucide-react";

export default function AboutUs() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-4 mb-12">
        <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Globe size={32} />
        </div>
        <h1 className="text-4xl font-semibold tracking-tight text-stone-900">
          About Nextra Tutor
        </h1>
        <p className="text-stone-500 text-lg">
          Empowering digital skills globally.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-10 border border-yellow-100 shadow-sm space-y-8 text-stone-700 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">Our Origins</h2>
          <p>
            Nextra Tutor was started from India. Our vision is to build a global online earning education platform accessible to everyone.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">Our Audience</h2>
          <p>
            We create content mainly for the USA and international audiences. We help those who want to start an online income using AI tools and modern digital business models.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">YouTube Channel</h2>
          <p>
            Our YouTube channel shares step-by-step earning series. We provide detailed roadmaps and scalable online business ideas for our viewers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">Instagram Channel</h2>
          <p>
            Our Instagram channel provides short-form tips and quick updates. We also share motivational content about online earning and AI business opportunities.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">Centralized Resources</h2>
          <p>
            We upload all official roadmap PDFs and earning series updates directly on our website. This ensures easy and free access for our entire community.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">Our Goal</h2>
          <p>
            Our ultimate goal is to help beginners start smart. We want to help you build valuable digital skills and create sustainable, long-term income streams.
          </p>
        </section>
      </div>
    </div>
  );
}
