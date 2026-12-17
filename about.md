---
layout: portfolio
permalink: /
title: Meisam Mohammady | Research and Teaching
section: home
description: Meisam Mohammady, Assistant Professor of Computer Science at Iowa State University. Research in differential privacy, model evaluation, and cryptography.
---

<section class="home-hero" aria-labelledby="home-title">
  <div class="wrap hero-grid">
    <div>
      <p class="eyebrow">Computer Science at Iowa State University</p>
      <h1 id="home-title">Meisam Mohammady</h1>
      <p class="hero-summary">I build methods for learning from sensitive data and tools for evaluating how AI systems behave when people rely on them.</p>
      <div class="actions">
        <a class="button-link" href="/research/">Explore research</a>
        <a class="secondary-link" href="/publications/">Publications and patents</a>
      </div>
      <div class="hero-venues" aria-label="Selected papers">
        <a href="https://www.usenix.org/conference/usenixsecurity26/presentation/yang-qin">USENIX Security 2026</a>
        <a href="https://arxiv.org/abs/2602.23516">IEEE CSF 2026</a>
        <a href="https://arxiv.org/abs/2509.06264">ACM CCS 2025</a>
      </div>
    </div>
    <figure class="hero-side">
      <img src="/meisam.png" alt="Meisam Mohammady" width="676" height="722" fetchpriority="high">
      <figcaption>Assistant Professor, Iowa State University<br>Previously Research Scientist, CSIRO Data61</figcaption>
    </figure>
  </div>
</section>

<section class="band" aria-labelledby="home-research">
  <div class="wrap">
    <div class="section-head">
      <h2 id="home-research">Research threads</h2>
      <a class="section-link" href="/research/#updates">Research updates</a>
    </div>
    {% include portfolio-research-cards.html %}
  </div>
</section>

<section class="band band-white" aria-labelledby="home-updates">
  <div class="wrap" id="recent-news">
    <div class="section-head">
      <h2 id="home-updates">Recent updates</h2>
      <a class="section-link" href="/research/#updates">All updates</a>
    </div>
    {% include portfolio-news.html limit=5 %}
  </div>
</section>

<section class="band" aria-labelledby="home-teaching">
  <div class="wrap">
    <div class="section-head">
      <h2 id="home-teaching">Teaching</h2>
      <a class="section-link" href="/teaching/">Teaching overview</a>
    </div>
    <div class="two-grid">
      <article class="course-card">
        <p class="eyebrow">COM S 3520</p>
        <h3>Operating Systems</h3>
        <p>Follow a program through processes, scheduling, virtual memory, and persistent storage.</p>
        <a class="section-link" href="/teaching/coms-3520/">Operating Systems course</a>
      </article>
      <article class="course-card">
        <p class="eyebrow">COM S 4530 / 5530</p>
        <h3>Privacy Preserving Algorithms and Data Security</h3>
        <p>Reason about what data releases reveal and design mechanisms that preserve useful answers.</p>
        <a class="section-link" href="/teaching/coms-4530-5530/">Privacy and Security course</a>
      </article>
    </div>
  </div>
</section>

<section class="band band-white" aria-labelledby="home-contact">
  <div class="wrap">
    <div class="callout">
      <h2 id="home-contact">Work with me</h2>
      <p>I’m part of the Responsible Computing Lab at Iowa State. I welcome inquiries from students and visiting researchers interested in privacy, machine learning, and security.</p>
      <div class="actions">
        <a class="button-link" href="mailto:meisam@iastate.edu">meisam@iastate.edu</a>
        <a class="secondary-link" href="/group/">Research group</a>
      </div>
    </div>
  </div>
</section>
