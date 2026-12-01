import React from 'react';
import {
  Wrench, Briefcase, Table2, FileCheck, Palette, CheckCircle2, Code2,
  Search, ClipboardList, Laptop, CircleCheck, Send,
  Puzzle, Target, MessageCircle, TrendingUp, Handshake, Sparkles,
} from 'lucide-react';
import FadeIn from '../animations/FadeIn';

const services = [
  {
    icon: Briefcase,
    title: 'Administrative Support',
    desc: 'Keep daily operations organized with dependable admin help.',
    items: ['Data Entry', 'CRM Updates', 'Customer Support (Written English)', 'Internet Research', 'Organizing Files & Tasks', 'Tracking Attendance'],
  },
  {
    icon: Table2,
    title: 'Sheet & Data Management',
    desc: 'Turn raw data into organized, easy-to-use spreadsheets.',
    core: true,
    items: ['Excel & Google Sheets', 'Trackers', 'Formulas & Auto Totals', 'Dropdowns & Deadline Alerts'],
  },
  {
    icon: FileCheck,
    title: 'Presentations & Planning',
    desc: 'Clear proposals and plans that are easy to follow.',
    items: ['PowerPoint Proposals', 'Content Calendars', 'Word Documents'],
  },
  {
    icon: Palette,
    title: 'Graphic Design',
    desc: 'Simple, clean visuals for your content.',
    items: ['Canva', 'Graphics Design', 'Basic Video Editing'],
  },
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Clean, responsive websites built with modern tools.',
    items: ['HTML, CSS & JavaScript', 'React & Tailwind CSS', 'Next.js & MongoDB', 'Frontend UI Bug Fixes'],
  },
];

const steps = [
  { icon: Search, title: 'Discover', text: 'Understand your goals and what you need.' },
  { icon: ClipboardList, title: 'Plan', text: 'Make a clear plan before starting.' },
  { icon: Laptop, title: 'Execute', text: 'Do the work carefully and on time.' },
  { icon: CircleCheck, title: 'Review', text: 'Double-check everything before sending.' },
  { icon: Send, title: 'Deliver', text: 'Send it and adjust based on your feedback.' },
];

const expectations = [
  { icon: Puzzle, title: 'Organized Work', text: 'Files and tasks kept neat and easy to find.' },
  { icon: Target, title: 'Attention to Detail', text: 'I check my work for mistakes.' },
  { icon: MessageCircle, title: 'Clear Communication', text: 'I update you clearly in writing.' },
  { icon: TrendingUp, title: 'Always Improving', text: 'I keep learning better ways to work.' },
  { icon: Handshake, title: 'Reliable', text: 'I finish what I start.' },
];

const Services = () => {
  return (
    <section id="services" className="relative py-20 bg-black overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bg-primary/20 top-1/4 left-1/4 w-96 h-96 opacity-50 rounded-full blur-3xl" />
        <div className="absolute bg-primary/20 bottom-1/4 right-1/4 w-96 h-96 opacity-20 rounded-full blur-3xl" />
      </div>

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6">
              <Wrench className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium tracking-wider uppercase">What I Offer</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4 max-w-2xl mx-auto">
              Services I <span className="text-primary">Provide</span>
            </h2>
            <p className="text-lg text-white/60 max-w-xl mx-auto">
              Reliable admin support, organized systems, clear visuals and clean websites to help your business run smoothly.
            </p>
          </div>
        </FadeIn>

        {/* Service cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-24">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={i === services.length - 1 && services.length % 2 === 1 ? 'lg:col-span-2' : ''}
            >
              <FadeIn delayed={100 + i * 100}>
                <div className="group relative h-full bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-primary/30 transition-all duration-300">
                  {s.core && (
                    <span className="absolute top-0 right-0 flex items-center gap-1 rounded-bl-2xl rounded-tr-3xl bg-primary px-4 py-1.5 text-xs font-semibold text-white">
                      <Sparkles size={12} /> Core Strength
                    </span>
                  )}

                  <div className="flex gap-5 mb-6">
                    <div className="w-16 h-16 shrink-0 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <s.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1 group-hover:text-primary transition-colors duration-300">
                        {s.title}
                      </h3>
                      <p className="text-white/60 text-sm leading-relaxed">{s.desc}</p>
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 border-t border-white/10 pt-5">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-white/70">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>

        {/* Process */}
        <FadeIn>
          <h3 className="text-center text-3xl lg:text-4xl font-normal text-white mb-12">
            A Simple, <span className="text-primary">Effective Process</span>
          </h3>
        </FadeIn>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-24">
          {steps.map((s, i) => (
            <FadeIn key={s.title} delayed={i * 100}>
              <div className="text-center">
                <div className="relative mx-auto mb-4 w-16 h-16 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                  <s.icon className="w-7 h-7 text-primary" />
                  <span className="absolute -bottom-1 -left-1 w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <p className="text-white font-medium mb-1">{s.title}</p>
                <p className="text-sm text-white/60">{s.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* What to expect */}
        <FadeIn>
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <p className="text-center text-sm text-white/50 tracking-widest uppercase mb-8">What can you expect</p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
              {expectations.map((e) => (
                <div key={e.title} className="text-center">
                  <e.icon className="mx-auto mb-3 w-8 h-8 text-primary" />
                  <p className="text-white font-medium text-sm mb-1">{e.title}</p>
                  <p className="text-xs text-white/60">{e.text}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Services;