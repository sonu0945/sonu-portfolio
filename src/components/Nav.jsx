import { useEffect, useState } from 'react';
import { Menu, X, ArrowUp } from 'lucide-react';
const ids = ['home','about','skills','experience','projects','education','resume','contact'];
export default function Nav() {
  const [open,setOpen] = useState(false), [active,setActive] = useState('home'), [top,setTop] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const end = innerHeight + scrollY >= document.body.scrollHeight - 4;
      setActive(end ? 'contact' : ids.filter(i => document.getElementById(i)?.getBoundingClientRect().top < 160).pop() || 'home');
      setTop(scrollY > 600);
    };
    addEventListener('scroll', onScroll, { passive:true }); onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, []);
  return (<>
    <header className="fixed inset-x-0 top-0 z-20 border-b border-white/10 bg-ink/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#home" className="font-display text-lg font-bold text-white">Sonu Kushwaha</a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
        <ul className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-4 bg-ink p-5 md:static md:flex md:flex-row md:bg-transparent md:p-0`}>
          {ids.map(i => <li key={i}><a href={`#${i}`} onClick={() => setOpen(false)} aria-current={active===i ? 'true' : undefined}
            className={`text-sm capitalize hover:text-white ${active===i ? 'text-mint' : ''}`}>{i}</a></li>)}
        </ul>
      </nav>
    </header>
    {top && <a href="#home" aria-label="Back to top" className="fixed bottom-5 right-5 z-20 rounded-full bg-blue p-3 text-ink"><ArrowUp size={18}/></a>}
  </>);
}
