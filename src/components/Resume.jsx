import { motion } from 'framer-motion';
import { Download, Eye, FileText } from 'lucide-react';
import { me } from '../data';
const btn = 'btn w-full justify-center sm:w-auto';
export default function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
      <div className="card flex flex-col items-center gap-8 !p-8 text-center md:flex-row md:text-left">
        <motion.div aria-hidden="true" className="rounded-2xl border border-mint/30 bg-mint/10 p-6 text-mint"
          animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity }}><FileText size={56}/></motion.div>
        <div className="w-full flex-1">
          <h2 className="text-2xl font-bold sm:text-3xl">Want to Know More About My Experience?</h2>
          <p className="my-3">Download my latest resume to explore my professional experience, technical skills, education and AI/ML projects.</p>
          <p className="font-display text-lg text-white">{me.name}</p>
          <p className="mb-5 text-mint">{me.roles[0]}</p>
          {__HAS_RESUME__ ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <a href={me.resume} download="Sonu_Kushwaha_Resume.pdf" className={`${btn} bg-blue text-ink`}><Download size={18}/>Download Resume (PDF)</a>
              <a href={me.resume} target="_blank" rel="noreferrer" className={`${btn} border border-white/25 text-white`}><Eye size={18}/>View Resume</a>
            </div>
          ) : (
            <p className="rounded-lg border border-dashed border-white/30 p-4">My resume will be available here soon. Email me at <a className="break-all text-mint underline" href={`mailto:${me.email}`}>{me.email}</a> to request a copy.</p>
          )}
        </div>
      </div>
    </section>
  );
}
