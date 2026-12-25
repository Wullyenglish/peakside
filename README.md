# Peakside

Peakside ist ein Spiel, in dem man Skigebiete baut. Hier liegt die Webseite dazu.

Zum Lesen braucht es ein Passwort. Texte, Bilder und Berge liegen verschlüsselt im Ordner `d` und werden erst im Browser aufgeschlossen, das Passwort selbst wird nirgends hingeschickt. `schluessel.json` enthält den Schlüssel, verschlossen mit dem Passwort (PBKDF2 mit SHA-256, danach AES-256-GCM).

Die Schrift beruht auf Source Sans 3 und steht unter der SIL Open Font License, siehe `schrift/OFL.txt`.

Peakside ist ein privates Projekt und hat mit den Bergbahnen der gezeigten Skigebiete nichts zu tun.
