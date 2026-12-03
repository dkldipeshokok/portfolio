
import { Mail } from "lucide-react";
import { portfolio } from "../data/portfolio";

const Contact = () => {
  return (
    <section id="contact" className="px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Get In Touch
        </h2>

        <p className="text-gray-400 mb-8">
          Feel free to contact me for opportunities or collaboration.
        </p>

        <a
          href={`mailto:${portfolio.email}`}
          className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 text-slate-950 font-semibold hover:bg-cyan-400 transition"
        >
          <Mail size={18} />
          {portfolio.email}
        </a>
      </div>
    </section>
  );
};

export default Contact;
