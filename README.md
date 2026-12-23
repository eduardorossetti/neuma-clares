# Neuma Clares

App de partituras de canto gregoriano para as Clarissas, organizado por tempo litúrgico, para a Missa e o Ofício Divino.

- A princípio só para as irmãs, com as partituras delas. Interface em português.
- Partituras por tempo litúrgico: Tempo Comum, Advento, Natal, Quaresma, Semana Santa, Páscoa, solenidades e festas.
- Missa e Liturgia das Horas, do Ofício das Leituras às Completas.
- Primeiro em tablets Android, sem internet. Ela só é usada para receber partituras novas. O mesmo código deixa aberta a possibilidade de celulares e iOS.

## Para depois

- Importar uma peça a partir de foto ou PDF, dentro do app.
- Gravações das próprias irmãs (fora da primeira versão).
- Abertura ao público geral.

## Decisões em aberto

- Quais horas do Ofício entram primeiro (sugestão: Laudes e Vésperas).

## Partituras

Cada peça é uma pasta em [`content/pieces/`](content/pieces): o `piece.json` diz o que ela é e de onde veio, e os arquivos `.gabc` guardam as notas, a letra e os acordes em texto. O app desenha as pautas a partir desse texto, por isso elas se ajustam a qualquer tela e tamanho. As peças novas são transcritas das fotos das partituras impressas.

`pnpm content` confere todas as peças, inclusive se a melodia desenhada é a melodia escrita, e para com o nome do arquivo quando algo está errado.

## Desenvolvimento

Precisa de Node 26, pnpm e Android Studio com um emulador. O Expo Go não funciona: o app usa uma versão da web view mais nova que a dele.

```sh
pnpm install
pnpm android   # monta o app e abre no emulador
pnpm start     # nas próximas vezes, com o app já instalado
pnpm lint
pnpm test
```

### Enviar partituras novas

```sh
pnpm publish:update --message "Entrada do 1º Domingo da Quaresma"
```

O comando confere tudo e envia para o EAS Update. Cada tablet baixa a novidade quando o app abre com internet e passa a usá-la na abertura seguinte. A data aparece em Ajustes, em "Última atualização".

Arquitetura: [`architecture/`](architecture).

Situação: primeiro esqueleto.
