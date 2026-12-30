import Link from "next/link";
import { Notice } from "@/components/notice";
import { buttonVariants } from "@/components/ui/button";

export default function DashboardNotFound() {
  return (
    <div className="grid justify-items-center gap-5">
      <div className="w-full">
        <Notice title="Nothing here">
          It may have been removed, or it belongs to another account.
        </Notice>
      </div>
      <Link href="/dashboard" className={buttonVariants()}>
        Back to overview
      </Link>
    </div>
  );
}
