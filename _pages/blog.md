---
layout: portfolio
permalink: /blog/
title: Readings | Meisam Mohammady
section: readings
description: Reading notes and public resources on differential privacy, operating systems, cryptography, and model evaluation.
---

<section class="page-hero" aria-labelledby="readings-title">
  <div class="wrap">
    <h1 id="readings-title">Readings</h1>
    <p>Reading notes and resources for students and researchers in privacy, security, systems, and AI evaluation.</p>
  </div>
</section>

<section class="band" aria-labelledby="reading-notes">
  <div class="wrap">
    <div class="section-head"><h2 id="reading-notes">Reading notes</h2></div>
    <ul class="timeline">
      {% for post in site.posts %}
        <li>
          <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%b %Y' }}</time>
          <div><a class="item-title" href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></div>
        </li>
      {% endfor %}
    </ul>
  </div>
</section>

<section class="band band-white" aria-labelledby="reading-resources">
  <div class="wrap">
    <div class="section-head"><h2 id="reading-resources">Reference material</h2></div>
    <div class="three-grid">
      <article class="resource-card"><p class="eyebrow">Privacy</p><h3>Evaluating DP guarantees</h3><p>NIST guidance on privacy units, software implementations, and the scope of real-world claims.</p><a class="section-link" href="https://www.nist.gov/publications/guidelines-evaluating-differential-privacy-guarantees">NIST guidelines</a></article>
      <article class="resource-card"><p class="eyebrow">AI evaluation</p><h3>Evaluating agent outcomes</h3><p>Examples of grading what changed in an environment across multiple attempts at a task.</p><a class="section-link" href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents">Agent evaluation guide</a></article>
      <article class="resource-card"><p class="eyebrow">Systems</p><h3>Operating Systems: Three Easy Pieces</h3><p>Reference chapters and examples on virtualization, concurrency, and persistence.</p><a class="section-link" href="https://pages.cs.wisc.edu/~remzi/OSTEP/">Open textbook</a></article>
    </div>
  </div>
</section>
