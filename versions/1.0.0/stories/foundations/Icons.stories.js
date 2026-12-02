const materialIcons = [
  [
    "accessibility_new",
    "scielo-icon-accessibility-new"
  ],
  [
    "account_circle",
    "scielo-icon-account-circle"
  ],
  [
    "arrow_drop_down",
    "scielo-icon-arrow-drop-down"
  ],
  [
    "arrow_forward",
    "scielo-icon-arrow-forward"
  ],
  [
    "arrow_forward_ios",
    "scielo-icon-arrow-forward-ios"
  ],
  [
    "article",
    "scielo-icon-article"
  ],
  [
    "book",
    "scielo-icon-book"
  ],
  [
    "check",
    "scielo-icon-check"
  ],
  [
    "check_circle",
    "scielo-icon-check-circle"
  ],
  [
    "chevron_left",
    "scielo-icon-chevron-left"
  ],
  [
    "chevron_right",
    "scielo-icon-chevron-right"
  ],
  [
    "clear",
    "scielo-icon-clear"
  ],
  [
    "close",
    "scielo-icon-close"
  ],
  [
    "content_copy",
    "scielo-icon-content-copy"
  ],
  [
    "dark_mode",
    "scielo-icon-dark-mode"
  ],
  [
    "delete",
    "scielo-icon-delete"
  ],
  [
    "download",
    "scielo-icon-download"
  ],
  [
    "email",
    "scielo-icon-email"
  ],
  [
    "error",
    "scielo-icon-error"
  ],
  [
    "expand_more",
    "scielo-icon-expand-more"
  ],
  [
    "fiber_manual_record",
    "scielo-icon-fiber-manual-record"
  ],
  [
    "file_download",
    "scielo-icon-file-download"
  ],
  [
    "first_page",
    "scielo-icon-first-page"
  ],
  [
    "functions",
    "scielo-icon-functions"
  ],
  [
    "help_outline",
    "scielo-icon-help-outline"
  ],
  [
    "home",
    "scielo-icon-home"
  ],
  [
    "image",
    "scielo-icon-image"
  ],
  [
    "info",
    "scielo-icon-info"
  ],
  [
    "keyboard_arrow_down",
    "scielo-icon-keyboard-arrow-down"
  ],
  [
    "keyboard_arrow_left",
    "scielo-icon-keyboard-arrow-left"
  ],
  [
    "keyboard_arrow_right",
    "scielo-icon-keyboard-arrow-right"
  ],
  [
    "keyboard_arrow_up",
    "scielo-icon-keyboard-arrow-up"
  ],
  [
    "language",
    "scielo-icon-language"
  ],
  [
    "last_page",
    "scielo-icon-last-page"
  ],
  [
    "launch",
    "scielo-icon-launch"
  ],
  [
    "library_books",
    "scielo-icon-library-books"
  ],
  [
    "link",
    "scielo-icon-link"
  ],
  [
    "location_on",
    "scielo-icon-location-on"
  ],
  [
    "markunread",
    "scielo-icon-markunread"
  ],
  [
    "menu",
    "scielo-icon-menu"
  ],
  [
    "menu_open",
    "scielo-icon-menu-open"
  ],
  [
    "more_horiz",
    "scielo-icon-more-horiz"
  ],
  [
    "navigate_before",
    "scielo-icon-navigate-before"
  ],
  [
    "navigate_next",
    "scielo-icon-navigate-next"
  ],
  [
    "open_in_new",
    "scielo-icon-open-in-new"
  ],
  [
    "people",
    "scielo-icon-people"
  ],
  [
    "playlist_add",
    "scielo-icon-playlist-add"
  ],
  [
    "print",
    "scielo-icon-print"
  ],
  [
    "refresh",
    "scielo-icon-refresh"
  ],
  [
    "report_problem",
    "scielo-icon-report-problem"
  ],
  [
    "rss_feed",
    "scielo-icon-rss-feed"
  ],
  [
    "search",
    "scielo-icon-search"
  ],
  [
    "share",
    "scielo-icon-share"
  ],
  [
    "show_chart",
    "scielo-icon-show-chart"
  ],
  [
    "straighten",
    "scielo-icon-straighten"
  ],
  [
    "table_chart",
    "scielo-icon-table-chart"
  ],
  [
    "translate",
    "scielo-icon-translate"
  ],
  [
    "vertical_align_top",
    "scielo-icon-go-top"
  ],
  [
    "warning",
    "scielo-icon-warning"
  ],
  [
    "zoom_in",
    "scielo-icon-zoom-in"
  ]
];

const socialIcons = [
  ['icon-bluesky', 'BlueSky', 'https://bsky.app/profile/scielo.org'],
  ['icon-mastodon', 'Mastodon', 'https://openbiblio.social/@scielo'],
  ['icon-linkedin', 'LinkedIn', 'https://www.linkedin.com/company/scielo---scientific-electronic-library-online/?originalSubdomain=br'],
  ['icon-facebook', 'Facebook', 'https://www.facebook.com/SciELONetwork'],
  ['icon-youtube', 'Youtube', 'https://www.youtube.com/c/SciELONetwork'],
];

export default {
  title: 'Fundamentos/Ícones',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Use um elemento vazio com a variante material-icons ou material-icons-outlined e a classe scielo-icon-* do catálogo. O desenho vem de ::before e preserva a fonte, tamanho e cores do elemento. Ícones decorativos usam aria-hidden=true; o nome acessível pertence ao controle. Exemplo: <button aria-label="Buscar"><span class="material-icons-outlined scielo-icon-search" aria-hidden="true"></span></button>. Para migrar, acrescente a classe e retire somente a ligatura do elemento. As classes sci-ico-* legadas continuam compatíveis. Indicadores de status usam scielo-icon-fiber-manual-record com scielo-icon-status-active ou scielo-icon-status-inactive e texto adjacente. Não remova rótulos ou outros textos informativos. Redes sociais mantêm scielo-social-network.',
      },
    },
  },
};

export const Material = {
  name: 'Material Icons',
  args: { variant: 'material-icons-outlined' },
  argTypes: { variant: { control: 'select', options: ['material-icons-outlined', 'material-icons'] } },
  render: ({ variant }) => `
    <main>
      <h1 class="h2">Ícones de interface</h1>
      <ul class="row row-cols-2 row-cols-sm-3 row-cols-lg-4 g-3 list-unstyled">
        ${materialIcons.map(([icon, iconClass]) => `
          <li class="col">
            <div class="border rounded p-3 h-100 d-flex align-items-center gap-3">
              <span class="${variant} ${iconClass}" aria-hidden="true" style="font-size:2rem"></span>
              <div><strong class="d-block">${icon}</strong><code>${iconClass}</code></div>
            </div>
          </li>`).join('')}
      </ul>
    </main>`,
};

export const SocialNetworks = {
  name: 'Redes sociais',
  render: () => `
    <main>
      <h1 class="h2">Ícones de redes sociais</h1>
      <ul class="list-unstyled justify-content-center justify-content-sm-start d-flex mt-3 mb-0 scielo__social-network-links">
        ${socialIcons.map(([icon, label, href], index) => `
          <li${index < socialIcons.length - 1 ? ' class="me-2"' : ''}>
            <a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${label}">
              <i class="${icon}" aria-hidden="true"></i>
            </a>
          </li>`).join('')}
      </ul>
    </main>`,
};

export const AccessibleButton = {
  name: 'Uso em controles',
  render: () => `
    <main>
      <h1 class="h2">Ícones em botões</h1>
      <div class="d-flex gap-3">
        <button type="button" class="btn btn-primary">
          <span class="material-icons-outlined scielo-icon-download align-middle me-1" aria-hidden="true"></span>
          Baixar PDF
        </button>
        <button type="button" class="btn btn-outline-primary" aria-label="Compartilhar artigo">
          <span class="material-icons-outlined scielo-icon-share" aria-hidden="true"></span>
        </button>
      </div>
      <p class="mt-3 mb-0">O primeiro botão tem texto visível; o segundo recebe <code>aria-label</code>.</p>
    </main>`,
};

export const Filled = {
  ...Material,
  name: 'Material Icons preenchidos',
  args: { variant: 'material-icons' },
};

export const Status = {
  name: 'Indicadores de status',
  render: () => `
    <div class="d-flex gap-3">
      <span><span class="material-icons scielo-icon-fiber-manual-record scielo-icon-status-active" aria-hidden="true"></span> Ativos</span>
      <span><span class="material-icons scielo-icon-fiber-manual-record scielo-icon-status-inactive" aria-hidden="true"></span> Descontinuados</span>
    </div>`,
};
