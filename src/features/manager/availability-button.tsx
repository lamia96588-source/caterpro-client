import { ActionButton } from "@/features/dashboard/action-button";

export function AvailabilityButton({ id, isAvailable }: { id: string; isAvailable: boolean }) {
  return (
    <ActionButton
      path={`/api/manager/packages/${id}/availability`}
      method="PATCH"
      body={{ isAvailable: !isAvailable }}
      variant="outline"
      title={isAvailable ? "Take this package off sale?" : "Put this package on sale?"}
      description={
        isAvailable
          ? "Customers will not see it. Bookings you already have stay as they are."
          : "Customers will be able to see it and send booking requests."
      }
      confirmLabel={isAvailable ? "Take off sale" : "Put on sale"}
      successText={isAvailable ? "The package is off sale." : "The package is on sale."}
    >
      {isAvailable ? "Take off sale" : "Put on sale"}
    </ActionButton>
  );
}
