import { motion } from 'motion/react';
import { Users, BookOpen, GraduationCap, Award } from 'lucide-react';

const stats = [
  { icon: Users, label: "აქტიური სტუდენტი", value: "50,000+" },
  { icon: BookOpen, label: "ინტერაქტიული კურსი", value: "45" },
  { icon: GraduationCap, label: "მოკლე გაკვეთილი", value: "1,200+" },
  { icon: Award, label: "გაცემული სერტიფიკატი", value: "15,000+" },
];

export default function Stats() {
  return (
    <section className="py-12 border-y border-white/5 light:border-black/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-6 bg-white/5 light:bg-black/5 border border-white/10 light:border-black/10 rounded-3xl backdrop-blur-sm"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                  <Icon size={24} />
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400">{stat.value}</div>
                  <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mt-1">{stat.label}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
