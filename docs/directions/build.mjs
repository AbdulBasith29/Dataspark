import {buildSync} from 'esbuild';
import {writeFileSync,readFileSync} from 'node:fs';
const {outputFiles}=buildSync({entryPoints:['docs/directions/main.jsx'],loader:{'.woff2':'dataurl'},bundle:true,minify:true,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'},outdir:'out',write:false});
const get=ext=>outputFiles.find(file=>file.path.endsWith(ext)).text;
writeFileSync('docs/directions/index.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DataSpark · Café Flora · SQL</title><style>${get('.css')}</style><!-- ${['manrope','fraunces'].map(name=>readFileSync('docs/directions/fonts/'+name+'/LICENSE','utf8')).join('\n')} --><div id="root"></div><script>${get('.js').replace(/<\/script/gi,'<\\/script')}</script></html>`);
