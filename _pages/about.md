---
layout: about
title: about
permalink: /
subtitle: "Ph.D. Candidate in Control & Reinforcement Learning | UC Santa Cruz"

hero_bio: |
  I am a Ph.D. candidate in Electrical and Computer Engineering at the **UC Santa Cruz Hybrid Systems Laboratory** (expected Summer 2027), advised by **Prof. Ricardo G. Sanfelice**. My research combines **reinforcement learning and hybrid dynamical systems** to establish formal **stability and robustness guarantees** for RL-based control, ensuring closed-loop boundedness and chattering-free execution.

  My dissertation centers on two core questions: (1) proving when unmodified discounted RL policies intrinsically guarantee closed-loop practical asymptotic stability (**RLC 2026**; sampled-data continuous-time extension in prep.), and (2) resolving topological obstructions and decision-boundary chattering via hysteresis switching and predictive dwell-time hybrid supervisors (**IEEE ACC 2022**, **RLC 2024**, **RLC 2025**; **IEEE TAC** & **IEEE T-RL** in prep.). I validate these methods in Python, JAX, PyTorch, and MuJoCo, on benchtop Quanser Qube-Servo 3 hardware, and in collaborative motion-capture quadrotor flights with the **Air Force Research Laboratory (AFRL)**, alongside mentoring M.Sc. research on classical hybrid force/position control (**IEEE CCTA 2026**). I serve as a Holistic (Senior) Reviewer for **RLC** (2026) and reviewer for **ACM HSCC** (2025, 2026), **RLC** (2025), and **NAHS** (2023).

status_banner: "Seeking Summer 2027 Research Scientist roles in Control & RL."

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false
  more_info: >
    <div>Ph.D. Candidate (Expected Summer 2027)</div>
    <div>UC Santa Cruz • ECE</div>
    <div>Santa Cruz, CA</div>

selected_papers: true
social: true

announcements:
  enabled: true
  scrollable: true
  limit: 6

latest_posts:
  enabled: false
  scrollable: true
  limit: 3
---

<div id="research-directions" class="section-header" style="margin-top: 0.5rem;">
  <span class="section-kicker">Research Overview</span>
  <h2>Core Research Directions</h2>
  <p class="section-desc">
    My research combines <strong>control and hybrid systems theory</strong> with <strong>reinforcement learning</strong> to establish formal closed-loop stability guarantees and eliminate switching chattering under perturbations.
  </p>
</div>

<!-- ===================================================================== -->
<!-- DIRECTION I: FOUNDATIONS & INTRINSIC STABILITY OF DEEP RL             -->
<!-- ===================================================================== -->
<div class="direction-card">
  <div class="direction-header">
    <span class="direction-badge badge-emerald">Direction I • Theoretical Foundations of RL</span>
    <span style="font-family: monospace; font-size: 0.8rem; color: #64748b;">Closed-Loop Practical Stability • Continuous Control</span>
  </div>
  <h3 class="direction-title">Intrinsic Practical Stability in Reinforcement Learning</h3>

  <!-- ROW 1: SETTING & INSIGHT (LEFT) + LOCOMOTION LIMIT CYCLE ANIMATION (RIGHT) -->
  <div class="direction-body-grid" style="align-items: stretch;">
    <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
      <div class="direction-meta-box" style="margin-bottom: 0; flex: 1;">
        <div class="meta-box-title">1. The Setting &amp; Core Question</div>
        <p>
          Many continuous control tasks—such as legged locomotion, tracking, and set stabilization—require steering the system toward and keeping it within a desired target set. Existing methods often constrain the RL algorithm with Lyapunov conditions or external safety filters during training, which alters the core objective and can restrict exploration.
        </p>
      </div>

      <div class="direction-meta-box" style="margin-bottom: 0; flex: 1;">
        <div class="meta-box-title">2. Main Theoretical Result (RLC 2026)</div>
        <p>
          Under standard stage-cost detectability, regularity, and controllability assumptions (with continuous optimal policies when no topological obstruction is present), we prove that <span class="key-highlight">unmodified discounted RL policies intrinsically guarantee closed-loop uniform practical asymptotic stability (UPAS)</span> for sufficiently large discount factors $\gamma \in (\gamma^\ast, 1)$ and small approximation error $\delta > 0$. Modeling the suboptimality induced by $\gamma < 1$ and $\delta > 0$ as bounded ISS-style disturbances shows that trajectories converge to a neighborhood of the target set that vanishes as $\delta \to 0$ and, subsequently, $\gamma \to 1$. Ongoing work extends this guarantee to sampled-data continuous-time plants with model mismatch (<em>in prep., target: IEEE CDC/L-CSS</em>).
        </p>
      </div>
    </div>

    <!-- Visual 1: Paper Animation (IntrinsicRLStabilityLight.mp4) -->
    <div class="direction-canvas-wrap" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div class="canvas-header">
        <span class="canvas-title">1. Animation: Stabilizing a Locomotion Limit Cycle</span>
        <span class="canvas-live-dot">● RLC 2026</span>
      </div>
      <div style="background: #ffffff; flex: 1; display: flex; align-items: center;">
        <video
          src="{{ '/assets/video/IntrinsicRLStabilityLight.mp4' | relative_url }}"
          autoplay
          loop
          muted
          playsinline
          controls
          style="width: 100%; display: block;"
        ></video>
      </div>
      <div class="canvas-caption">
        <strong>Practical Stability of a Periodic Locomotion Gait:</strong> A galloping quadruped tracks a repeating target gait (dashed loops). <strong>Phase 1:</strong> As training reduces approximation error $\delta$, the stability neighborhood tightens. <strong>Phase 2:</strong> As the discount factor $\gamma \to 1$, the neighborhood contracts toward the exact target gait.
      </div>
    </div>
  </div>

  <!-- ROW 2: THEORETICAL & NUMERICAL BOUNDS (LEFT) + IMPACT, APPLICATIONS & INTERACTIVE ARTICLE (RIGHT) -->
  <div class="direction-body-grid equal-cols" style="margin-top: 1.25rem; padding-top: 1.25rem; border-top: 1px dashed var(--global-divider-color); align-items: stretch;">
    <!-- Visual 2: Theoretical Neighborhoods & Numerical Bounds -->
    <div class="direction-canvas-wrap" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div class="canvas-header">
        <span class="canvas-title">2. Theoretical Tubes &amp; Steady-State Bounds ($\gamma, \delta$)</span>
        <span class="canvas-live-dot">● Theorems 3.9 &amp; 4.5</span>
      </div>
      <div style="padding: 10px 12px; background: #ffffff; flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; gap: 6px;">
        <!-- Top Pair: Effect of Discount Factor gamma -->
        <div style="display: grid; grid-template-columns: 45.8% 54.2%; gap: 6px; align-items: center;">
          <img
            src="{{ '/assets/img/intrinsic_rl/PracticalStability_Discounting.png' | relative_url }}"
            alt="Theorem 3.9: Practical Stability Neighborhood under Discounting"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
          <img
            src="{{ '/assets/img/intrinsic_rl/ideal_bound.png' | relative_url }}"
            alt="Numerical Steady-State Bounds Across Discount Factors"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
        </div>
        <!-- Bottom Pair: Effect of Approximation Error delta -->
        <div style="display: grid; grid-template-columns: 45.8% 54.2%; gap: 6px; align-items: center;">
          <img
            src="{{ '/assets/img/intrinsic_rl/PracticalStability_DiscountingApproximation.png' | relative_url }}"
            alt="Theorem 4.5: Practical Stability Neighborhood under Neural Network Approximation"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
          <img
            src="{{ '/assets/img/intrinsic_rl/approx_bound.png' | relative_url }}"
            alt="Numerical Steady-State Bounds Across Approximation Errors"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
        </div>
      </div>
      <div class="canvas-caption">
        <strong>Analytical &amp; Numerical Practical Stability Bounds:</strong> <strong>Top (Discounting $\gamma$):</strong> Trajectories converge into a neighborhood $\nu(\gamma)$ (blue) around $\mathcal{A}$ that shrinks toward zero as $\gamma \to 1$. <strong>Bottom (Approximation Error $\delta$):</strong> Suboptimality expands the bound to $\tilde{\nu}(\gamma, \delta)$ (green), which contracts back to $\nu(\gamma)$ as $\delta \to 0$.
      </div>
    </div>

    <!-- Why It Matters, Applications & Interactive Deep-Dive Links -->
    <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
      <div class="direction-meta-box" style="margin-bottom: 0; flex: 1; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div class="meta-box-title">3. Significance &amp; Relation to Hybrid RL</div>
          <p>
            While training-time constraints remain useful for safe exploration, this result establishes that <strong>modifying the RL objective is not required to guarantee deployed practical stability</strong> when a continuous optimal policy exists, and explains steady-state offsets as an intrinsic consequence of discounting $\gamma < 1$. Where topological obstructions prevent continuous stabilizing feedback, we pair RL with hybrid switching in Direction II.
          </p>
        </div>
        <div class="app-tag-list" style="margin-top: 0.7rem;">
          <span class="app-tag">Discrete-Time ISS Analysis</span>
          <span class="app-tag">Discounted Optimal Control</span>
          <span class="app-tag">Sampled-Data Stabilization</span>
          <span class="app-tag">Set Stabilization</span>
        </div>
      </div>

      <div class="direction-meta-box" style="margin-bottom: 0;">
        <div class="meta-box-title">Technical Article &amp; Interactive Simulator</div>
        <p style="margin-bottom: 0.7rem;">
          Explore the proof intuition and an <strong>interactive steady-state simulator</strong> where you can vary $\gamma$, $\delta$, and reward weights live in your browser:
        </p>
        <div class="paper-chip-list">
          <a href="{{ '/projects/intrinsic_stability_rl/' | relative_url }}" class="paper-chip">
            <span>Article &amp; Interactive Simulator: Intrinsic Stability in RL (RLC '26)</span>
          </a>
          <a href="{{ '/assets/pdf/intrinsic_practical_stability_RL.pdf' | relative_url }}" target="_blank" class="paper-chip chip-secondary">
            <span>RLC 2026 Paper PDF</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- ===================================================================== -->
<!-- DIRECTION II: HYSTERESIS-BASED REINFORCEMENT LEARNING & SUPERVISION   -->
<!-- ===================================================================== -->
<div class="direction-card">
  <div class="direction-header">
    <span class="direction-badge badge-blue">Direction II • Hybrid Control &amp; Robust RL</span>
    <span style="font-family: monospace; font-size: 0.8rem; color: #64748b;">HyRL • MultiHyRL • L-MultiHyRL • Timer Supervision</span>
  </div>
  <h3 class="direction-title">Hysteresis-Based Reinforcement Learning &amp; Supervisory Switching</h3>

  <!-- ROW 1: THE SETTING & FAILURE MECHANISM (LEFT) + BASELINE FAILURE ANIMATION (RIGHT) -->
  <div class="direction-body-grid" style="align-items: stretch;">
    <div style="display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div class="direction-meta-box">
          <div class="meta-box-title">1. The Problem: Topological Obstructions &amp; Chattering</div>
          <p>
            On non-contractible state spaces—such as obstacle avoidance in $\mathrm{SE}(2)/\mathrm{SE}(3)$, orientation stabilization on $S^1$, or quaternion tracking on $\mathrm{SO}(3)$—no continuous static feedback policy can achieve global asymptotic stability. Any continuous RL policy induces a critical set $\mathcal{M}^\ast$ where trajectories diverge; under arbitrarily small measurement noise or adversarial observation perturbations, the closed-loop system can rapidly switch (<strong>chatter</strong>), stall, or collide.
          </p>
        </div>

        <div class="direction-meta-box">
          <div class="meta-box-title">Why Continuous Approximators Cannot Remove Obstructions</div>
          <p>
            Because topological obstructions are an intrinsic property of the state and action manifolds rather than network capacity, increasing model size or using continuous recurrent states cannot eliminate critical boundaries. Under adversarial observation perturbations, baseline continuous RL obstacle-avoidance success drops to <strong>60.4% in 3D</strong> and <strong>below 25% in 2D</strong>.
          </p>
        </div>
      </div>

      <div class="direction-meta-box" style="margin-bottom: 0;">
        <div class="meta-box-title">Hybrid Systems Approach (Visualized Below)</div>
        <p>
          We embed RL policies inside a closed-loop hybrid dynamical system using <span class="key-highlight">extended overlapping hysteresis partitions</span> (<strong>HyRL, MultiHyRL &amp; L-MultiHyRL</strong>) with provable GAS and R-GPAS guarantees, or <span class="key-highlight">predictive dwell-time timers</span> (<strong>Timer-Based Hybrid Supervisor</strong>, RLC '25) guaranteeing non-Zeno switching and R-GAS when value-function boundaries are unknown in advance.
        </p>
      </div>
    </div>

    <!-- Animation 1: Normal Agent Failure Case (LMultiHyRLHysteresisLight.mp4) -->
    <div class="direction-canvas-wrap" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div class="canvas-header">
          <span class="canvas-title">1. Baseline Failure: Chattering &amp; Crash</span>
          <span class="canvas-live-dot" style="color: #dc2626; background: #fef2f2; border-color: #fecaca;">● Standard Continuous RL</span>
        </div>
        <video
          src="{{ '/assets/video/LMultiHyRLHysteresisLight.mp4' | relative_url }}"
          autoplay
          loop
          muted
          playsinline
          controls
        ></video>
      </div>
      <div class="canvas-caption">
        <strong>Why Memoryless RL Policies Chatter Around Obstacles:</strong> As the vehicle steers toward the upper route (Phase 1), an adversarial perturbation shifts the perceived obstacle upward. Blocked above, the policy reverses to the lower route (Phase 2), where a downward shift blocks it again—triggering repeated route reversals (Phase 3) and collision.
      </div>
    </div>
  </div>

  <!-- ROW 2: THE TWO PROPOSED SOLUTIONS SIDE-BY-SIDE -->
  <div class="direction-body-grid equal-cols" style="margin-top: 1.25rem; padding-top: 1.25rem; border-top: 1px dashed var(--global-divider-color); align-items: stretch;">
    <!-- Animation 2: How Hysteresis Works (LMultiHyRLHysteresisLogicLight.mp4) -->
    <div class="direction-canvas-wrap" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div class="canvas-header">
          <span class="canvas-title">2. Solution I: Spatial Hysteresis Partitions</span>
          <span class="canvas-live-dot">● HyRL • MultiHyRL • L-MultiHyRL</span>
        </div>
        <video
          src="{{ '/assets/video/LMultiHyRLHysteresisLogicLight.mp4' | relative_url }}"
          autoplay
          loop
          muted
          playsinline
          controls
        ></video>
      </div>
      <div class="canvas-caption">
        <strong>Hysteresis-Based RL (Local Observations):</strong> Upper (blue) and Lower (green) partitions overlap around the centerline so both bypass routes are valid (Phase 1). When perturbations shift the obstacle (Phases 2–3), the hybrid logic state keeps the agent inside its active partition and commits with <strong>0 route reversals</strong>.
      </div>
    </div>

    <!-- Animation 3: Predictive Dwell-Time Supervision (TimerHybridSupervisorLight.mp4) -->
    <div class="direction-canvas-wrap" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div class="canvas-header">
          <span class="canvas-title">3. Solution II: Predictive Dwell-Time Timer</span>
          <span class="canvas-live-dot">● Timer Supervisor (RLC '25)</span>
        </div>
        <video
          src="{{ '/assets/video/TimerHybridSupervisorLight.mp4' | relative_url }}"
          autoplay
          loop
          muted
          playsinline
          controls
        ></video>
      </div>
      <div class="canvas-caption">
        <strong>Timer-Based Hybrid Supervisor (Complex Value Boundaries):</strong> When switching boundaries between multiple policies are fragmented or unknown a priori, the supervisor uses a short forward prediction (Phase 1) to forecast when an alternative policy becomes significantly better ($V_1$ exceeding $V_2$), setting an adaptive dwell timer ($\delta_d = 5$) that prevents chattering under bounded noise.
      </div>
    </div>
  </div>

  <!-- ROW 3: WHY IT MATTERS & WHERE IT EXTENDS (LEFT) + APPLICATIONS & ARTICLES (RIGHT) -->
  <div class="direction-body-grid equal-cols" style="margin-top: 1.25rem; align-items: stretch;">
    <div class="direction-meta-box" style="margin-bottom: 0; display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div class="meta-box-title">Structural Scope &amp; Formal Guarantees</div>
        <p>
          Critical regions of indecision arise whenever a feedback controller must select among topologically distinct maneuvers—such as obstacle bypasses in $\mathrm{SE}(2)/\mathrm{SE}(3)$, swing-up directions on $S^1$, antipodal quaternion set-points on $S^3$ (for $\mathrm{SO}(3)$ attitude tracking), or competing learned policies. Hybrid hysteresis logic and predictive dwell timers satisfy the hybrid basic conditions and establish non-Zeno switching, GAS, and R-GPAS against bounded observation and dynamics perturbations.
        </p>
      </div>
      <div class="app-tag-list" style="margin-top: 0.7rem;">
        <span class="app-tag">Hybrid Dynamical Systems</span>
        <span class="app-tag">Topological Obstructions</span>
        <span class="app-tag">Bounded Observation Perturbations</span>
        <span class="app-tag">Multi-Policy Switching</span>
      </div>
    </div>

    <div class="direction-meta-box" style="margin-bottom: 0; display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div class="meta-box-title">Technical Articles &amp; Results Summary</div>
        <p style="margin-bottom: 0.75rem;">
          In simulation and validation studies, our methods establish non-Zeno R-GAS for multi-policy switching (<strong>RLC '25</strong>), eliminate 2D adversarial chattering (<strong>ACC '22, RLC '24</strong>), and in current manuscripts achieve <strong>100% obstacle avoidance across 467 perturbed 3D runs</strong> (vs. 60.4%–68.6% PPO) and <strong>18/18 collision-free collaborative mocap flights</strong> (<em>in prep., target: IEEE T-RL</em>) plus <strong>242/242 chatter-free benchtop pendulum trials</strong> (<em>in prep., target: IEEE TAC</em>).
        </p>
      </div>
      <div class="paper-chip-list">
        <a href="{{ '/projects/l_multihyrl_3d_avoidance/' | relative_url }}" class="paper-chip">
          <span>Article: Hysteresis-Based RL (HyRL, MultiHyRL &amp; L-MultiHyRL)</span>
        </a>
        <a href="{{ '/projects/timer_based_hybrid_supervisor/' | relative_url }}" class="paper-chip">
          <span>Article: Timer-Based Hybrid Supervisor (RLC '25)</span>
        </a>
      </div>
    </div>
  </div>
</div>

<!-- ===================================================================== -->
<!-- SECTION III: EXPERIMENTAL VALIDATION & APPLIED HYBRID CONTROL         -->
<!-- ===================================================================== -->
<div class="direction-card">
  <div class="direction-header">
    <span class="direction-badge badge-amber">Experimental Validation • Benchtop, Collaborative &amp; Mentored Hardware</span>
    <span style="font-family: monospace; font-size: 0.8rem; color: #64748b;">Quanser Qube-Servo 3 • ModalAI Sentinel (AFRL) • 6-DoF Elfin e03</span>
  </div>
  <h3 class="direction-title">Hardware Validation &amp; Mentored Hybrid Control</h3>

  <!-- ROW 1: BENCHTOP QUBE-SERVO 3 (LEFT) + COLLABORATIVE AFRL QUADROTOR (RIGHT) -->
  <div class="direction-body-grid equal-cols" style="align-items: stretch;">
    <!-- Benchtop Qube-Servo 3 -->
    <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
      <div class="direction-meta-box" style="margin-bottom: 0;">
        <div class="meta-box-title">1. Benchtop Rotary Pendulum (Quanser Qube-Servo 3; In Prep., Target: IEEE TAC)</div>
        <p>
          To test our topological-obstruction theory on physical hardware without deadband compensation, we trained HyRL and baseline SAC policies in a calibrated <strong>MuJoCo</strong> model (100 Hz) and deployed them at <strong>500 Hz</strong> across <strong>360 physical Qube-Servo 3 trials</strong> spanning motor stiction (180 trials), bounded angle perturbations (160 trials), and closed-loop switching (20 trials). HyRL stabilized all <strong>242/242 trials</strong> without chattering, whereas baseline SAC stalled in 4/20 critical-zone stiction trials (56/60 SAC stiction trials) and failed under perturbations $\ge 0.20\text{ rad}$ (32/48 SAC perturbation trials), and a zero-hysteresis switcher chattered on 10/10 switching trials.
        </p>
      </div>

      <div class="direction-canvas-wrap" style="display: flex; flex-direction: column; justify-content: space-between; flex: 1;">
        <div class="canvas-header">
          <span class="canvas-title">Benchtop Qube-Servo 3 Setup &amp; Stiction Validation</span>
          <span class="canvas-live-dot">● In Prep. (IEEE TAC)</span>
        </div>
        <div style="padding: 10px 12px; background: #ffffff; flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; gap: 8px;">
          <img
            src="{{ '/assets/img/qube3/qube3_setup_and_obstruction.png' | relative_url }}"
            alt="Quanser Qube-Servo 3 Hardware Setup and S^1 Topological Obstruction"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
          <img
            src="{{ '/assets/img/qube3/qube3_hw_validation.png' | relative_url }}"
            alt="Quanser Qube-Servo 3 Arrival Time and Stiction Stalls Across 180 Hardware Trials"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
        </div>
        <div class="canvas-caption">
          <strong>Top:</strong> Quanser Qube-Servo 3 rotary inverted pendulum evolving on $S^1$. <strong>Bottom:</strong> Across 180 stiction trials, SAC stalls inside the motor deadband near $\theta_c$, whereas HyRL achieves 120/120 swing-up and balance with 0 mode switches.
        </div>
      </div>
    </div>

    <!-- Collaborative AFRL Quadrotor Flights -->
    <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
      <div class="direction-meta-box" style="margin-bottom: 0;">
        <div class="meta-box-title">2. Collaborative 3D Quadrotor Flights (ModalAI Sentinel; In Prep., Target: IEEE T-RL)</div>
        <p>
          In collaboration with AFRL researchers (J. Lullo, K. Volle, and P. Ganesh), the simulation-trained <strong>L-MultiHyRL</strong> hybrid controller (local policies, partition classifier, and discrete hysteresis logic) was evaluated on a physical <strong>ModalAI Sentinel quadrotor</strong> in an indoor motion-capture flight arena (120 Hz mocap feedback, 25 Hz policy evaluation, virtual obstacles). Under adversarial obstacle shifts ($\varepsilon_p \in \{0.20, 0.25\}\text{ m}$) and $\mathrm{SO}(3)$ attitude disturbances ($\varepsilon_q = 0.4$), L-MultiHyRL achieved <strong>100% (18/18) collision-free flights</strong> (vs. 11/18 for PPO) and <strong>5/5 chatter-free attitude runs</strong> (vs. 2/5 for PPO).
        </p>
      </div>

      <div class="direction-canvas-wrap" style="display: flex; flex-direction: column; justify-content: space-between; flex: 1;">
        <div class="canvas-header">
          <span class="canvas-title">Collaborative AFRL Mocap Quadrotor Flights</span>
          <span class="canvas-live-dot">● In Prep. (IEEE T-RL)</span>
        </div>
        <div style="padding: 10px 12px; background: #ffffff; flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; gap: 10px;">
          <img
            src="{{ '/assets/img/lmultihyrl/fig14_hw_multi_2x3.png' | relative_url }}"
            alt="Collaborative ModalAI Sentinel Quadrotor Multi-Obstacle Mocap Flight Trajectories"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
          <img
            src="{{ '/assets/img/lmultihyrl/fig12_hw_attitude_strip.png' | relative_url }}"
            alt="Collaborative ModalAI Sentinel Quadrotor SO(3) Attitude Tracking Under PPO vs. L-MultiHyRL"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
        </div>
        <div class="canvas-caption">
          <strong>Collaborative AFRL Mocap Validation (Virtual Obstacles):</strong> <strong>Top:</strong> Perturbed multi-obstacle flights ($\varepsilon_p = 0.25\text{ m}$) where PPO chatters and collides in 3/9 runs while L-MultiHyRL succeeds in 9/9. <strong>Bottom:</strong> $\mathrm{SO}(3)$ attitude tracking ($\varepsilon_q = 0.4$) eliminating PPO trapping in 3/5 runs.
        </div>
      </div>
    </div>
  </div>

  <!-- ROW 2: MENTORED CLASSICAL HYBRID FORCE/POSITION CONTROL (IEEE CCTA 2026) -->
  <div class="direction-body-grid equal-cols" style="margin-top: 1.25rem; padding-top: 1.25rem; border-top: 1px dashed var(--global-divider-color); align-items: stretch;">
    <div class="direction-canvas-wrap" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div class="canvas-header">
        <span class="canvas-title">3. Mentored Classical Hybrid Force/Position Control (Non-RL)</span>
        <span class="canvas-live-dot">● IEEE CCTA 2026 (2nd Author)</span>
      </div>
      <div style="padding: 10px 12px; background: #ffffff; flex: 1; display: flex; align-items: center;">
        <div class="row g-2 align-items-stretch" style="width: 100%; margin: 0;">
          <div class="col-6" style="display: flex; align-items: center; justify-content: center; padding-left: 0; padding-right: 4px;">
            <img
              src="{{ '/assets/img/ccta26/together.png' | relative_url }}"
              alt="RG2FT End Effector and 6-DoF Elfin e03 Manipulator Hardware Setup"
              class="img-fluid rounded"
              style="width: 100%; height: 100%; object-fit: contain; display: block;"
            >
          </div>
          <div class="col-6" style="display: flex; flex-direction: column; justify-content: space-between; gap: 6px; padding-left: 4px; padding-right: 0;">
            <img
              src="{{ '/assets/img/ccta26/1_No_Hysteresis_IEEE.jpg' | relative_url }}"
              alt="Baseline Force Chattering Without Hysteresis"
              class="img-fluid rounded"
              style="width: 100%; height: auto; display: block;"
            >
            <img
              src="{{ '/assets/img/ccta26/2_Ball_3N_to_1N_Hysteresis_V2.jpg' | relative_url }}"
              alt="Chatter-Free Hysteresis Force Regulation"
              class="img-fluid rounded"
              style="width: 100%; height: auto; display: block;"
            >
          </div>
        </div>
      </div>
      <div class="canvas-caption">
        <strong>Classical Hybrid Contact Control on a 6-DoF Manipulator:</strong> <strong>Left:</strong> Elfin e03 arm and RG2-FT gripper. <strong>Right (Top):</strong> Discontinuous baseline switching causes rapid force oscillations. <strong>Right (Bottom):</strong> Hysteresis regulation between $3\text{ N}$ and $1\text{ N}$ without chattering.
      </div>
    </div>

    <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
      <div class="direction-meta-box" style="margin-bottom: 0; flex: 1; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div class="meta-box-title">Mentored M.Sc. Research: Classical Hybrid Control (IEEE CCTA 2026)</div>
          <p>
            Distinct from our RL work, I mentored and co-authored with M.Sc. student <strong>India Spott</strong> (first author) on a <strong>classical (non-RL)</strong> two-level hybrid hysteresis controller for a 6-DoF Elfin e03 manipulator with an OnRobot RG2-FT force/torque gripper. Rather than training learned policies, this project applies discrete hysteresis across free-space motion (<code>MOVE</code>) and quantized gripper force modes (<code>TIGHTEN</code>, <code>HOLD</code>, <code>LOOSEN</code>) to prevent contact-force oscillations under setpoint changes, stiffness variations, and sensor drift.
          </p>
        </div>
        <div class="app-tag-list" style="margin-top: 0.7rem;">
          <span class="app-tag">Classical Hybrid Control (Non-RL)</span>
          <span class="app-tag">Hysteresis Contact Detection</span>
          <span class="app-tag">M.Sc. Mentoring</span>
        </div>
      </div>

      <div class="direction-meta-box" style="margin-bottom: 0;">
        <div class="meta-box-title">Related Validation Links</div>
        <div class="paper-chip-list">
          <a href="{{ '/projects/l_multihyrl_3d_avoidance/#3-physical-flight-validation-on-a-modalai-sentinel-quadrotor' | relative_url }}" class="paper-chip">
            <span>Collaborative Quadrotor Validation (L-MultiHyRL)</span>
          </a>
          <a href="{{ '/publications/#spott2026experimental' | relative_url }}" class="paper-chip chip-secondary">
            <span>6-DoF Classical Hysteresis Control (IEEE CCTA '26)</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- ===================================================================== -->
<!-- FEATURED RESEARCH ARTICLES SHOWCASE                                   -->
<!-- ===================================================================== -->
<div class="section-header">
  <span class="section-kicker">Visual Explanations</span>
  <h2>Featured Research Articles</h2>
  <p class="section-desc">
    Concise walkthroughs of our core papers with diagrams, animations, and interactive simulations.
  </p>
</div>

<div class="articles-grid">
  <a href="{{ '/projects/intrinsic_stability_rl/' | relative_url }}" class="article-showcase-card">
    <div>
      <div class="article-thumb-wrap">
        <video
          src="{{ '/assets/video/IntrinsicRLStabilityLight.mp4' | relative_url }}"
          autoplay
          loop
          muted
          playsinline
        ></video>
      </div>
      <div class="article-tag-row">
        <span class="article-tag">RL Foundations</span>
        <span class="article-venue">RLC 2026</span>
      </div>
      <h3>Intrinsic Practical Stability in Discrete-Time Reinforcement Learning</h3>
      <p>
        Proving under detectability and regularity assumptions that unmodified discounted RL policies intrinsically guarantee closed-loop practical asymptotic stability.
      </p>
    </div>
    <span class="article-read-link">Read Article →</span>
  </a>

  <a href="{{ '/projects/l_multihyrl_3d_avoidance/' | relative_url }}" class="article-showcase-card">
    <div>
      <div class="article-thumb-wrap">
        <video
          src="{{ '/assets/video/LMultiHyRLHysteresisLogicLight.mp4' | relative_url }}"
          autoplay
          loop
          muted
          playsinline
        ></video>
      </div>
      <div class="article-tag-row">
        <span class="article-tag">Hysteresis RL</span>
        <span class="article-venue">ACC '22 • RLC '24 • In Prep.</span>
      </div>
      <h3>Hysteresis-Based Reinforcement Learning for Chatter-Free Control (HyRL, MultiHyRL &amp; L-MultiHyRL)</h3>
      <p>
        How overlapping spatial hysteresis partitions eliminate topological decision-boundary chattering in 2D/3D obstacle avoidance and $\mathrm{SO}(3)$ attitude tracking under bounded observation perturbations.
      </p>
    </div>
    <span class="article-read-link">Read Article →</span>
  </a>

  <a href="{{ '/projects/timer_based_hybrid_supervisor/' | relative_url }}" class="article-showcase-card">
    <div>
      <div class="article-thumb-wrap">
        <video
          src="{{ '/assets/video/TimerHybridSupervisorLight.mp4' | relative_url }}"
          autoplay
          loop
          muted
          playsinline
        ></video>
      </div>
      <div class="article-tag-row">
        <span class="article-tag">Hybrid Supervision</span>
        <span class="article-venue">RLC 2025</span>
      </div>
      <h3>Timer-Based Hybrid Supervisor for Robust Policy Switching</h3>
      <p>
        Preventing switching chattering across multi-policy value boundaries using short-horizon state predictions and an adaptive dwell-time timer with non-Zeno and R-GAS guarantees.
      </p>
    </div>
    <span class="article-read-link">Read Article →</span>
  </a>
</div>
