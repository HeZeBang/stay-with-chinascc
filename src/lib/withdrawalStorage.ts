export const WITHDRAWAL_STORAGE_KEY = "swcscc_withdrawal_record";

export interface StoredWithdrawalRecord {
  email: string;
  withdrawalCode: string;
  savedAt: string;
}

export function saveWithdrawalRecord(
  email: string,
  withdrawalCode: string
): boolean {
  if (typeof window === "undefined") return false;
  try {
    const record: StoredWithdrawalRecord = {
      email: email.trim(),
      withdrawalCode: withdrawalCode.trim(),
      savedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(
      WITHDRAWAL_STORAGE_KEY,
      JSON.stringify(record)
    );
    return true;
  } catch {
    return false;
  }
}

export function loadWithdrawalRecord(): StoredWithdrawalRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(WITHDRAWAL_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      "email" in parsed &&
      "withdrawalCode" in parsed &&
      typeof parsed.email === "string" &&
      typeof parsed.withdrawalCode === "string"
    ) {
      return {
        email: parsed.email,
        withdrawalCode: parsed.withdrawalCode,
        savedAt:
          "savedAt" in parsed && typeof parsed.savedAt === "string"
            ? parsed.savedAt
            : "",
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function clearWithdrawalRecord(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(WITHDRAWAL_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export function downloadWithdrawalCodeFile(
  email: string,
  withdrawalCode: string
): void {
  if (typeof window === "undefined") return;
  const content = [
    "Stay with ChinaSCC — Private Withdrawal Code",
    "============================================",
    `Email: ${email.trim()}`,
    `Withdrawal Code: ${withdrawalCode.trim()}`,
    `Saved At: ${new Date().toISOString()}`,
    "Withdraw URL: https://staywithchinascc.org/privacy#withdraw",
    "",
    "Keep this file private. Anyone with both your email and withdrawal code",
    "can permanently delete your signature from the petition database.",
  ].join("\n");

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `staywithchinascc-${withdrawalCode.trim()}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
