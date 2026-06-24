package com.procureflow;

import android.app.Application;
import com.walkme.mobile.WalkmeSdkPowerMode;
import com.walkme.mobile.WalkMeStartOptions;
import com.walkme.mobile.WalkmeDataCenter;

public class ProcureFlowApplication extends Application {
    @Override
    public void onCreate() {
        super.onCreate();

        // Initialize WalkMe Mobile SDK
        // This initialization happens early in the app lifecycle (onCreate)
        // The SDK will automatically track screens and user interactions
        try {
            WalkMeStartOptions options = new WalkMeStartOptions(
                "4ab4e9ce938e4ac288c5f88b822d8ed2",  // System GUID from WalkMe console
                WalkmeDataCenter.PROD,                 // Data center (PROD for production)
                "Test"                                 // Environment identifier
            );

            // Start the WalkMe SDK
            // Once started, the SDK will:
            // 1. Display mobile guidance (walkthroughs, tips, etc.)
            // 2. Track user navigation and interactions
            // 3. Send analytics data to WalkMe servers
            WalkmeSdkPowerMode.start(this, options);

            // Optional: Set custom user attributes after login
            // WalkmeSdk.setUserAttribute("role", userRole);
            // WalkmeSdk.setUserAttribute("email", userEmail);

            System.out.println("[WalkMe] SDK initialized successfully");
        } catch (Exception e) {
            System.err.println("[WalkMe] Failed to initialize SDK: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
