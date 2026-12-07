import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.5.0:0',
  releaseNotes: {
    en_US: `Strike Stacks support and more accurate history.

- Strike: Control Center now counts the bitcoin in your Strike Stacks, so your Strike balance matches Strike. When you connect, you pick which Stacks count, and new Stacks count unless you turn that off. Change it any time with Choose Stacks on the account page.
- Strike history: importing Strike's activity export leaves out moves into and out of Stacks you don't count, and Portfolio history follows your choice.
- ETFs: an ETF holding saved without a purchase date no longer lands on the wrong day in Portfolio history.
- Reliability: more precise bitcoin amounts in Portfolio and statements, and updated third-party components.

Existing accounts, settings, and statements carry over automatically. If you already connected Strike, open its account page and check which Stacks count.`,
    es_ES: `Compatibilidad con Strike Stacks e historial más preciso.

- Strike: Control Center ahora cuenta el bitcoin de tus Strike Stacks, así que tu saldo de Strike coincide con el de Strike. Al conectar, eliges qué Stacks cuentan, y los Stacks nuevos cuentan salvo que lo desactives. Puedes cambiarlo cuando quieras con Choose Stacks en la página de la cuenta.
- Historial de Strike: al importar la exportación de actividad de Strike se omiten los movimientos hacia y desde los Stacks que no cuentas, y el historial de Portfolio sigue tu elección.
- ETF: una posición en un ETF guardada sin fecha de compra ya no aparece en un día equivocado en el historial de Portfolio.
- Fiabilidad: importes de bitcoin más precisos en Portfolio y en los estados de cuenta, y componentes de terceros actualizados.

Las cuentas, los ajustes y los estados de cuenta existentes se conservan automáticamente. Si ya conectaste Strike, abre la página de su cuenta y comprueba qué Stacks cuentan.`,
    de_DE: `Unterstützung für Strike Stacks und genauerer Verlauf.

- Strike: Control Center zählt jetzt die Bitcoin in deinen Strike Stacks mit, sodass dein Strike-Saldo mit Strike übereinstimmt. Beim Verbinden wählst du, welche Stacks zählen, und neue Stacks zählen, sofern du das nicht ausschaltest. Mit Choose Stacks auf der Kontoseite kannst du das jederzeit ändern.
- Strike-Verlauf: Beim Import des Aktivitätsexports von Strike werden Bewegungen in und aus Stacks, die nicht zählen, ausgelassen, und der Portfolio-Verlauf folgt deiner Auswahl.
- ETFs: Eine ETF-Position, die ohne Kaufdatum gespeichert wurde, landet im Portfolio-Verlauf nicht mehr am falschen Tag.
- Zuverlässigkeit: genauere Bitcoin-Beträge in Portfolio und Kontoauszügen sowie aktualisierte Komponenten von Drittanbietern.

Bestehende Konten, Einstellungen und Kontoauszüge werden automatisch übernommen. Wenn du Strike bereits verbunden hast, öffne die Kontoseite und prüfe, welche Stacks zählen.`,
    pl_PL: `Obsługa Strike Stacks i dokładniejsza historia.

- Strike: Control Center liczy teraz bitcoiny w Twoich Strike Stacks, więc saldo Strike zgadza się ze Strike. Podczas łączenia wybierasz, które Stacks się liczą, a nowe Stacks liczą się, dopóki tego nie wyłączysz. Możesz to zmienić w każdej chwili przyciskiem Choose Stacks na stronie konta.
- Historia Strike: import eksportu aktywności ze Strike pomija przesunięcia do i z Stacks, których nie liczysz, a historia w Portfolio odpowiada Twojemu wyborowi.
- ETF: pozycja ETF zapisana bez daty zakupu nie trafia już na niewłaściwy dzień w historii Portfolio.
- Niezawodność: dokładniejsze kwoty bitcoinów w Portfolio i wyciągach oraz zaktualizowane komponenty zewnętrzne.

Istniejące konta, ustawienia i wyciągi zostają przeniesione automatycznie. Jeśli masz już połączone Strike, otwórz stronę konta i sprawdź, które Stacks się liczą.`,
    fr_FR: `Prise en charge des Strike Stacks et historique plus précis.

- Strike : Control Center compte désormais les bitcoins de vos Strike Stacks, donc votre solde Strike correspond à celui de Strike. À la connexion, vous choisissez quels Stacks comptent, et les nouveaux Stacks comptent sauf si vous désactivez cette option. Modifiez ce choix à tout moment avec Choose Stacks sur la page du compte.
- Historique Strike : l'import de l'export d'activité de Strike ignore les mouvements vers et depuis les Stacks que vous ne comptez pas, et l'historique de Portfolio suit votre choix.
- ETF : une position en ETF enregistrée sans date d'achat n'apparaît plus au mauvais jour dans l'historique de Portfolio.
- Fiabilité : montants en bitcoin plus précis dans Portfolio et les relevés, et composants tiers mis à jour.

Les comptes, paramètres et relevés existants sont conservés automatiquement. Si vous avez déjà connecté Strike, ouvrez la page de son compte et vérifiez quels Stacks comptent.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
