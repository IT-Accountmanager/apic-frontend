export default function AboutSection({ about }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-6">
      <h2 className="font-bold text-gray-900 mb-3">About</h2>
      <p className="text-sm text-gray-600 leading-relaxed">{about}</p>
    </div>
  );
}