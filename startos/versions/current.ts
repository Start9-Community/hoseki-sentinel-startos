import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.4.5:0',
  releaseNotes: {
    en_US: `Better privacy and reliability.

- Manual accounts: invalid amounts are now caught before they're saved.
- Updates: the update check is now anonymous and goes over Tor when Tor is on.
- Reliability: general fixes and updated third-party components.

Existing accounts, settings, and statements carry over automatically.`,
    es_ES: `Más privacidad y fiabilidad.

- Cuentas manuales: los importes no válidos ahora se detectan antes de guardarse.
- Actualizaciones: la búsqueda de actualizaciones ahora es anónima y pasa por Tor cuando Tor está activado.
- Fiabilidad: correcciones generales y componentes de terceros actualizados.

Las cuentas, los ajustes y los estados de cuenta existentes se conservan automáticamente.`,
    de_DE: `Mehr Privatsphäre und Zuverlässigkeit.

- Manuelle Konten: Ungültige Beträge werden jetzt erkannt, bevor sie gespeichert werden.
- Updates: Die Update-Prüfung ist jetzt anonym und läuft über Tor, wenn Tor eingeschaltet ist.
- Zuverlässigkeit: Allgemeine Korrekturen und aktualisierte Komponenten von Drittanbietern.

Bestehende Konten, Einstellungen und Kontoauszüge werden automatisch übernommen.`,
    pl_PL: `Większa prywatność i niezawodność.

- Konta ręczne: nieprawidłowe kwoty są teraz wychwytywane przed zapisaniem.
- Aktualizacje: sprawdzanie aktualizacji jest teraz anonimowe i przechodzi przez Tor, gdy Tor jest włączony.
- Niezawodność: ogólne poprawki i zaktualizowane komponenty zewnętrzne.

Istniejące konta, ustawienia i wyciągi zostają przeniesione automatycznie.`,
    fr_FR: `Plus de confidentialité et de fiabilité.

- Comptes manuels : les montants invalides sont désormais détectés avant d'être enregistrés.
- Mises à jour : la vérification des mises à jour est désormais anonyme et passe par Tor lorsque Tor est activé.
- Fiabilité : corrections générales et composants tiers mis à jour.

Les comptes, paramètres et relevés existants sont conservés automatiquement.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
