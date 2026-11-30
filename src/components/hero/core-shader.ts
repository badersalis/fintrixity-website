/**
 * The Core: original WebGL1 fragment shader (docs/design/motion-spec.md #1).
 * A tilted energy ring emits a beam that lands on the dashboard's top edge as a flare.
 * Coordinates are CSS pixels with y pointing down.
 */
export const CORE_FRAGMENT = `precision highp float;
uniform vec2 uRes;uniform float uS,uT,uR,uE,uI,uBW;uniform vec2 uC,uM;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);return mix(h(vec2(i,1.)),h(vec2(i+1.,1.)),f*f*(3.-2.*f));}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uS;
 vec3 E=vec3(1.,.353,.122),A=vec3(1.,.702,.278),C=vec3(1.,.957,.902),col=vec3(0.);
 vec2 d=p-uC;
 float roll=-.42+uM.x*.18+sin(uT*.31)*.06;float cr=cos(roll),sr=sin(roll);
 vec2 q=vec2(cr*d.x+sr*d.y,-sr*d.x+cr*d.y);
 float sq=.34+.07*sin(uT*.47)+uM.y*.08;
 vec2 ab=vec2(uR,uR*sq);
 float k=length(q/ab);vec2 g=q/(ab*ab);
 float dist=abs(k-1.)*k/max(length(g),1e-4);
 float front=smoothstep(-.35,.35,q.y/ab.y);
 float ang=atan(q.y/ab.y,q.x/ab.x);
 float sh=.7+.3*sin(ang*3.-uT*1.4)+.15*sin(ang*7.+uT*2.1);
 float tw=uR*.045;
 col+=C*exp(-dist*dist/(tw*tw))*(.55+.75*front)*sh;
 col+=A*exp(-dist/(uR*.2))*.55*(.6+.4*front);
 col+=E*exp(-dist/(uR*.8))*.32;
 if(p.y>uC.y-uR*.3&&p.y<uE){
  float t=clamp((p.y-uC.y)/(uE-uC.y),0.,1.);
  float sway=sin(p.y*.011-uT*1.3)*1.4*t+uM.x*6.*t;
  float bx=d.x-sway;
  float w=mix(1.1,4.2,t)*uBW;
  float fl=.82+.18*n1(p.y*.025-uT*7.);
  float core=exp(-bx*bx/(w*w));
  float b=core*1.7+exp(-abs(bx)/(w*5.))*.5+exp(-abs(bx)/(w*28.))*.16;
  float ft=smoothstep(uC.y-uR*.3,uC.y+uR*.25,p.y);
  col+=mix(A,C,core)*b*fl*ft;
 }
 vec2 e=vec2(p.x-uC.x-sin(uE*.011-uT*1.3)*1.4-uM.x*6.,p.y-uE);
 float fl2=exp(-(e.x*e.x)/(300.*300.)-(e.y*e.y)/(9.*9.))*1.5+exp(-length(e*vec2(1.,2.4))/85.)*.95+exp(-(e.x*e.x)/(720.*720.)-(e.y*e.y)/(70.*70.))*.28;
 col+=mix(E,A,.35)*fl2;
 col+=C*exp(-length(e*vec2(.55,3.2))/13.)*1.3;
 col+=E*.13*exp(-length(d)/(uR*4.2));
 col*=uI;
 col=1.-exp(-col*1.15);
 col=vec3(.027,.027,.039)+col;
 col+=(h(gl_FragCoord.xy+fract(uT*7.))-.5)/255.;
 gl_FragColor=vec4(col,1.);
}`;

export const CORE_VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

export const CORE_TUNE = { intensity: 1, beamWidth: 1, ringRadius: 92, spin: 1, maxDpr: 1.5, res: 0.6, captureTime: 4.2 };
