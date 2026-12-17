---
layout: portfolio
permalink: /research/
title: Research | Meisam Mohammady
section: research
description: Explore Meisam Mohammady’s active research on differential privacy and privacy-enhancing technologies, AI evaluation, and cryptography.
---

<section class="page-hero" aria-labelledby="research-title">
  <div class="wrap">
    <h1 id="research-title">Research</h1>
    <p>Privacy for learning and data sharing, evaluations that surface failures, and computational methods whose results can be checked.</p>
    <div class="actions">
      <a class="button-link" href="#threads">Research threads</a>
      <a class="secondary-link" href="#updates">Recent updates</a>
      <a class="secondary-link" href="/publications/">Publications and patents</a>
    </div>
  </div>
</section>

<section class="band" id="threads" aria-labelledby="threads-title">
  <div class="wrap">
    <div class="section-head"><h2 id="threads-title">Research threads</h2></div>
    {% include portfolio-research-cards.html %}
  </div>
</section>

<section class="band band-white" id="updates" aria-labelledby="updates-title">
  <div class="wrap">
    <div class="section-head"><h2 id="updates-title">Research updates</h2></div>
    {% include portfolio-news.html limit=50 %}
  </div>
</section>

<section class="band" id="funding" aria-labelledby="funding-title">
  <div class="wrap">
    <div class="section-head"><h2 id="funding-title">Funding and collaboration</h2></div>
    <div class="two-grid">
      <article class="project-card">
        <span class="status">NSF PDaSP Track 2</span>
        <h3>Private transportation data sharing</h3>
        <p>Iowa State PI on award #2452749, part of a collaboration led by the University of Connecticut with the University of Washington and Illinois Tech. The team develops methods to share naturalistic driving data while protecting individual privacy.</p>
        <div class="project-links"><a href="https://pdasp-t.github.io/">Project and partner awards</a></div>
      </article>
      <article class="project-card" id="refereed-publications">
        <span class="status">Research outputs</span>
        <h3>Papers, code, and patents</h3>
        <p>The publication archive includes conference and journal papers, preprints, granted patents, and published patent applications.</p>
        <div class="project-links"><a href="/publications/">Publication archive</a><a href="/talks/">Talks and demonstrations</a></div>
      </article>
    </div>
  </div>
</section>
