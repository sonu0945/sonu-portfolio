import { motion } from 'framer-motion';
import { Github, ExternalLink, Linkedin, Mail, Phone, GraduationCap } from 'lucide-react';
import Resume from './Resume';
import { me, skills, jobs, projects, education } from '../data';
const Section = ({ id, title, children }) => (
  <motion.section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16"
    initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:0.05 }}>
    <h2 className="mb-8 text-3xl font-bold">{title}</h2>{children}
  </motion.section>);
const Tags = ({ list }) => <ul className="flex flex-wrap gap-2">{list.map(s =>
  <motion.li key={s} whileHover={{ y:-3 }} className="rounded-md bg-blue/10 px-3 py-1 text-sm text-blue-200">{s}</motion.li>)}</ul>;
const Points = ({ list }) => <ul className="list-disc space-y-2 pl-5 marker:text-mint">{list.map(p => <li key={p}>{p}</li>)}</ul>;
const Link = ({ href, icon:I, children }) => href
  ? <a href={href} target="_blank" rel="noreferrer" className="btn border border-white/20 text-white"><I size={16}/>{children}</a>
  : <span className="inline-flex items-center gap-2 py-3 text-sm text-slate-400"><I size={16}/>{children} link coming soon</span>;
export default function Sections() {
  return (<>
    <Section id="about" title="About me">
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4 leading-relaxed">{me.about.map(p => <p key={p}>{p}</p>)}</div>
        <ul className="space-y-4">{me.highlights.map(h => <li key={h} className="border-l-2 border-mint pl-4 font-display text-lg text-white">{h}</li>)}</ul>
      </div>
    </Section>
    <Section id="skills" title="Technical skills">
      <div className="grid gap-5 md:grid-cols-2">{Object.entries(skills).map(([k,v]) =>
        <div key={k} className="card"><h3 className="mb-4 text-lg">{k}</h3><Tags list={v}/></div>)}</div>
    </Section>
    <Section id="experience" title="Experience">
      <ol className="space-y-10 border-l border-blue/40 pl-6">{jobs.map(j =>
        <li key={j.company} className="relative"><span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-mint"/>
          <h3 className="text-xl">{j.role}, {j.company}</h3><p className="mb-3 text-sm text-mint">{j.dates}</p><Points list={j.points}/></li>)}</ol>
    </Section>
    <Section id="projects" title="Personal projects">
      <div className="grid gap-6 md:grid-cols-2">{projects.map(p =>
        <motion.article key={p.title} whileHover={{ y:-6 }} className="card flex flex-col gap-5">
          <h3 className="text-xl">{p.title}</h3><Points list={p.points}/><Tags list={p.tech}/>
          <div className="mt-auto flex flex-wrap gap-4"><Link href={p.repo} icon={Github}>GitHub</Link>{p.demo && <Link href={p.demo} icon={ExternalLink}>Live demo</Link>}</div>
        </motion.article>)}</div>
    </Section>
    <Section id="education" title="Education">
      <div className="card flex gap-4"><GraduationCap className="shrink-0 text-mint"/><div><h3 className="text-xl">{education.degree}</h3>
        <p>{education.school}</p><p>{education.years}, CGPA {education.cgpa}</p></div></div>
    </Section>
    <Resume/>
    <Section id="contact" title="Get in touch">
      <p className="mb-6">Based in {me.location}. Email is the best way to reach me.</p>
      <div className="flex flex-wrap gap-3">
        <Link href={`mailto:${me.email}`} icon={Mail}>{me.email}</Link>
        <Link href={`tel:${me.phone.replace(/ /g,'')}`} icon={Phone}>{me.phone}</Link>
        <Link href={me.linkedin} icon={Linkedin}>LinkedIn</Link><Link href={me.github} icon={Github}>GitHub</Link>
      </div>
    </Section>
  </>);
}
