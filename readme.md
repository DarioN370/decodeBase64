# 📜 Decodificador Base64 para Arquivo

Este é um script Node.js bem simples que pega uma string codificada em Base64, a decodifica para texto (UTF-8) e a salva em um arquivo local.

É perfeito para quando você recebe certificados (.pem), chaves ou outros arquivos de texto "dentro" de um JSON ou outra string e precisa extraí-los.

## 💻 Pré-requisitos

* **[Node.js](https://nodejs.org/)**: Você precisa ter o Node.js instalado na sua máquina para executar o script.

## 🚀 Como Usar

É super fácil! Siga estes passos:

1.  **Abra o arquivo `decode.js`** no seu editor de código (como o VS Code).

2.  **Cole sua string Base64:**
    Encontre a linha 5 e cole a sua string gigante de Base64 entre as aspas da variável `base64string`.
    ```javascript
    // Linha 5
    const base64string = 'SUA_STRING_BASE64_MUITO_LONGA_VAI_AQUI';
    ```

3.  **Defina o nome do arquivo:**
    Na linha 8, defina como você quer que o arquivo de saída se chame na variável `outputFileName`.
    ```javascript
    // Linha 8
    const outputFileName = 'meu-arquivo-decodificado.txt'; 
    // (Pode ser 'client-cert.pem' ou o que você precisar)
    ```

4.  **Salve** o arquivo `decode.js` com suas alterações.

5.  **Execute o script:**
    Abra seu terminal, navegue até a pasta onde o script está e rode o seguinte comando:
    ```bash
    node decode.js
    ```

## ✨ Resultado

* **Se tudo der certo**, você verá uma mensagem fofa no terminal:
    ```
    ✅ SUCESSO! Arquivo "seu-nome-de-arquivo.pem" foi criado!
    ```
    E o arquivo aparecerá na mesma pasta!

* **Se algo der errado** (por exemplo, a string Base64 estabiver inválida), você verá uma mensagem de erro:
    ```
    ❌ EITA! Deu erro ao decodificar ou salvar: [mensagem do erro]
    ```

## ⚠️ Nota sobre `import` vs `require`

Este script usa a sintaxe `import` (ES Modules) do Node.js. Se, por algum motivo, você receber um erro de sintaxe ao executá-lo (algo como `SyntaxError: Cannot use import statement outside a module`), você pode facilmente alterar as duas primeiras linhas para usar `require` (CommonJS), que funciona em qualquer versão mais antiga:

**Troque isto:**
```javascript
import { Buffer } from 'node:buffer';
import fs from 'node:fs';
