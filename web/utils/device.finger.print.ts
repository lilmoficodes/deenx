
import FingerprintJS from "@fingerprintjs/fingerprintjs";

let fingerprintAgent: ReturnType<typeof FingerprintJS.load> | null = null;
type ExtendedNavigator = Navigator & {
  userAgentData?: {
    platform: string;
  };
  deviceMemory?: number;
};
export const getDeviceFingerprint = async () => {
  if (!fingerprintAgent) {
    fingerprintAgent = FingerprintJS.load({
      monitoring: false,
    });
  }

  const agent = await fingerprintAgent;
  const result = await agent.get();
   const nav = navigator as ExtendedNavigator;
  return {
    fingerprint: result.visitorId,
    confidence: result.confidence.score,
    device: {
      userAgent: navigator.userAgent,
      platform: nav.userAgentData?.platform ?? navigator.platform,
      language: navigator.language,
      screenResolution: `${screen.width}x${screen.height}`,
      colorDepth: screen.colorDepth,
      hardwareConcurrency: navigator.hardwareConcurrency ?? null,
      deviceMemory: nav.deviceMemory ?? null,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
  };
};
