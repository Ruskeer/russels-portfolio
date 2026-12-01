import React, { useState } from 'react';

import {
  Quote, Database, Table2, FileText, Sparkles, GitBranch,
  Flag, Target, Eye, Rocket, Gauge, Gem, ShieldCheck, Scale,
  Dumbbell, Music, Gamepad2, User,
} from 'lucide-react';
import FadeIn from '../animations/FadeIn';

const enjoy = [
  { icon: Database, text: 'Organizing and managing data' },
  { icon: Table2, text: 'Building spreadsheets and trackers' },
  { icon: FileText, text: 'Making proposals and documents' },
  { icon: Sparkles, text: 'Designing clean, simple visuals' },
  { icon: GitBranch, text: 'Finding easier ways to get tasks done' },
];

const values = [
  { icon: Rocket, title: 'Initiative', text: 'I look for what needs to be done instead of waiting to be asked.' },
  { icon: Gauge, title: 'Efficiency', text: 'I look for smarter ways to finish tasks while keeping quality high.' },
  { icon: Gem, title: 'Quality', text: 'I take pride in work that is neat, clear and finished properly.' },
  { icon: ShieldCheck, title: 'Reliability', text: 'I believe trust comes from being consistent and dependable.' },
  { icon: Scale, title: 'Integrity', text: 'I stay honest about what I can do and own my mistakes.' },
];

const beyond = [
  { icon: Dumbbell, label: 'Gym' },
  { icon: Music, label: 'Guitar' },
  { icon: Gamepad2, label: 'Gaming' },
];

const Story = () => {
  const [open, setOpen] = useState(false);
  return (
    <section id="story" className="relative py-20 bg-black overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bg-primary/20 top-1/4 right-1/4 w-96 h-96 opacity-40 rounded-full blur-3xl" />
        <div className="absolute bg-primary/20 bottom-1/4 left-1/4 w-96 h-96 opacity-20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* My Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6">
                <User className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary font-medium tracking-wider uppercase">About Me</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-normal text-white mb-6">
                My <span className="text-primary">Story</span>
              </h2>
              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>
                    I studied Information Technology at FEU Alabang, where I learned to build websites, apps and a few related IT fields.
                    I'm glad I did, but along the way I found that coding alone didn't fit me. What I enjoy most
                    is the organized side of work: spreadsheets, trackers and keeping things in order. That's why
                    I chose to build my career as a virtual assistant.
                </p>
                <p>
                    I completed a 1,040-hour virtual assistant internship at Ollopa, where I worked on CRM,
                    customer support and Excel tasks, and monitored the company's database. I also assisted my
                    team in building an attendance tracker web app using JavaScript/TypeScript, with Firebase
                    as the data storage. On the side, I sell digital products to international customers as a
                    freelancer, so I'm used to answering customers in English.
                </p>
                <p>
                    I work best on my own. When I have clear tasks and few handoffs, I get things done faster
                    and keep my work neat. I still keep people updated, but I don't need constant back-and-forth
                    to stay on track. Now I'm looking for a remote role where I can work this way.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delayed={150}>
            <div className="relative">
              
              <div
                onClick={() => setOpen(true)}
                className="aspect-4/3 rounded-3xl overflow-hidden border border-white/10 bg-linear-to-br from-primary/20 to-white/5 cursor-zoom-in"
            >
                <img
                  src="/images/PC_SETUP.jpg"
                  alt="Russel at work"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
              <div className="absolute -bottom-6 left-6 right-6 sm:left-auto sm:right-6 flex items-start gap-3 bg-black/80 backdrop-blur border border-white/10 rounded-2xl px-5 py-4">
                <Quote className="w-5 h-5 text-primary shrink-0 mt-1" />
                <p className="text-white font-medium">
                  I don't just finish tasks. I make the way they get done <span className="text-primary">better</span>.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* What I enjoy + Philosophy */}
        <div className="grid lg:grid-cols-2 gap-8">
          <FadeIn>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 h-full">
              <h3 className="text-2xl text-white mb-6">What I Enjoy Working On</h3>
              <ul className="space-y-4">
                {enjoy.map((e) => (
                  <li key={e.text} className="flex items-center gap-4 text-white/70">
                    <span className="w-9 h-9 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                      <e.icon className="w-4 h-4 text-primary" />
                    </span>
                    {e.text}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delayed={150}>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <Flag className="w-6 h-6 text-primary" />
                <h3 className="text-2xl text-white">My Philosophy</h3>
              </div>
              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>I believe there is usually a simpler way to do things.</p>
                <p>
                  Instead of just following a process because it has always been done that way, I like to look
                  for steps that can be cleaner or faster, without lowering the quality.
                </p>
                <p>To me, good work is measured by how clear and reliable the final result is.</p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Mission + Vision */}
        <FadeIn>
          <div className="grid md:grid-cols-2 gap-8 bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-10">
            <div className="flex gap-5">
              <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-xl text-white mb-3">My Mission</h3>
                <p className="text-white/60 leading-relaxed">
                  To do work that is reliable, organized and thoughtful, so clients can feel confident that
                  every task is handled.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-xl text-white mb-3">My Vision</h3>
                <p className="text-white/60 leading-relaxed">
                  To grow into a skilled remote professional who keeps learning, takes on bigger responsibilities
                  and builds a stable career.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Core Values */}
        <div>
          <FadeIn>
            <h3 className="text-center text-3xl lg:text-4xl font-normal text-white mb-3">Core Values</h3>
            <div className="w-12 h-0.5 bg-primary mx-auto mb-10" />
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {values.map((v, i) => (
              <FadeIn key={v.title} delayed={i * 100}>
                <div className="group h-full text-center bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                  <v.icon className="mx-auto mb-4 w-9 h-9 text-primary group-hover:scale-110 transition-transform duration-300" />
                  <p className="text-white font-semibold mb-2">{v.title}</p>
                  <p className="text-sm text-white/60">{v.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Beyond Work */}
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-3xl lg:text-4xl font-normal text-white mb-3">Beyond Work</h3>
            <div className="w-12 h-0.5 bg-primary mx-auto mb-8" />
            <p className="text-white/60 leading-relaxed mb-8">
              Outside of work, you'll usually find me at the gym, playing guitar or gaming. I like having
              things I enjoy outside of work, and I try to keep learning something new.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {beyond.map((b) => (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary"
                >
                  <b.icon className="w-4 h-4" /> {b.label}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
      {open && (
        <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 cursor-zoom-out"
        >
            <img
            src="/images/PC_SETUP.jpg"
            alt="Russel at work"
            className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl"
            />
        </div>
     )}
    </section>
  );
};

export default Story;