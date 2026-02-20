import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { Target, Users, Lightbulb, Heart } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const values = [
    { icon: <Target size={32} />, title: 'Results First', desc: 'We measure success by the tangible business outcomes we deliver.' },
    { icon: <Users size={32} />, title: 'Partnership', desc: 'We embed ourselves in your team, aligning with your goals.' },
    { icon: <Lightbulb size={32} />, title: 'Innovation', desc: 'We stay ahead of trends to give you competitive advantage.' },
    { icon: <Heart size={32} />, title: 'Integrity', desc: 'Transparent reporting and ethical practices in everything we do.' }
  ];

  const timeline = [
    { year: '2018', title: 'Founded', desc: 'Nexus Digital established in San Francisco' },
    { year: '2019', title: 'First 10 Clients', desc: 'Proven model with initial portfolio' },
    { year: '2020', title: 'Remote Expansion', desc: 'Team grew to 25 across 5 states' },
    { year: '2021', title: '$10M Revenue', desc: 'Helped clients generate $10M in attributed revenue' },
    { year: '2022', title: 'Full-Service', desc: 'Expanded to offer complete marketing stack' },
    { year: '2023', title: 'Industry Recognition', desc: 'Named top agency by Clutch and G2' }
  ];

  const team = [
    { name: 'Alex Chen', role: 'CEO & Founder', image: 'https://i.pravatar.cc/300?img=11' },
    { name: 'Sarah Miller', role: 'Chief Strategy Officer', image: 'https://i.pravatar.cc/300?img=5' },
    { name: 'David Park', role: 'Head of Paid Media', image: 'https://i.pravatar.cc/300?img=3' },
    { name: 'Emma Wilson', role: 'Creative Director', image: 'https://i.pravatar.cc/300?img=9' }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-24">
      {/* Mission */}
      <section className="px-4 max-w-7xl mx-auto mb-24">
        <SectionHeader 
          eyebrow="About Us"
          title="Building the Future of Marketing"
          description="We're a team of data scientists, creatives, and strategists united by a passion for driving growth."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
              alt="Team" 
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-2xl">
              <div className="text-3xl font-bold">50+</div>
              <div className="text-sm text-blue-100">Team Members</div>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Our Mission</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              To democratize access to enterprise-grade marketing expertise, helping businesses of all sizes 
              compete and win in the digital economy.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              We believe that great marketing is both an art and a science—combining creative storytelling 
              with rigorous data analysis to deliver measurable business impact.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader title="Our Values" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="text-center p-8 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">{value.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <SectionHeader title="Our Journey" />
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-slate-200 dark:bg-slate-800"></div>
          <div className="space-y-12">
            {timeline.map((item, idx) => (
              <div key={idx} className={`flex items-center gap-8 ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`flex-1 ${idx % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl inline-block">
                    <span className="text-blue-600 font-bold text-lg">{item.year}</span>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mt-1">{item.title}</h4>
                    <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
                <div className="w-4 h-4 bg-blue-600 rounded-full relative z-10"></div>
                <div className="flex-1"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader title="Leadership Team" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <img src={member.image} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">{member.name}</h4>
                <p className="text-slate-600 dark:text-slate-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};