package com.procureflow;

import android.app.Application;
import com.facebook.react.PackageList;
import com.facebook.react.ReactApplication;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;
import com.facebook.soloader.SoLoader;
import java.util.List;

public class ProcureFlowApplication extends Application implements ReactApplication {

  private final ReactNativeHost mReactNativeHost = new ReactNativeHost(this) {
    @Override
    public boolean getUseDeveloperSupport() {
      return BuildConfig.DEBUG;
    }

    @Override
    protected List<ReactPackage> getPackages() {
      List<ReactPackage> packages = new PackageList(this).getPackages();
      // Packages that cannot be auto-linked yet can be added manually here
      return packages;
    }

    @Override
    protected String getJSMainModuleName() {
      return "index";
    }
  };

  @Override
  public ReactNativeHost getReactNativeHost() {
    return mReactNativeHost;
  }

  @Override
  public void onCreate() {
    super.onCreate();
    SoLoader.init(this, /* native exopackage */ false);

    // Initialize WalkMe Mobile SDK here
    // NOTE: WalkMe SDK initialization would go here
    // Once you have the WalkMe React Native SDK installed, uncomment:
    /*
    try {
      WalkMeStartOptions options = new WalkMeStartOptions(
          "4ab4e9ce938e4ac288c5f88b822d8ed2",  // System GUID
          WalkmeDataCenter.PROD,
          "Test"
      );
      WalkmeSdkPowerMode.start(this, options);
      android.util.Log.i("WalkMe", "SDK initialized successfully");
    } catch (Exception e) {
      android.util.Log.e("WalkMe", "Failed to initialize SDK: " + e.getMessage());
    }
    */

    android.util.Log.i("ProcureFlow", "Application initialized");
  }
}
