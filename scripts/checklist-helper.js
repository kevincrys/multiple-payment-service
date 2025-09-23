#!/usr/bin/env node

const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

function showStatus() {
  const content = fs.readFileSync('.development-checklist.md', 'utf8');
  
  // Extrair status geral
  const statusMatch = content.match(/## Ì≥ä M√©tricas de Progresso[\s\S]*?### Geral[\s\S]*?\*\*Total\*\*: ([\d\/]+) ‚úÖ \(([\d.]+)%\)/);
  if (statusMatch) {
    console.log(`\nÌ≥ä Status Atual: ${statusMatch[1]} ‚úÖ (${statusMatch[2]}%)`);
  }
  
  // Extrair pr√≥ximos passos
  const nextStepsMatch = content.match(/## ÌæØ Pr√≥ximos Passos Imediatos[\s\S]*?(?=##|$)/);
  if (nextStepsMatch) {
    console.log('\nÌæØ Pr√≥ximos Passos:');
    console.log(nextStepsMatch[0].replace(/## ÌæØ Pr√≥ximos Passos Imediatos\n/, ''));
  }
}

function showPhase(phaseNumber) {
  const content = fs.readFileSync('.development-checklist.md', 'utf8');
  const phaseRegex = new RegExp(`### ${phaseNumber}\\.[\\d]+ ([^\\n]+)[\\s\\S]*?(?=###|##)`);
  const match = content.match(phaseRegex);
  
  if (match) {
    console.log(`\nÌ≥ã ${match[1]}:`);
    const tasks = match[0].match(/- \[([x ])\] ([^\n]+)/g);
    if (tasks) {
      tasks.forEach(task => {
        const status = task.includes('[x]') ? '‚úÖ' : '‚è≥';
        const description = task.replace(/- \[x ]\] /, '');
        console.log(`  ${status} ${description}`);
      });
    }
  }
}

function markTaskComplete(taskDescription) {
  const content = fs.readFileSync('.development-checklist.md', 'utf8');
  const updatedContent = content.replace(
    new RegExp(`- \\[ \\] ${taskDescription.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`),
    `- [x] ${taskDescription}`
  );
  
  if (updatedContent !== content) {
    fs.writeFileSync('.development-checklist.md', updatedContent);
    console.log(`‚úÖ Tarefa marcada como conclu√≠da: ${taskDescription}`);
  } else {
    console.log(`‚ùå Tarefa n√£o encontrada: ${taskDescription}`);
  }
}

async function main() {
  console.log('Ì≥ã Payment Integration Platform - Checklist Helper\n');
  
  const action = await askQuestion('Escolha uma a√ß√£o:\n1. Ver status geral\n2. Ver fase espec√≠fica\n3. Marcar tarefa como conclu√≠da\n4. Sair\n\nOp√ß√£o (1-4): ');
  
  switch (action) {
    case '1':
      showStatus();
      break;
      
    case '2':
      const phase = await askQuestion('Digite o n√∫mero da fase (1-7): ');
      showPhase(phase);
      break;
      
    case '3':
      const task = await askQuestion('Digite a descri√ß√£o da tarefa a marcar como conclu√≠da: ');
      markTaskComplete(task);
      break;
      
    case '4':
      console.log('Ì±ã At√© logo!');
      break;
      
    default:
      console.log('‚ùå Op√ß√£o inv√°lida');
  }
  
  rl.close();
}

main().catch(console.error);
