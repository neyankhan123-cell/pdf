import { MessageCircle, Youtube, Instagram } from "lucide-react";

export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-4 mb-12">
        <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <MessageCircle size={32} />
        </div>
        <h1 className="text-4xl font-semibold tracking-tight text-stone-900">
          Contact Us
        </h1>
        <p className="text-stone-500 text-lg">
          Connect with us on our official platforms.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-10 border border-yellow-100 shadow-sm space-y-6 text-stone-700 leading-relaxed">
        <p>
          Thank you for visiting Nextra Tutor.
        </p>
        
        <p>
          If you have questions about our online earning roadmaps, AI business ideas, or earning series updates, you can connect with us through our official social media platforms.
        </p>
        
        <p>
          We are active on our YouTube channel, where we publish step-by-step earning series, detailed roadmap explanations, and USA-focused online income strategies. You can comment on our videos to ask questions or get clarification about any topic.
        </p>
        
        <p>
          You can also reach us through our Instagram channel, where we share short updates, quick earning tips, and important announcements related to new roadmap PDFs. You may send us a direct message or interact through comments.
        </p>
        
        <p>
          We regularly check our social media platforms and try to respond as quickly as possible.
        </p>
        
        <p>
          For official updates, new roadmap releases, and earning series notifications, make sure to follow and subscribe to our channels.
        </p>
        
        <p className="font-medium text-stone-900">
          We look forward to connecting with you and helping you start your online earning journey.
        </p>

        <div className="pt-6 mt-6 border-t border-yellow-100 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://youtube.com/@nextratutor?si=yv7alEwEpx9H-xG9"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl font-medium transition-colors"
          >
            <Youtube size={20} />
            Subscribe on YouTube
          </a>
          <a
            href="https://instagram.com/nextra_777"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-pink-50 text-pink-600 hover:bg-pink-100 rounded-xl font-medium transition-colors"
          >
            <Instagram size={20} />
            Follow on Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
