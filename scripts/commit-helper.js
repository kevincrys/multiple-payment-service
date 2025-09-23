#!/usr/bin/env node

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const types = [
  'feat', 'fix', 'docs', 'style', 'refactor', 'test', 'chore'
];

const scopes = [
  'api', 'payment', 'webhook', 'refund', 'reconciliation', 
  'domain', 'infrastructure', 'gateway', 'security', 'ci', 'deps'
];

function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function main() {
  console.log('��� Semantic Commit Helper\n');
  
  // Escolher tipo
  console.log('Tipos disponíveis:');
  types.forEach((type, index) => {
    console.log(`  ${index + 1}. ${type}`);
  });
  
  const typeIndex = await askQuestion('\nEscolha o tipo (1-7): ');
  const type = types[parseInt(typeIndex) - 1];
  
  if (!type) {
    console.log('❌ Tipo inválido');
    process.exit(1);
  }
  
  // Escolher escopo
  console.log('\nEscopos disponíveis:');
  scopes.forEach((scope, index) => {
    console.log(`  ${index + 1}. ${scope}`);
  });
  console.log('  0. (sem escopo)');
  
  const scopeIndex = await askQuestion('\nEscolha o escopo (0-11): ');
  const scope = scopeIndex === '0' ? '' : scopes[parseInt(scopeIndex) - 1];
  
  if (scopeIndex !== '0' && !scope) {
    console.log('❌ Escopo inválido');
    process.exit(1);
  }
  
  // Descrição
  const description = await askQuestion('\nDescrição do commit: ');
  
  if (!description.trim()) {
    console.log('❌ Descrição é obrigatória');
    process.exit(1);
  }
  
  // Montar mensagem
  const scopePart = scope ? `(${scope})` : '';
  const message = `${type}${scopePart}: ${description}`;
  
  console.log(`\n✅ Mensagem do commit:`);
  console.log(`   ${message}`);
  
  const confirm = await askQuestion('\nConfirmar? (y/n): ');
  
  if (confirm.toLowerCase() === 'y' || confirm.toLowerCase() === 'yes') {
    console.log('\n��� Commit criado com sucesso!');
    console.log(`\nPara fazer o commit, execute:`);
    console.log(`git commit -m "${message}"`);
  } else {
    console.log('\n❌ Commit cancelado');
  }
  
  rl.close();
}

main().catch(console.error);
