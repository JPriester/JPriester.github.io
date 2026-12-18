---
layout: page
permalink: /publications/
title: publications
description: Publications and manuscripts in preparation organized by research direction.
nav: true
nav_order: 2
---

{% include bib_search.liquid %}

<div class="publications">

  <div class="section-header" style="margin-top: 1.5rem;">
    <span class="section-kicker">Direction I</span>
    <h2 style="margin-bottom: 0.25rem;">Foundations &amp; Intrinsic Stability of Reinforcement Learning</h2>
    <p class="section-desc">
      This line of work proves that the unmodified discounted reinforcement learning objective intrinsically guarantees closed-loop practical asymptotic stability for discrete-time and sampled-data continuous-time control, treating discounting, approximation error, and plant mismatch as bounded disturbances.
      <a href="{{ '/projects/intrinsic_stability_rl/' | relative_url }}" style="font-weight: 600; margin-left: 6px;">[Read Intrinsic Stability Article →]</a>
    </p>
  </div>
  {% bibliography --query @*[category=foundations]* --group_by none %}

  <div class="section-header">
    <span class="section-kicker">Direction II</span>
    <h2 style="margin-bottom: 0.25rem;">Hysteresis-Based Reinforcement Learning &amp; Hybrid Supervision</h2>
    <p class="section-desc">
      This line of work resolves topological obstructions and decision-boundary chattering in pendulum swing-up ($S^1$), 2D/3D obstacle avoidance ($\mathrm{SE}(2)/\mathrm{SE}(3)$), 3D attitude tracking ($\mathrm{SO}(3)$), and multi-policy switching using overlapping hysteresis partitions and predictive dwell-time timers, validated on benchtop pendulum hardware and collaborative quadrotor flights.
      <a href="{{ '/projects/l_multihyrl_3d_avoidance/' | relative_url }}" style="font-weight: 600; margin-left: 6px;">[Read Hysteresis-Based RL Article →]</a>
      <a href="{{ '/projects/timer_based_hybrid_supervisor/' | relative_url }}" style="font-weight: 600; margin-left: 6px;">[Read Timer Supervisor Article →]</a>
    </p>
  </div>
  {% bibliography --query @*[category=robust_hybrid]* --group_by none %}

  <div class="section-header">
    <span class="section-kicker">Applied &amp; Mentored Hybrid Control</span>
    <h2 style="margin-bottom: 0.25rem;">Classical Hybrid Control for Robotic Manipulation (Non-RL)</h2>
    <p class="section-desc">
      Mentored M.Sc. research (first author: India Spott) formulating classical two-level hybrid hysteresis position and force regulation on a 6-DoF robotic manipulator.
    </p>
  </div>
  {% bibliography --query @*[category=robotics]* --group_by none %}

  <div class="section-header">
    <span class="section-kicker">Earlier Research</span>
    <h2 style="margin-bottom: 0.25rem;">Applied Physics &amp; Acoustic Metamaterials</h2>
    <p class="section-desc">
      Optimization of thermo-viscous frequency stop-bands in micro-slit resonant acoustic metamaterials (M.Sc. research at TU Eindhoven).
    </p>
  </div>
  {% bibliography --query @*[category=early_research]* --group_by none %}

</div>
