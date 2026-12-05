import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.4.6:0',
  releaseNotes: {
    en_US: `Better wallet imports and a PIN fix.

- Adding wallets: BlueWallet's "Show XPUB" export now imports. A wallet key Control Center can't read correctly now shows an error, where before it could import the wrong addresses and show a wrong balance.
- Multisig: setup files from more coordinators now import, and each cosigner keeps its own key path.
- PIN: unlocking no longer gets stuck on "PIN accepted."
- Reliability: updated third-party components.

Existing accounts, settings, and statements carry over automatically.`,
    es_ES: `Mejores importaciones de carteras y una corrección del PIN.

- Añadir carteras: la exportación "Show XPUB" de BlueWallet ahora se importa. Una clave de cartera que Control Center no puede leer correctamente ahora muestra un error; antes podía importar direcciones equivocadas y mostrar un saldo incorrecto.
- Multifirma: ahora se importan archivos de configuración de más coordinadores, y cada cofirmante conserva su propia ruta de clave.
- PIN: el desbloqueo ya no se queda atascado en "PIN accepted."
- Fiabilidad: componentes de terceros actualizados.

Las cuentas, los ajustes y los estados de cuenta existentes se conservan automáticamente.`,
    de_DE: `Besserer Wallet-Import und eine PIN-Korrektur.

- Wallets hinzufügen: Der „Show XPUB“-Export von BlueWallet lässt sich jetzt importieren. Ein Wallet-Schlüssel, den Control Center nicht korrekt lesen kann, zeigt jetzt einen Fehler an; vorher konnten falsche Adressen importiert und ein falscher Saldo angezeigt werden.
- Multisig: Einrichtungsdateien von mehr Koordinatoren lassen sich jetzt importieren, und jeder Mitunterzeichner behält seinen eigenen Schlüsselpfad.
- PIN: Das Entsperren bleibt nicht mehr bei „PIN accepted.“ hängen.
- Zuverlässigkeit: aktualisierte Komponenten von Drittanbietern.

Bestehende Konten, Einstellungen und Kontoauszüge werden automatisch übernommen.`,
    pl_PL: `Lepszy import portfeli i poprawka PIN-u.

- Dodawanie portfeli: eksport „Show XPUB” z BlueWallet można teraz zaimportować. Klucz portfela, którego Control Center nie potrafi poprawnie odczytać, pokazuje teraz błąd; wcześniej mogły zostać zaimportowane niewłaściwe adresy i błędne saldo.
- Multisig: pliki konfiguracyjne od większej liczby koordynatorów można teraz zaimportować, a każdy współsygnatariusz zachowuje własną ścieżkę klucza.
- PIN: odblokowanie nie zatrzymuje się już na „PIN accepted.”
- Niezawodność: zaktualizowane komponenty zewnętrzne.

Istniejące konta, ustawienia i wyciągi zostają przeniesione automatycznie.`,
    fr_FR: `De meilleurs imports de portefeuilles et une correction du code PIN.

- Ajout de portefeuilles : l'export « Show XPUB » de BlueWallet s'importe désormais. Une clé de portefeuille que Control Center ne peut pas lire correctement affiche désormais une erreur ; auparavant, elle pouvait importer les mauvaises adresses et afficher un solde erroné.
- Multisig : les fichiers de configuration de davantage de coordinateurs s'importent désormais, et chaque cosignataire conserve son propre chemin de clé.
- Code PIN : le déverrouillage ne reste plus bloqué sur « PIN accepted. »
- Fiabilité : composants tiers mis à jour.

Les comptes, paramètres et relevés existants sont conservés automatiquement.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
