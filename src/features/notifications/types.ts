export interface Notification {
  _id: string;
  bookingId: string;
  title: string;
  text: string;
  readAt: string | null;
  createdAt: string;
}

/** Sent by the list, so the bell can drop its number without a new request. */
export const READ_EVENT = "caterpro:notifications-read";
