import { MotionConfig } from 'framer-motion';
import Nav from './components/Nav';
import Hero, { Socials } from './components/Hero';
import Sections from './components/Sections';
import { me } from './data';
export default function App() {
  return (<MotionConfig reducedMotion="user"><Nav/><main><Hero/><Sections/></main>
    <footer className="flex flex-col items-center gap-3 border-t border-white/10 py-8 text-sm"><Socials/><p>© {new Date().getFullYear()} {me.name}</p></footer></MotionConfig>);
}
