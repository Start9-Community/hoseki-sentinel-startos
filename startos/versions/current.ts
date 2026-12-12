import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.5.1:0',
  releaseNotes: {
    en_US: `Tor connects again for returning desktop users.

- Desktop: if Tor had been idle long enough to go dormant, turning on Connect via Tor could leave it stuck until it timed out after two minutes. Tor now wakes up when the app starts and connects.
- Tor errors: if Tor still can't connect within two minutes, the message no longer tells you to check your network, since the network often isn't the cause.

Existing accounts, settings, and statements carry over automatically.`,
    es_ES: `Tor vuelve a conectarse para quienes regresan a la app de escritorio.

- Escritorio: si Tor llevaba inactivo el tiempo suficiente para quedar en reposo, activar Connect via Tor podía dejarlo atascado hasta agotar el tiempo de espera de dos minutos. Ahora Tor se activa cuando se inicia la app y se conecta.
- Errores de Tor: si Tor sigue sin poder conectarse en dos minutos, el mensaje ya no te pide que revises tu red, porque a menudo la red no es la causa.

Las cuentas, los ajustes y los estados de cuenta existentes se conservan automáticamente.`,
    de_DE: `Tor verbindet sich wieder für zurückkehrende Desktop-Nutzer.

- Desktop: Wenn Tor lange genug inaktiv war, um in den Ruhezustand zu gehen, konnte das Einschalten von Connect via Tor hängen bleiben, bis nach zwei Minuten die Zeit ablief. Tor wacht jetzt beim Start der App auf und verbindet sich.
- Tor-Fehler: Wenn Tor sich innerhalb von zwei Minuten trotzdem nicht verbinden kann, fordert dich die Meldung nicht mehr auf, dein Netzwerk zu prüfen, da das Netzwerk oft nicht die Ursache ist.

Bestehende Konten, Einstellungen und Kontoauszüge werden automatisch übernommen.`,
    pl_PL: `Tor znów łączy się dla powracających użytkowników aplikacji desktopowej.

- Desktop: jeśli Tor był bezczynny na tyle długo, że przeszedł w stan uśpienia, włączenie Connect via Tor mogło zawiesić się aż do upływu dwuminutowego limitu czasu. Teraz Tor budzi się przy starcie aplikacji i łączy się.
- Błędy Tor: jeśli Tor nadal nie może się połączyć w ciągu dwóch minut, komunikat nie każe już sprawdzać sieci, bo często to nie sieć jest przyczyną.

Istniejące konta, ustawienia i wyciągi zostają przeniesione automatycznie.`,
    fr_FR: `Tor se connecte à nouveau pour les utilisateurs qui reviennent sur l'application de bureau.

- Bureau : si Tor était resté inactif assez longtemps pour passer en veille, activer Connect via Tor pouvait rester bloqué jusqu'à l'expiration du délai de deux minutes. Tor se réveille désormais au démarrage de l'application et se connecte.
- Erreurs Tor : si Tor ne parvient toujours pas à se connecter en deux minutes, le message ne vous demande plus de vérifier votre réseau, car le réseau n'est souvent pas en cause.

Les comptes, paramètres et relevés existants sont conservés automatiquement.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
