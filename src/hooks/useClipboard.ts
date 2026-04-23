import { useCallback } from "react";
import { toast } from "sonner";
import { useT } from "@/i18n/LanguageContext";

export function useClipboard() {
  const t = useT();
  return useCallback(async (text: string, label?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label ?? t.contact.copyLabels.copied}: ${text}`);
    } catch {
      toast.error(t.contact.copyLabels.error);
    }
  }, [t]);
}
