# Décembre 31 — version Android

Cette version Android utilise Capacitor et les notifications locales.
Les rappels sont programmés sur l'appareil : 14 h (pompes) et 19 h (journal),
sans serveur ni connexion Internet une fois l'application installée.

## Build
Le workflow GitHub Actions `Build Android APK` génère un APK debug à chaque
push qui modifie `android-app/`, ou manuellement via Actions > Build Android APK.

## Transfert des données
Avant de passer de la PWA à l'APK, exporte tes données depuis Réglages dans
la version web, puis importe le fichier JSON depuis Réglages dans la version APK.
Le fichier audio Bring Sally Up doit être re-sélectionné dans la nouvelle app.
