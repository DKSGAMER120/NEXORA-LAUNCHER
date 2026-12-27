# NEXORA Android

## Product target

NEXORA Android is a Java Edition-focused launcher experience.

## Planned host application

- Kotlin
- Android Gradle Plugin
- Jetpack Compose for NEXORA-owned screens
- Maintained Pojav-derived engine integration (Amethyst-Android candidate)

## Integration stages

1. Review upstream repository, license and contribution/build requirements.
2. Verify Android SDK/JDK/NDK versions and supported API levels.
3. Build the upstream project independently before integrating it.
4. Define a clean boundary between NEXORA UI and upstream launcher/game runtime.
5. Add NEXORA onboarding, profiles and performance recommendations.
6. Test actual devices across RAM, GPU, Android API and thermal classes.

## Important

This folder is currently a planning scaffold, not a compilable Android Studio project. The upstream engine has not been copied into this repository. No fixed FPS promise is made; actual performance depends on hardware, game version, renderer and thermals.
