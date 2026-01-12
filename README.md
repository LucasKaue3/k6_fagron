# K6_FAGRON

Projeto simples de teste de carga com k6 usando a API pública do JSONPlaceholder.

## Estrutura

- `helpers/endpoints.js`  
  Centraliza a base URL e os endpoints usados no teste. A ideia é não espalhar URL pelo código e facilitar manutenção.

- `scripts/posts.load.js`  
  Script de carga que faz GET em `/posts`, valida status e tempo de resposta, e aplica stages + thresholds.

- `results/`  
  Essa pasta eu não deixei gernado report, criei apenas para mostrar onde deixamos possíveis relatórios da execução

## O que o teste faz

O script `posts.load.js` executa chamadas HTTP GET no endpoint `/posts` e valida duas coisas:
- o status precisa ser `200`
- a duração da resposta precisa ser `<= 800ms`

Além disso, tem uma pausa (`sleep(1)`) por iteração pra não virar “fogo infinito” sem respiro e deixar o cenário mais realista.

## Configuração de carga (stages)

Os `stages` estão simulando um cenário básico de carga com rampa:

- `10s -> target 10`  
  Sobe gradualmente até 10 usuários virtuais (ramp-up).
- `20s -> target 10`  
  Mantém 10 usuários simultâneos (steady state).
- `10s -> target 0`  
  Desce até 0 (ramp-down).

## Critérios de aceite (thresholds)

- `http_req_failed: ['rate<0.01']`  
  Aceita no máximo 1% de falhas nas requisições.

- `http_req_duration: ['p(95)<800']`  
  95% das requisições precisam responder em menos de 800ms.

## Como rodar

Na raiz do projeto:

```bash
k6 run scripts/posts.load.js