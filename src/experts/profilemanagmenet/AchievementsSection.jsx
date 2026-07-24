import { Award } from "lucide-react";

export default function AchievementsSection({ achievements }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-6">
      <h2 className="font-bold text-gray-900 mb-5">Achievements & Recognition</h2>

      <div className="space-y-4">
        {achievements.map((a, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 text-sm truncate">{a.title}</p>
              <p className="text-xs text-gray-500">{a.issuer}</p>
            </div>
            <span className="text-xs font-semibold text-gray-400 shrink-0">{a.year}</span>
          </div>
        ))}
      </div>
    </div>
  );
}