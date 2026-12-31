import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { me } from '../data';
function Typing() {
  const [[r,n,del],set] = useState([0,0,false]);
  const still = useReducedMotion(), word = me.roles[r];
  useEffect(() => {
    if (still) return;
    const t = setTimeout(() => {
      if (!del && n === word.length) set([r,n,true]);
      else if (del && n === 0) set([(r+1) % me.roles.length,0,false]);
      else set([r,n + (del ? -1 : 1),del]);
    }, !del && n === word.length ? 1600 : del ? 30 : 65);
    return () => clearTimeout(t);
  }, [r,n,del,still]);
  return <p className="min-h-[4rem] font-display text-xl text-mint sm:text-2xl"><span className="sr-only">{me.roles.join(', ')}</span><span aria-hidden="true">{still ? me.roles[0] : word.slice(0,n)}|</span></p>;
}
export function Socials() {
  return <div className="flex gap-4">{[[Github,me.github,'GitHub'],[Linkedin,me.linkedin,'LinkedIn'],[Mail,`mailto:${me.email}`,'Email']].map(([I,href,label]) =>
    href ? <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="hover:text-mint"><I/></a> : null)}</div>;
}
const nodes = [[20,'Your data','text, images, tables'],[120,'Retrieval','finds relevant context'],[220,'LLM','reasons over it'],[320,'Answer','useful output']];
export default function Hero() {
  return (
    <section id="home" className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-28 lg:grid-cols-[1.4fr_1fr]">
      <div>
        {me.openToWork && <p className="mb-5 flex items-center gap-2 text-sm"><span className="h-2 w-2 rounded-full bg-mint"/>Open to opportunities</p>}
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">{me.name}</h1>
        <div className="mt-4"><Typing/></div>
        <p className="max-w-xl text-lg leading-relaxed">{me.intro}</p>
        <div className="my-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn bg-blue text-ink">Explore My Work</a>
          <a {...(__HAS_RESUME__ ? { href: me.resume, download: 'Sonu_Kushwaha_Resume.pdf' } : { href: '#resume' })} className="btn border border-white/25 !px-4 !py-2 self-center text-white"><Download size={14}/>Download Resume</a>
        </div>
        <Socials/>
      </div>
      <svg viewBox="0 0 280 390" role="img" aria-label="Diagram of a retrieval-augmented generation pipeline" className="mx-auto w-full max-w-xs">
        <path className="flow" d="M140 80V320" stroke="#34D399" strokeWidth="2"/>
        {nodes.map(([y,a,b],i) => <g key={a}>
          <rect x="30" y={y} width="220" height="62" rx="14" fill="#0E1528" stroke={i===2 ? '#34D399' : '#3B82F6'}/>
          <text x="140" y={y+27} textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700">{a}</text>
          <text x="140" y={y+46} textAnchor="middle" fill="#94A3B8" fontSize="12">{b}</text></g>)}
      </svg>
    </section>
  );
}
