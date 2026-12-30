const number = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 });

export const formatBdt = (amount: number) => `BDT ${number.format(amount)}`;

// Events happen in Bangladesh, wherever the server or visitor is
const timeZone = "Asia/Dhaka";
const day = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone });
const dayAndTime = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  hour12: true,
  timeZone,
});

export const formatDate = (iso: string) => day.format(new Date(iso));
export const formatDateTime = (iso: string) => dayAndTime.format(new Date(iso));

/** A calendar day in Dhaka as "2027-01-10", for date inputs. */
export const dhakaDay = (daysFromNow: number) =>
  new Date(Date.now() + (daysFromNow * 24 + 6) * 3_600_000).toISOString().slice(0, 10);
