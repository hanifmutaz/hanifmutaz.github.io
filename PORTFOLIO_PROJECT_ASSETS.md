# HM Engineering V3 — Project content review checklist

Source basis: GitHub master branches inspected 2026-12-07. This patch revises four featured case studies only. It does not claim measured business impact or production rollout where evidence is missing.

## PM Monitoring — MonitoringPMReskin
- [ ] Approved screenshots: dashboard PM, PM Part status, weekly/monthly PM Line, inventory, audit/settings (with sensitive information removed)
- [ ] Confirm developer contribution and whether PM Web was built with vendor support; avoid overstating individual ownership
- [ ] Go-live status, locations, actual number of maintained parts/lines, user adoption (optional)
- [ ] Verified before/after time or report reduction, with measurement method (optional)

## Production Dashboard — Department Produksi
- [ ] Approved screenshots: executive hub, monitoring per line, breakdown/Stop Time, export builder
- [ ] Confirm current rollout sites, scope and live-data validation evidence
- [ ] Confirm exact responsibility, collaborators, approved architecture diagram
- [ ] Exclude internal hostnames, passwords, employee/operator names, private URLs, production secrets

## Production Dashboard — Section Molding
- [ ] Approved screenshots: master, machine detail, iPad landscape kiosk, stop time, error / freshness panel
- [ ] Photo of physical kiosk iPad mounted on a machine (optional, permitted only)
- [ ] Results of `npm run verify` and UAT on real iPads and real ConMas data
- [ ] Confirm permission for displaying machine names or production numbers

## iPad Assets
- [ ] Approved screenshots: inventory list, device detail, equipment, transfer/reset workflow, audit
- [ ] Blur serial numbers, INA No where sensitive, users, Apple IDs, QR payloads, passcodes and configuration secrets
- [ ] Validate status of deployment, record counts and whether asset data is synthetic in screenshots
- [ ] Confirm which features you implemented versus helped maintain

## Across all four projects
- [ ] Permission to mention PT Hirose Electric Indonesia and use company logos/screenshots
- [ ] Direct link to public repo acceptable? Existing links are public but verify code/data and IP policy first
- [ ] 1 hero image 1600x900 per project; 3-5 feature shots, 1200px+; use WebP/AVIF if possible
- [ ] The project implementation or screenshot is not automatically proof of ROI, user adoption, or deployment
- [ ] Keep PM Monitoring Web separate from PM Monitoring Excel VBA; do not imply they are the same repository

Content only: visual placeholders intentionally remain until cleared screenshots are supplied.
