# Changelog

Versions follow [Semantic Versioning](https://semver.org). Each one has a
[GitHub release](https://github.com/chrismoussounda/fieldsync/releases).

## 1.0.0 (2026-11-29)

First release, live at [fieldsync.chrismoussounda.com](https://fieldsync.chrismoussounda.com).

- Offline first: the app installs on the phone, opens without a network and saves every change on the device before sending it.
- A hand-built sync engine: per-field last-writer-wins with hybrid logical clocks, idempotent pushes, cursor-based pulls and a conflict log for the office.
- Each technician syncs only their own jobs, with a job's whole history when it is assigned to them.
- Schedule board, map of jobs, and on site: checklist, time, parts, photos, signature and a printable report.
- Teams and roles, and an admin can lock out a lost phone.
- A public demo with its own copy per visitor, in French and English, light and dark.
