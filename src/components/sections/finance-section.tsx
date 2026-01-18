"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { FinancialSnapshot, Bill } from "@/types";
import { formatDate } from "@/lib/utils";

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
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <span className="text-xl">💰</span>
          Financial Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Account Balances */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[var(--color-bg-secondary)] rounded-lg p-3">
            <div className="text-xs text-[var(--color-text-tertiary)] mb-1">
              Total Balance
            </div>
            <div className="text-xl font-semibold">
              ${finance.totalBalance.toLocaleString()}
            </div>
          </div>

          {finance.investmentValue && (
            <div className="bg-[var(--color-bg-secondary)] rounded-lg p-3">
              <div className="text-xs text-[var(--color-text-tertiary)] mb-1">
                Investments
              </div>
              <div className="text-xl font-semibold">
                ${finance.investmentValue.toLocaleString()}
              </div>
              {finance.investmentChangePercent !== undefined && (
                <div
                  className={`text-xs font-medium ${
                    investmentChangePositive
                      ? "text-[var(--color-success)]"
                      : "text-[var(--color-danger)]"
                  }`}
                >
                  {investmentChangePositive ? "+" : ""}
                  {finance.investmentChangePercent.toFixed(2)}% today
                </div>
              )}
            </div>
          )}
        </div>

        {/* Spending */}
        {budgetUsedPercent !== null && (
          <div className="bg-[var(--color-bg-secondary)] rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Monthly Spending</span>
              <span className="text-sm text-[var(--color-text-secondary)]">
                ${finance.spendingThisMonth.toLocaleString()} /{" "}
                ${finance.budgetThisMonth?.toLocaleString()}
              </span>
            </div>
            <div className="h-2 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  budgetUsedPercent > 90
                    ? "bg-[var(--color-danger)]"
                    : budgetUsedPercent > 75
                    ? "bg-[var(--color-warning)]"
                    : "bg-[var(--color-success)]"
                }`}
                style={{ width: `${Math.min(budgetUsedPercent, 100)}%` }}
              />
            </div>
            <div className="text-xs text-[var(--color-text-tertiary)] mt-1">
              {budgetUsedPercent}% of budget used
            </div>
          </div>
        )}

        {/* Upcoming Bills */}
        {finance.upcomingBills.length > 0 && (
          <div>
            <div className="text-sm font-medium mb-2">Upcoming Bills</div>
            <div className="space-y-2">
              {finance.upcomingBills.slice(0, 5).map((bill) => (
                <BillItem key={bill.id} bill={bill} />
              ))}
            </div>
          </div>
        )}

        {/* Account Breakdown */}
        {finance.accounts.length > 0 && (
          <details className="group">
            <summary className="text-sm font-medium cursor-pointer text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
              View {finance.accounts.length} accounts
            </summary>
            <div className="mt-2 space-y-2">
              {finance.accounts.map((account) => (
                <div
                  key={account.id}
                  className="flex items-center justify-between text-sm py-2 border-b border-[var(--color-border-subtle)] last:border-0"
                >
                  <div>
                    <div className="font-medium">{account.name}</div>
                    <div className="text-xs text-[var(--color-text-tertiary)]">
                      {account.institution} • {account.type}
                    </div>
                  </div>
                  <div
                    className={`font-medium ${
                      account.type === "credit" && account.balance > 0
                        ? "text-[var(--color-danger)]"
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

function BillItem({ bill }: { bill: Bill }) {
  const isOverdue = bill.daysUntilDue < 0;
  const isDueSoon = bill.daysUntilDue <= 3 && bill.daysUntilDue >= 0;

  return (
    <div className="flex items-center justify-between bg-[var(--color-bg-secondary)] rounded-lg p-3">
      <div className="flex items-center gap-3">
        <div>
          <div className="font-medium text-sm">{bill.name}</div>
          <div className="text-xs text-[var(--color-text-tertiary)]">
            {isOverdue ? (
              <span className="text-[var(--color-danger)]">
                {Math.abs(bill.daysUntilDue)} days overdue
              </span>
            ) : bill.daysUntilDue === 0 ? (
              <span className="text-[var(--color-warning)]">Due today</span>
            ) : bill.daysUntilDue === 1 ? (
              <span className={isDueSoon ? "text-[var(--color-warning)]" : ""}>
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
          <div className="font-semibold">${bill.amount.toLocaleString()}</div>
          {bill.isAutoPay && (
            <Badge variant="secondary" className="text-[10px]">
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
          <Badge variant="success" className="text-[10px]">
            Paid
          </Badge>
        )}
      </div>
    </div>
  );
}
