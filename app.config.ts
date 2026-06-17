import "./scripts/load-env.js";
import type { ExpoConfig } from "expo/config";

const bundleId = "com.meera.ai";

const env = {
  appName: "Meera AI",
  appSlug: "meera-ai",
  logoUrl: "",
  scheme: "meera",
  iosBundleId: bundleId,
  androidPackage: bundleId,
};

const config: ExpoConfig = {
  name: env.appName,
  slug: env.appSlug,
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/images/icon.png",
  scheme: env.scheme,
  userInterfaceStyle: "automatic",
  newArchEnabled: true,
  ios: {
    supportsTablet: false,
    bundleIdentifier: env.iosBundleId,
    infoPlist: {
      NSMicrophoneUsageDescription: 'Allow $(PRODUCT_NAME) to access your microphone for voice input.',
      NSSpeechRecognitionUsageDescription: 'Allow $(PRODUCT_NAME) to use speech recognition for voice input.',
    },
  },
  android: {
    adaptiveIcon: {
      backgroundColor: "#E6F4FE",
      foregroundImage: "./assets/images/android-icon-foreground.png",
    },
    package: env.androidPackage,
    permissions: [
      "android.permission.RECORD_AUDIO",
      "android.permission.INTERNET",
      "android.permission.MODIFY_AUDIO_SETTINGS",
    ],
  },
  web: {
    bundler: "metro",
    output: "static",
    favicon: "./assets/images/favicon.png",
    viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
  },
  plugins: [
    "expo-router",
    "expo-secure-store",
    "expo-speech-recognition",
    [
      "expo-audio",
      {
        microphonePermission: "Allow $(PRODUCT_NAME) to access your microphone.",
      },
    ],
    [
      "expo-splash-screen",
      {
        image: "./assets/images/splash-icon.png",
        imageWidth: 100,
        resizeMode: "contain",
        backgroundColor: "#ffffff",
        dark: {
          backgroundColor: "#000000",
        },
      },
    ],
    [
      "expo-build-properties",
      {
        android: {
          buildArchs: ["arm64-v8a"],
          minSdkVersion: 24,
          enableProguardInReleaseBuilds: true,
          enableShrinkResourcesInReleaseBuilds: true,
        },
      },
    ],
  ],
  experiments: {
    typedRoutes: false,
    reactCompiler: false,
  },
};

export default config;
