import { useState } from 'react';
import { certificates } from '../../data/certificates';
import { SectionTitle } from '../../components/common/SectionTitle';
import { CertificateCard } from '../../components/cards/CertificateCard';

export function Certificates() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(certificates.map((c) => c.category))];

  const visibleCertificates =
    filter === 'All'
      ? certificates
      : certificates.filter((c) => c.category === filter);

  return (
    <section id="certificates" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Verified Learning"
        title="Certifications &"
        highlight="Credentials"
        subtitle="Completed courses from NPTEL (IIT Kharagpur), Infosys Springboard, Cisco Networking Academy, and technical workshops."
      />

      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              filter === cat
                ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md shadow-indigo-500/20'
                : 'border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:border-indigo-500/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCertificates.map((cert) => (
          <CertificateCard key={cert.id} certificate={cert} />
        ))}
      </div>
    </section>
  );
}
