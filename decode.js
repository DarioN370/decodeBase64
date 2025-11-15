import { Buffer } from 'node:buffer';
import fs from 'node:fs';

// --- COLOQUE SUAS "TRIPAS" DENTRO DAS ASPAS ---
const base64string = '';

// --- COLOQUE O NOME DO ARQUIVO DE SAÍDA ---
const outputFileName = 'client-cert.pem';

// O script que decodifica e salva
try {
  const decodedFile = Buffer.from(base64string, 'base64').toString('utf-8');
  fs.writeFileSync(outputFileName, decodedFile);
  console.log(`✅ SUCESSO! Arquivo "${outputFileName}" foi criado!`);
} catch (err) {
  console.error('❌ EITA! Deu erro ao decodificar ou salvar:', err.message);
}