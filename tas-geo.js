/* GDA94 geographic to MGA55, matching the existing display's native coordinates. */
window.TasGeo={project(lon,lat){
 const a=6378137,f=1/298.257222101,e2=f*(2-f),ep=e2/(1-e2),k=.9996;
 const p=lat*Math.PI/180,l=(lon-147)*Math.PI/180,s=Math.sin(p),c=Math.cos(p),t=Math.tan(p);
 const N=a/Math.sqrt(1-e2*s*s),T=t*t,C=ep*c*c,A=c*l;
 const M=a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*Math.sin(2*p)+(15*e2**2/256+45*e2**3/1024)*Math.sin(4*p)-35*e2**3/3072*Math.sin(6*p));
 const east=500000+k*N*(A+(1-T+C)*A**3/6+(5-18*T+T*T+72*C-58*ep)*A**5/120);
 const north=10000000+k*(M+N*t*(A*A/2+(5-T+9*C+4*C*C)*A**4/24+(61-58*T+T*T+600*C-330*ep)*A**6/720));
 return [(east-210000)/1000,(5640000-north)/1000];
}};

TasGeo.places=[{"name": "塔斯马尼亚主岛 Tasmania main island", "lon": 146.5, "lat": -42}, {"name": "金岛 King Island", "lon": 143.95, "lat": -39.9}, {"name": "弗林德斯岛 Flinders Island", "lon": 148, "lat": -40}, {"name": "巴伦角岛 Cape Barren Island", "lon": 148.3, "lat": -40.4}, {"name": "克拉克岛 Clarke Island", "lon": 148.17, "lat": -40.52}, {"name": "布鲁尼岛南部 Bruny Island south", "lon": 147.3, "lat": -43.3}, {"name": "玛丽亚岛 Maria Island", "lon": 148.08, "lat": -42.64}];
