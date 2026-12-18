---
layout: page
title: "Timer-Based Hybrid Supervisor for Robust Policy Switching"
description: "Adaptive Dwell-Time Supervision for Robust, Chatter-Free Multi-Policy Reinforcement Learning Control (RLC 2025)"
img: assets/img/publication_preview/timerhyrl_timerapproach5.jpg
video: /assets/video/TimerHybridSupervisorLight.mp4
importance: 3
category: work
related_publications: true
---

<div class="callout-box callout-emerald">
  <h4>Reinforcement Learning Conference (RLC 2025)</h4>
  <p>
    This article summarizes our paper, <strong>"A Timer-Based Hybrid Supervisor for Robust, Chatter-Free Policy Switching"</strong> by <em>Jan de Priester and Ricardo G. Sanfelice</em>, published in the <strong>Reinforcement Learning Journal (RLJ, Vol. 6, pp. 2508–2529)</strong> and presented at the <strong>Reinforcement Learning Conference (RLC 2025)</strong>. For the complete mathematical definitions, hybrid Lyapunov analysis, and formal proofs, see the paper and simulation code:
    <a href="{{ '/assets/pdf/timerHyrlpaper.pdf' | relative_url }}" target="_blank" style="font-weight: 700; margin-left: 6px;">[Read Paper PDF →]</a>
    <a href="https://github.com/JPriester/Timer-Value-Supervisor" target="_blank" style="font-weight: 700; margin-left: 8px;">[Simulation Code →]</a>
  </p>
</div>

Many control and robotics tasks rely on a bank of specialized learned policies $\lbrace \pi_q \rbrace_{q \in \mathcal{Q}}$, each paired with an approximate value function $\hat{V}_q$ trained for a distinct target, maneuver, or operating mode. A common way to coordinate these policies online is **greedy value-based switching**: at every state $z$, the supervisor chooses a policy index $q$ that maximizes $\hat{V}_q(z)$.

Whenever two or more maximizing policies offer nearly equal value while pushing the system in opposing directions, a **critical switching boundary** ($\mathcal{M}^\ast$) forms in the state space. Near $\mathcal{M}^\ast$, small measurement noise can flip the value ranking back and forth, causing a memoryless greedy supervisor to switch rapidly between conflicting policies (**chattering**) and stall away from the target set.

Standard fixes face a practical trade-off:
- **Spatial hysteresis partitioning** (as in our [Hysteresis-Based Reinforcement Learning]({{ '/projects/l_multihyrl_3d_avoidance/' | relative_url }}) framework) works well when critical boundaries have clean geometry, but becomes difficult when value-function boundaries are fragmented, non-convex, or unknown in advance.
- **Fixed-timer switching** holds every policy for a constant duration, forcing a rigid compromise: a timer that is too short fails to suppress chattering, whereas a timer that is too long delays needed switches and can trap trajectories oscillating between decision regions.

> **Core Idea:** Instead of pre-computing spatial partitions or fixing a constant hold time, our **Timer-Based Hybrid Supervisor** uses a short-horizon forward rollout and the learned value functions to set an adaptive minimum dwell time $\delta_d$ at each switch. This prevents chattering under bounded measurement noise while preserving robust global asymptotic stability.

<div class="interactive-lab-card">
  <div class="direction-canvas-wrap">
    <div class="canvas-header">
      <span class="canvas-title">Conceptual Illustration: Predictive Dwell-Time Supervision vs. Memoryless Chattering</span>
      <span class="canvas-live-dot">● Conceptual Visualization</span>
    </div>
    <video
      src="{{ '/assets/video/TimerHybridSupervisorLight.mp4' | relative_url }}"
      autoplay
      loop
      muted
      playsinline
      controls
    ></video>
    <div class="canvas-caption">
      <strong>Conceptual Illustration in a Perturbed 2-Obstacle Scene:</strong>
      <strong>Phase 1 (Nominal Forecast):</strong> Rolling out a nominal forward model under active policy $q = 2$ forecasts when alternative policy $q = 1$ becomes sufficiently better, setting an illustrative dwell time $\delta_d = 5$ time units.
      <strong>Phase 2 (Perturbed Execution):</strong> When a perturbation shifts the first obstacle, a memoryless agent (red) chatters and collides, while the supervisor holds $q = 2$ until $\tau = 5$ and clears the obstacle.
      <strong>Phase 3 (Expiration &amp; Re-Forecast):</strong> Once $\tau = \delta_d$, the supervisor switches to post-switch policy $q^+ = 1$, resets $\tau^+ = 0$, and computes a new dwell time $\delta_d^+ = 10$ time units. (This animation is a stylized conceptual illustration; the RLC 2025 paper evaluates 1D and 2D multi-target stabilization under state measurement noise using a relative value margin $\mu \gt 0$.)
    </div>
  </div>
</div>

---

### 1. Why Greedy Policy Switching Chatters

Let $Q^\ast : \mathcal{Z} \rightrightarrows \mathcal{Q}$ denote the set-valued **greedy policy-index selector**, defined at each state $z$ by $Q^\ast(z) := \arg\max_{q \in \mathcal{Q}} \hat{V}_q(z)$. (Note that $Q^\ast$ is a policy-index selector, not a Q-learning action-value function.) Switching boundaries induced by $Q^\ast$ fall into two categories:

1. **Exploitative switching (benign):** Far from a target, two policies may trade leadership even though both push the state in the same direction, for example when the policy aimed at a farther target generates a larger control magnitude of the same sign and accelerates convergence. Small noise near this boundary does not stall the system.
2. **Critical areas $\mathcal{M}^\ast$ (chattering):** Along a critical area, two or more maximizing policies ($q, p \in Q^\ast(z)$) tie in value ($\hat{V}_q(z) = \hat{V}_p(z)$) while pushing the state in opposing directions. Under bounded measurement noise of magnitude $\varepsilon \gt 0$, the perceived state flips across $\mathcal{M}^\ast$, activating the opposing policy and pulling the system back onto the boundary in persistent chattering.

#### 1D Multi-Target Simulation Benchmark
Consider the 1D integrator $\dot{z} = u$ stabilizing either of two targets ($-1$ or $+1$) using policies $\pi_1, \pi_2$ with learned approximate value functions $\hat{V}_1, \hat{V}_2$ (labeled $V_q$ in the plots below).

<div class="row justify-content-sm-center align-items-center mt-4 mb-2">
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/timerhyrl/twoline_valuefunction.png" title="Approximate Value Functions for Policies 1 and 2" alt="Plot of approximate value functions V_1 and V_2 peaking at target locations -1 and +1" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/timerhyrl/twoline_policy.png" title="Piecewise Control Policy under Greedy Selector Q*" alt="Plot of piecewise linear control input u under greedy selector Q* showing opposing-action discontinuity at z = 0 and benign switches near z = +/- 1.6" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  <strong>Left:</strong> Approximate value functions $\hat{V}_1$ (blue) and $\hat{V}_2$ (green) with targets at $-1$ and $+1$ (red stars). <strong>Right:</strong> Control input $u$ under the greedy selector $Q^\ast$, showing an opposing-action critical boundary at $z_c = 0$ and benign exploitative switches near $z = \pm 1.6$.
</div>

Under bounded measurement noise ($\varepsilon = 0.3$), the greedy selector $Q^\ast$ chatters at $z_c = 0$ and fails to stabilize 2 of the 4 initial conditions (middle plot). Using $\mu = 0.1$ and horizon $\bar{\delta}_d = 0.5\text{ s}$, the **Timer-Based Hybrid Supervisor** eliminates chattering at $z_c = 0$ (and transient rapid switching near $z = \pm 1.5$), stabilizing all **4 of 4** initial conditions (right plot).

<div class="row mt-4 mb-2">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/timerhyrl/twoline_valuesims_noise00_stepsahead1.png" title="Greedy Selector Q* Without Noise" alt="1D trajectories under noise-free greedy policy switching converging to -1 and +1" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/timerhyrl/twoline_valuesims_noise03_stepsahead1.png" title="Greedy Selector Q* Chattering Under Noise" alt="1D trajectories under noisy greedy policy switching showing 2 of 4 trajectories chattering indefinitely near z = 0" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/timerhyrl/twoline_valuesims_noise03_stepsahead10.png" title="Timer-Based Hybrid Supervisor Under Noise" alt="1D trajectories under the timer-based hybrid supervisor stabilizing all 4 of 4 initial conditions without chattering" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  <strong>1D Simulation Trajectories:</strong> <strong>Left (Noise-Free Greedy $Q^\ast$):</strong> All 4 trajectories reach $\pm 1$. <strong>Middle (Noisy Greedy $Q^\ast$, $\varepsilon = 0.3$):</strong> Only 2 of 4 trajectories converge; starts near $z_c = 0$ chatter indefinitely. <strong>Right (Timer-Based Hybrid Supervisor, $\varepsilon = 0.3$):</strong> All 4 of 4 trajectories converge cleanly without chattering.
</div>

---

### 2. Predictive Dwell-Time Supervision and Stability Guarantees

At runtime, the supervisor augments the plant with three states: the active policy index $q$, a resettable timer $\tau$, and an adaptive dwell time $\delta_d$. The closed-loop hybrid system follows a two-part rule:

- **Continuous flow (commitment while timer runs):** The system applies $\pi_q$ and advances $\tau$ continuously whenever either the dwell timer has not yet elapsed ($\tau \le \delta_d$) or $q$ remains maximizing under the value functions. Measurement noise therefore cannot trigger immediate reversals while crossing $\mathcal{M}^\ast$.
- **Discrete switch and predictive update:** When $\tau \ge \delta_d$ and a better policy $q'$ becomes available, the supervisor switches ($q^+ = q'$, where $+$ denotes the post-switch value), resets the timer ($\tau^+ = 0$), and simulates a short nominal forward rollout $\dot{\chi} = f(\chi, \pi_{q'}(\chi))$ up to horizon $\bar{\delta}_d$. The next dwell time $\delta_d^+$ is set to the first predicted time when another policy beats $q'$ by a relative margin $\mu \gt 0$ (or $\bar{\delta}_d$ if none does within the horizon). Using a nominal forward dynamics model $f$ introduces a trade-off between rollout horizon $\bar{\delta}_d$ (robustness) and online compute cost.

<div class="callout-box">
  <h4>Key Theoretical Guarantees</h4>
  <ul style="margin-bottom: 0; padding-left: 1.2rem;">
    <li><strong>Complete, Non-Zeno Execution (Proposition 2):</strong> Every bounded solution admits a strictly positive uniform lower bound on the time between switches, ruling out chattering and infinitely many switches in finite time (Zeno behavior).</li>
    <li><strong>Robust Global Asymptotic Stability (Theorem 1):</strong> Suppose the dynamics $f$ and policies $\pi_q$ are Lipschitz continuous, each $\pi_q$ globally asymptotically stabilizes its compact target set $\mathcal{Z}_q^\ast$, and each continuous approximate value function $\hat{V}_q$ attains its global maximum on $\mathcal{Z}_q^\ast$ and strictly decreases as distance from $\mathcal{Z}_q^\ast$ grows. Then the hybrid supervisor globally asymptotically stabilizes the combined target set $\mathcal{Z}^\ast = \bigcup_q \mathcal{Z}_q^\ast$ with a formal robustness margin $\varepsilon \gt 0$ against measurement noise.</li>
    <li><strong>Principled Parameter Choice:</strong> The paper derives explicit guidelines for choosing $\bar{\delta}_d$ (long enough to cross the noise band around $\mathcal{M}^\ast$) and $\mu$ (large enough to reject value-function perturbations induced by noise $\varepsilon$).</li>
  </ul>
</div>

---

### 3. 2D Multi-Target Simulation on a Rugged Reward Landscape

To test the supervisor where spatial hysteresis partitions are impractical to pre-compute, we evaluate a 2D planar system with state $z = (z_x, z_y) \in \mathbb{R}^2$ stabilizing a four-target set $\mathcal{Z}^\ast$ under a spatially varying reward:

$$R(z) = -c_1 \lvert z \rvert_{\mathcal{Z}^\ast} \Big(1 + 0.5\sin(c_2 z_x)\cos(c_3 z_y)\Big),$$

where $\lvert z \rvert_{\mathcal{Z}^\ast} := \min_{z^\ast \in \mathcal{Z}^\ast} \lvert z - z^\ast \rvert$ is the Euclidean distance to the nearest target and $c_1, c_2, c_3 \gt 0$ are scaling constants. Adding periodic peaks and valleys breaks the structured decision cells of $Q^\ast$ (left below) into irregular, disconnected, non-convex islands (right below).

<div class="row justify-content-sm-center align-items-center mt-4 mb-2">
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/timerhyrl/multitargs_qmax_rewarddistTrue.png" title="Decision Regions of Q* Under Uniform Distance Reward" alt="2D map of greedy policy regions under a uniform distance reward showing structured central cells and outer exploitative zones around four targets" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/timerhyrl/multitargs_qmax_rewarddistFalse.png" title="Fragmented Decision Regions of Q* Under Periodic Reward Landscape" alt="2D map of greedy policy regions under a periodic reward showing fragmented non-convex islands" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  <strong>Left (Uniform Distance Reward):</strong> The decision regions induced by $Q^\ast$ form structured, piecewise-smooth polygonal cells around the four targets (red stars), with predictable outer exploitative-switching zones. <strong>Right (Rugged Periodic Reward):</strong> Periodic peaks and valleys fracture the decision regions of $Q^\ast$ into irregular, non-convex, disconnected islands where constructing spatial hysteresis partitions is impractical.
</div>

Across 8 initial conditions under measurement noise ($\varepsilon = 0.1$) evaluated over $t = 3\text{ s}$ (curve colors in the right-hand panel of each figure indicate the active policy index $q$):
- **Greedy selector $Q^\ast$ (left):** Rapid chattering along fragmented boundaries traps most trajectories (only **2 of 8** reach a target within $3\text{ s}$; even without noise, at least one start chatters).
- **Fixed-timer supervisor ($\delta_d = 0.5\text{ s}$, middle):** Prevents rapid chattering (**7 of 8** converge), but the trajectory starting near $(-0.15, 0.2)$ becomes trapped oscillating between the regions around $(-0.25, 0.25)$ and $(-0.25, -0.25)$.
- **Timer-Based Hybrid Supervisor ($\mu = 0.15$, i.e., 15% relative improvement threshold, $\bar{\delta}_d = 0.5\text{ s}$, right):** Predicts when switching is beneficial and drives all **8 of 8** trajectories smoothly to the target set without chattering.

<div class="row mt-4 mb-2">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/timerhyrl/multitargs_valuesims_noise01_stepsahead1rewardmod_False_vanilla.png" title="Greedy Selector Q* Under Measurement Noise" alt="2D multi-target trajectories and target distance under noisy greedy switching showing severe chattering and stalling" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/timerhyrl/multitargs_valuesims_noise01_stepsahead20rewardmod_False_fixed.png" title="Fixed-Timer Supervisor Under Measurement Noise" alt="2D multi-target trajectories under a 0.5 s fixed-timer supervisor showing 7 of 8 converging and 1 oscillating between regions" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/timerhyrl/multitargs_valuesims_noise01_stepsahead20rewardmod_False_hybrid.png" title="Timer-Based Hybrid Supervisor Under Measurement Noise" alt="2D multi-target trajectories under the predictive timer-based hybrid supervisor showing all 8 of 8 converging cleanly" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  <strong>2D Rugged-Landscape Simulation ($\varepsilon = 0.1$, 8 Initial Conditions):</strong> Within each figure, the left panel shows trajectories in the $(z_x, z_y)$ plane (black dashed; circles mark starts, crosses mark terminal states) and the right panel shows distance to the nearest target over time, colored by active policy $q$. <strong>Left:</strong> Greedy $Q^\ast$ stalls (2/8 within $3\text{ s}$). <strong>Middle:</strong> Fixed timer ($\delta_d = 0.5\text{ s}$) converges on 7/8 starts but traps the start near $(-0.15, 0.2)$ in oscillation. <strong>Right:</strong> Predictive timer supervision converges on all 8/8 starts without chattering.
</div>

<div class="callout-box callout-emerald">
  <h4>Choosing Between Spatial Hysteresis and Predictive Timer Supervision</h4>
  <p style="margin-bottom: 0.6rem;">
    Both lines of work prevent decision-boundary chattering in RL-based control under bounded perturbations, but fit different structural regimes:
  </p>
  <ul style="margin-bottom: 0; padding-left: 1.2rem;">
    <li><strong><a href="{{ '/projects/l_multihyrl_3d_avoidance/' | relative_url }}">Hysteresis-Based RL (HyRL / MultiHyRL / L-MultiHyRL)</a>:</strong> Best when switching boundaries follow geometric obstructions (such as 2D/3D obstacles or $\mathrm{SO}(3)$ orientations) and forward dynamics rollouts are unavailable at runtime. L-MultiHyRL extends HyRL and MultiHyRL by predicting partition membership from learned latent features.</li>
    <li><strong>Timer-Based Hybrid Supervisor (RLC 2025):</strong> Best for multi-policy control when value-function boundaries are fragmented or unknown in advance and a nominal forward dynamics model is available for short-horizon rollouts.</li>
  </ul>
</div>

For the full mathematical formulation, including well-posed switching rules, uniform inter-jump bounds, and hybrid Lyapunov stability proofs, see our RLC 2025 paper {% cite dePriester2025TimerHyRL %}.
