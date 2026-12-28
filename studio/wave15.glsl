vec2 toBeach=p-vec2(47.608005,-96.873568);
 float ns=dot(toBeach,vec2(.55456148,-.83214276));
 float shore=ns<120.47?75.35+(ns-111.99)*.5967:ns<158.9?80.41+(ns-120.47)*.384595:ns<197.85?95.19+(ns-158.9)*.273684:ns<202.53?105.85+(ns-197.85)*.273504:107.13-(ns-202.53)*.06636;
 float away=shore-dot(toBeach,vec2(-.83214276,-.55456148));
 float zone15=smoothstep(103.,113.,ns)*(1.-smoothstep(198.,209.,ns))*smoothstep(-2.,-.05,away)*(1.-smoothstep(1.6,17.,away));
 float phase15=away*3.93+time*2.35+.83*sin(ns*.52+time*.49)+rip.x*1.52;
 float crest15=pow(max(0.,cos(phase15)),5.);
 rip+=vec2(.832,.554)*zone15*(.12*sin(phase15)+.25*crest15)*(.51+.035*breeze);

