import { ActionButton } from "@/features/dashboard/action-button";
import type { User } from "./types";

export function StatusButton({ user }: { user: User }) {
  const isActive = user.status === "active";
  const effect =
    user.role === "manager"
      ? "Their packages leave the website, and accepted bookings stay open until you cancel them."
      : "Their bookings stay as they are.";
  return (
    <ActionButton
      path={`/api/admin/users/${user._id}/status`}
      method="PATCH"
      body={{ status: isActive ? "inactive" : "active" }}
      variant={isActive ? "destructive" : "default"}
      title={isActive ? `Deactivate ${user.name}?` : `Activate ${user.name}?`}
      description={
        isActive
          ? `They are logged out and cannot log in again. ${effect}`
          : "They can log in and use their account again."
      }
      confirmLabel={isActive ? "Deactivate" : "Activate"}
      successText={isActive ? "The account is inactive." : "The account is active."}
    >
      {isActive ? "Deactivate" : "Activate"}
    </ActionButton>
  );
}

export function RoleButtons({ user }: { user: User }) {
  if (user.status !== "active") return null;
  const path = `/api/admin/users/${user._id}/role`;
  return (
    <>
      <ActionButton
        path={path}
        method="PATCH"
        body={{ role: "manager" }}
        title={`Make ${user.name} a catering manager?`}
        description="They can publish packages and answer booking requests. They can no longer book as a customer."
        confirmLabel="Make manager"
        successText="This person is now a catering manager."
        redirectTo={`/dashboard/admin/managers/${user._id}`}
      >
        Make manager
      </ActionButton>
      <ActionButton
        path={path}
        method="PATCH"
        body={{ role: "admin" }}
        variant="outline"
        title={`Make ${user.name} an admin?`}
        description="They get the same control over the platform as you. You cannot take this back here."
        confirmLabel="Make admin"
        successText="This person is now an admin."
        redirectTo="/dashboard/admin/customers"
      >
        Make admin
      </ActionButton>
    </>
  );
}
