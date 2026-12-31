# Welcome and showcase: sequencing, guide text

Area notes for OpenBando ([index](../areas.md)). Read before you change this area; the rules and lessons here are as binding as AGENTS.md. More: [first visit, guide, mascot](welcome.md).

### Welcome and showcase sequencing

- Welcome tour card highlights run alongside the mascot; distribute rendered mascot progress across Build/Fly/Share and complete each card film before advancing, with no separate trailing gate. Count rendered animation time from the entry-screen restart. Hide the main compass while Welcome is open, during its tour and while the model is blank; hide replay/race paths while Welcome is open. Keep the main compass above the version badge.
- Showcase opening distributes mascot progress across Build/Fly/Share and plays each film to its end; the replay also completes before exit. Entry/exit restores a 3D overview with orbit Follow off. Keep paths suppressed at the render boundary while Welcome is visible and verify loading a subsequent stored model.
- Welcome remembers completed showcases locally and promotes Open the bandos on later openings; keep replay available. A stopped showcase does not mark completion. Guided video loads must not rearrange the guide layout; suppress saved-sync notices only for showcase scope and restore normal notifications afterwards.
- Tour caption countdown is determinate remaining time, reset per snippet. Use rendered mascot progress for Welcome, playback position for full replay, and label other guide timing as estimates; unfinished estimates retain a small remainder. Pause freezes progress. Fit each complete card film into its remaining mascot third and restore its playback rate, hold the last mascot pose during showcase, then release the hold for ordinary Welcome. Preserve GIF/timeline choreography when fixing this scheduling issue.
- The pilot taking over ends a playing guide or showcase first, through `TourService.leaveForNavigation()` (only on a real click: `event.isTrusted`), and leaves the pilot's layout: opening a bando in the Bandos panel, and showing or hiding a panel from Views (B-042; before, the showcase's next step closed the panel the pilot had just opened).
- Welcome user navigation must await tour cancellation/cleanup and suppress return-to-Welcome/layout restoration; scripted tour clicks continue their own sequence. Do not null active run state before its finally cleanup. Stop still returns to Welcome. Recheck cancellation after preparation before executing actions. Focus outlines follow live element bounds, including resize, and clear on removal.


### Moved from AGENTS.md (2026-11-24): guide text

- Generated guide text changes in `tools/build-guide.mjs` or the tour source, then `node tools/build-guide.mjs`. That is not re-recording: `npm run clips` and `npm run films` are separate browser/media workflows (F-011).
