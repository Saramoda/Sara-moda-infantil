import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import {
  getProducts,
  getProductById,
  getCategories,
  getCartItems,
  addCartItem,
  removeCartItem,
  clearCart,
  getUserOrders,
  getOrderById,
  getOrderItems,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  products: router({
    list: publicProcedure
      .input(z.object({ limit: z.number().optional(), offset: z.number().optional() }).optional())
      .query(async ({ input }) => {
        return getProducts(input?.limit, input?.offset);
      }),
    getById: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return getProductById(input);
      }),
  }),

  categories: router({
    list: publicProcedure.query(async () => {
      return getCategories();
    }),
  }),

  cart: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return getCartItems(ctx.user.id);
    }),
    add: protectedProcedure
      .input(
        z.object({
          productId: z.number(),
          quantity: z.number().min(1),
          size: z.string().optional(),
          color: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        await addCartItem(ctx.user.id, input.productId, input.quantity, input.size, input.color);
        return { success: true };
      }),
    remove: protectedProcedure
      .input(z.number())
      .mutation(async ({ ctx, input }) => {
        await removeCartItem(ctx.user.id, input);
        return { success: true };
      }),
    clear: protectedProcedure.mutation(async ({ ctx }) => {
      await clearCart(ctx.user.id);
      return { success: true };
    }),
  }),

  orders: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return getUserOrders(ctx.user.id);
    }),
    getById: protectedProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return getOrderById(input);
      }),
    getItems: protectedProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return getOrderItems(input);
      }),
  }),
});

export type AppRouter = typeof appRouter;
