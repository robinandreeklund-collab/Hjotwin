float bright15=.47+.53*day;
 float pattern15=sin(ns*3.82+rip.y*8.+time*.81)*cos(away*4.77+rip.x*7.+time*.64);
 vec3 shallows=mix(vec3(.263,.273,.156),vec3(.039,.174,.139),smoothstep(.0,4.1,away));
 shallows+=vec3(.23,.24,.14)*pow(max(0.,1.-abs(pattern15)),11.)*exp(-abs(away)*.33);
 albedo=mix(albedo,shallows*day*(.63+shadowMask*.53),zone15*(1.-reflectance*.94)*.87);
 float fleck15=texture2D(normalSampler,vec2(ns,away)*.56+vec2(time*.03,time*.05)).x;
 float white15=.32*crest15*exp(-abs(away)*.84)+.61*exp(-abs(away)*6.);
 albedo+=vec3(.68,.77,.71)*bright15*zone15*white15*smoothstep(.22,.72,fleck15)*clamp(breeze*.17,.25,1.);

