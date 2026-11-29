---
title: Writing
description: Writing by William Zhang.
nav: writing
---
{% comment %}
  To publish a piece, add a Markdown file to _posts/ named YYYY-MM-DD-slug.md that starts with:

    ---
    title: The title
    ---

  It appears in the list below automatically, newest first, and is published at /writing/slug/.
  Unfinished pieces can go in _drafts/ (no date in the name); they aren't published.
{% endcomment %}
{% if site.posts.size > 0 %}
<ul>
{%- for post in site.posts %}
  <li><a href="{{ post.url | relative_url }}">{{ post.title }}</a></li>
{%- endfor %}
</ul>
{% else %}
…
{% endif %}
