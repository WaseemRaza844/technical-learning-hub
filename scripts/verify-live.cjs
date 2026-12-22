const assert = require('node:assert/strict');
const base = 'https://waseemraza844.github.io/technical-learning-hub/';
const sha = process.env.GITHUB_SHA;
async function read(file) {
  const response = await fetch(base+file+'?build='+sha, {cache:'no-store',signal:AbortSignal.timeout(15000)});
  assert(response.ok,'HTTP '+response.status+' for '+file);
  return response.text();
}
async function verify() {
  for(let i=0;i<12;i++){
    try {
      const html=await read('');
      assert(html.includes('id="questions"'), 'Public root is not the interactive homepage');
      assert(html.includes('name="learning-hub-build" content="'+sha+'"'), 'Public root is not this deployment yet');
      const [app,...banks]=await Promise.all([read('docs/app.js'),...['genai','ml','dl','rl','db','programming'].map(n=>read('docs/data/'+n+'.js'))]);
      assert(app.includes('function render('),'Application script missing');
      assert(['GENAI','ML','DL','RL','DB','PROGRAMMING'].every((name,i)=>banks[i].includes('window.'+name)), 'One or more question banks missing');
      assert(html.includes('id="tracks"') && html.includes('id="primer"') && html.includes('1680px') && html.includes('primer-grid'), 'Updated layout missing');
      assert(app.includes('Deeper explanation / practical example') && banks.every(b=>b.includes('"comparison"')&&b.includes('"detail"')), 'Expanded learning content missing');
      assert(app.includes('window.DB') && app.includes('Practice database: Students') && banks[4].includes('CREATE TABLE enrollments'), 'Database track missing');
      assert(html.includes('font:19px/1.7') && app.includes('window.PROGRAMMING') && banks[5].includes('RAII'), 'Programming track or larger type missing');
      console.log('Verified live homepage, application script and question bank: '+base);
      return;
    }catch(e){
      console.log('Attempt '+(i+1)+': '+e.message);
      if(i===11)throw e;
      await new Promise(resolve=>setTimeout(resolve,5000));
    }
  }
}
verify().catch(e=>{console.error(e.message);process.exitCode=1});
