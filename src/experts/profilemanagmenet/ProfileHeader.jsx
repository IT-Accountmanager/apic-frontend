import { MapPin, Building2, Calendar, Pencil, Globe, X } from "lucide-react";

export default function ProfileHeader({ profile }) {
  const { name, headline, location, organization, memberSince, coverImage, avatarInitials, social } = profile;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden mb-6">
      {/* Cover image */}
      <div className="h-40 sm:h-56 relative">
        <img src={coverImage} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* Content wrapper - relative so avatar can be absolutely positioned against it */}
      <div className="relative px-5 sm:px-8 pt-16 sm:pt-[72px] pb-6">
        {/* Avatar - absolutely positioned, overlaps cover + content boundary */}
        <div className="absolute -top-12 sm:-top-14 left-5 sm:left-8 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-3xl font-extrabold flex items-center justify-center border-4 border-white shadow-md">
          {avatarInitials}
        </div>

        {/* Edit button - top right of content area, doesn't fight with avatar */}
        <button className="absolute top-4 right-5 sm:right-8 flex items-center gap-2 border border-gray-200 bg-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-gray-50 transition">
          <Pencil className="w-4 h-4" /> Edit Profile
        </button>

        <h1 className="text-2xl font-extrabold text-gray-900">{name}</h1>
        <p className="text-gray-600 mb-3">{headline}</p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500 mb-4">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4" /> {location}
          </span>
          <span className="flex items-center gap-1.5">
            <Building2 className="w-4 h-4" /> {organization}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" /> Member since {memberSince}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={social?.linkedin || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-[#0077b5] hover:text-white transition"
          >
            {/* <LinkedinIcon className="w-4 h-4" /> */}<p>LI</p>
          </a>
          
          <a
            href={social?.twitter || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-black hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </a>
          
          <a
            href={social?.website || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition"
          >
            <Globe className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}