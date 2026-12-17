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
      <p class="hero-summary">I study how to protect sensitive data, evaluate AI systems, and verify computational results.</p>
      <p class="hero-previous">Previously a Research Scientist at CSIRO Data61.</p>
      <div class="actions">
        <a class="secondary-link" href="#about-my-work">About my work</a>
        <a class="secondary-link" href="/publications/">Publications and patents</a>
      </div>
      <nav class="hero-venues" aria-label="Selected papers">
        <a href="https://www.usenix.org/conference/usenixsecurity26/presentation/yang-qin">USENIX Security 2026</a>
        <a href="https://arxiv.org/abs/2602.23516">IEEE CSF 2026</a>
        <a href="https://arxiv.org/abs/2509.06264">ACM CCS 2025</a>
      </nav>
    </div>
    <section class="home-news" id="recent-news" aria-labelledby="home-updates">
      <div class="section-head">
        <h2 id="home-updates">Research updates</h2>
        <a class="section-link" href="/research/#updates">All updates</a>
      </div>
      {% include portfolio-news.html limit=5 compact=true %}
    </section>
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

<section class="home-band home-details" aria-labelledby="home-teaching">
  <div class="wrap">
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
  </div>
</section>

<section class="home-band home-bio" aria-labelledby="about-my-work">
  <div class="wrap">
    <div class="section-head">
      <h2 id="about-my-work">About my work</h2>
    </div>
    <div class="prose">
      <p>My early work extended <a href="https://www.professeurs.polymtl.ca/jerome.le-ny/docs/journals/2017_TAC_MIMOprivacy.pdf">differentially private filtering</a> to multiple sensor inputs and multiple outputs. That lets a system publish estimates such as building occupancy in real time while protecting individual events. At Concordia, we designed a <a href="https://doi.org/10.1145/3243734.3243809">multi-view method for network-trace anonymization</a>. Analysts process several anonymized versions, and the data owner can recover the correct analysis result while keeping the original trace private.</p>
      <p><a href="/research/privacy/#plrvo">PLRV-O</a> expands the class of noise mechanisms for private model training beyond the standard Gaussian mechanism. We let the scale of Laplace noise vary and use moments of the privacy loss to tune the resulting distribution for a task at a fixed privacy budget. <a href="/research/privacy/#lap2">Lap2</a> lets us use Laplace noise with L2 gradient clipping when <a href="/research/privacy/#nova-fine-tuning">fine-tuning large models</a>.</p>
      <p><a href="/research/privacy/#r2dp">R²DP</a> searches for a noise distribution suited to the errors an application can tolerate. <a href="/research/privacy/#dpi">DPI</a> bounds each person's total privacy loss even when data releases continue indefinitely. I also work on <a href="/research/privacy/#transportation">sharing driving data for transportation research</a> while protecting details of individual trips.</p>
      <p>In AI evaluation, I study where automated moderation and human judgments diverge. In a <a href="/research/evaluation/#decision-audit">study of football officiating</a>, we tested whether ranking decisions helps reviewers find more disagreements when they can check only a fraction of the decisions. I also study how to <a href="/research/evaluation/#traps">audit LLM safeguards</a> in ordinary use.</p>
      <p>In cryptography and computation, I study independently checkable prime certificates, reproducible experiments in code-based cryptography, and <a href="/research/cryptography/#race">file recovery that reuses saved computation</a>. Students can work on these problems through proofs, reproducible experiments, or systems prototypes.</p>
    </div>
  </div>
</section>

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
