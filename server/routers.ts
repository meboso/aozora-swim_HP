import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod/v4";
import { getDb } from "./db";
import {
  notices,
  members,
  gallery,
  contacts,
  schedules,
  welcomeFaqs,
  welcomeEvents,
} from "../drizzle/schema";
import { eq, desc, asc } from "drizzle-orm";
import { storagePut } from "./storage";
import { notifyOwner } from "./_core/notification";

// Admin-only procedure
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "管理者権限が必要です" });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // お知らせ
  notices: router({
    list: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(notices).orderBy(desc(notices.isPinned), desc(notices.publishedAt));
    }),
    create: adminProcedure
      .input(
        z.object({
          title: z.string().min(1),
          content: z.string().min(1),
          category: z.enum(["general", "event", "result", "welcome"]),
          isPinned: z.boolean().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.insert(notices).values({
          title: input.title,
          content: input.content,
          category: input.category,
          isPinned: input.isPinned ?? false,
          publishedAt: new Date(),
        });
        return { success: true };
      }),
    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          title: z.string().min(1),
          content: z.string().min(1),
          category: z.enum(["general", "event", "result", "welcome"]),
          isPinned: z.boolean().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db
          .update(notices)
          .set({
            title: input.title,
            content: input.content,
            category: input.category,
            isPinned: input.isPinned ?? false,
          })
          .where(eq(notices.id, input.id));
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.delete(notices).where(eq(notices.id, input.id));
        return { success: true };
      }),
  }),

  // 部員
  members: router({
    list: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(members).orderBy(asc(members.sortOrder), asc(members.id));
    }),
    create: adminProcedure
      .input(
        z.object({
          name: z.string().min(1),
          grade: z.enum(["1", "2", "3", "4"]),
          role: z.string().optional(),
          specialty: z.string().optional(),
          comment: z.string().optional(),
          imageUrl: z.string().optional(),
          sortOrder: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.insert(members).values({
          name: input.name,
          grade: input.grade,
          role: input.role ?? null,
          specialty: input.specialty ?? null,
          comment: input.comment ?? null,
          imageUrl: input.imageUrl ?? null,
          sortOrder: input.sortOrder ?? 0,
        });
        return { success: true };
      }),
    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          name: z.string().min(1),
          grade: z.enum(["1", "2", "3", "4"]),
          role: z.string().optional(),
          specialty: z.string().optional(),
          comment: z.string().optional(),
          imageUrl: z.string().optional(),
          sortOrder: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db
          .update(members)
          .set({
            name: input.name,
            grade: input.grade,
            role: input.role ?? null,
            specialty: input.specialty ?? null,
            comment: input.comment ?? null,
            imageUrl: input.imageUrl ?? null,
            sortOrder: input.sortOrder ?? 0,
          })
          .where(eq(members.id, input.id));
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.delete(members).where(eq(members.id, input.id));
        return { success: true };
      }),
  }),

  // ギャラリー
  gallery: router({
    list: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(gallery).orderBy(desc(gallery.createdAt));
    }),
    upload: adminProcedure
      .input(
        z.object({
          title: z.string().optional(),
          description: z.string().optional(),
          category: z.enum(["competition", "event", "practice", "other"]),
          imageBase64: z.string(),
          mimeType: z.string(),
          fileName: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        const buffer = Buffer.from(input.imageBase64, "base64");
        const fileKey = `gallery/${Date.now()}-${input.fileName}`;
        const { url } = await storagePut(fileKey, buffer, input.mimeType);

        await db.insert(gallery).values({
          title: input.title ?? null,
          description: input.description ?? null,
          imageUrl: url,
          fileKey,
          category: input.category,
        });
        return { success: true, url };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        const [item] = await db.select().from(gallery).where(eq(gallery.id, input.id));
        // Note: storageDelete not available, just remove DB record
        void item;
        await db.delete(gallery).where(eq(gallery.id, input.id));
        return { success: true };
      }),
  }),

  // 部員画像アップロード
  memberImage: router({
    upload: adminProcedure
      .input(
        z.object({
          imageBase64: z.string(),
          mimeType: z.string(),
          fileName: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        const buffer = Buffer.from(input.imageBase64, "base64");
        const fileKey = `members/${Date.now()}-${input.fileName}`;
        const { url } = await storagePut(fileKey, buffer, input.mimeType);
        return { url };
      }),
  }),

  // お問い合わせ
  contacts: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1),
          email: z.string().email(),
          subject: z.string().min(1),
          message: z.string().min(1),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.insert(contacts).values({
          name: input.name,
          email: input.email,
          subject: input.subject,
          message: input.message,
        });
        // オーナーに通知
        try {
          await notifyOwner({
            title: `【お問い合わせ】${input.subject}`,
            content: `差出人: ${input.name} <${input.email}>\n\n${input.message}`,
          });
        } catch (_) {}
        return { success: true };
      }),
    list: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(contacts).orderBy(desc(contacts.createdAt));
    }),
    markRead: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.update(contacts).set({ isRead: true }).where(eq(contacts.id, input.id));
        return { success: true };
      }),
  }),

  // 練習スケジュール
  schedules: router({
    list: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(schedules).orderBy(asc(schedules.sortOrder));
    }),
  }),

  // 新歓FAQ
  welcomeFaqs: router({
    list: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(welcomeFaqs).orderBy(asc(welcomeFaqs.sortOrder));
    }),
    create: adminProcedure
      .input(z.object({ question: z.string().min(1), answer: z.string().min(1), sortOrder: z.number().optional() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.insert(welcomeFaqs).values({ question: input.question, answer: input.answer, sortOrder: input.sortOrder ?? 0 });
        return { success: true };
      }),
    update: adminProcedure
      .input(z.object({ id: z.number(), question: z.string().min(1), answer: z.string().min(1), sortOrder: z.number().optional() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.update(welcomeFaqs).set({ question: input.question, answer: input.answer, sortOrder: input.sortOrder ?? 0 }).where(eq(welcomeFaqs.id, input.id));
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.delete(welcomeFaqs).where(eq(welcomeFaqs.id, input.id));
        return { success: true };
      }),
  }),

  // 新歓イベント
  welcomeEvents: router({
    list: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(welcomeEvents).orderBy(asc(welcomeEvents.sortOrder), asc(welcomeEvents.eventDate));
    }),
    create: adminProcedure
      .input(z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        eventDate: z.string(),
        location: z.string().optional(),
        sortOrder: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.insert(welcomeEvents).values({
          title: input.title,
          description: input.description ?? null,
          eventDate: new Date(input.eventDate),
          location: input.location ?? null,
          sortOrder: input.sortOrder ?? 0,
        });
        return { success: true };
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().min(1),
        description: z.string().optional(),
        eventDate: z.string(),
        location: z.string().optional(),
        sortOrder: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.update(welcomeEvents).set({
          title: input.title,
          description: input.description ?? null,
          eventDate: new Date(input.eventDate),
          location: input.location ?? null,
          sortOrder: input.sortOrder ?? 0,
        }).where(eq(welcomeEvents.id, input.id));
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.delete(welcomeEvents).where(eq(welcomeEvents.id, input.id));
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
