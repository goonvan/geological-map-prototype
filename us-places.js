// Representative town locations, checked 2026-12-09; not a nationwide geocoder.
window.US_PLACES=[
 {sheet:'Delta',name:'Delta',aliases:['delta'],lon:-112.57361,lat:39.35306,source:'https://en.wikipedia.org/wiki/Delta%2C_Utah'},
 {sheet:'Price',name:'Price',aliases:['price'],lon:-110.80028,lat:39.60389,source:'https://en.wikipedia.org/wiki/Price%2C_Utah'},
 {sheet:'Richfield',name:'Richfield',aliases:['richfield'],lon:-112.08750,lat:38.76583,source:'https://en.wikipedia.org/wiki/Richfield%2C_Utah'},
 {sheet:'Salina',name:'Salina',aliases:['salina'],lon:-111.86139,lat:38.94917,source:'https://en.wikipedia.org/wiki/Salina%2C_Utah'},
 {sheet:'Moab',name:'Moab',aliases:['moab'],lon:-109.5508,lat:38.5733,source:'https://www.utah.gov/pmn/files/1445223.pdf'},
 {sheet:'Cortez',name:'Cortez',aliases:['cortez'],lon:-108.56250,lat:37.36389,source:'https://en.wikipedia.org/wiki/Cortez%2C_Colorado'}
];
window.findUSPlace=q=>{q=q.trim().toLowerCase();return q.length>=2?US_PLACES.find(p=>p.name.toLowerCase().includes(q)||p.aliases.some(a=>a.includes(q))):null;};
