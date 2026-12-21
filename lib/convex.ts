import { ConvexReactClient } from "convex/react";
import { Platform } from "react-native";

// Skip client initialization during static web rendering, not on native.
const isWeb = Platform.OS === 'web';
const convexUrl = isWeb && typeof window === 'undefined'
    ? undefined
    : process.env.EXPO_PUBLIC_CONVEX_URL;

if (!convexUrl) {
    // Only throw in development, not in production web builds
    if (process.env.NODE_ENV === 'development') {
        console.warn('EXPO_PUBLIC_CONVEX_URL not set - Convex features will be unavailable');
    }
}

export const convex = convexUrl
    ? new ConvexReactClient(convexUrl, { unsavedChangesWarning: isWeb })
    : null;
