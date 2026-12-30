import { z } from "zod";

/** An outside link, or one of the images that ship with this site. */
export const imageLink = z
  .string()
  .trim()
  .max(500, "That link is too long.")
  .regex(/^(https:\/\/|\/images\/)\S+$/, "Use an image link that starts with https://");
