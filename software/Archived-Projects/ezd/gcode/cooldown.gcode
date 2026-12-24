;;;;;;;;cool down;;;;;;;
G92 E0 ;
M107 ;
M104 S0 ; turn off temperature
G28 X0  ; home X axis
G1 X0 Y28 Z155 E-45
M106 P1 S128
M190 R50
M106 P1 S0
M140 S0
G1 Y175
M84     ; disable motors

