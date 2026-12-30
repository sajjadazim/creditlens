import fs from 'node:fs'
const code=['industry-codes','model','industry','pdf','analyst','client','static'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')+'\nload()'
new Function(code)
fs.writeFileSync('public/app.js',code)
fs.writeFileSync('public/index.html',fs.readFileSync('src/page.html','utf8').replace('</body>','<script src="./data.js"></script><script src="./app.js"></script></body></html>'))
const asset=name=>fs.readFileSync('public/'+name,'utf8')
const standalone=asset('index.html').replace('<script src="./data.js"></script><script src="./app.js"></script>',()=>['pdf-lib.min.js','data.js','app.js'].map(name=>'<script>\n'+asset(name)+'\n</script>').join(''))
fs.writeFileSync('index.html',standalone.replace('</footer>','<details><summary>PDF library licence</summary><pre style="white-space:pre-wrap">'+asset('pdf-lib-LICENSE.txt')+'</pre></details></footer>'))
