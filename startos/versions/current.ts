import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.5.2:0',
  releaseNotes: {
    en_US: `Clearer account counts and signed Windows installers.

- Accounts: "Verified" now counts only wallets with proof of ownership. Connected exchanges are shown separately as "Connected", so connecting an exchange like Strike no longer makes it look verified.
- Windows: the installer is now signed and timestamped, so Windows can show a verified publisher instead of an unknown one.
- Reliability: updated third-party components.

Existing accounts, settings, and statements carry over automatically.`,
    es_ES: `Recuentos de cuentas más claros e instaladores de Windows firmados.

- Cuentas: "Verified" ahora cuenta solo las billeteras con prueba de propiedad. Los exchanges conectados se muestran por separado como "Connected", así que conectar un exchange como Strike ya no hace que parezca verificado.
- Windows: el instalador ahora está firmado y con marca de tiempo, por lo que Windows puede mostrar un editor verificado en lugar de uno desconocido.
- Fiabilidad: se actualizaron componentes de terceros.

Las cuentas, los ajustes y los estados de cuenta existentes se conservan automáticamente.`,
    de_DE: `Klarere Kontenzählungen und signierte Windows-Installer.

- Konten: "Verified" zählt jetzt nur Wallets mit Eigentumsnachweis. Verbundene Börsen werden separat als "Connected" angezeigt, sodass das Verbinden einer Börse wie Strike sie nicht mehr als verifiziert erscheinen lässt.
- Windows: Der Installer ist jetzt signiert und mit einem Zeitstempel versehen, sodass Windows einen verifizierten Herausgeber statt eines unbekannten anzeigen kann.
- Zuverlässigkeit: Komponenten von Drittanbietern wurden aktualisiert.

Bestehende Konten, Einstellungen und Kontoauszüge werden automatisch übernommen.`,
    pl_PL: `Jaśniejsze liczby kont i podpisane instalatory Windows.

- Konta: "Verified" liczy teraz tylko portfele z dowodem własności. Połączone giełdy są pokazywane osobno jako "Connected", więc połączenie giełdy takiej jak Strike nie sprawia już wrażenia, że jest zweryfikowana.
- Windows: instalator jest teraz podpisany i opatrzony znacznikiem czasu, więc Windows może pokazać zweryfikowanego wydawcę zamiast nieznanego.
- Niezawodność: zaktualizowano komponenty firm trzecich.

Istniejące konta, ustawienia i wyciągi zostają przeniesione automatycznie.`,
    fr_FR: `Des décomptes de comptes plus clairs et des installateurs Windows signés.

- Comptes : "Verified" ne compte désormais que les portefeuilles avec une preuve de propriété. Les plateformes d'échange connectées apparaissent séparément sous "Connected", de sorte que connecter une plateforme comme Strike ne la fait plus paraître vérifiée.
- Windows : l'installateur est désormais signé et horodaté, ce qui permet à Windows d'afficher un éditeur vérifié plutôt qu'un éditeur inconnu.
- Fiabilité : des composants tiers ont été mis à jour.

Les comptes, paramètres et relevés existants sont conservés automatiquement.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
