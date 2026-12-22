/* Movimiento suave de las fotos de la portada (ProEscenica) */
/* Movimiento en zonas de una foto (WebGL). Coordenadas sobre 674x842. r=viento g=sol b=vano del teatro */
const ZONAS={'hero-2027.webp':{
 capas:[[[4,[[239,160],[260,152],[292,182],[294,224],[262,230],[239,218],[238,196]]],[3,[[128,178],[142,136],[176,128],[178,146],[164,160],[160,180],[166,196],[168,214],[142,222]]],[2,[[168,214],[176,212],[184,224],[184,230],[172,226]]]],
 [[3,[[534,214],[557,212],[557,276],[533,278]]],[3,[[474,250],[496,246],[498,282],[474,286]]],[5,[[430,414],[556,402],[556,424],[430,428]]],[3,[[490,506],[556,494],[556,514],[500,514]]]],
 [[3,[[392,118],[556,92],[558,520],[392,520]]]]],
 glsl:`vec2 p=v*vec2(674.,842.);bool der=p.x>205.;vec2 raiz=der?vec2(235.,192.):vec2(166.,182.);float D=distance(p,raiz);
 float w=z.r*(der?smoothstep(2.,42.,D):.75*smoothstep(4.,30.,D));float raf=.7+.3*sin(t*.9)+.2*sin(t*2.3+1.);
 float f1=D*.1-t*7.5,f2=D*.17-t*11.;
 vec2 o=w*raf*(der?vec2(2.4*sin(f2)+1.6,8.4*sin(f1)+2.6*sin(f2)-2.):vec2(3.*sin(f1)-.8,4.6*sin(f1+1.)+1.6*sin(f2)));
 vec4 q=texture2D(f,v-o*k/vec2(674.,842.));
 float L=(.62*sin(t*.85)+.28*sin(t*1.9+.7)+.1*sin(t*4.1))*k;L=L>0.?L:L*.22;float lum=dot(q.rgb,vec3(.3,.59,.11));
 q.rgb*=1.+z.g*L*(.16+.5*smoothstep(.15,.75,lum))+z.b*L*.10;
 float halo=exp(-dot((p-vec2(546.,244.))/vec2(46.,62.),(p-vec2(546.,244.))/vec2(46.,62.)));
 q.rgb+=z.b*halo*vec3(1.,.86,.62)*(.10+.13*L)*k;gl_FragColor=q;`},
/* r=mar */
'hero-2.webp':{capas:[
 [[3,[[402,447],[690,445],[690,860],[400,860],[400,826],[550,756],[550,684],[404,662],[394,642],[404,548],[396,520]]],[3,[[-10,584],[112,584],[112,680],[-10,722]]]]],
 glsl:`vec2 S=vec2(674.,842.),p=v*S;float s=clamp((p.y-441.)/400.,0.,1.),Y=1./(s+.09),m1=mix(.05,.25+s,smoothstep(482.,540.,p.y));
 float a1=Y*5.+t*1.5+p.x*.012,a2=Y*8.-p.x*.03+t*2.3,a3=p.x*.05+p.y*.03-t*1.9;
 vec2 o=z.r*m1*vec2(3.2*sin(a2)+1.6*sin(a3),6.2*sin(a1)+2.4*sin(a2+1.));
 vec2 d=z.r*m1*vec2(-6.,4.);
 float h=fract(t/9.),h2=fract(t/9.+.5);
 vec4 q=mix(texture2D(f,v-(o+d*(h-.5))*k/S),texture2D(f,v-(o+d*(h2-.5))*k/S),abs(1.-2.*h));
 float lum=dot(q.rgb,vec3(.3,.59,.11));
 q.rgb*=1.+k*(z.r*(.10*sin(a1+.8)+.22*smoothstep(.4,.8,lum)*sin(a2+a3)));gl_FragColor=q;`},
/* r=globo; la nariz va por posicion */
'hero-3.webp':{capas:[[[3,[[212,-10],[212,60],[217,120],[239,186],[266,238],[322,296],[400,335],[485,350],[560,335],[620,301],[690,262],[690,-10]]]],[],[]],
 glsl:`vec2 S=vec2(674.,842.),p=v*S,c=vec2(246.,219.);float D=distance(p,c);
 float L=pow(.5+.5*sin(t*1.9),1.6)*k;
 vec2 o=(p-c)*.16*L*(1.-smoothstep(7.,15.,D));vec4 q=texture2D(f,v-o/S);
 float n=1.-smoothstep(7.,10.5,D);
 q.rgb=mix(q.rgb,q.rgb*vec3(1.75,1.5,1.35)+vec3(.22,.02,.0),n*L);
 q.rgb+=vec3(.34,.05,.03)*exp(-D*D/520.)*L*(1.-n)*(.35+q.r);
 vec2 g=(p-vec2(400.+130.*sin(t*.55),120.+50.*cos(t*.4)))/vec2(120.,105.);
 q.rgb*=1.+z.r*k*.42*exp(-dot(g,g));gl_FragColor=q;`},
/* r=cortina roja */
'hero-4.webp':{capas:[[[5,[[404,-20],[646,-20],[626,120],[604,260],[586,346],[560,392],[524,404],[520,466],[486,472],[474,432],[446,398],[412,370],[394,362],[400,300],[408,180]]]],[],[]],
 glsl:`vec2 S=vec2(674.,842.),p=v*S;float w=z.r*(.22+.78*smoothstep(0.,400.,p.y)),raf=.75+.25*sin(t*.6);
 float a1=p.x*.052-t*1.7+p.y*.007,a2=p.x*.095-t*2.6-p.y*.012;
 vec2 o=w*raf*vec2(7.5*sin(a1)+2.4*sin(a2),1.6*sin(a1+1.2));
 vec4 q=texture2D(f,v-o*k/S);q.rgb*=1.+w*raf*k*(.20*cos(a1)+.08*cos(a2));gl_FragColor=q;`},
/* r=mar b=pelo; foto mas alta */
'hero-5.webp':{alto:1195,capas:[
 [[2.5,[[366,610],[430,605],[690,604],[690,671],[470,671],[420,663],[362,655]]],[2,[[160,628],[248,622],[250,647],[200,641]]]],[],
 [[2,[[308,524],[338,526],[341,546],[331,554],[325,572],[308,566]]],[2.5,[[352,550],[372,556],[394,582],[392,606],[362,604],[355,586]]]]],
 glsl:`vec2 S=vec2(674.,1195.2),p=v*S;float s=clamp((p.y-602.)/68.,0.,1.);
 float a1=p.y*.26-t*1.4+.9*sin(p.x*.021)+.5*sin(p.x*.047+2.),a2=p.x*.031+p.y*.2-t*1.9;
 vec2 o=z.r*(.15+s)*vec2(1.2*sin(a2),2.2*sin(a1)+.5*sin(a2+1.));
 bool der=p.x>345.;vec2 raiz=der?vec2(353.,566.):vec2(335.,560.);float D=distance(p,raiz),w=z.b*smoothstep(1.,24.,D)*(1.-smoothstep(588.,601.,p.y)),raf=.75+.25*sin(t*1.1);
 float f1=D*.13-t*5.2,f2=D*.2-t*7.8;
 o+=.5*w*raf*(der?vec2(1.8*sin(f2)+1.,5.2*sin(f1)+1.6*sin(f2)):vec2(4.6*sin(f1)+1.4*sin(f2),2.*sin(f2)));
 vec2 d=z.r*(.15+s)*vec2(-5.,5.);float h=fract(t/6.),h2=fract(t/6.+.5);
 vec4 q=mix(texture2D(f,v-(o+d*(h-.5))*k/S),texture2D(f,v-(o+d*(h2-.5))*k/S),abs(1.-2.*h));
 float lum=dot(q.rgb,vec3(.3,.59,.11));q.rgb*=1.+k*z.r*(.025*sin(a1+.8)+.13*smoothstep(.5,.8,lum)*sin(a1-.6));gl_FragColor=q;`},
/* r=ballena g=aleta b=aleta de atras */
'hero-6.webp':{capas:[
 [[13,[[64,164],[92,118],[200,80],[250,72],[340,56],[440,6],[470,-60],[760,-60],[760,140],[650,196],[566,222],[490,266],[405,300],[330,304],[228,284],[122,238],[64,190]]]],
 [[9,[[356,176],[424,170],[486,232],[572,344],[560,372],[530,374],[474,350],[412,296],[376,236]]]],
 [[7,[[572,192],[622,196],[760,222],[760,312],[640,306],[586,268]]]]],
 glsl:`vec2 S=vec2(674.,842.),p=v*S;float fl=sin(t*1.2);
 vec2 o=z.r*vec2(2.2*sin(t*.75),5.2*fl+(p.x-400.)*.010*sin(t*1.2-.9));
 vec2 r1=p-vec2(372.,184.),r2=p-vec2(574.,200.);
 o+=z.g*(1.-.35*z.r)*vec2(-r1.y,r1.x)*.040*sin(t*1.2-1.3)+(1.-z.r)*z.g*vec2(0.,4.*fl);
 o+=z.b*vec2(-r2.y,r2.x)*.045*sin(t*1.2-1.9)+(1.-z.r)*z.b*vec2(0.,4.*fl);
 vec4 q=texture2D(f,v-o*k/S);q.rgb*=1.+z.r*k*.05*sin(t*1.2+p.x*.008);
 float L=.6*sin(t*.7)+.4*sin(t*1.33+1.),lum=dot(q.rgb,vec3(.3,.59,.11));vec2 e=p-vec2(195.,255.);float al=dot(e,vec2(.584,.811)),ac=dot(e,vec2(.811,-.584));
 float haz=exp(-ac*ac/1700.)*smoothstep(-15.,45.,al)*(1.-smoothstep(170.,340.,al))*(1.-z.r);
 q.rgb+=k*haz*vec3(1.,.9,.7)*(.09+.085*L)*(.8+.2*sin(ac*.17+t*.45));
 q.rgb*=1.+k*L*(.13*(1.-z.r)*(1.-smoothstep(175.,190.,p.x))*(1.-smoothstep(100.,135.,p.y))*smoothstep(.55,.8,lum)+.22*smoothstep(290.,330.,p.x)*smoothstep(545.,565.,p.y)*(1.-smoothstep(620.,650.,p.y))*smoothstep(.4,.7,lum));
 for(int i=0;i<2;i++){float g=i==0?17.:27.;vec2 c=p/g+vec2(-t*.10,t*.13)*(i==0?1.:.6),id=floor(c);float r=fract(sin(dot(id,vec2(12.99,78.23)))*43758.5),r2=fract(r*57.3);
 float dd=length(fract(c)-.5-.3*vec2(sin(t*.6+r*6.3),cos(t*.5+r2*6.3)))*g;q.rgb+=k*haz*vec3(1.,.93,.78)*.55*step(.5,r)*(1.-smoothstep(.3,1.7,dd))*(.5+.5*sin(t*1.4+r2*20.));}
 gl_FragColor=q;`},
/* g=ruedo del vestido */
'hero-7.webp':{capas:[
 [],
 [[5,[[320,392],[334,376],[354,346],[388,352],[428,416],[428,484],[388,488],[338,474],[322,444]]]],[]],
 glsl:`vec2 S=vec2(674.,842.),p=v*S;
 float c=z.g*smoothstep(345.,470.,p.y),a1=p.y*.03+p.x*.035-t*2.1;vec2 o=c*vec2(6.*sin(a1)+1.6*sin(a1*1.7+1.),1.6*sin(a1+1.4));
 vec4 q=texture2D(f,v-o*k/S);q.rgb*=1.+c*k*.12*cos(a1);gl_FragColor=q;`},
/* r=agua; la nieve va en toda la foto */
'hero-9.webp':{capas:[
 [[2.5,[[-10,496],[232,496],[236,506],[230,526],[150,531],[90,544],[42,560],[28,598],[26,692],[100,702],[280,710],[480,718],[690,718],[690,870],[-10,870]]],[2.5,[[474,497],[690,497],[690,524],[560,518],[474,521]]]],[],[]],
 glsl:`vec2 S=vec2(674.,842.),p=v*S;float s=clamp((p.y-494.)/340.,0.,1.),m1=.22+s;
 float a1=p.y*(.24-.15*s)-t*1.4+.8*sin(p.x*.02),a2=p.x*.034+p.y*.1-t*1.9;
 vec2 o=z.r*m1*vec2(3.*sin(a2),5.2*sin(a1)+1.6*sin(a2+1.)),d=z.r*m1*vec2(-7.,3.);
 float h=fract(t/8.),h2=fract(t/8.+.5);vec4 q=mix(texture2D(f,v-(o+d*(h-.5))*k/S),texture2D(f,v-(o+d*(h2-.5))*k/S),abs(1.-2.*h));
 float lum=dot(q.rgb,vec3(.3,.59,.11));q.rgb*=1.+k*z.r*(.07*sin(a1+.8)+.16*smoothstep(.35,.7,lum)*sin(a1-.6));
 float n=0.;for(int i=0;i<3;i++){float j=float(i),g=30.+j*21.;vec2 c=vec2(p.x+(9.+5.*j)*sin(t*.35+j*2.+p.y*.006)+t*(5.+3.*j),p.y-t*(24.+15.*j))/g+j*7.3,id=floor(c);
 float r=fract(sin(dot(id,vec2(12.99,78.23)))*43758.5),r2=fract(r*57.3);float D=length(fract(c)-.5-.32*vec2(sin(r*6.3+t*.4),cos(r2*6.3)))*g;
 n+=step(.42,r)*(1.-smoothstep(.4,1.5+.75*j,D))*(.55+.4*r2);}
 q.rgb=mix(q.rgb,vec3(.97,.98,1.),k*min(n,.92)*(1.-.45*smoothstep(520.,640.,p.y)));gl_FragColor=q;`},
/* r=telones b=pelo */
'hero-10.webp':{capas:[
 [[6,[[185,-20],[590,-20],[572,300],[588,450],[598,560],[606,640],[560,676],[480,696],[452,684],[418,615],[386,540],[366,460],[358,412],[342,495],[330,590],[316,650],[313,610],[303,556],[304,512],[284,476],[236,470],[200,494],[172,520],[168,590],[192,618],[196,690],[150,700],[60,686],[72,500],[96,300]]]],[],
 [[3.5,[[244,488],[214,496],[184,526],[178,566],[196,588],[209,582],[222,558],[234,546],[241,526]]]]],
 glsl:`vec2 S=vec2(674.,842.),p=v*S;float w=z.r*smoothstep(-60.,430.,p.y)*(1.-smoothstep(600.,690.,p.y)),lado=p.x>360.?1.:0.;
 float a1=p.x*.045-t*1.35+p.y*.006+lado*1.7,a2=p.x*.085-t*2.1-p.y*.01;
 vec2 o=w*vec2(6.2*sin(a1)+1.8*sin(a2),1.2*sin(a1+1.2));
 float D=distance(p,vec2(248.,508.)),h=z.b*smoothstep(6.,58.,D)*(.75+.25*sin(t*.7)),f1=D*.07-t*2.6,f2=D*.12-t*3.9;
 o+=h*vec2(.5*sin(f2),1.6*sin(f1)+.4*sin(f2));
 vec4 q=texture2D(f,v-o*k/S);q.rgb*=1.+w*k*smoothstep(.03,.14,q.r-q.b)*(.17*cos(a1)+.06*cos(a2));gl_FragColor=q;`}};
/* Mueve solo la foto visible de la portada. Si algo falla, queda la foto quieta de siempre. */
let movLento=false;
function moverFoto(el){
 const src=el&&el.dataset.src,Z=ZONAS[src],quieto=()=>document.documentElement.classList.contains('sinmov')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!Z||movLento||quieto()||el.querySelector('canvas'))return;
 const cv=document.createElement('canvas');cv.style.cssText='position:absolute;max-width:none;opacity:0;pointer-events:none';el.append(cv);
 const gl=cv.getContext('webgl',{alpha:false,antialias:false,depth:false});if(!gl){cv.remove();movLento=true;return}
 const fin=()=>{cv.remove();const x=gl.getExtension('WEBGL_lose_context');x&&x.loseContext()};
 cv.addEventListener('webglcontextlost',()=>cv.remove());
 const im=new Image();im.onerror=fin;im.onload=()=>{if(!cv.isConnected)return fin();try{
 cv.width=im.naturalWidth;cv.height=im.naturalHeight;const r=cv.width/cv.height;
 const M=document.createElement('canvas');M.width=674;M.height=Z.alto||842;const c=M.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,674,M.height);c.globalCompositeOperation='lighter';
 Z.capas.forEach((l,i)=>l.forEach(([bl,p])=>{c.shadowColor=c.fillStyle=['#f00','#0f0','#00f'][i];c.shadowBlur=bl*2;c.shadowOffsetX=2000;c.beginPath();p.forEach(([x,y],j)=>c[j?'lineTo':'moveTo'](x-2000,y));c.closePath();c.fill()}));
 const P=gl.createProgram(),sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(P,o)};
 sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}');
 sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 v;uniform sampler2D f,m;uniform float t,k;void main(){vec4 z=texture2D(m,v);'+Z.glsl+'}');
 gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return fin();
 gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 [im,M].forEach((s,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const [q,w] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,q,w);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s)});
 const U=n=>gl.getUniformLocation(P,n),ut=U('t'),uk=U('k');gl.uniform1i(U('f'),0);gl.uniform1i(U('m'),1);gl.viewport(0,0,cv.width,cv.height);
 let clave='';const calzar=()=>{const W=el.clientWidth,H=el.clientHeight,n=[W,H,el.style.backgroundSize,el.style.backgroundPosition].join();if(n===clave)return;clave=n;
  const s=getComputedStyle(el),z=s.backgroundSize.split(' ')[0],w=z==='cover'?Math.max(W,H*r):z.endsWith('%')?W*parseFloat(z)/100:parseFloat(z),h=w/r,[x,y]=s.backgroundPosition.split(' '),q=(v,D,d)=>v.endsWith('%')?(D-d)*parseFloat(v)/100:parseFloat(v);
  cv.style.width=w+'px';cv.style.height=h+'px';cv.style.left=q(x,W,w)+'px';cv.style.top=q(y,H,h)+'px'};
 let u=0,ini=0,fuera=0,suma=0,n=0;
 const paso=ms=>{if(!cv.isConnected||quieto())return fin();
  if(el.classList.contains('on'))fuera=0;else{fuera=fuera||ms;if(ms-fuera>1600)return fin()}
  requestAnimationFrame(paso);if(ms-u<=32||el.getBoundingClientRect().bottom<60)return;
  const d=ms-u;u=ms;if(!ini)ini=ms;else if(d<500){suma+=d;if(++n===60){if(suma/n>85){movLento=true;return fin()}suma=n=0}}
  calzar();gl.uniform1f(ut,ms/1000%600);gl.uniform1f(uk,Math.min(1,(ms-ini)/1800));gl.drawArrays(gl.TRIANGLES,0,3);cv.style.opacity=1};
 requestAnimationFrame(paso)}catch(e){fin()}};
 im.src=src}
{const e=document.querySelector('.foto.on');if(e)moverFoto(e)}
