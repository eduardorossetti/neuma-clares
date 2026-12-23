# Arquitetura

Como o Neuma Clares guarda, confere e desenha as partituras, e como elas chegam às irmãs. O escopo do produto está no [`README.md`](../README.md).

## O que orienta o projeto

- As irmãs leem ao órgão, em um tablet. O app precisa abrir rápido, funcionar sem internet, manter a tela acesa e nunca cortar uma pauta ao meio.
- O acorde tem que ficar em cima da sua sílaba em qualquer tamanho e em qualquer tela. Isso descarta fotos e PDFs: as notas são guardadas como texto e desenhadas no aparelho.
- Uma nota errada é pior que uma peça faltando. Nada entra no catálogo sem passar por uma conferência.
- Poucas leitoras, pouco conteúdo e uma pessoa só na manutenção. Não há servidor próprio para manter, pagar ou proteger.

## Aplicação

![Arquitetura da aplicação](application.svg)

| Parte | Onde | Responsabilidade |
| --- | --- | --- |
| Peças | `content/pieces/` | Uma pasta por peça, a única fonte do catálogo |
| Scripts de conteúdo | `scripts/` | Conferem as peças e montam o catálogo e a página da partitura |
| Catálogo | `src/catalog/` | Formato da peça, agrupamento por tempo e celebração, nomes em português |
| Leitor | `src/reader/` | Prepara as notas e as desenha em uma página web local |
| Ajustes | `src/settings/` | Tema, idioma, acordes e tamanho, salvos no tablet |
| Tema e componentes | `src/theme/`, `src/components/` | Cores, fontes, espaçamentos e as partes comuns da interface |
| Telas | `app/` | Hoje, Biblioteca, Partitura e Ajustes |

O leitor é uma página web porque o exsurge, a biblioteca que desenha a notação quadrada, precisa de um navegador para medir o texto. A página leva as próprias fontes e o próprio código, e a política de segurança dela bloqueia qualquer requisição.

### Formato da peça

```
content/pieces/cinzas-entrada-2/
  piece.json          título, tempo, celebração, parte, dias, modo, fonte e situação
  antiphon.pt.gabc    notas, letra e acordes em português
  antiphon.la.gabc    o mesmo em latim, opcional
```

Notas, letra e acordes ficam na mesma linha de texto: `<alt>A</alt>Che(g)` é um acorde A em cima da sílaba "Che", na nota g. Toda peça começa como `a-conferir`, e o leitor avisa isso, até alguém comparar com a partitura impressa e mudar para `conferida`.

### Quando algo dá errado

| Problema | O que acontece |
| --- | --- |
| Uma peça tem erro de digitação, campo faltando ou nota desconhecida | A montagem para e diz qual é o arquivo |
| A melodia desenhada seria diferente da escrita | A montagem para. O exsurge pula, sem avisar, as notas que não consegue ler, por isso o script compara as duas melodias |
| A página falha ou não responde em 10 segundos | O leitor avisa e oferece tentar de novo |
| O Android fecha a página para liberar memória | A partitura é desenhada de novo sozinha |
| Um ajuste salvo está corrompido | Só esse ajuste volta ao padrão |
| O tablet está sem internet na hora de atualizar | O app abre com o que já tem e tenta de novo na próxima abertura |
| Uma atualização quebra o app ao abrir | Se for antes da primeira tela, o `expo-updates` volta sozinho para a versão anterior. Depois disso, só outra atualização corrige |
| Um link aponta para uma peça que não existe | Uma mensagem, com um caminho para a Biblioteca |

## Decisões

| Decisão | Por quê | Rever quando |
| --- | --- | --- |
| Notas em texto GABC | Serve em qualquer tela, permite trocar acordes e idioma, arquivos pequenos | Uma partitura não puder ser escrita em notação quadrada |
| Catálogo dentro do app | Funciona sem internet por construção e é revisado como código | As irmãs precisarem criar peças no próprio tablet |
| EAS Update para partituras novas | Chegam sem reinstalar o APK, e o app continua funcionando sem internet | O plano gratuito não bastar |
| Sem banco de dados | Algumas centenas de peças cabem na memória | A busca ou as anotações pessoais não couberem mais em um arquivo |
| Página web para o leitor | Usa um desenhador já mantido em vez de escrever um | O exsurge desenhar sem navegador |
| APK direto | Poucos tablets, sem análise de loja | O app abrir ao público |

## Montagem e distribuição

![Montagem e distribuição](distribution.svg)

`pnpm android` monta o app no computador de quem desenvolve. Os ganchos de commit rodam a conferência do catálogo, o Biome e o TypeScript. O perfil `preview` do [`eas.json`](../eas.json) está pronto para gerar o APK, que ainda não foi gerado.

### Atualizações

Partituras, textos e telas chegam aos tablets com `pnpm publish:update`, sem APK novo. O comando roda antes o lint, os testes e a conferência do catálogo, e não envia nada se algo falhar.

O tablet procura novidades quando o app abre. Ele não espera por elas: abre com o que tem, baixa em segundo plano e troca na abertura seguinte. Assim nada muda no meio de uma celebração.

O APK novo só é necessário quando muda a parte nativa: versão do Expo, biblioteca com código nativo, ícone ou `app.json`. Nesse caso, aumente o `version` do `app.json` antes de gerar. Um tablet só recebe atualizações feitas para a mesma `version` que está instalada nele, então quem ficou com o APK antigo não recebe algo que não consegue abrir.

## Tecnologias

![Tecnologias por camada](stack.svg)

O `react-native-webview` fica na versão 17, à frente da que o Expo sugere. Por isso o app precisa da própria versão de desenvolvimento e não roda no Expo Go.

Os diagramas são arquivos do draw.io: abra o `.svg` no draw.io para editar.
