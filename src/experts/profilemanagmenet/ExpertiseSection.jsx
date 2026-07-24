export default function ExpertiseSection({ expertise }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-6">
      <h2 className="font-bold text-gray-900 mb-4">Areas of Expertise</h2>
      <div className="flex flex-wrap gap-2">
        {expertise.map((skill) => (
          <span
            key={skill}
            className="text-sm font-medium bg-indigo-50 text-indigo-700 px-3.5 py-1.5 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}