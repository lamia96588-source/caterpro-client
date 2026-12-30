import Image from "next/image";
import { Logo } from "@/features/brand/logo";
import cloche from "../../../public/images/cloche.webp";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-dvh flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <main className="flex flex-col px-5 py-6 sm:px-10">
        <Logo className="self-start text-primary" />
        <div className="m-auto w-full max-w-sm py-10">{children}</div>
      </main>
      <aside className="relative hidden overflow-hidden bg-primary lg:block">
        <Image
          src={cloche}
          alt=""
          fill
          preload
          placeholder="blur"
          sizes="55vw"
          className="object-cover object-bottom"
        />
        <p className="relative max-w-lg p-14 font-heading text-4xl leading-tight font-semibold tracking-tight text-primary-foreground">
          Book the food now.
          <br />
          <span className="text-secondary">Pay after it is served.</span>
        </p>
      </aside>
    </div>
  );
}
