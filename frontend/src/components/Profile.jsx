import { KeyRound, Mail, ShieldCheck, UserCircle } from "lucide-react";
import { formatExpiry } from "../utils/session.js";

export default function Profile({ loggedInUser, profile, token }) {
  const items = [
    {
      label: "Username",
      value: profile?.username || "Administrator",
      icon: UserCircle,
    },
    {
      label: "Email",
      value: loggedInUser || profile?.email || "Unknown",
      icon: Mail,
    },
    {
      label: "Role",
      value: "Student manager",
      icon: ShieldCheck,
    },
    {
      label: "Token expiry",
      value: formatExpiry(token),
      icon: KeyRound,
    },
  ];

  return (
    <section className="profile-grid">
      <div className="profile-hero">
        <div className="avatar">
          <UserCircle size={44} />
        </div>
        <div>
          <p className="eyebrow">Profile</p>
          <h2>{profile?.username || "Administrator"}</h2>
          <span>{loggedInUser || profile?.email || "Signed in"}</span>
        </div>
      </div>

      <div className="profile-details">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div className="profile-item" key={item.label}>
              <span>
                <Icon size={18} />
              </span>
              <div>
                <p>{item.label}</p>
                <strong>{item.value}</strong>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
