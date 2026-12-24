;Basic settings: Layer height: {layer_height} Walls: {wall_thickness} Fill: {fill_density}
;Print time: {print_time}
;Filament used: {filament_amount}m {filament_weight}g
;Filament cost: {filament_cost}
;M190 S{print_bed_temperature} ;Uncomment to add your own bed temperature line
;M109 S{print_temperature} ;Uncomment to add your own temperature line

G21                    ; metric values
G90                    ; absolute positioning
M82                    ; set extruder to absolute mode
M107                   ; start with the fan off
G92 E0                 ; set extruder position to 0
M140 S65               ; get bed heating up
G28                    ; home all
M109 S130              ; set to cleaning temp and wait
G1 Z150 E-45 F200      ; suck up XXmm of filament
M109 S140              ; heat up rest of way
G1 X45 Y178 F11520     ; move behind scraper
G1 Z0  F1200           ; CRITICAL: set Z to height of top of scraper
G1 X45 Y178 Z-1 F4000  ; wiping ; plunge into wipe pad
G1 X55 Y176 Z-.5 F4000  ; wiping
G1 X45 Y178 F4000      ; wiping
G1 X55 Y176 F4000      ; wiping
G1 X45 Y178 F4000      ; wiping
G1 X55 Y176 F4000      ; wiping
G1 X45 Y178 F4000      ; wiping
G1 X55 Y176 F4000      ; wiping
G1 X60 Y178 F4000      ; wiping
G1 X80 Y176 F4000      ; wiping
G1 X60 Y178 F4000      ; wiping
G1 X80 Y176 F4000      ; wiping
G1 X60 Y178 F4000      ; wiping
G1 X90 Y176 F4000      ; wiping
G1 X80 Y178 F4000      ; wiping
G1 X100 Y176 F4000     ; wiping
G1 X80 Y178 F4000      ; wiping
G1 X100 Y176 F4000     ; wiping
G1 X80 Y178 F4000      ; wiping
G1 X100 Y176 F4000     ; wiping
G1 X110 Y178 F4000     ; wiping
G1 X100 Y176 F4000     ; wiping
G1 X110 Y178 F4000     ; wiping
G1 X100 Y176 F4000     ; wiping
G1 X110 Y178 F4000     ; wiping
G1 X115 Y175 Z-1.5 F1000 ; wipe slower and bury noz in cleanish area
G1 Z10                 ; raise z
G28 X0 Y0              ; home x and y
M109 S140              ; set to probing temp
G29                    ; Probe
G1 X5 Y15 Z10 F5000    ; get out the way
M109 S190              ; set extruder temp and wait
G1 Z2 E5 F200          ; extrude filament back into nozzle
M140 S65               ; get bed temping up during first layer
M206 X0.0 Y0.0 Z0.0    ; offset home position for fine tuning
