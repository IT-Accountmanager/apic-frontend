import { Briefcase } from "lucide-react";

export default function ExperienceSection({ experience }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-6">
      <h2 className="font-bold text-gray-900 mb-5">Experience</h2>

      <div className="space-y-6">
        {experience.map((exp, i) => (
          <div key={i} className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
              <Briefcase className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900">{exp.role}</h3>
              <p className="text-sm text-gray-600">{exp.org}</p>
              <p className="text-xs text-gray-400 mb-2">{exp.duration}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}