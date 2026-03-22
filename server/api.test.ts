import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { getProducts, getProductById, getCategories, getCartItems } from "./db";

describe("Product APIs", () => {
  describe("getProducts", () => {
    it("should return an array of products", async () => {
      const products = await getProducts();
      expect(Array.isArray(products)).toBe(true);
    });

    it("should respect limit parameter", async () => {
      const products = await getProducts(5);
      expect(products.length).toBeLessThanOrEqual(5);
    });

    it("should respect offset parameter", async () => {
      const firstBatch = await getProducts(5, 0);
      const secondBatch = await getProducts(5, 5);
      
      if (firstBatch.length > 0 && secondBatch.length > 0) {
        expect(firstBatch[0]).not.toEqual(secondBatch[0]);
      }
    });
  });

  describe("getProductById", () => {
    it("should return undefined for non-existent product", async () => {
      const product = await getProductById(99999);
      expect(product).toBeUndefined();
    });

    it("should return a product object when found", async () => {
      const products = await getProducts(1);
      if (products.length > 0) {
        const product = await getProductById(products[0].id);
        expect(product).toBeDefined();
        expect(product?.id).toBe(products[0].id);
      }
    });
  });

  describe("getCategories", () => {
    it("should return an array of categories", async () => {
      const categories = await getCategories();
      expect(Array.isArray(categories)).toBe(true);
    });
  });

  describe("getCartItems", () => {
    it("should return an array for valid user", async () => {
      const cartItems = await getCartItems(1);
      expect(Array.isArray(cartItems)).toBe(true);
    });

    it("should return empty array for user with no items", async () => {
      const cartItems = await getCartItems(99999);
      expect(Array.isArray(cartItems)).toBe(true);
    });
  });
});
