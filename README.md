# NibAxis

Turn your 3D printer into a 2D pen plotter — SVG/image import, smart path optimization, concentric fill, and direct G-code/printer control.

- **Website & Downloads:** https://mrwoongg.github.io/NibAxis/
- **Releases:** https://github.com/MrWoonGG/NibAxis/releases
- **License:** [LICENSE.md](LICENSE.md)

## Printer Compatibility

- **Bambu Lab (LAN Mode):** Direct wireless printing (FTPS upload, live MQTT control, Z-calibration wizard, frame alignment, camera, E-STOP) — tested on **Bambu Lab A1 mini** (compatible with Bambu Lab LAN-mode printers).
- **Other 3D Printers (Marlin / Klipper / Prusa / Creality / etc.):** Supported via **manual `.gcode` export** — export the G-code file and upload it to your printer's SD card, Mainsail, Fluidd, or OctoPrint. Direct LAN upload/control is Bambu-specific.
