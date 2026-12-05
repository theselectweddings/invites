# The Select · Save-the-date video (master format)

13-second portrait video (1080×1920, 30 fps) for WhatsApp, built from the couple's invite folder.

Sequence: sealed card (first frame = WhatsApp preview: SAVE THE DATE, gold seal, names centred on the ribbon)
→ seal lifts away and ribbon parts (2.2–3.1 s) → card halves open (3.0–4.6 s) → gold leaves grow top and bottom,
side birds rise → SAVE THE DATE, names in large script, date, venue (Cinzel capitals), region (Cormorant Garamond italic),
"Formal invitation to follow" (gold script) → hummingbirds with beating wings → music fades over the last 1.8 s.

Needs in COUPLE-SLUG/images/: seal.png (tools/make_seal.py), paisley.png, gold-leaves.webp, side-l/r-leaves/base.webp,
bird-coral-body/wing1.webp, bird-ruby-body/wing1.webp (copy from joshua-sabrina or the couple's own artwork).

    cat > /tmp/std.json <<'J'
    { "slug": "pihoo-krishna", "first": "Pihoo", "second": "Krishna",
      "date": "20 & 21 February 2027", "venue": "Fortune Select Forest Hill", "region": "Kasauli, Himachal Pradesh",
      "music": "/path/to/instrumental.mp3", "music_start": 0, "out": "save-the-date.mp4" }
    J
    STD_CONFIG=/tmp/std.json STILLS=1 python3 tools/save-the-date/std2.py   # stills in /tmp/std_still_*.jpg — look first
    STD_CONFIG=/tmp/std.json python3 tools/save-the-date/std2.py            # renders COUPLE-SLUG/save-the-date.mp4

Music: instrumental only (no vocals). Use the couple's or The Select's licensed track; default = start of the song.
