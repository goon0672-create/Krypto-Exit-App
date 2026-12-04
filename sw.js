// Krypto Exit-App · Handy-Seite: kleiner Service Worker nur für Benachrichtigungen (ab v1.0.45).
// Er speichert nichts zwischen und lädt nichts nach – er zeigt nur Benachrichtigungen an und öffnet beim Antippen die Seite.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(liste =>
    liste.length ? liste[0].focus() : self.clients.openWindow("./")));
});
