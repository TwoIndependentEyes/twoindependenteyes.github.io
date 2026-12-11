---
layout: none
---
// Keep the public module available to older versions of the site.
export const ABOUT_PARAGRAPHS = {{ site.data.about | jsonify }};
export const FILM_AND_TV_SECTIONS = {{ site.data.film_and_tv | jsonify }};
