const updates = document.querySelector('#updates-list');
const status = document.querySelector('#updates-status');
const pagination = document.querySelector('#updates-pagination');
const previous = document.querySelector('#previous-page');
const next = document.querySelector('#next-page');
const pagePicker = document.querySelector('#page-picker');
const perPage = 6;

function appendInline(container, inline) {
  const template = document.createElement('template');
  template.innerHTML = inline;

  function copyNodes(source, target) {
    for (const node of source.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) {
        target.append(node.textContent);
      } else if (node.nodeName === 'EM' || node.nodeName === 'BR') {
        const element = document.createElement(node.localName);
        copyNodes(node, element);
        target.append(element);
      } else if (node.nodeName === 'A') {
        const href = URL.canParse(node.getAttribute('href'), document.baseURI)
          ? new URL(node.getAttribute('href'), document.baseURI)
          : null;
        if (href && ['http:', 'https:'].includes(href.protocol)) {
          const link = document.createElement('a');
          link.href = href.href;
          if (node.target === '_blank') {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
          }
          link.textContent = node.textContent;
          target.append(link);
        } else {
          target.append(node.textContent);
        }
      }
    }
  }

  copyNodes(template.content, container);
}

function buildRelease(post) {
  const release = document.createElement('details');
  release.className = 'release';
  const summary = document.createElement('summary');
  const title = document.createElement('strong');
  title.textContent = post.title;
  const date = document.createElement('time');
  const [day, month, year] = post.date.split('.');
  date.dateTime = [year, month, day].join('-');
  date.textContent = post.date;
  summary.append(title, date);
  release.append(summary);

  const body = document.createElement('div');
  body.className = 'release-body';
  let list = null;
  for (const line of post.body.split('\n').map(line => line.trim())) {
    if (line.startsWith('-')) {
      if (!list) {
        list = document.createElement('ul');
        body.append(list);
      }
      const item = document.createElement('li');
      appendInline(item, line.slice(1).trim());
      list.append(item);
    } else {
      list = null;
      if (line) {
        const paragraph = document.createElement('p');
        appendInline(paragraph, line);
        body.append(paragraph);
      }
    }
  }
  release.append(body);
  return release;
}

async function loadUpdates() {
  status.textContent = 'Loading release notes…';
  try {
    const response = await fetch('main/messages.json');
    if (!response.ok) throw new Error('Release notes are unavailable.');
    const posts = await response.json();
    const pageCount = Math.ceil(posts.length / perPage);
    if (pageCount === 0) {
      status.textContent = 'No release notes yet.';
      return;
    }
    posts.reverse();

    function renderPage(page, focusPicker = false) {
      const offset = (page - 1) * perPage;
      updates.replaceChildren(...posts.slice(offset, offset + perPage).map(buildRelease));
      pagePicker.value = String(page);
      if (focusPicker) pagePicker.focus();
      previous.disabled = page === 1;
      next.disabled = page === pageCount;
    }

    for (let page = 1; page <= pageCount; page += 1) {
      pagePicker.add(new Option(`Page ${page} of ${pageCount}`, page));
    }
    pagePicker.addEventListener('change', () => renderPage(Number(pagePicker.value)));
    previous.addEventListener('click', () => {
      const page = Number(pagePicker.value) - 1;
      renderPage(page, page === 1);
    });
    next.addEventListener('click', () => {
      const page = Number(pagePicker.value) + 1;
      renderPage(page, page === pageCount);
    });
    renderPage(1);
    status.textContent = '';
    pagination.hidden = pageCount === 1;
  } catch {
    status.textContent = 'Release notes could not be loaded. Refresh the page to try again.';
  }
}

loadUpdates();
