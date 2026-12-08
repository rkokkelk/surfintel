export {};

declare global {
  interface Window {
    __ENV__?: {
      API_URL?: string;
      SSO_SLUG?: string | null;
    };
  }
}
