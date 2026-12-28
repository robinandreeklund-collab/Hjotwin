import {build} from 'esbuild';import fs from 'node:fs';await build({stdin:{contents:['joint97main','coast89data','surface27','joint97walker','joint97nature','joint97controls','joint90fleet','lifev89','finish79','street','joint97shops','detail68','town55v27photo','v8fronts','v3church','v5market','joint97duvan','gataLjus52','rum51','towers53','meter9','cull96','lod50','landing78','marinav78','town76bank53','shore52','joint97sound','town74tracks67','data91','locate50','joint97atlas','batches56','promenade95','beamTick59','range63','mirror80','shade64','gull62','ridge65','lens65','launch71','shoreLod72','depth76','wallBins88','ready75','bus89data','bus89scene','bus89','coast97scene','bath90','therm91','joint97loop'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n'),resolveDir:process.cwd()},minify:true,bundle:true,format:'esm',outfile:process.argv.includes('--qa')?'audit97app.js':'city97app.js'})






