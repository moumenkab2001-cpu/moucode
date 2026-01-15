
/**
 * Converts a string into a space-separated sequence of its character codes.
 * Supports both English and Arabic (Unicode).
 */
export const encodeToCode = (text: string): string => {
  if (!text) return "";
  return Array.from(text)
    .map((char) => char.charCodeAt(0).toString())
    .join(" ");
};

/**
 * Converts a space-separated sequence of numeric codes back into a string.
 */
export const decodeFromCode = (code: string): string => {
  if (!code) return "";
  const parts = code.trim().split(/\s+/);
  try {
    return parts
      .map((part) => {
        const num = parseInt(part, 10);
        if (isNaN(num)) return "";
        return String.fromCharCode(num);
      })
      .join("");
  } catch (error) {
    console.error("Decoding error:", error);
    return "Error: Invalid numeric code format.";
  }
};
