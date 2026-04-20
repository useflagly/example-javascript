# example-javascript

Exemplo de uso do SDK JavaScript do [UseFlagly](https://useflagly.com.br).

## Instalação

```bash
npm install
```

## Configuração

Defina sua API key como variável de ambiente:

```bash
export FLAGLY_API_KEY="sua-api-key-aqui"
```

## Executar

```bash
npm start
```

## O que o exemplo demonstra

- Validar um **Feature Flag** com identificador e contexto
- Validar um **Flow**
- Validar um **Cenário**
- Validar uma **parte de Flow**
- Obter o cache de um flag

## Documentação do SDK

Instale via npm:

```bash
npm install @useflagly/sdk-javascript
```

### Uso básico

```js
import { UseFlaglyClient } from '@useflagly/sdk-javascript';

const client = new UseFlaglyClient({
  token: 'SUA_API_KEY',
});

const result = await client.validateFlag('meu-flag', {
  identifier: 'user-123',
  context: { plano: 'premium' },
});
```
