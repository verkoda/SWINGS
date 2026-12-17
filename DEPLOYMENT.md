# EXPO installation and recovery

Open [EXPO](https://verkoda.github.io/SWINGS/) while connected. Let the app load before adding it to the Home Screen. First use requires a successful network load. Confirm offline launch with fictional data before relying on it. A cached launch cannot guarantee that browser storage will remain available.

Pages publishes the root of `main`. The service worker caches the application shell, while records and preferences reside in local browser storage. Git and Pages do not back up those records. Keep the same origin and path. Do not remove the app or clear site data to troubleshoot an update. Preserve existing records and request help before taking an action that could erase them. An offline-ready indicator and verified export and restore remain open in [issue #1](https://github.com/verkoda/SWINGS/issues/1).

For release and recovery checks see [AGENTS.md](AGENTS.md). Use fictional examples only. No CUI, classified information, sensitive military operational data or other data prohibited by applicable military policy. Repository visibility does not authorize storing military information.
