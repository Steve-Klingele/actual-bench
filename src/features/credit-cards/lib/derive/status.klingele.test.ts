import { needsAttention, type BankMatch, type BankMatchKey, type PaymentStatus } from "./status";

const match = (key: BankMatchKey): BankMatch => ({ key, label: key, tone: "attention", line: "", attention: true });
const status = (overdue: boolean) => ({ overdue } as PaymentStatus);

describe("needsAttention (Klingele fork: cards reconciled in Actual)", () => {
  it.each<BankMatchKey>(["to-review", "changed", "difference"])("ignores Bench review outcome %s", (key) => {
    expect(needsAttention(match(key), status(false))).toBe(false);
  });

  it("still flags overdue statements and statements not entered", () => {
    expect(needsAttention(match("to-review"), status(true))).toBe(true);
    expect(needsAttention(match("not-entered"), status(false))).toBe(true);
  });
});
