---
layout: page
title: research
permalink: /projects/
description: Visual walkthroughs of core research directions, animations, an interactive simulator, and hardware validations.
nav: true
nav_order: 1
---

<div class="projects">
  <div class="callout-box" style="margin-top: 0; margin-bottom: 2rem;">
    <h4>Research Articles &amp; Visual Walkthroughs</h4>
    <p>
      Each article below summarizes a core line of research using plain-English intuition, animations, figures, simulation and hardware results, and links to the papers (including an interactive steady-state simulator in the RLC 2026 article).
    </p>
  </div>

  {% assign sorted_projects = site.projects | where: "category", "work" | sort: "importance" %}
  <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
</div>
