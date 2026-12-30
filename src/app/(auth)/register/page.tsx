import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthPanel, AuthPanelSkeleton } from "@/features/auth/auth-panel";
import { RegisterForm } from "@/features/auth/register-form";

export const metadata: Metadata = { title: "Create an account" };

export default function RegisterPage({ searchParams }: PageProps<"/register">) {
  return (
    <>
      <h1 className="mb-8 text-3xl">Create your account</h1>
      <Suspense fallback={<AuthPanelSkeleton />}>
        <AuthPanel
          searchParams={searchParams}
          switchTo={{ href: "/login", question: "Already have an account?", label: "Log in" }}
          form={(next) => <RegisterForm next={next} />}
        />
      </Suspense>
    </>
  );
}
