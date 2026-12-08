import { API_BASE_URL } from "./api";

export interface InquiryPayload {
  name: string;
  phone: string;
  email: string;
  location?: string;
  projectScope?: string;
  budgetRange?: string;
  message?: string;
  source?: "contact_page" | "consultation_modal";
}

export interface InquiryResponse {
  success: boolean;
  message: string;
}

/**
 * Submit an inquiry to the Laravel /api/contact endpoint, falling back to
 * local dev ports if the Vite proxy is bypassed.
 */
export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResponse> {
  const endpoints = Array.from(
    new Set(
      [
        API_BASE_URL ? `${API_BASE_URL}/api/contact` : "",
        "/api/contact",
        ...(import.meta.env.DEV
          ? ["http://127.0.0.1:8000/api/contact", "http://127.0.0.1:8001/api/contact"]
          : []),
      ].filter(Boolean)
    )
  );

  let lastErrorMessage = "Unable to reach the server. Please try again or email studio@luvelleinteriors.com.";

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);
      if (response.ok && data?.success) {
        return {
          success: true,
          message: data.message || "Thank you. Your inquiry has been sent to our studio.",
        };
      }

      if (data?.message) {
        lastErrorMessage = data.message;
        if (response.status >= 400 && response.status < 500) {
          return { success: false, message: lastErrorMessage };
        }
      }
    } catch {
      // Try next endpoint
    }
  }

  return { success: false, message: lastErrorMessage };
}
