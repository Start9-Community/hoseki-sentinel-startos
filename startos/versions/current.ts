import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.5.3:0',
  releaseNotes: {
    en_US: `Bug fixes, security updates, and improvements.

- Updated help and support links.
- Security and dependency updates.
- General reliability improvements.

Existing accounts, settings, and statements carry over automatically.`,
    es_ES: `Correcciones de errores, actualizaciones de seguridad y mejoras.

- Se actualizaron los enlaces de ayuda y soporte.
- Actualizaciones de seguridad y dependencias.
- Mejoras generales de fiabilidad.

Las cuentas, los ajustes y los estados de cuenta existentes se conservan automáticamente.`,
    de_DE: `Fehlerbehebungen, Sicherheitsupdates und Verbesserungen.

- Hilfe- und Support-Links wurden aktualisiert.
- Sicherheits- und Abhängigkeitsupdates.
- Allgemeine Verbesserungen der Zuverlässigkeit.

Bestehende Konten, Einstellungen und Kontoauszüge werden automatisch übernommen.`,
    pl_PL: `Poprawki błędów, aktualizacje zabezpieczeń i ulepszenia.

- Zaktualizowano linki do pomocy i wsparcia.
- Aktualizacje zabezpieczeń i zależności.
- Ogólne ulepszenia niezawodności.

Istniejące konta, ustawienia i wyciągi zostają przeniesione automatycznie.`,
    fr_FR: `Corrections de bugs, mises à jour de sécurité et améliorations.

- Les liens d'aide et de support ont été mis à jour.
- Mises à jour de sécurité et de dépendances.
- Améliorations générales de la fiabilité.

Les comptes, paramètres et relevés existants sont conservés automatiquement.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
