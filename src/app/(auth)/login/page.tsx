import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthPanel, AuthPanelSkeleton } from "@/features/auth/auth-panel";
import { LoginForm } from "@/features/auth/login-form";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <>
      <h1 className="mb-8 text-3xl">Log in to CaterPro</h1>
      <Suspense fallback={<AuthPanelSkeleton />}>
        <AuthPanel
          searchParams={searchParams}
          switchTo={{ href: "/register", question: "New here?", label: "Create an account" }}
          form={(next) => <LoginForm next={next} />}
        />
      </Suspense>
    </>
  );
}
