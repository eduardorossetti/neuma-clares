import { readFileSync } from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')

const FONTS = [
  { family: 'EB Garamond', file: 'eb-garamond/files/eb-garamond-latin-400-normal.woff2' },
  { family: 'EB Garamond', file: 'eb-garamond/files/eb-garamond-latin-400-italic.woff2', style: 'italic' },
  // * Has the accented Latin letters, such as ǽ, that the main file lacks.
  { family: 'EB Garamond Extended', file: 'eb-garamond/files/eb-garamond-latin-ext-400-normal.woff2' },
  { family: 'Work Sans', file: 'work-sans/files/work-sans-latin-600-normal.woff2', weight: '600 700' },
]

const POLICY =
  "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data:"

function read(file: string): string {
  return readFileSync(path.join(ROOT, file), 'utf8')
}

function buildFontFaces(): string {
  return FONTS.map(({ family, file, style = 'normal', weight = '400' }) => {
    const data = readFileSync(path.join(ROOT, 'node_modules/@fontsource', file)).toString('base64')

    return `@font-face{font-family:'${family}';font-style:${style};font-weight:${weight};src:url(data:font/woff2;base64,${data})}`
  }).join('\n')
}

function toInlineScript(source: string): string {
  return source.replace(/^\/\/# sourceMappingURL=.*$/m, '').replaceAll('</script', '<\\/script')
}

export function buildReaderPage(): string {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${POLICY}">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
<style>${buildFontFaces()}
${read('src/reader/page/page.css')}</style>
</head>
<body>
<main id="chant"></main>
<p id="credit"></p>
<script>${toInlineScript(read('node_modules/exsurge-ts/dist/exsurge.min.js'))}</script>
<script>${toInlineScript(read('src/reader/page/page.js'))}</script>
</body>
</html>
`
}
