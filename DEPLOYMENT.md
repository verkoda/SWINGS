# EXPO installation and recovery

Open [EXPO](https://verkoda.github.io/SWINGS/) while connected. Let the app load before adding it to the Home Screen. First use requires a successful network load. Confirm offline launch with fictional data before relying on it. A cached launch cannot guarantee that browser storage will remain available.

Pages publishes the root of `main`. The service worker caches the application shell, while records and preferences reside in local browser storage. Git and Pages do not back up those records. Keep the same origin and path. Do not remove the app or clear site data to troubleshoot an update. Preserve existing records and request help before taking an action that could erase them. In v0.26, the header shows a local YYDDD date and an offline readiness status. "Offline ready" means the controlling worker verified the required files for the displayed release, not that device storage is permanent. Check again after updates, before disconnecting, or by tapping the status. If not verified, connect and tap to retry; a repair only accepts the current release's files. Reopen after a successful update. If readiness cannot be established, stop relying on offline launch and report the failure; do not uninstall or erase site data.

## Local backup and restore

Use the footer's Export backup and Restore backup controls. Export produces a version-1 JSON envelope containing schema-8 records, field settings, theme, history, typed notes and handwriting. It does not contain the unsubmitted scratch draft or current tab/selection. The browser or operating system chooses the download destination: verify that the destination is authorized and local (not a synced folder). Do not export prohibited information. Keep backups separate from the repository.

Restore accepts only the supported version and schema, up to 10 MB. It validates structure and requires explicit confirmation before replacing the current state. Export existing authorized data first if you need a recovery copy. Failed validation does not replace current records. If storage writes fail, the app reports the error; theme rollback is best effort. Do not use a backup as a method of transferring sensitive military information.

## Field acceptance (pending until tested)

Use a clean isolated browser profile or approved test device with fictional data. Verify YYDDD at local midnight and leap-year boundaries, header layout in portrait and landscape, connected installation, offline cold launch after force quit and reboot, state persistence, interrupted update and missing-cache repair, and a complete backup round trip including settings and history. Try malformed, unsupported and cancelled restores, then verify the original records remain unchanged. Record results on issues #1 and #2; keep them open until acceptance and deployment verification.

For release and recovery checks see [AGENTS.md](AGENTS.md). Use fictional examples only. No CUI, classified information, sensitive military operational data or other data prohibited by applicable military policy. Repository visibility does not authorize storing military information.
