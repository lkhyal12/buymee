import type { Request, Response } from "express";
import { getEnv } from "../lib/env";
import { verifyWebhook } from "@clerk/backend/webhooks";
import { parseRole } from "../lib/roles";
import { db } from "../db";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";

export async function clerkWebhookHandler(req: Request, res: Response) {
  const env = getEnv();
  try {
    if (!env.CLERK_WEBHOOK_SECRET) {
      return res.status(503).send("Missing Webhook secret key");
    }
    const payload =
      req.body instanceof Buffer
        ? req.body.toString("utf-8")
        : String(req.body);

    const request = new Request("http://internal/webhooks/clerk", {
      method: "POST",
      headers: new Headers(req.headers as HeadersInit),
      body: payload,
    });

    const event = await verifyWebhook(request, {
      signingSecret: env.CLERK_WEBHOOK_SECRET,
    });

    if (event.type === "user.created" || event.type === "user.updated") {
      const usr = event.data;

      const email =
        usr.email_addresses?.find((e) => e.id === usr.primary_email_address_id)
          ?.email_address ?? usr.email_addresses[0].email_address;

      const displayName =
        [usr.first_name, usr.last_name].filter(Boolean)?.join(" ") ||
        usr.username ||
        null;

      const role = parseRole(usr.public_metadata?.role);

      await db
        .insert(users)
        .values({
          clerkUserId: usr.id,
          email,
          displayName,
          role,
        })
        .onConflictDoUpdate({
          target: users.clerkUserId,
          set: { email, displayName, role, updatedAt: new Date() },
        });
    }

    if (event.type === "user.deleted") {
      const id = event.data.id;
      if (id) {
        await db.delete(users).where(eq(users.clerkUserId, id));
      }
    }

    return res.json({ ok: true });
  } catch (err) {
    console.error("Clerk webhook error", err);
    res.status(400).json({ error: "Invalid webhook" });
  }
}
