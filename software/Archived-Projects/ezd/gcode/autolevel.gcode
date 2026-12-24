G21 ; set units to millimeters
M107
G92 E0
G1 E-25 F1500
G28; home all-NOTE: change to g28 x0 y0 z165 when z-max endstop is installed
G1 Z5
M109 S170 ; set to cleaning temp and wait
G1 Z10; move down to just above scraper
G1 X60 Y177 F11520 ; move behind scraper
G1 Z2 ; CRITICAL: set to height of top of scraper
G1 X60 Y178 F4000; wiping
G1 X95 Y 176 F4000; ""
G1 X100 Y178 F4000; ""
G1 X105 Y176 F4000; move to center
G1 X60 Y178 F4000; long wipe
G1 X105 Y177 F4000; back
G1 X60 Y177 F4000; forth
G1 X105 Y177 F4000; back
G1 X60 Y177 F4000; forth
G1 X110 Y177 F4000; back
G1 Z30 ; raise z
G28 X0 Y0 ; hom x and y
G29 ; Probe
