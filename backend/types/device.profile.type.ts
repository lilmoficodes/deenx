export type DeviceMetadata = {
  platform: string;
  language: string;
  screenResolution: string;
  colorDepth: number;
  hardwareConcurrency: number | null;
  deviceMemory: number | null;
  timezone: string;
};

export type DeviceProfile = {
  fingerprint: string;
  confidence: number;
  device: DeviceMetadata;
};