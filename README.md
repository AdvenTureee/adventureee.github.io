# Gabriel Mauro - resume site

Static, bilingual resume site built with HTML/CSS and small vanilla-JS scripts for the timeline and section waves.

## GitHub Pages

The published site lives in `docs/`. In the repository settings, open **Pages** and select:

1. **Deploy from a branch**
2. The deployment branch (usually `main`)
3. The `/docs` folder

The Portuguese page is `docs/index.html`; the English page is `docs/en.html`. Shared styles are in `docs/layout.css`.
The main sections pair text on the left with an illustration on the right; the career timeline spans the full content width and enlarges only the focused date as you scroll. A thin wave with continuous natural motion separates each section break.

The original resume, LinkedIn screenshots, Red Hat source logo, and unprocessed photo are local source material. `.gitignore` excludes them and the local design history from Git; the optimized, metadata-free photo and logos used by the site are inside `docs/assets/`.

If you deliberately add any ignored source file to a public repository, it will be visible in the GitHub repository even though it is outside the Pages output.

---

# Gabriel Mauro - site de currículo

Site estático e bilíngue de currículo, construído com HTML/CSS e pequenos scripts em JavaScript puro para a linha do tempo e para as ondas divisórias de seção.

## GitHub Pages

O site publicado fica em `docs/`. Nas configurações do repositório, abra **Pages** e selecione:

1. **Deploy from a branch**
2. A branch de publicação (geralmente `main`)
3. A pasta `/docs`

A página em português é `docs/index.html`; a página em inglês é `docs/en.html`. Os estilos compartilhados ficam em `docs/layout.css`.
As seções principais combinam texto à esquerda com uma ilustração à direita; a linha do tempo profissional ocupa toda a largura do conteúdo e amplia apenas a data em foco conforme a rolagem. Uma linha fina em onda com movimento contínuo e natural separa cada seção.

O currículo original, capturas do LinkedIn, logo fonte da Red Hat e foto não processada são materiais de origem locais. O `.gitignore` exclui esses arquivos e o histórico local de design do Git; a foto otimizada (sem metadados) e os logos usados pelo site estão em `docs/assets/`.

Se você adicionar deliberadamente qualquer arquivo ignorado a um repositório público, ele ficará visível no repositório do GitHub mesmo estando fora da pasta publicada pelo Pages.
