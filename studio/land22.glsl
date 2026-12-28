if(wp.x< -1256.){
 vec3 tar22=texture2D(asphalt21,wp.xz*.19).rgb;
 vec3 grass22=lawn*vec3(.75,1.02,.53)*(.91+.14*sin(wp.x*.37)*sin(wp.z*.19));
 float road22=texture2D(roads22,(wp.xz+vec2(2280.,768.))/1024.).r;
 vec3 ground22=mix(grass22,tar22*1.63+vec3(.022,.019,.016),road22);
 if(wp.x> -2020.&&wp.x< -1790.&&wp.z> -305.&&wp.z< -112.){
 vec3 mask22=texture2D(yard22,(wp.xz+vec2(2020.,305.))/vec2(230.,193.)).rgb;
 ground22=mix(ground22,tar22*1.63+.04,mask22.r);
 ground22=mix(ground22,texture2D(sand21,wp.xz*.31).rgb*vec3(.91,.823,.63),mask22.b);
 ground22=mix(ground22,vec3(.064,.196,.113)*(.81+lawn.g),mask22.g);
 vec2 grid22=mat2(.99388,.11043,-.11043,.99388)*(wp.xz+vec2(1947.4,182.9))/.57;
 vec2 f22=abs(fract(grid22)-.5),aa22=fwidth(grid22);
 float joint22=max(smoothstep(.486-aa22.x*.45,.499+aa22.x*.45,f22.x),smoothstep(.486-aa22.y*.45,.499+aa22.y*.45,f22.y));
 float tone22=.47+.091*mod(floor(grid22.x)+floor(grid22.y),2.)+.07*fract(sin(dot(floor(grid22),vec2(24.4,76.1)))*871.3);
 vec3 stone22=vec3(1.,.945,.851)*(tone22-.146*joint22)*(.856+tar22.r*1.31);
 if(abs(grid22.x-92.)<.85)stone22*=.52;
 ground22=mix(ground22,stone22,min(mask22.r,min(mask22.g,mask22.b)));
 }
 diffuseColor.rgb=mix(diffuseColor.rgb,ground22,smoothstep(1256.,1310.,-wp.x));
}
