import "server-only";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { MongoClient, ObjectId } from "mongodb";
import { ROLES } from "./roles";
import { registerSchema } from "./schemas";

function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is missing. See .env.example.`);
  return value;
}

// One client per process, also across hot reloads in development
const store = globalThis as typeof globalThis & { mongoClient?: MongoClient };
const client = (store.mongoClient ??= new MongoClient(required("MONGODB_URI")));
const db = client.db(process.env.DB_NAME || "caterpro");

/**
 * Call this before every use of `auth`. The driver keeps a client closed for good when its
 * first connection fails, and Vercel can cut that one off by pausing the function between
 * two visits. Costs nothing while the client is connected.
 */
export async function connectDb() {
  try {
    await client.connect();
  } catch {
    // The failed attempt may have started before the pause, so one fresh try is fair
    await client.connect();
  }
}

const baseURL = required("BETTER_AUTH_URL").replace(/\/+$/, "");
const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = process.env;

export const isGoogleEnabled = Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET);

export const auth = betterAuth({
  baseURL,
  secret: required("BETTER_AUTH_SECRET"),
  database: mongodbAdapter(db, { client }),

  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  socialProviders: isGoogleEnabled
    ? {
        google: {
          clientId: GOOGLE_CLIENT_ID!,
          clientSecret: GOOGLE_CLIENT_SECRET!,
        },
      }
    : {},

  user: {
    additionalFields: {
      // input: false means a sign-up request can never choose these
      role: { type: [...ROLES], defaultValue: "customer", input: false },
      status: {
        type: ["active", "inactive"],
        defaultValue: "active",
        input: false,
      },
      phone: { type: "string", required: false },
      address: { type: "string", required: false, input: false },
    },
  },

  // Profiles are changed through the Express API, which validates them
  disabledPaths: ["/update-user"],

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      const result = registerSchema.safeParse(ctx.body);
      if (!result.success) {
        throw new APIError("BAD_REQUEST", {
          message: result.error.issues[0]?.message ?? "Please check the form.",
        });
      }
    }),
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          const user = await db
            .collection("user")
            .findOne({ _id: new ObjectId(session.userId) });
          if (user?.status === "inactive") {
            throw new APIError("FORBIDDEN", {
              message: "This account has been deactivated. Please contact us.",
            });
          }
        },
      },
    },
  },

  plugins: [
    jwt({
      jwt: {
        issuer: baseURL,
        audience: "caterpro-api",
        expirationTime: "15m",
        // The API reads the role from the database, so the id is enough
        definePayload: () => ({}),
      },
    }),
    nextCookies(),
  ],
});
