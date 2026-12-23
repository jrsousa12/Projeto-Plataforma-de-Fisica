const fs = require('fs');
const { execSync } = require('child_process');
const dir = 'C:\\Users\\junio\\Projeto-Plataforma-de-Fisica';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
for (const f of files) {
  try {
    execSync(`node --check "${dir}\\${f}"`, { encoding: 'utf8' });
    console.log(f + ': OK');
  } catch (e) {
    console.log(f + ': ERRO - ' + e.message.split('\n')[0]);
  }
}
