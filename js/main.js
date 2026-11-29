// Fetch a Markdown file and render it into an element (needs showdown loaded first).
function renderMarkdown(url, el) {
  return fetch(url)
    .then(response => {
      if (!response.ok) throw new Error(`Could not load ${url}`);
      return response.text();
    })
    .then(markdown => {
      el.innerHTML = new showdown.Converter().makeHtml(markdown);
    })
    .catch(error => {
      console.error(error);
      el.innerHTML = '<p>Could not load content.</p>';
    });
}
