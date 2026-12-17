---
layout: portfolio
permalink: /
title: Meisam Mohammady | Research and Teaching
section: home
description: Meisam Mohammady, Assistant Professor of Computer Science at Iowa State University. Research in differential privacy, model evaluation, and cryptography.
---

<section class="home-hero" aria-labelledby="home-title">
  <div class="wrap hero-grid">
    <div class="hero-heading">
      <h1 id="home-title">Meisam Mohammady</h1>
      <p class="hero-role">Assistant Professor of Computer Science, Iowa State University</p>
    </div>
    <figure class="hero-portrait">
      <img src="/assets/images/meisam-mohammady.webp" alt="Meisam Mohammady" width="1086" height="1448" fetchpriority="high">
    </figure>
    <div class="hero-bio">
      <p class="hero-summary">I develop methods for private machine learning and study how AI systems behave.</p>
      <p class="hero-previous">Previously a Research Scientist at CSIRO Data61.</p>
      <div class="actions">
        <a class="secondary-link" href="/research/">Explore research</a>
        <a class="secondary-link" href="/publications/">Publications and patents</a>
      </div>
      <nav class="hero-venues" aria-label="Selected papers">
        <a href="https://www.usenix.org/conference/usenixsecurity26/presentation/yang-qin">USENIX Security 2026</a>
        <a href="https://arxiv.org/abs/2602.23516">IEEE CSF 2026</a>
        <a href="https://arxiv.org/abs/2509.06264">ACM CCS 2025</a>
      </nav>
    </div>
  </div>
</section>

<section class="home-band home-research" aria-labelledby="home-research">
  <div class="wrap">
    <div class="section-head">
      <h2 id="home-research">Research threads</h2>
      <a class="section-link" href="/research/">All research</a>
    </div>
    {% include portfolio-research-cards.html %}
  </div>
</section>

<div class="home-band home-details">
  <div class="wrap home-detail-grid">
    <section class="home-news" id="recent-news" aria-labelledby="home-updates">
      <div class="section-head">
        <h2 id="home-updates">Recent updates</h2>
        <a class="section-link" href="/research/#updates">All updates</a>
      </div>
      {% include portfolio-news.html limit=5 compact=true %}
    </section>
    <section aria-labelledby="home-teaching">
      <div class="section-head">
        <h2 id="home-teaching">Teaching</h2>
        <a class="section-link" href="/teaching/">All courses</a>
      </div>
      <ul class="home-courses">
        <li>
          <p class="home-course-code">COM S 3520</p>
          <h3><a href="/teaching/coms-3520/">Operating Systems</a></h3>
          <p>Processes, scheduling, virtual memory, and file systems.</p>
        </li>
        <li>
          <p class="home-course-code">COM S 4530 / 5530</p>
          <h3><a href="/teaching/coms-4530-5530/">Privacy Preserving Algorithms and Data Security</a></h3>
          <p>Differential privacy, cryptography, and private machine learning.</p>
        </li>
      </ul>
    </section>
  </div>
</div>

<section class="home-band home-contact" aria-labelledby="home-contact">
  <div class="wrap home-contact-grid">
    <div>
      <h2 id="home-contact">Work with me</h2>
      <p>I welcome inquiries from students and visiting researchers interested in privacy, machine learning, and security.</p>
    </div>
    <div class="actions">
      <a class="secondary-link" href="mailto:meisam@iastate.edu">meisam@iastate.edu</a>
      <a class="secondary-link" href="/group/">Responsible Computing Lab</a>
    </div>
  </div>
</section>
