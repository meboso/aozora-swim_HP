import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAdminContext(): { ctx: TrpcContext; clearedCookies: Array<{ name: string; options: Record<string, unknown> }> } {
  const clearedCookies: Array<{ name: string; options: Record<string, unknown> }> = [];
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@example.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };
  const ctx: TrpcContext = {
    user,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {
      clearCookie: (name: string, options: Record<string, unknown>) => {
        clearedCookies.push({ name, options });
      },
    } as TrpcContext["res"],
  };
  return { ctx, clearedCookies };
}

function createUserContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 2,
    openId: "regular-user",
    email: "user@example.com",
    name: "Regular User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };
  const ctx: TrpcContext = {
    user,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => {} } as TrpcContext["res"],
  };
  return { ctx };
}

function createPublicContext(): { ctx: TrpcContext } {
  const ctx: TrpcContext = {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => {} } as TrpcContext["res"],
  };
  return { ctx };
}

describe("auth", () => {
  it("me returns null for unauthenticated user", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.auth.me();
    expect(result).toBeNull();
  });

  it("me returns user for authenticated user", async () => {
    const { ctx } = createAdminContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.auth.me();
    expect(result).not.toBeNull();
    expect(result?.role).toBe("admin");
  });
});

describe("notices - public access", () => {
  it("list is accessible without auth", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.notices.list();
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("notices - admin access control", () => {
  it("create throws UNAUTHORIZED for unauthenticated user", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    await expect(
      caller.notices.create({ title: "Test", content: "Content", category: "general" })
    ).rejects.toThrow();
  });

  it("create throws FORBIDDEN for regular user", async () => {
    const { ctx } = createUserContext();
    const caller = appRouter.createCaller(ctx);
    await expect(
      caller.notices.create({ title: "Test", content: "Content", category: "general" })
    ).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});

describe("members - public access", () => {
  it("list is accessible without auth", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.members.list();
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("gallery - public access", () => {
  it("list is accessible without auth", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.gallery.list();
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("contacts - submit", () => {
  it("submit throws validation error for invalid email", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    await expect(
      caller.contacts.submit({
        name: "Test",
        email: "not-an-email",
        subject: "Test",
        message: "Hello",
      })
    ).rejects.toThrow();
  });

  it("contacts list requires admin", async () => {
    const { ctx } = createUserContext();
    const caller = appRouter.createCaller(ctx);
    await expect(caller.contacts.list()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});

describe("schedules - public access", () => {
  it("list is accessible without auth", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.schedules.list();
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("welcomeFaqs - public access", () => {
  it("list is accessible without auth", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.welcomeFaqs.list();
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("welcomeEvents - public access", () => {
  it("list is accessible without auth", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.welcomeEvents.list();
    expect(Array.isArray(result)).toBe(true);
  });
});
