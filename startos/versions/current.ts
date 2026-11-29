import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.4.4:0',
  releaseNotes: {
    en_US: `A smoother window on Mac and a few small fixes.

- Mac: resizing the window is smooth again.
- Connecting: if you try an onion address while Tor is off, Control Center now asks you to turn Tor on.
- Reliability: general fixes and updates to third-party components.

Existing accounts, settings, and statements carry over automatically.`,
    es_ES: `Una ventana más fluida en Mac y algunas pequeñas correcciones.

- Mac: cambiar el tamaño de la ventana vuelve a ser fluido.
- Conexión: si intentas usar una dirección onion con Tor desactivado, Control Center ahora te pide que actives Tor.
- Fiabilidad: correcciones generales y actualizaciones de componentes de terceros.

Las cuentas, los ajustes y los estados de cuenta existentes se conservan automáticamente.`,
    de_DE: `Ein flüssigeres Fenster auf dem Mac und einige kleine Korrekturen.

- Mac: Die Größenänderung des Fensters funktioniert wieder flüssig.
- Verbindung: Wenn du eine Onion-Adresse bei ausgeschaltetem Tor verwendest, bittet Control Center dich jetzt, Tor einzuschalten.
- Zuverlässigkeit: Allgemeine Korrekturen und Updates für Komponenten von Drittanbietern.

Bestehende Konten, Einstellungen und Kontoauszüge werden automatisch übernommen.`,
    pl_PL: `Płynniejsze okno na Macu i kilka drobnych poprawek.

- Mac: zmiana rozmiaru okna znów jest płynna.
- Połączenie: jeśli spróbujesz użyć adresu onion przy wyłączonym Tor, Control Center poprosi teraz o włączenie Tor.
- Niezawodność: ogólne poprawki i aktualizacje komponentów zewnętrznych.

Istniejące konta, ustawienia i wyciągi zostają przeniesione automatycznie.`,
    fr_FR: `Une fenêtre plus fluide sur Mac et quelques petites corrections.

- Mac : le redimensionnement de la fenêtre est de nouveau fluide.
- Connexion : si vous essayez une adresse onion alors que Tor est désactivé, Control Center vous demande désormais d'activer Tor.
- Fiabilité : corrections générales et mises à jour de composants tiers.

Les comptes, paramètres et relevés existants sont conservés automatiquement.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
