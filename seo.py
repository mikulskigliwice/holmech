import sys,json
from pathlib import Path
from urllib.parse import urlparse
from xml.sax.saxutils import escape
from bs4 import BeautifulSoup as B
p=Path(__file__).parent
base=sys.argv[1].rstrip('/')+'/'
assert urlparse(base).scheme=='https' and urlparse(base).netloc and not urlparse(base).query and not urlparse(base).fragment
urls=[]
for f in sorted(p.glob('*.html')):
 u=base+('' if f.name=='index.html' else f.name); urls.append(u); s=B(f.read_text(),'html.parser')
 for tag in s.select('link[rel=canonical],meta[property="og:url"]'):tag.decompose()
 s.head.append(s.new_tag('link',rel='canonical',href=u));s.head.append(s.new_tag('meta',property='og:url',content=u))
 script=s.find('script',type='application/ld+json'); g=json.loads(script.string)['@graph'];g=[x for x in g if x['@type']!='BreadcrumbList']
 g[0].update({'@id':base+'#holmech','url':base});g[1].update({'@id':u+'#service','url':u,'provider':{'@id':base+'#holmech'}})
 if f.name!='index.html':g.append({'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'Strona główna','item':base},{'@type':'ListItem','position':2,'name':s.h1.get_text(),'item':u}]})
 script.string=json.dumps({'@context':'https://schema.org','@graph':g},ensure_ascii=False);f.write_text(str(s))
(p/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+escape(u)+'</loc></url>' for u in urls)+'</urlset>')
(p/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n')
