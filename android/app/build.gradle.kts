plugins {
    id("com.android.application")
}

// Release signing is driven entirely by environment variables (set from GitHub Actions secrets
// or from the CI keystore step). Nothing secret lives in this repository.
val ksPath: String? = System.getenv("ANDROID_KEYSTORE_PATH")
val ksStorePass: String? = System.getenv("ANDROID_KEYSTORE_PASSWORD")
val ksAlias: String? = System.getenv("ANDROID_KEY_ALIAS")
val ksKeyPass: String? = System.getenv("ANDROID_KEY_PASSWORD")
val hasReleaseSigning = !ksPath.isNullOrBlank() && !ksStorePass.isNullOrBlank() && !ksAlias.isNullOrBlank() && !ksKeyPass.isNullOrBlank()

android {
    namespace = "com.orbitalbounty.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.orbitalbounty.app"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"
    }

    signingConfigs {
        if (hasReleaseSigning) {
            create("release") {
                storeFile = file(ksPath!!)
                storePassword = ksStorePass
                keyAlias = ksAlias
                keyPassword = ksKeyPass
                enableV1Signing = true
                enableV2Signing = true
                enableV3Signing = true
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            isShrinkResources = false
            if (hasReleaseSigning) {
                signingConfig = signingConfigs.getByName("release")
            }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    // No third-party or AndroidX dependencies: keeps the manifest free of injected permissions.
    dependenciesInfo {
        includeInApk = false
        includeInBundle = false
    }
}
