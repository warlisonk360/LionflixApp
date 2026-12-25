package com.lionflixapp

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule

class AppVersionModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {
  override fun getName(): String = "AppVersion"

  override fun getConstants(): MutableMap<String, Any> {
    val context = reactApplicationContext
    val packageInfo = context.packageManager.getPackageInfo(context.packageName, 0)
    val versionName = packageInfo.versionName ?: "0.0.0"
    val versionCode = if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.P) {
      packageInfo.longVersionCode.toInt()
    } else {
      @Suppress("DEPRECATION")
      packageInfo.versionCode
    }
    return hashMapOf(
      "versionName" to versionName,
      "versionCode" to versionCode
    )
  }
}
