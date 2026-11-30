# Артём Пронин · портфолио

| Направление | Адрес для отправки | Каталог |
| --- | --- | --- |
| Дизайн | [edrystarz.github.io/design](https://edrystarz.github.io/design/) | `design/` |
| SMM | [edrystarz.github.io/smm](https://edrystarz.github.io/smm/) | `smm/` |
| Сценарии | [edrystarz.github.io/screenwriter](https://edrystarz.github.io/screenwriter/) | `writer/` |
| Видеомонтаж | [edrystarz.github.io/editor](https://edrystarz.github.io/editor/) | `editor/` |
| Разработка | [edrystarz.github.io/developer](https://edrystarz.github.io/developer/) | `developer/` |

[Открыть все пять направлений](https://edrystarz.github.io/artem-pronin-portfolio-public/)

## Как обновить через Codex

1. Откройте в Codex репозиторий `EdryStarz/artem-pronin-portfolio-public` и ветку `codex/public-portfolios`. Для новой локальной копии выполните команду ниже.
2. Укажите нужную роль, приложите материалы и опишите изменение. Например, «Добавь приложенную работу в дизайн. Проверь карточку и открытие изображения на телефоне и компьютере. Опубликуй».
3. Codex должен получить свежую ветку, внести правки в каталог роли, проверить все затронутые ссылки и локальные ресурсы и закоммитить результат. Публикацию GitHub Pages запускает отправка изменений в эту ветку.
4. После сборки откройте короткий адрес в окне без авторизации и проверьте новый материал. Страницы перехода ведут на этот же репозиторий и сохраняют якоря разделов.
5. Для отката отдельного обновления выполните `git revert <SHA>` и отправьте созданный коммит в ту же ветку. Git сохраняет обе версии.

```sh
git clone --branch codex/public-portfolios https://github.com/EdryStarz/artem-pronin-portfolio-public.git
cd artem-pronin-portfolio-public
python -m http.server 8000 --bind 127.0.0.1
```

Локальный просмотр открывается по адресу `http://127.0.0.1:8000/`. Пути к медиа и соседним ролям задаются относительно HTML-файла. В корневом каталоге лежит страница выбора направления.