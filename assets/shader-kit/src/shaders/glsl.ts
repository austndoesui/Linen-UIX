// The ASCII field, copied unchanged from the landing (the program it calls ASCII). It is the only shader the web app needs on the auth pages.
// R = buffer size in cells, T = seconds of phase (not wall time, see ShaderCanvas `speed`).

export const CELL = 3;

export const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const HEAD = `precision highp float;
uniform vec2 R;uniform float T;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}
float bayer(vec2 a){return b2(a*.25)*.0625+b2(a*.5)*.25+b2(a)+.0078;}
float ridge(vec2 p){return pow(1.-abs(2.*noise(p)-1.),5.);}
const vec3 PAGE=vec3(.0863);const vec3 PANEL=vec3(.1098);
`;

/** Mouse light, its trail and the click ring. All in CSS px, y down. Fed by lib/usePointerLight.ts. */
const TOUCH = `uniform vec2 uPointer;uniform vec2 uTail;uniform float uNear;uniform vec2 uClick;uniform float uPulse;
float touch(vec2 p,float size){float a=length(p-uPointer);float b=length(p-uTail);float r=(length(p-uClick)-uPulse*760.)/30.;
return uNear*(exp(-a*a/(size*size))*.85+exp(-b*b/(size*size*.55))*.55)+exp(-r*r)*(1.-uPulse)*.75;}
`;

/**
 * On the landing: final call and footer, one field, the hero's low amber light drawn in live characters. It rests on the line between the two (uCta = height of the call section) and slides down into the footer as the page scrolls (uSlide 0..1 of uFoot = footer height). Brighter light = denser character.
 * uGlyphs = characters side by side, light to dense (index 0 empty). uCell = one character in device px.
 * uHole = centre x (from the middle), centre y (from the top) and radii of the words, in CSS px: the field parts around them.
 */
export const ASCII = `${HEAD}uniform sampler2D uGlyphs;uniform vec2 uCell;uniform float uCount;uniform float uPx;uniform vec4 uHole;uniform float uRise;uniform float uCta;uniform float uFoot;uniform float uSlide;
${TOUCH}
void main(){vec2 f=vec2(gl_FragCoord.x-floor(R.x*.5),R.y-gl_FragCoord.y);vec2 c=floor(f/uCell);vec2 at=f-c*uCell;
vec2 p=(c+.5)*uCell/uPx;float W=R.x/uPx;float H=uCta;float fl=uCta+uSlide*uFoot*.78;float raw=fl-p.y;float up=max(raw,0.);float dn=max(-raw,0.);
float n=noise(vec2(p.x*.0046+T*.06,T*.07))*.62+noise(vec2(p.x*.012-T*.05,up*.006-T*.10))*.38;
float wings=.40+.60*smoothstep(.04,.44,abs(p.x)/W);
float h=H*(.07+.46*n*wings)*(.25+.75*uRise);
float v=exp(-pow(up/h,1.5)*.85)*exp(-pow(dn/190.,1.5))*(.44+.68*n)*(.55+.45*wings);v*=1.-.52*smoothstep(uCta,uCta+170.,p.y);
v*=.72+.56*noise(vec2(p.x*.018,up*.022-T*.42));
/* a slow light sweeps across the characters */
float s=fract((p.x+up*1.7)/1900.-T*.085);v*=1.+.55*exp(-pow((s-.5)/.055,2.));v*=uRise;
float e=length((p-uHole.xy)/uHole.zw);v*=smoothstep(.72,1.30,e);
float lit=touch(p,115.)*smoothstep(.92,1.32,e);v+=lit*(.72+.34*hash(c+floor(T*6.)));
float flick=hash(c+floor(T*1.2+hash(c+9.)*7.)*3.);
float i=floor(clamp(v+(flick-.5)*.14,0.,.999)*uCount);
if(v<.09)i=(hash(c+31.)<.035&&e>1.15)?1.:0.;
vec3 ink=vec3(.245,.18,.12);if(v>.20)ink=vec3(.42,.235,.075);if(v>.42)ink=vec3(.68,.37,.09);if(v>.66)ink=vec3(.976,.549,.122);if(v>.86)ink=vec3(1.,.72,.42);
float g=exp(-pow(up/(h*.9),1.4))*exp(-pow(dn/230.,1.4))*wings*(.45+.6*n);float b=bayer(floor(gl_FragCoord.xy/(3.*uPx)));
vec3 bg=PAGE;if(g>b*.62+.08)bg=vec3(.115,.102,.090);if(g>b*.6+.34)bg=vec3(.150,.114,.078);if(g>b*.5+.62)bg=vec3(.205,.135,.068);
float a=texture2D(uGlyphs,vec2((i+at.x/uCell.x)/uCount,at.y/uCell.y)).r;
gl_FragColor=vec4(mix(bg,ink,a),1.);}`;
