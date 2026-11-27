const fs=require('node:fs');
const path=require('node:path');
function newspaper(base=__dirname){
const read=name=>fs.readFileSync(path.join(base,'game',name),'utf8').replace(/^\uFEFF/,'');

 const image=fs.readFileSync(path.join(base,'game','harbor.jpg')).toString('base64');
 const data=['first.js','last.js','extra.js','grids.js','boards.js','cast.js'].map(read).join('\n');
 const game=[read('game.js').replace('/*ART*/','data:image/jpeg;base64,'+image),read('board-play.js'),read('people.js'),read('controls.js')].join('\n');
 return read('shell.html').replace('/*STYLE*/',()=>read('design.css')).replace('/*DATA*/',()=>data).replace('/*APP*/',()=>game);
}
module.exports=newspaper;
if(require.main===module)fs.writeFileSync(process.argv[2]||'Son Baski.html',newspaper());



