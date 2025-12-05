"use client";

import { useProfile } from "@/features/auth/hooks";

export default function ProfilePage() {
  const { profile, loading } = useProfile();

  if (loading) return <p className="p-10 text-center">Loading...</p>;

  if (!profile) return <p className="p-10 text-center">No profile found.</p>;

  return (
    <div className="max-w-lg mx-auto pt-20 px-4">
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>

      <div className="bg-white shadow p-6 rounded-xl space-y-4">
        <p><strong>Full Name:</strong> {profile.full_name}</p>
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Phone:</strong> {profile.phone}</p>
        <p><strong>Role ID:</strong> {profile.role_id}</p>
      </div>
    </div>
  );
}
