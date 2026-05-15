import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpLeft, Hexagon, Layers, ArrowLeft, Target, Mail } from 'lucide-react';
import { useRef } from 'react';

const navItems = ['الرئيسية', 'الرؤية', 'خدماتنا', 'تواصل معنا'];

export default function App() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-ink)] selection:bg-[var(--color-accent)] selection:text-black">
      {/* Navbar - Minimal */}
      <nav className="fixed top-0 w-full border-b border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rotate-45 flex items-center justify-center">
              <div className="w-4 h-4 border border-black rotate-45"></div>
            </div>
            <span className="font-display font-bold text-xl tracking-wider">العلامة الشخصية</span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-[11px] font-semibold uppercase tracking-[0.2em] opacity-60">
            {navItems.map((item) => (
              <a key={item} href={`#${item}`} className="hover:text-[var(--color-ink)] transition-colors">
                {item}
              </a>
            ))}
          </div>
          <button className="hidden md:flex text-[11px] font-bold uppercase tracking-[0.2em] border border-[#333] px-6 py-2 hover:bg-[var(--color-ink)] hover:text-black transition-all">
            ابدأ مشروعك
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section - Split layout, no cards, big typography */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 border-b border-[var(--color-border)] overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="text-[var(--color-accent)] text-xs font-mono mb-4 tracking-widest uppercase block">
                // Est. 2026 . Premium Architects
              </span>
              <h1 className="font-display text-5xl md:text-7xl lg:text-[7rem] leading-[1.1] mb-8 font-extrabold uppercase tracking-tighter">
                الابداع <br /> 
                <span className="text-stroke italic font-light">لا يحده</span> <br /> 
                المألوف
              </h1>
              <p className="text-[var(--color-ink)] opacity-70 text-sm md:text-base max-w-md leading-relaxed mb-10 italic">
                نقدم حلولاً غير تقليدية وتجربة مستخدم (UX) استثنائية لمشاريعك. نحن نصيغ هويتك الرقمية باحترافية تامة لتبدو وكأنها تحفة فنية تم بناؤها من داخل أروقة شركتك.
              </p>
              
              <div className="flex items-center gap-6">
                <button className="group flex items-center justify-center w-32 h-32 rounded-full border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors relative overflow-hidden">
                  <span className="absolute inset-0 bg-[var(--color-accent)] transform scale-0 group-hover:scale-100 rounded-full transition-transform duration-500 ease-out origin-center"></span>
                  <span className="relative z-10 flex items-center gap-2 group-hover:text-black transition-colors font-medium">
                    اكتشف <ArrowUpLeft className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              style={{ y }}
              className="relative hidden md:flex h-[600px] border border-[var(--color-border)] p-12 bg-[var(--color-surface)] flex-col justify-between items-end group"
            >
              <div className="text-left max-w-[200px]">
                <p className="text-sm leading-relaxed opacity-70 italic">We create unconventional digital experiences for brands that refuse to settle for the standard. No templates. No cards. Pure architecture.</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-[1px] h-12 bg-[var(--color-ink)]"></div>
                <div className="w-[1px] h-8 bg-[var(--color-accent)]"></div>
                <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest min-w-[max-content] mt-2" style={{writingMode: "vertical-rl"}}>Scroll for Depth</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Marquee Banner */}
        <div className="border-b border-[var(--color-border)] py-6 overflow-hidden bg-[var(--color-ink)] text-black flex items-center">
          <motion.div 
            animate={{ x: [0, -2000] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 whitespace-nowrap font-display text-4xl uppercase font-bold"
          >
            <span>* تصميم فريد</span>
            <span className="text-transparent" style={{ WebkitTextStroke: '1px black' }}>* تجربة مستخدم (UX) متقدمة</span>
            <span>* هوية بصرية متميزة</span>
            <span className="text-transparent" style={{ WebkitTextStroke: '1px black' }}>* حلول احترافية</span>
            <span>* تصميم فريد</span>
            <span className="text-transparent" style={{ WebkitTextStroke: '1px black' }}>* تجربة مستخدم (UX) متقدمة</span>
            <span>* هوية بصرية متميزة</span>
            <span className="text-transparent" style={{ WebkitTextStroke: '1px black' }}>* حلول احترافية</span>
          </motion.div>
        </div>

        {/* Services - Grid lines, NO CARDS */}
        <section className="py-32 max-w-7xl mx-auto px-6" id="خدماتنا">
          <div className="grid grid-cols-1 lg:grid-cols-4 border border-[var(--color-border)]">
            <div className="lg:col-span-1 p-10 border-b lg:border-b-0 lg:border-l border-[var(--color-border)] flex flex-col justify-between">
              <div>
                <h2 className="font-display text-4xl font-bold mb-4 uppercase tracking-tight">خدماتنا</h2>
                <p className="opacity-50 text-xs leading-relaxed">
                  نعتمد على البنية الهندسية للتصميم ولا نتكئ على القوالب الجاهزة أو البطاقات. كل مساحة في المشروع محسوبة.
                </p>
              </div>
              <div className="h-1 bg-[var(--color-ink)]/5 mt-4"></div>
            </div>
            
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3">
              {[
                { num: "01", title: "تجربة المستخدم", icon: Layers, desc: "دراسة وتصميم تدفقات استثنائية لرحلة العميل تحاكي أعلى المعايير العالمية في الانسيابية.", bg: "bg-transparent", highlight: "bg-[var(--color-ink)]/5" },
                { num: "02", title: "تصميم غير تقليدي", icon: Target, desc: "خروج من أطر الجداول والبطاقات المعتادة إلى ساحة التخطيط الشبكي الواسع والجريء.", bg: "bg-[var(--color-surface-alt)]", highlight: "bg-[var(--color-accent)]" },
                { num: "03", title: "الهوية الرقمية", icon: Hexagon, desc: "عكس هويتك الشخصية بأسلوب يضاهي أفخم الشركات المرموقة.", bg: "bg-transparent", highlight: "bg-[var(--color-ink)]/5" }
              ].map((item, i) => (
                <div key={i} className={`p-10 flex flex-col justify-between group border-[var(--color-border)] ${i !== 2 ? 'md:border-l border-b md:border-b-0' : 'border-b md:border-b-0'} ${item.bg}`}>
                  <div>
                    <div className="flex justify-between items-start mb-8">
                       <span className="font-mono text-[10px] text-[var(--color-accent)]">{item.num}</span>
                       <div className="w-6 h-6 border border-[var(--color-ink)]/20 flex items-center justify-center">+</div>
                    </div>
                    {/* <item.icon className="w-8 h-8 mb-6 opacity-80 group-hover:scale-110 transition-transform" strokeWidth={1} /> */}
                    <h2 className="font-display text-2xl font-bold uppercase tracking-tight mb-2">{item.title}</h2>
                    <p className="opacity-50 text-xs leading-relaxed mt-4">
                      {item.desc}
                    </p>
                  </div>
                  <div className={`h-1 ${item.highlight} mt-4`}></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Brand statement - Oversized typography */}
        <section className="border-y border-[var(--color-border)] bg-[#111]">
          <div className="max-w-7xl mx-auto px-6 py-40">
             <div className="flex justify-between items-start mb-8">
                <span className="text-[10px] font-mono uppercase">Global</span>
                <div className="w-6 h-6 border border-[var(--color-ink)] flex items-center justify-center italic font-bold">!</div>
             </div>
            <h2 className="font-display text-2xl md:text-4xl lg:text-[4rem] leading-tight font-extrabold max-w-4xl uppercase tracking-tighter">
              "لقد صممنا هذا الموقع ليكون <span className="text-[var(--color-accent)] block italic">بصمتك الرقمية</span>، بعيداً عن صخب البطاقات المزدحمة، وقريباً من لغة المؤسسات العالمية."
            </h2>
            <div className="mt-16 flex items-center justify-end gap-2 text-xs font-mono font-bold uppercase">
              <span className="opacity-50">رسالة المؤسس</span>
              <span className="text-lg text-[var(--color-accent)]">←</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h2 className="font-display text-8xl md:text-[10rem] font-black leading-none mb-8 opacity-20 hover:opacity-100 transition-opacity duration-500 cursor-default">
              تواصل.
            </h2>
            <p className="opacity-50 max-w-sm leading-relaxed text-sm">
              يرجى إدراج نصوص الهوية الشخصية الخاصة بكم (التي لم أتمكن من استخراجها من الرابط) في هذه المساحات. 
            </p>
          </div>
          <div className="flex flex-col justify-end">
            <div className="flex gap-4 border-b border-[var(--color-border)] pb-4 mb-8">
              <Mail className="opacity-40" />
              <a href="mailto:hello@brand.com" className="text-lg hover:text-[var(--color-accent)] transition-colors">hello@brand.com</a>
            </div>
            
            <div className="flex flex-col gap-4 text-[10px] font-mono tracking-widest opacity-40 uppercase">
              <div className="flex justify-between w-full">
                <span>العلامة الشخصية Advisory</span>
                <span>تصميم احترافي مخصص</span>
              </div>
              <div className="flex justify-between w-full">
                <span>40.7128° N, 74.0060° W</span>
                <span>© 2026 ALL RIGHTS RESERVED</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
