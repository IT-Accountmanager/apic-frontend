import { GraduationCap } from "lucide-react";

export default function EducationSection({ education }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-6">
      <h2 className="font-bold text-gray-900 mb-5">Education</h2>

      <div className="space-y-5">
        {education.map((edu, i) => (
          <div key={i} className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center shrink-0">
              <GraduationCap className="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
              <p className="text-sm text-gray-600">{edu.institution}</p>
              <p className="text-xs text-gray-400">{edu.duration}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}