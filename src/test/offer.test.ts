import { describe, expect, it } from "vitest";
import { offer, PLANS_ANCHOR } from "../config/offer";

describe("preserved offer and approved additions", () => {
  it("provides a seven-day guarantee", () => {
    expect(offer.guarantee?.days).toBe(7);
  });

  it("includes the three bonuses at no extra cost", () => {
    expect(offer.bonuses).toHaveLength(3);
    expect(offer.bonuses[0]?.title).toBe("Certificado de Capoeira Infantil");
    expect(offer.bonuses[0]?.includedAtNoExtraCost).toBe(true);
    expect(offer.bonuses[0]?.referencePrice).toBe("R$ 19,90");
    expect(offer.bonuses[1]?.title).toBe("Ficha de Acompanhamento dos Alunos");
    expect(offer.bonuses[1]?.includedAtNoExtraCost).toBe(true);
    expect(offer.bonuses[1]?.referencePrice).toBe("R$ 29,90");
    expect(offer.bonuses[2]?.title).toBe("Ficha de Planejamento de Aula");
    expect(offer.bonuses[2]?.includedAtNoExtraCost).toBe(true);
    expect(offer.bonuses[2]?.referencePrice).toBe("R$ 29,90");
  });

  it("preserves both plans and their pending commercial settings", () => {
    expect(
      offer.plans.map(({ id, price, oldPrice, checkoutUrl }) => ({
        id,
        price,
        oldPrice,
        checkoutUrl,
      })),
    ).toEqual([
      {
        id: "basico",
        price: "R$ 10,00",
        oldPrice: null,
        checkoutUrl: "https://pay.cakto.com.br/jvzcvhq_1261237",
      },
      {
        id: "completo",
        price: "R$ 27,90",
        oldPrice: null,
        checkoutUrl: "https://pay.cakto.com.br/36egbwo",
      },
    ]);
    expect(PLANS_ANCHOR).toBe("planos");
  });

  it("offers the R$ 17,90 upgrade with its own checkout", () => {
    expect(offer.upgrade.price).toBe("R$ 17,90");
    expect(offer.upgrade.anchorPrice).toBe("R$ 141,90");
    expect(offer.upgrade.priceNote).toBe("Só R$ 7,90 a mais");
    expect(offer.upgrade.items).toHaveLength(7);
    expect(offer.upgrade.checkoutUrl).toBe("https://pay.cakto.com.br/dc5aynu_1412081");
  });

  it("anchors the complete plan on the sum of the bonus reference prices", () => {
    const completo = offer.plans.find((plan) => plan.id === "completo");
    expect(completo?.anchorPrice).toBe("R$ 79,70");
    expect(completo?.anchorLabel).toBe("Os bônus valem");
  });

  it("lists the plan items in the approved order", () => {
    const basico = offer.plans.find((plan) => plan.id === "basico");
    const completo = offer.plans.find((plan) => plan.id === "completo");

    expect(basico?.items.map((item) => item.label)).toEqual([
      "+300 dinâmicas interativas de capoeira",
      "Material digital para consulta",
      "Propostas prontas para as aulas",
      "Acesso vitalício",
      "Garantia de 7 dias",
    ]);

    expect(completo?.items.map((item) => item.label)).toEqual([
      "+300 dinâmicas interativas de capoeira",
      "Atualizações mensais",
      "Suporte prioritário",
      "Material digital para consulta",
      "Propostas prontas para as aulas",
      "Acesso vitalício",
      "Garantia de 7 dias",
      "Certificado de Capoeira Infantil",
      "Planejamento de Aula",
      "Ficha de Acompanhamento dos Alunos",
    ]);
  });
});
