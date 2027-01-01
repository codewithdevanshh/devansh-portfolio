import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {routeSeo} from './src/routes.mjs'
const root='https://devanshbuilds.vercel.app'
const template=readFileSync('dist/index.html','utf8')
const escape=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
mkdirSync('dist/meta',{recursive:true})
for(const [path,page] of Object.entries(routeSeo)){
 const url=root+path
 const profile={'@context':'https://schema.org','@type':'ProfilePage',url,mainEntity:{'@type':'Person',name:'Devansh Mishra',jobTitle:'Project Engineer',worksFor:{'@type':'Organization',name:'Wipro'},sameAs:['https://github.com/codewithdevanshh','https://www.linkedin.com/in/devanshhmishra/']}}
 const html=template.replace(/<title>.*?<\/title>/,'<title>'+escape(page.title)+'</title>')
 .replaceAll(root+'/en"',url+'"')
 .replace(/((?:name|property)="(?:twitter:|og:)?(title|description)"\s+content=")[^"]+"/g,(_,start,key)=>start+escape(page[key])+'"')
 .replace('content="summary"','content="summary_large_image"')
 .replace('</head>',`<meta property="og:image" content="${root}/portfolio.jpg">
 <meta name="twitter:image" content="${root}/portfolio.jpg">
 <meta property="og:image:alt" content="Devansh Mishra — Cloud and DevOps engineering portfolio">
 ${path==='/en'?'<script type="application/ld+json">'+JSON.stringify(profile)+'</script>':''}
 </head>`)
 writeFileSync(path==='/en'?'dist/index.html':'dist/meta/'+path.slice(4)+'.html',html)
}
