"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Wallet, TrendingUp, TrendingDown, CreditCard, ChevronDown } from "lucide-react";
import type { FinancialSnapshot, Bill } from "@/types";

interface FinanceSectionProps {
  finance?: FinancialSnapshot;
}

export function FinanceSection({ finance }: FinanceSectionProps) {
  if (!finance) return null;

  const budgetUsedPercent = finance.budgetThisMonth
    ? Math.round((finance.spendingThisMonth / finance.budgetThisMonth) * 100)
    : null;

  const investmentChangePositive =
    finance.investmentChange && finance.investmentChange > 0;

  return (
    <Card className="animate-fade-in">
      <CardHeader className="pb-3">
        <CardTitle
          icon={<Wallet className="h-4 w-4" />}
          iconVariant="gradient"
        >
          Financial Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Account Balances */}
        <div className="grid grid-cols-2 gap-3">
          <div
            className="rounded-[var(--radius-md)] p-3.5 opacity-0 animate-fade-in"
            style={{
              background: "linear-gradient(135deg, var(--theme-bg-secondary) 0%, rgba(92, 124, 250, 0.04) 100%)",
              animationDelay: "100ms",
              animationFillMode: "forwards",
            }}
          >
            <div className="text-xs text-[var(--theme-text-tertiary)] font-medium mb-1.5">
              Total Balance
            </div>
            <div className="text-xl font-bold tabular-nums">
              ${finance.totalBalance.toLocaleString()}
            </div>
          </div>

          {finance.investmentValue && (
            <div
              className="rounded-[var(--radius-md)] p-3.5 opacity-0 animate-fade-in"
              style={{
                background: investmentChangePositive
                  ? "linear-gradient(135deg, var(--theme-bg-secondary) 0%, rgba(16, 185, 129, 0.08) 100%)"
                  : "linear-gradient(135deg, var(--theme-bg-secondary) 0%, rgba(239, 68, 68, 0.08) 100%)",
                animationDelay: "150ms",
                animationFillMode: "forwards",
              }}
            >
              <div className="text-xs text-[var(--theme-text-tertiary)] font-medium mb-1.5">
                Investments
              </div>
              <div className="text-xl font-bold tabular-nums">
                ${finance.investmentValue.toLocaleString()}
              </div>
              {finance.investmentChangePercent !== undefined && (
                <div
                  className={`text-xs font-semibold flex items-center gap-1 mt-1 ${
                    investmentChangePositive
                      ? "text-[var(--theme-success)]"
                      : "text-[var(--theme-danger)]"
                  }`}
                >
                  {investmentChangePositive ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {investmentChangePositive ? "+" : ""}
                  {finance.investmentChangePercent.toFixed(2)}%
                </div>
              )}
            </div>
          )}
        </div>

        {/* Spending */}
        {budgetUsedPercent !== null && (
          <div
            className="rounded-[var(--radius-md)] p-3.5 bg-[var(--theme-bg-secondary)]/50 opacity-0 animate-fade-in"
            style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold">Monthly Spending</span>
              <span className="text-xs text-[var(--theme-text-secondary)] font-medium tabular-nums">
                ${finance.spendingThisMonth.toLocaleString()} / ${finance.budgetThisMonth?.toLocaleString()}
              </span>
            </div>
            <Progress
              value={finance.spendingThisMonth}
              max={finance.budgetThisMonth || 100}
              variant={
                budgetUsedPercent > 90
                  ? "danger"
                  : budgetUsedPercent > 75
                  ? "warning"
                  : "success"
              }
              size="md"
            />
            <div className="text-xs text-[var(--theme-text-tertiary)] mt-2 font-medium">
              {budgetUsedPercent}% of budget used
            </div>
          </div>
        )}

        {/* Upcoming Bills */}
        {finance.upcomingBills.length > 0 && (
          <div
            className="opacity-0 animate-fade-in"
            style={{ animationDelay: "250ms", animationFillMode: "forwards" }}
          >
            <div className="text-sm font-semibold mb-2.5 flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-[var(--theme-text-tertiary)]" />
              Upcoming Bills
            </div>
            <div className="space-y-2">
              {finance.upcomingBills.slice(0, 5).map((bill, index) => (
                <BillItem key={bill.id} bill={bill} index={index} />
              ))}
            </div>
          </div>
        )}

        {/* Account Breakdown */}
        {finance.accounts.length > 0 && (
          <details className="group">
            <summary className="text-sm font-medium cursor-pointer text-[var(--theme-text-secondary)] hover:text-[var(--theme-text-primary)] flex items-center gap-1">
              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              View {finance.accounts.length} accounts
            </summary>
            <div className="mt-3 space-y-2">
              {finance.accounts.map((account) => (
                <div
                  key={account.id}
                  className="flex items-center justify-between text-sm py-2.5 px-3 rounded-[var(--radius-sm)] bg-[var(--theme-bg-secondary)]/30"
                >
                  <div>
                    <div className="font-medium">{account.name}</div>
                    <div className="text-xs text-[var(--theme-text-tertiary)]">
                      {account.institution} • {account.type}
                    </div>
                  </div>
                  <div
                    className={`font-semibold tabular-nums ${
                      account.type === "credit" && account.balance > 0
                        ? "text-[var(--theme-danger)]"
                        : ""
                    }`}
                  >
                    {account.type === "credit" && account.balance > 0 && "-"}$
                    {Math.abs(account.balance).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </details>
        )}
      </CardContent>
    </Card>
  );
}

function BillItem({ bill, index }: { bill: Bill; index: number }) {
  const isOverdue = bill.daysUntilDue < 0;
  const isDueSoon = bill.daysUntilDue <= 3 && bill.daysUntilDue >= 0;

  return (
    <div
      className={`flex items-center justify-between rounded-[var(--radius-md)] p-3.5 transition-all opacity-0 animate-fade-in ${
        isOverdue
          ? "bg-[var(--theme-danger-subtle)]/50 border border-[var(--theme-danger)]/20"
          : isDueSoon
          ? "bg-[var(--theme-warning-subtle)]/50 border border-[var(--theme-warning)]/20"
          : "bg-[var(--theme-bg-secondary)]/50"
      }`}
      style={{ animationDelay: `${(index + 1) * 50}ms`, animationFillMode: "forwards" }}
    >
      <div className="flex items-center gap-3">
        <div>
          <div className="font-medium text-sm">{bill.name}</div>
          <div className="text-xs text-[var(--theme-text-tertiary)] mt-0.5">
            {isOverdue ? (
              <span className="text-[var(--theme-danger)] font-medium">
                {Math.abs(bill.daysUntilDue)} days overdue
              </span>
            ) : bill.daysUntilDue === 0 ? (
              <span className="text-[var(--theme-warning)] font-medium">Due today</span>
            ) : bill.daysUntilDue === 1 ? (
              <span className={isDueSoon ? "text-[var(--theme-warning)] font-medium" : ""}>
                Due tomorrow
              </span>
            ) : (
              `Due in ${bill.daysUntilDue} days`
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="text-right">
          <div className="font-bold tabular-nums">${bill.amount.toLocaleString()}</div>
          {bill.isAutoPay && (
            <Badge variant="secondary" size="sm" className="mt-1">
              Auto-pay
            </Badge>
          )}
        </div>

        {!bill.isPaid && !bill.isAutoPay && bill.paymentUrl && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => window.open(bill.paymentUrl, "_blank")}
          >
            Pay
          </Button>
        )}

        {bill.isPaid && (
          <Badge variant="success" size="sm">
            Paid
          </Badge>
        )}
      </div>
    </div>
  );
}
