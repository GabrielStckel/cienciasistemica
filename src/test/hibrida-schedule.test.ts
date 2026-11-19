import { describe, expect, it } from "vitest";
import { schedule } from "@/content/course";

describe("Calendário da turma híbrida", () => {
  it("contém as dez datas confirmadas na ordem dos módulos", () => {
    expect(schedule.hibrida).toEqual([
      "2027-01-30", "2027-02-27", "2027-03-13", "2027-04-24", "2027-05-29",
      "2027-06-26", "2027-07-24", "2027-08-14", "2027-09-25", "2027-10-30",
    ]);
  });

  it("inicia todos os encontros no sábado", () => {
    for (const date of schedule.hibrida) {
      expect(new Date(`${date}T00:00:00Z`).getUTCDay(), date).toBe(6);
    }
  });
});