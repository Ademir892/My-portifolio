import { describe, expect, it } from "vitest";

import { contentProducts } from "./contentProducts";

describe("contentProducts", () => {
  it("deve possuir exatamente três produtos", () => {
    expect(contentProducts).toHaveLength(3);
  });

  it("deve possuir slugs únicos", () => {
    const slugs = contentProducts.map((product) => product.slug);
    const uniqueSlugs = new Set(slugs);

    expect(uniqueSlugs.size).toBe(slugs.length);
  });

  it("deve possuir todos os campos obrigatórios preenchidos", () => {
    contentProducts.forEach((product) => {
      expect(product.slug).toBeTruthy();
      expect(product.category).toBeTruthy();
      expect(product.title).toBeTruthy();
      expect(product.shortDescription).toBeTruthy();
      expect(product.subtitle).toBeTruthy();
      expect(product.introduction).toBeTruthy();
      expect(product.format).toBeTruthy();
      expect(product.status).toBeTruthy();
      expect(product.ctaLabel).toBeTruthy();
      expect(product.benefits).toBeDefined();

      expect(product.audience.length).toBeGreaterThan(0);
      expect(product.topics.length).toBeGreaterThan(0);
    });
  });

  it("deve possuir os três produtos esperados", () => {
    const slugs = contentProducts.map((product) => product.slug);

    expect(slugs).toContain("postura-no-dia-a-dia");
    expect(slugs).toContain("mobilidade-para-a-vida-real");
    expect(slugs).toContain("treino-funcional");
  });

  it("deve manter os produtos como e-books digitais", () => {
    contentProducts.forEach((product) => {
      expect(product.format).toBe("E-book digital");
    });
  });
  it("deve associar cada e-book ao checkout correto da Kiwify", () => {
    const checkoutBySlug = Object.fromEntries(
      contentProducts.map((product) => [product.slug, product.checkoutUrl]),
    );

    expect(checkoutBySlug).toEqual({
      "postura-no-dia-a-dia": "https://pay.kiwify.com.br/Z0N5up6",
      "mobilidade-para-a-vida-real": "https://pay.kiwify.com.br/arytuIh",
      "treino-funcional": "https://pay.kiwify.com.br/pG3ULJZ",
    });
  });

  it("deve possuir checkouts válidos e exclusivos para cada produto", () => {
    const checkoutUrls = contentProducts.map((product) => product.checkoutUrl);

    checkoutUrls.forEach((url) => {
      expect(url).toMatch(/^https:\/\/pay\.kiwify\.com\.br\/[A-Za-z0-9]+$/);
    });

    expect(new Set(checkoutUrls).size).toBe(contentProducts.length);
  });

  it("não deve publicar preços provisórios fora do checkout", () => {
    contentProducts.forEach((product) => {
      expect(product.price).toBeNull();
    });
  });

});
