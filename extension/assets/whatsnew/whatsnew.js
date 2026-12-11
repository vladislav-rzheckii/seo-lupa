import "../modulepreload-polyfill.js";
import { L as e, N as t, b as n, n as r, t as i, v as a } from "../ui.js";
var o = [
  [
    `Обзор`,
    [
      `Метатеги, canonical, meta robots, X-Robots-Tag, robots.txt с номером строки`,
      `sitemap.xml, hreflang, код ответа, цепочка редиректов; URL и canonical в «Индексации»; RDAP / Whois и фавикон в шапке`,
      `Структура заголовков H1–H6`,
    ],
  ],
  [
    `Поиск`,
    [
      `Индексация через site:, url:, host:, дубли по title, организация на картах`,
      `Нумерация и копирование адресов выдачи Google и Яндекса`,
    ],
  ],
  [
    `Страница`,
    [
      `Подсветка заголовков, alt, noindex/nofollow и внешних ссылок`,
      `Отключение JavaScript и CSS`,
      `Статистика текста: ТОП-10, биграммы, основы слов`,
    ],
  ],
  [
    `Ссылки и изображения`,
    [
      `Фильтры, проверка статусов, экспорт в CSV`,
      `Alt, размеры и вес изображений`,
    ],
  ],
  [`Микроразметка`, [`Open Graph, Twitter, JSON-LD и Microdata`]],
  [`Иконка в тулбаре`, [`Бейдж с кодом ответа вкладки, если он не 200`]],
];
function s() {
  let [e, , s] = n();
  return (
    t(() => {
      document.documentElement.dataset.mode = e.theme;
    }, [e.theme]),
    s
      ? a(`div`, {
          class: `page-wrap`,
          children: [
            a(`h1`, {
              children: [`SEO Lupa `, chrome.runtime.getManifest().version],
            }),
            a(`p`, {
              class: `muted`,
              children: `Бесплатно, без рекламы и телеметрии. Всё считается локально, внешние сервисы открываются только по вашему клику.`,
            }),
            o.map(([e, t]) =>
              a(
                i,
                {
                  children: [
                    a(r, { title: e }),
                    a(`div`, {
                      class: `card-b`,
                      children: a(`ul`, {
                        children: t.map((e) => a(`li`, { children: e }, e)),
                      }),
                    }),
                  ],
                },
                e,
              ),
            ),
          ],
        })
      : null
  );
}
e(a(s, {}), document.getElementById(`root`));
