import { Mail, Phone, Globe } from "lucide-react";

export default function ContactCard({ contact }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6">
      <h2 className="font-bold text-gray-900 mb-4">Contact Info</h2>
      <div className="space-y-4 text-sm">
        <div className="flex items-center gap-3">
          <Mail className="w-4 h-4 text-gray-400 shrink-0" />
          <span className="text-gray-700 truncate">{contact.email}</span>
        </div>
        <div className="flex items-center gap-3">
          <Phone className="w-4 h-4 text-gray-400 shrink-0" />
          <span className="text-gray-700">{contact.mobile}</span>
        </div>
        <div className="flex items-center gap-3">
          <Globe className="w-4 h-4 text-gray-400 shrink-0" />
          <span className="text-gray-700 truncate">{contact.website}</span>
        </div>
      </div>
    </div>
  );
}