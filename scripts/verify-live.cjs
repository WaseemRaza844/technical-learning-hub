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
      const [app,bank]=await Promise.all([read('docs/app.js'),read('docs/data/genai.js')]);
      assert(app.includes('function render('),'Application script missing');
      assert(bank.includes('window.GENAI'),'Question bank missing');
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
