import { CheckCircle } from "lucide-react";

export default function Trust() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-4 mb-12">
        <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} />
        </div>
        <h1 className="text-4xl font-semibold tracking-tight text-stone-900">
          Trust & Transparency
        </h1>
        <p className="text-stone-500 text-lg">
          Building confidence through real strategies.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-10 border border-yellow-100 shadow-sm space-y-8 text-stone-700 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">Who We Are</h2>
          <p>
            Nextra Tutor is an Online Earning Tutor platform. We are proudly supported by our active communities on YouTube and Instagram.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">What We Share</h2>
          <p>
            We regularly share proven AI earning ideas, USA online business strategies, and detailed roadmap updates to help you succeed.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">Official Resources</h2>
          <p>
            All PDF roadmaps available here are based directly on our content series. They are created and uploaded officially by our team.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">Verifiable Presence</h2>
          <p>
            Users can easily verify our consistency and transparency. Simply check our active social media presence and community feedback.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-stone-900">Our Focus</h2>
          <p>
            We focus entirely on real strategies, practical guidance, and delivering long-term value to our audience.
          </p>
        </section>
      </div>
    </div>
  );
}
