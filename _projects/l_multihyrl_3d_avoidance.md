---
layout: page
title: "Hysteresis-Based Reinforcement Learning for Chatter-Free Control"
description: "Eliminating Decision-Boundary Chattering Under Bounded Observation Perturbations via Overlapping Spatial Partitions (HyRL, MultiHyRL, and L-MultiHyRL)"
img: assets/img/lmultihyrl/fig11_sim_cumulative_success.png
video: /assets/video/LMultiHyRLHysteresisLogicLight.mp4
importance: 2
category: work
related_publications: true
---

<div class="callout-box callout-emerald">
  <h4>Research Overview: HyRL (ACC 2022) • MultiHyRL (RLC 2024) • L-MultiHyRL (In Prep.)</h4>
  <p>
    This article traces our line of work on <strong>Hysteresis-Based Reinforcement Learning</strong> across three papers: <strong>HyRL</strong> (<em>de Priester, Sanfelice, and van de Wouw</em>, IEEE ACC 2022) {% cite dePriester2022ACC %}, <strong>MultiHyRL</strong> (<em>de Priester, Bell, Ganesh, and Sanfelice</em>, RLC 2024) {% cite dePriester2024MultiHyRL %}, and our 3D extension, <strong>"Robust $\mathrm{SE}(3)$ Obstacle Avoidance from Local Observations via Latent Hysteresis-Based Reinforcement Learning" (L-MultiHyRL)</strong> (<em>de Priester, Lullo, Volle, Ganesh, and Sanfelice</em>; manuscript in preparation, target: IEEE Transactions on Robot Learning) {% cite dePriester2026LMultiHyRL %}. Because L-MultiHyRL is in preparation, we omit internal architectural diagrams for it here and focus on the core mechanism, 3D simulation benchmarks, and collaborative flight validation.
    <a href="{{ '/assets/pdf/hyrlpaper.pdf' | relative_url }}" target="_blank" style="font-weight: 700; margin-left: 6px;">[ACC 2022 PDF →]</a>
    <a href="{{ '/assets/pdf/MultihyrlPaper.pdf' | relative_url }}" target="_blank" style="font-weight: 700; margin-left: 8px;">[RLC 2024 PDF →]</a>
  </p>
</div>

In navigation and orientation control, an agent frequently reaches states where two distinct maneuvers work equally well, such as passing left or right around an obstacle or rotating clockwise or counterclockwise. Geometrically, an obstacle punches a hole in the navigable space, creating a **topological obstruction**. Because standard reinforcement learning (RL) policies are continuous, memoryless maps from observations to actions, they cannot smoothly steer around a hole from every initial state: a **critical decision boundary** ($\mathcal{M}^\ast$) necessarily forms where opposing bypass choices meet.

Near $\mathcal{M}^\ast$, small sensor noise or an adversarial observation shift can push the perceived state back and forth across the boundary. When this happens, a memoryless policy flips rapidly between opposite actions (**chattering**), causing the vehicle to stall or collide. Increasing neural network size or adding continuous recurrent states does not remove this vulnerability, because the boundary is a geometric property of continuous feedback on non-contractible spaces rather than a limit of model capacity.

| Paper & Status | Setting & Observations | Key Experimental Outcome |
| :--- | :--- | :--- |
| **HyRL** (IEEE ACC 2022) {% cite dePriester2022ACC %} | 2D single-obstacle (DQN) and unit circle (PPO); state feedback | Demonstrated chatter-free stabilization under noise where baseline DQN/PPO chatter |
| **MultiHyRL** (RLC 2024) {% cite dePriester2024MultiHyRL %} | 2D cluttered multi-obstacle arenas; local binary bird's-eye-view occupancy grids | Relaxed Voronoi hysteresis partitions eliminate multi-obstacle observation-attack chattering |
| **L-MultiHyRL** (In Prep., target: IEEE T-RL) {% cite dePriester2026LMultiHyRL %} | 3D $\mathrm{SE}(3)$ avoidance & $\mathrm{SO}(3)$ attitude tracking; local cross-sections + target error | **100%** success across 467 perturbed 3D sim runs (vs. 60.4%–68.6% PPO); **18/18** collaborative AFRL mocap flights (vs. 11/18 PPO) & **5/5** attitude runs (vs. 2/5 PPO) |

<div class="interactive-lab-card">
  <div class="direction-canvas-wrap">
    <div class="canvas-header">
      <span class="canvas-title">Animation 1: Why Standard Memoryless RL Policies Chatter &amp; Crash</span>
      <span class="canvas-live-dot" style="color: #dc2626; background: #fef2f2; border-color: #fecaca;">● Baseline Failure Case</span>
    </div>
    <video
      src="{{ '/assets/video/LMultiHyRLHysteresisLight.mp4' | relative_url }}"
      autoplay
      loop
      muted
      playsinline
      controls
    ></video>
    <div class="canvas-caption">
      <strong>Topological Chattering Under Adversarial Obstacle Shifts:</strong>
      <strong>Phase 1:</strong> As the vehicle steers toward the upper route (blue dashed), an adversarial shift moves the perceived obstacle upward.
      <strong>Phase 2:</strong> Blocked above, the memoryless policy reverses to the lower route (green dashed), where a downward shift blocks it again.
      <strong>Phase 3:</strong> Alternating shifts trigger five rapid route reversals and a head-on collision.
    </div>
  </div>
</div>

> **Core Idea:** Continuous neural networks cannot robustly break symmetry around topological obstructions without discrete memory. By covering the state space with overlapping partitions and embedding specialized local RL policies inside a closed-loop hybrid system with hysteresis switching, **Hysteresis-Based Reinforcement Learning** separates opposing switching thresholds in space so bounded observation perturbations cannot trigger rapid reversals. (Formal global and perturbation-robust stability proofs for this hysteresis architecture are developed in our companion HyRL theory manuscript {% cite dePriester2026HyRLTheory %}.)

---

### 1. How Hysteresis-Based RL Works: Overlapping Partitions and Hysteresis Logic

Across our ACC 2022 {% cite dePriester2022ACC %} and RLC 2024 {% cite dePriester2024MultiHyRL %} papers, we prevent chattering around obstacles in three steps:

1. **Empirical Critical Point Identification:** Starting from a baseline RL policy, we probe candidate states with small opposing perturbations. States whose perturbed rollouts split around opposite sides of an obstacle trace the baseline policy's critical set $\mathcal{M}^\ast$.
2. **Overlapping State-Space Partitioning:** Using $\mathcal{M}^\ast$ as a separating boundary, we split the state space into two base partitions $\mathcal{M}_1$ (for example, an Upper Partition) and $\mathcal{M}_2$ (a Lower Partition) so neither partition encloses the obstacle. Expanding each partition across the boundary by a margin $\rho$ creates an overlapping hysteresis region ($\mathcal{M}_1^{\mathrm{exp}} \cap \mathcal{M}_2^{\mathrm{exp}}$) whose thickness ($2\rho$) exceeds the expected observation perturbation.
3. **Specialized Local Policies and Hysteresis Switching:** We train a dedicated RL policy on each expanded partition, committing each policy to a single bypass side. A discrete logic state locks in the active policy inside the overlap, ignoring perturbation-induced shortcuts, and switches only if the vehicle exits the active policy's expanded partition.

<div class="interactive-lab-card">
  <div class="direction-canvas-wrap">
    <div class="canvas-header">
      <span class="canvas-title">Animation 2: How Overlapping Partitions &amp; Hysteresis Lock In the Active Route</span>
      <span class="canvas-live-dot">● Hysteresis Switching Logic</span>
    </div>
    <video
      src="{{ '/assets/video/LMultiHyRLHysteresisLogicLight.mp4' | relative_url }}"
      autoplay
      loop
      muted
      playsinline
      controls
    ></video>
    <div class="canvas-caption">
      <strong>Eliminating Route Chattering via Overlapping Spatial Partitions:</strong>
      <strong>Phase 1:</strong> Upper (blue) and Lower (green) partitions overlap across the centerline so both bypass routes are valid.
      <strong>Phases 2–3:</strong> Under upward or downward obstacle shifts, the vehicle stays inside its active partition, ignores the perturbation-induced shortcut (red dashed), and clears the obstacle with <strong>0 route reversals</strong>.
    </div>
  </div>
</div>

<details style="margin: 1.25rem 0;">
  <summary style="cursor: pointer; font-weight: 600; color: var(--global-theme-color);">View 2D Foundations &amp; Published Figures: HyRL (ACC 2022) and MultiHyRL (RLC 2024)</summary>
  <div style="margin-top: 1rem;">
    <p>
      <strong>HyRL (ACC 2022)</strong> {% cite dePriester2022ACC %} introduced the hysteresis-based RL architecture using state coordinates on unit-circle (PPO) and single-obstacle avoidance (DQN) benchmarks, demonstrating that overlapping training regions prevent adversarial chattering along $\mathcal{M}^\ast$. <strong>MultiHyRL (RLC 2024)</strong> {% cite dePriester2024MultiHyRL %} extended the framework to cluttered 2D multi-obstacle environments from local binary bird's-eye-view occupancy grids, combining a CNN-MLP feature extractor with relaxed Voronoi partitions around each obstacle.
    </p>
    <div class="row justify-content-sm-center align-items-center mt-3 mb-2">
      <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/lmultihyrl/acc22_fig5_hyrl_obstacle.png" title="HyRL Single-Obstacle Avoidance Trajectories (ACC 2022, Fig. 5)" alt="2D single-obstacle avoidance trajectories showing baseline DQN chattering and crashing versus chatter-free HyRL" class="img-fluid rounded z-depth-1" %}
      </div>
      <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/lmultihyrl/rlc24_fig2_architecture.png" title="MultiHyRL Closed-Loop Control Architecture (RLC 2024, Fig. 2)" alt="MultiHyRL closed-loop block diagram combining local occupancy image CNN features and target-error MLP features with vehicle dynamics" class="img-fluid rounded z-depth-1" %}
      </div>
    </div>
    <div class="caption">
      <strong>Left (HyRL, ACC 2022, Figure 5 {% cite dePriester2022ACC %}):</strong> Under measurement noise ($\varepsilon = 0.1$), a standard DQN policy (red dashed) chatters along $y = 0$ and crashes into the obstacle, whereas HyRL (blue solid) commits cleanly to passing above or below. <strong>Right (MultiHyRL, RLC 2024, Figure 2 {% cite dePriester2024MultiHyRL %}):</strong> Closed-loop architecture combining local binary bird's-eye-view CNN features with relative target-error MLP features.
    </div>
    <div class="row justify-content-sm-center mt-3 mb-2">
      <div class="col-sm-10">
        {% include figure.liquid loading="eager" path="assets/img/lmultihyrl/rlc24_fig5_voronoi_partitions.png" title="Multi-Obstacle Relaxed Voronoi Partitions (RLC 2024, Fig. 5)" alt="Relaxed Voronoi state-space partitions across four obstacles showing clockwise, counterclockwise, and overlapping red hysteresis regions" class="img-fluid rounded z-depth-1" %}
      </div>
    </div>
    <div class="caption">
      <strong>Multi-Obstacle State-Space Partitioning (MultiHyRL, RLC 2024, Figure 5 {% cite dePriester2024MultiHyRL %}):</strong> Relaxed Voronoi cells around four obstacles ($1, 2, 3, 4$), where blue and green regions denote clockwise and counterclockwise bypass domains and red regions mark their hysteresis overlap.
    </div>
  </div>
</details>

---

### 2. Extending to 3D Flight and Attitude Tracking: L-MultiHyRL (In Prep.)

In **Latent Multi-Policy Hysteresis-Based Reinforcement Learning (L-MultiHyRL)** {% cite dePriester2026LMultiHyRL %}, we extend hysteresis switching from 2D planar navigation to **3D obstacle avoidance in $\mathrm{SE}(3)$ and 3D attitude tracking on $\mathrm{SO}(3)$** using local orthogonal binary cross-section observations plus relative target position and attitude errors, removing the need for global obstacle coordinates at deployment.

In 3D flight, a vehicle encounters **two simultaneous topological obstructions**:
1. **3D Spatial Obstacle Avoidance:** Reusing the baseline policy's CNN latent features, a multi-head classifier predicts overlapping partition membership directly from local cross-sections, achieving **99.8% overall accuracy**, **96.6%** when an obstacle is visible, and covering **99.98%** of 26,000 obstacle-visible grid states in the canonical single-obstacle workspace with at least one partition score $\ge 0.6$.
2. **3D Attitude Tracking on $\mathrm{SO}(3)$:** Because antipodal unit quaternions $+q_e$ and $-q_e$ represent the same physical 3D orientation via opposite rotation directions, the scalar attitude component $\eta_e = \cos(\theta/2)$ equals $+1$ or $-1$ when aligned and crosses $0$ at a $180^\circ$ rotation error. Tracking a single quaternion pole can cause unnecessary $360^\circ$ unwinding near the opposite pole, while memoryless closest-pole policies avoid unwinding but stall and chatter between opposing rotation directions under attitude noise near $\eta_e = 0$.

#### 3D Simulation Benchmarks
Evaluating attitude disturbances ($\varepsilon_q = 0.4$) and obstacle observation shifts ($\varepsilon_p = 0.20$) separately in 3D simulation highlights the gap cleanly. Under $\varepsilon_q = 0.4$, **Standard PPO** stalls near $\eta_e = 0$ with high-frequency angular-rate chattering. Under $\varepsilon_p = 0.20$, Standard PPO collides in **5 of 9** single-obstacle runs and **7 of 18** multi-obstacle runs sampled near critical boundaries, and drops to **60.4%** (136/225) and **68.6%** (166/242) success across broader 467-start grids. **L-MultiHyRL** achieves **100% collision-free convergence** across every tested noise level and initial condition, with a nominal arrival-time trade-off of `+5.8%` (single-obstacle) and `+7.2%` (multi-obstacle) at $\varepsilon_p = 0$.

<div class="row justify-content-sm-center mt-4 mb-2">
  <div class="col-sm-12">
    {% include figure.liquid loading="eager" path="assets/img/lmultihyrl/fig11_sim_cumulative_success.png" title="3D Cumulative Success Rate Across Perturbation Magnitudes" alt="Cumulative success rate plots comparing Standard PPO and L-MultiHyRL across 225 single-obstacle and 242 multi-obstacle 3D initial states" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  <strong>3D Cumulative Success Across 467 Initial States per Noise Level:</strong> Panels <strong>(a)</strong> and <strong>(b)</strong> plot target arrival over time for obstacle shifts $\varepsilon_p \in \lbrace 0, 0.10, 0.15, 0.20 \rbrace$, summarized in <strong>(c)</strong>. Standard PPO (solid) drops to <strong>60.4%</strong> (single-obstacle) and <strong>68.6%</strong> (multi-obstacle) at $\varepsilon_p = 0.20$, whereas <strong>L-MultiHyRL (dashed) maintains 100% collision-free convergence</strong> across every tested perturbation magnitude.
</div>

<div class="row justify-content-sm-center align-items-center mt-4 mb-2">
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/lmultihyrl/fig4_sim_attitude_ppo.png" title="Standard PPO Attitude Chattering at the Antipodal Boundary" alt="3D attitude tracking plot showing Standard PPO trapped near zero scalar quaternion component with chattering angular-rate commands" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/lmultihyrl/fig8_sim_attitude_hyrl.png" title="L-MultiHyRL Chatter-Free Attitude Convergence" alt="3D attitude tracking plot showing L-MultiHyRL converging smoothly to +1 or -1 without angular-rate chattering" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  <strong>3D Attitude Tracking Under Adversarial Noise ($\varepsilon_q = 0.4$, 5 Initial Attitudes):</strong> <strong>Left (Standard PPO):</strong> Trajectories starting near the $180^\circ$ boundary ($\eta_e \in \lbrace 0, \pm 0.13 \rbrace$) remain trapped near $\eta_e = 0$ while pitch/yaw rate commands chatter between $-1$ and $+1$. <strong>Right (L-MultiHyRL, hysteresis margin $\delta_\eta = 0.2$):</strong> Locking the active quaternion sign eliminates angular-rate chattering and drives $\eta_e$ smoothly to $+1$ or $-1$ across all 5 runs.
</div>

<details style="margin: 1.25rem 0;">
  <summary style="cursor: pointer; font-weight: 600; color: var(--global-theme-color);">View 3D Single- and Multi-Obstacle Simulation Trajectory Overlays</summary>
  <div style="margin-top: 1rem;">
    <div class="row justify-content-sm-center mt-3 mb-2">
      <div class="col-sm-9">
        {% include figure.liquid loading="eager" path="assets/img/lmultihyrl/fig9_sim_single_overlay.png" title="Single-Obstacle 3D Simulation Trajectories Under Adversarial Perturbations" alt="3D single-obstacle trajectory projections showing Standard PPO crashing in 5 of 9 runs versus 9 of 9 collision-free L-MultiHyRL runs" class="img-fluid rounded z-depth-1" %}
      </div>
    </div>
    <div class="caption">
      <strong>3D Single-Obstacle Navigation ($\varepsilon_p = 0.20$, 9 Boundary Starts):</strong> Standard PPO (red dashed) collides in <strong>5 of 9</strong> runs (red crosses), whereas L-MultiHyRL (solid blue and green bypass modes) reaches the target (yellow star) in all <strong>9 of 9</strong> runs.
    </div>
    <div class="row justify-content-sm-center mt-3 mb-2">
      <div class="col-sm-12">
        {% include figure.liquid loading="eager" path="assets/img/lmultihyrl/fig10_sim_multi_1x4.png" title="Multi-Obstacle 3D Simulation Trajectories Under Adversarial Perturbations" alt="3D four-obstacle simulation trajectories showing Standard PPO colliding in 7 of 18 runs versus 18 of 18 collision-free L-MultiHyRL runs" class="img-fluid rounded z-depth-1" %}
      </div>
    </div>
    <div class="caption">
      <strong>3D Multi-Obstacle Navigation ($\varepsilon_p = 0.20$, 18 Starts, 4 Obstacles):</strong> Standard PPO crashes in <strong>7 of 18</strong> runs, whereas L-MultiHyRL reaches the target cleanly in all <strong>18 of 18</strong> runs.
    </div>
  </div>
</details>

---

### 3. Collaborative Flight Validation on a ModalAI Sentinel Quadrotor

In collaborative indoor motion-capture flight experiments with **Air Force Research Laboratory (AFRL)** partners (**Joseph Lullo**, **Kyle Volle**, and **Prashant Ganesh**) and co-author **Ricardo G. Sanfelice**, we evaluated the simulation-trained **L-MultiHyRL** controller on a physical **ModalAI Sentinel quadrotor** without retraining or fine-tuning.

To test repeatable adversarial shifts safely on real second-order quadrotor dynamics, the controller runs across two **ROS 2 (Humble)** nodes: an indoor motion-capture system streams the physical quadrotor position at **120 Hz** to a ground-station node that pairs it with a forward-propagated virtual reference attitude (bridging first-order kinematic training to the underactuated quadrotor), renders **virtual obstacles** as local orthogonal binary cross-sections (rather than onboard camera obstacle detection), synthetically injects adversarial observation perturbations, and evaluates the policy at **25 Hz**. The onboard **VOXL 2** computer converts commands into **PX4** position and feed-forward velocity set-points.

Across all perturbed physical flight tests:
- **Obstacle avoidance ($\varepsilon_p \in \lbrace 0.20, 0.25 \rbrace\text{ m}$ virtual shifts):** L-MultiHyRL completed **18/18** collision-free flights (9/9 single-obstacle and 9/9 multi-obstacle), compared to **11/18** for Standard PPO (5/9 single-obstacle, 6/9 multi-obstacle).
- **3D attitude tracking ($\varepsilon_q = 0.4$ reference-attitude disturbances):** L-MultiHyRL completed **5/5** chatter-free runs, compared to **2/5** for Standard PPO.

<div class="row justify-content-sm-center mt-4 mb-2">
  <div class="col-sm-12">
    {% include figure.liquid loading="eager" path="assets/img/lmultihyrl/fig14_hw_multi_2x3.png" title="Collaborative Quadrotor Multi-Obstacle Flights: Nominal, Perturbed PPO, and Perturbed L-MultiHyRL" alt="ModalAI Sentinel quadrotor multi-obstacle motion-capture flight trajectories comparing nominal runs, perturbed PPO collisions, and perturbed L-MultiHyRL" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  <strong>Collaborative AFRL Mocap Multi-Obstacle Flights (9 Starts, 3 Virtual Obstacles):</strong> Top ($p_x$–$p_y$) and side ($p_x$–$p_z$) paths recorded on the ModalAI Sentinel. <strong>(a)</strong> Unperturbed ($\varepsilon_p = 0$), both controllers succeed in 9/9 runs. <strong>(b)</strong> At $\varepsilon_p = 0.25\text{ m}$, Standard PPO chatters and collides in <strong>3 of 9</strong> runs (red crosses). <strong>(c)</strong> Under the same virtual shifts, L-MultiHyRL completes <strong>9 of 9</strong> collision-free flights without chattering.
</div>

<div class="row justify-content-sm-center mt-4 mb-2">
  <div class="col-sm-12">
    {% include figure.liquid loading="eager" path="assets/img/lmultihyrl/fig12_hw_attitude_strip.png" title="Collaborative Quadrotor SO(3) Reference Attitude Tracking: Nominal PPO, Perturbed PPO, and Perturbed L-MultiHyRL" alt="ModalAI Sentinel SO(3) reference attitude tracking plots showing PPO trapping in 3 of 5 perturbed runs versus 5 of 5 chatter-free L-MultiHyRL runs" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  <strong>Collaborative AFRL Mocap $\mathrm{SO}(3)$ Reference-Attitude Tracking (5 Initial Attitudes):</strong> Quaternion scalar component $\eta_e$ (top row; $\pm 1$ is aligned, $0$ is $180^\circ$ error) and pitch/yaw rate commands for the boundary start $\eta_e = 0$ (bottom row). <strong>(a)</strong> Unperturbed PPO succeeds in 5/5 runs. <strong>(b)</strong> Under $\varepsilon_q = 0.4$, PPO gets trapped with rapid command chattering in <strong>3 of 5</strong> runs. <strong>(c)</strong> With hysteresis margin $\delta_\eta = 0.2$, L-MultiHyRL converges without chattering in all <strong>5 of 5</strong> runs.
</div>

<div class="row justify-content-sm-center mt-4 mb-2">
  <div class="col-sm-9">
    {% include figure.liquid loading="eager" path="assets/img/lmultihyrl/fig13_hw_single_2x2.png" title="Collaborative Quadrotor Single-Obstacle Flights: Nominal vs. Perturbed" alt="ModalAI Sentinel single-obstacle motion-capture flights showing PPO crashing in 4 of 9 perturbed runs versus 9 of 9 collision-free L-MultiHyRL runs" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  <strong>Collaborative AFRL Mocap Single-Obstacle Flights (9 Starts, Virtual Obstacle):</strong> <strong>(a)</strong> Unperturbed ($\varepsilon_p = 0$), both controllers succeed in 9/9 runs. <strong>(b)</strong> Under $\varepsilon_p = 0.20\text{ m}$ virtual shifts, Standard PPO chatters and collides in <strong>4 of 9</strong> runs (red crosses), whereas L-MultiHyRL succeeds in all <strong>9 of 9</strong> runs.
</div>

<div class="callout-box callout-emerald">
  <h4>Summary and Related Work</h4>
  <p>
    Together, <strong>HyRL</strong> (2D state feedback, ACC 2022) {% cite dePriester2022ACC %}, <strong>MultiHyRL</strong> (2D local occupancy grids, RLC 2024) {% cite dePriester2024MultiHyRL %}, and <strong>L-MultiHyRL</strong> (3D local cross-sections and $\mathrm{SO}(3)$ attitude tracking, in prep.) {% cite dePriester2026LMultiHyRL %} show how overlapping hysteresis partitions eliminate chattering around geometric obstructions without requiring global obstacle maps at deployment. Formal closed-loop stability and perturbation-robustness proofs for hysteresis-based RL are developed in our companion HyRL theory manuscript {% cite dePriester2026HyRLTheory %}. When switching boundaries between multiple policies are fragmented or unknown in advance, our <a href="{{ '/projects/timer_based_hybrid_supervisor/' | relative_url }}">Timer-Based Hybrid Supervisor (RLC 2025)</a> {% cite dePriester2025TimerHyRL %} enforces adaptive dwell times using short-horizon predictions instead of spatial partitions.
  </p>
</div>
