---
layout: about
title: about
permalink: /
subtitle: "Ph.D. Candidate in Control & Reinforcement Learning"

hero_bio: |
  I am a Ph.D. candidate in Electrical and Computer Engineering at the **UC Santa Cruz Hybrid Systems Lab**, advised by **Prof. Ricardo G. Sanfelice** (expected Summer 2027). My research combines **reinforcement learning** and **hybrid dynamical systems** to establish formal **stability and robustness guarantees** for learned controllers, addressing when standard RL stabilizes physical systems and how to prevent rapid switching (chattering) under sensor noise.

  My dissertation focuses on two core questions: (1) when unmodified discounted RL policies stabilize a target set without changing the training objective (**RLC 2026**; sampled-data continuous-time extension in prep.), and (2) how hysteresis switching and predictive dwell-time supervision eliminate decision-boundary chattering around obstacles, orientations, and competing policies (**IEEE ACC 2022**, **RLC 2024**, **RLC 2025**; **IEEE TAC** & **IEEE T-RL** in prep.). I validate these methods in simulation (Python, JAX, PyTorch, MuJoCo), on a benchtop Quanser Qube-Servo 3 pendulum, and in collaborative indoor motion-capture quadrotor flights with **AFRL** partners, alongside mentoring M.Sc. research on classical hybrid force/position control (**IEEE CCTA 2026**).

  *Academic service:* Holistic (Senior) Reviewer for **RLC** (2026) and reviewer for **ACM HSCC** (2025, 2026), **RLC** (2025), and **NAHS** (2023).

status_banner: "Seeking Summer 2027 Research Scientist roles in Control & RL."

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false
  more_info: >
    <div>ECE Department • UC Santa Cruz</div>
    <div>Santa Cruz, CA</div>
    <div>UCSC Chancellor's Fellow (2022)</div>

selected_papers: true
social: true

announcements:
  enabled: true
  scrollable: true
  limit: 7

latest_posts:
  enabled: false
  scrollable: true
  limit: 3
---

<div id="research-directions" class="section-header" style="margin-top: 0.5rem;">
  <span class="section-kicker">Research Overview</span>
  <h2>Core Research Directions</h2>
  <p class="section-desc">
    My work addresses two complementary parts of RL-based control: certifying when standard discounted policies already stabilize a system (Direction I), and adding hybrid switching logic when geometry or competing policies prevent continuous stabilization (Direction II).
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
          Many continuous control tasks, including legged locomotion and trajectory tracking, are set-stabilization problems: the controller must steer the system to a desired target set and keep it there. Existing approaches often add Lyapunov constraints or external safety filters during training, which modifies the RL objective and can restrict exploration.
        </p>
      </div>

      <div class="direction-meta-box" style="margin-bottom: 0; flex: 1;">
        <div class="meta-box-title">2. Main Theoretical Result (RLC 2026)</div>
        <p>
          We prove that, for deterministic continuous control tasks under standard regularity, reward alignment, and controllability assumptions (whenever a continuous stabilizing policy exists), <span class="key-highlight">unmodified discounted RL policies intrinsically guarantee closed-loop uniform practical asymptotic stability (UPAS)</span>. Adapting discrete-time input-to-state stability (ISS) analysis, we model both discounting ($\gamma \lt 1$) and neural network approximation error ($\delta \gt 0$) as bounded disturbances. Trajectories converge to a bounded region around the target set whose size vanishes as $\delta \to 0$ first and, subsequently, $\gamma \to 1$. Ongoing work extends this result to sampled-data continuous-time plants with model mismatch (<em>in prep., target: IEEE CDC/L-CSS</em>).
        </p>
      </div>
    </div>

    <!-- Visual 1: Conceptual Animation (IntrinsicRLStabilityLight.mp4) -->
    <div class="direction-canvas-wrap" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div class="canvas-header">
        <span class="canvas-title">1. Conceptual Animation: Locomotion Limit Cycle</span>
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
        <strong>Conceptual Illustration on a Periodic Gait:</strong> Each joint of a galloping quadruped tracks a target limit cycle (dashed loops). <strong>Phase 1:</strong> Reducing approximation error $\delta$ during training shrinks the steady-state band toward the exact discounted bound. <strong>Phase 2:</strong> Increasing the discount factor $\gamma$ toward $1$ contracts the band toward the exact target gait.
      </div>
    </div>
  </div>

  <!-- ROW 2: THEORETICAL & NUMERICAL BOUNDS (LEFT) + SIGNIFICANCE & INTERACTIVE ARTICLE (RIGHT) -->
  <div class="direction-body-grid equal-cols" style="margin-top: 1.25rem; padding-top: 1.25rem; border-top: 1px dashed var(--global-divider-color); align-items: stretch;">
    <!-- Visual 2: Theoretical Neighborhoods & Numerical Bounds -->
    <div class="direction-canvas-wrap" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div class="canvas-header">
        <span class="canvas-title">2. Steady-State Stability Bounds ($\gamma, \delta$)</span>
        <span class="canvas-live-dot">● Theorems 3.9 &amp; 4.5</span>
      </div>
      <div style="padding: 10px 12px; background: #ffffff; flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; gap: 8px;">
        <div style="display: flex; justify-content: center;">
          <img
            src="{{ '/assets/img/intrinsic_rl/PracticalStability_DiscountingApproximation.png' | relative_url }}"
            alt="Practical stability neighborhoods around target set A with radii nu(gamma) and nu_tilde(gamma, delta)"
            class="img-fluid rounded"
            style="max-width: 74%; height: auto; display: block;"
          >
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; align-items: center;">
          <img
            src="{{ '/assets/img/intrinsic_rl/ideal_bound.png' | relative_url }}"
            alt="1D numerical steady-state bounds shrinking as discount factor gamma approaches 1"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
          <img
            src="{{ '/assets/img/intrinsic_rl/approx_bound.png' | relative_url }}"
            alt="1D numerical steady-state bounds tightening as neural network approximation error delta decreases"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
        </div>
      </div>
      <div class="canvas-caption">
        <strong>Analytical &amp; 1D Numerical Bounds:</strong> <strong>Top:</strong> Trajectories converge into a neighborhood of target set $\mathcal{A}$ bounded by scalar radius $\nu(\gamma)$ (blue) under exact discounted RL, or $\tilde{\nu}(\gamma, \delta)$ (green) with approximation error $\delta$. <strong>Bottom:</strong> On a 1D control benchmark, the bound shrinks as $\gamma$ increases (left) and as $\delta$ decreases (right).
      </div>
    </div>

    <!-- Significance & Interactive Article Links -->
    <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
      <div class="direction-meta-box" style="margin-bottom: 0; flex: 1; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div class="meta-box-title">3. Significance &amp; Relation to Hybrid RL</div>
          <p>
            While training-time constraints remain useful for safe exploration, this result shows that <strong>modifying the RL objective is not required to guarantee deployed practical stability</strong> when a continuous optimal policy exists, and explains steady-state offsets as a direct consequence of discounting ($\gamma \lt 1$). When geometry prevents continuous stabilization, we pair RL with hybrid switching in Direction II.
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
          Explore the proof intuition and an <strong>interactive steady-state simulator</strong> where you can vary the discount factor $\gamma$, network approximation error $\delta$, and initial state $x_0$ live in your browser:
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
          <div class="meta-box-title">1. The Problem: Ambiguous Choices &amp; Chattering</div>
          <p>
            Whenever a robot must choose between two topologically distinct maneuvers, such as passing left or right around an obstacle in $\mathrm{SE}(2)$ or $\mathrm{SE}(3)$, swinging a pendulum clockwise or counterclockwise on $S^1$, or rotating $180^\circ$ on $\mathrm{SO}(3)$, no continuous memoryless feedback policy can stabilize the system from every initial state. Any continuous RL policy forms a decision boundary where nearby trajectories split apart. Under small measurement noise or adversarial observation shifts, the controller flips rapidly across this boundary (<strong>chattering</strong>), stalls, or collides.
          </p>
        </div>

        <div class="direction-meta-box">
          <div class="meta-box-title">2. Why Larger Networks Do Not Fix It</div>
          <p>
            Because this boundary comes from the geometry of the state space rather than network capacity, larger neural networks or continuous recurrent states cannot eliminate it. In our perturbed 3D obstacle-avoidance benchmarks, standard continuous RL (PPO) success drops to <strong>60.4%–68.6%</strong> under bounded observation shifts.
          </p>
        </div>
      </div>

      <div class="direction-meta-box" style="margin-bottom: 0;">
        <div class="meta-box-title">3. Hybrid Control Solutions (Visualized Below)</div>
        <p>
          We embed learned policies inside a closed-loop hybrid dynamical system using two mechanisms: <span class="key-highlight">overlapping spatial hysteresis partitions</span> (<strong>HyRL, MultiHyRL, and L-MultiHyRL</strong>, with formal global and perturbation-robust stability proofs established in our IEEE TAC manuscript in prep.) keep the agent committed to its active maneuver until it clears the boundary, while <span class="key-highlight">predictive dwell-time timers</span> (<strong>Timer-Based Hybrid Supervisor</strong>, <strong>RLC 2025</strong>) prevent infinitely rapid switching and guarantee robust global stability when switching boundaries between multiple policies are complex or unknown in advance.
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
        <strong>Why Memoryless RL Policies Chatter Around Obstacles:</strong> As the vehicle steers toward the upper route (Phase 1), an adversarial perturbation shifts the perceived obstacle upward. Blocked above, the policy reverses to the lower route (Phase 2), where a downward shift blocks it again, triggering repeated route reversals (Phase 3) and collision.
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
        <strong>Hysteresis-Based RL (Local Observations):</strong> Upper (blue) and Lower (green) partitions overlap around the centerline so both bypass routes remain valid (Phase 1). When perturbations shift the perceived obstacle (Phases 2–3), the discrete hysteresis state keeps the agent inside its active partition and commits with <strong>0 route reversals</strong>.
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
        <strong>Conceptual Illustration of Predictive Dwell-Time Supervision:</strong> When value boundaries between competing policies are unknown a priori, the supervisor simulates a short rollout (Phase 1) to forecast when an alternative policy's value $V_1$ clearly outperforms the active policy's value $V_2$, setting an adaptive minimum hold time (illustrated here as $\delta_d = 5$ time units) to prevent chattering under bounded noise.
      </div>
    </div>
  </div>

  <!-- ROW 3: CONCISE ARTICLES & RESULTS SUMMARY -->
  <div class="direction-meta-box" style="margin-top: 1.25rem; margin-bottom: 0;">
    <div class="meta-box-title">Technical Articles &amp; Simulation Outcomes</div>
    <p style="margin-bottom: 0.75rem;">
      Across simulation benchmarks, the <strong>Timer-Based Hybrid Supervisor</strong> (<strong>RLC 2025</strong>) proves robust stability with bounded switching rates and converges across all tested 1D and 2D noisy multi-target starts where greedy and fixed-timer switching stall. Our hysteresis line progresses from 2D single- and multi-obstacle benchmarks (<strong>ACC 2022</strong>, <strong>RLC 2024</strong>) to <strong>100% collision-free convergence across 467 perturbed 3D obstacle-avoidance runs</strong> (vs. 60.4%–68.6% for PPO; <em>in prep., target: IEEE T-RL</em>). Physical benchtop and collaborative flight validations are summarized below.
    </p>
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem;">
      <div class="paper-chip-list">
        <a href="{{ '/projects/l_multihyrl_3d_avoidance/' | relative_url }}" class="paper-chip">
          <span>Article: Hysteresis-Based RL (HyRL, MultiHyRL &amp; L-MultiHyRL)</span>
        </a>
        <a href="{{ '/projects/timer_based_hybrid_supervisor/' | relative_url }}" class="paper-chip">
          <span>Article: Timer-Based Hybrid Supervisor (RLC '25)</span>
        </a>
      </div>
      <div class="app-tag-list">
        <span class="app-tag">Hybrid Dynamical Systems</span>
        <span class="app-tag">Topological Obstructions</span>
        <span class="app-tag">Multi-Policy Switching</span>
      </div>
    </div>
  </div>
</div>

<!-- ===================================================================== -->
<!-- SECTION III: EXPERIMENTAL VALIDATION & APPLIED HYBRID CONTROL         -->
<!-- ===================================================================== -->
<div id="hardware-validation" class="direction-card">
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
        <p style="margin-bottom: 0.5rem;">
          To test our $S^1$ topological-obstruction theory on hardware without deadband compensation, we trained HyRL and baseline SAC policies in a calibrated <strong>MuJoCo</strong> model (100 Hz) and ran <strong>360 physical trials at 500 Hz</strong> covering motor stiction (180), bounded angle perturbations (160), and closed-loop switching (20):
        </p>
        <ul style="margin-bottom: 0.6rem; padding-left: 1.2rem; font-size: 0.92rem;">
          <li><strong>HyRL:</strong> stabilized all <strong>242/242 of its trials</strong> without chattering (120/120 stiction, 112/112 perturbation, 10/10 switching).</li>
          <li><strong>Baseline SAC:</strong> 56/60 stiction trials (stalled in 4/20 critical-zone starts) and 32/48 perturbation trials (failed at shifts $\ge 0.20\text{ rad}$).</li>
          <li><strong>Zero-hysteresis switcher:</strong> chattered on 10/10 switching trials.</li>
        </ul>
        <div class="paper-chip-list">
          <a href="{{ '/publications/#dePriester2026HyRLTheory' | relative_url }}" class="paper-chip chip-secondary">
            <span>View HyRL Theory Manuscript Entry (In Prep.)</span>
          </a>
        </div>
      </div>

      <div class="direction-canvas-wrap" style="display: flex; flex-direction: column; justify-content: space-between; flex: 1;">
        <div class="canvas-header">
          <span class="canvas-title">Benchtop Qube-Servo 3 Setup &amp; Stiction Validation</span>
          <span class="canvas-live-dot">● In Prep. (IEEE TAC)</span>
        </div>
        <div style="padding: 10px 12px; background: #ffffff; flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; gap: 8px;">
          <img
            src="{{ '/assets/img/qube3/qube3_setup_and_obstruction.png' | relative_url }}"
            alt="Quanser Qube-Servo 3 benchtop rotary inverted pendulum setup and unit-circle topological obstruction"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
          <img
            src="{{ '/assets/img/qube3/qube3_hw_validation.png' | relative_url }}"
            alt="Quanser Qube-Servo 3 arrival time and stiction stalls across 180 physical trials"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
        </div>
        <div class="canvas-caption">
          <strong>Top:</strong> Quanser Qube-Servo 3 rotary inverted pendulum whose pendulum orientation evolves on $S^1$. <strong>Bottom:</strong> Across 180 stiction trials, SAC stalls inside the motor deadband near the critical swing-up boundary, whereas HyRL achieves 120/120 swing-up and balance with 0 mode switches.
        </div>
      </div>
    </div>

    <!-- Collaborative AFRL Quadrotor Flights -->
    <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
      <div class="direction-meta-box" style="margin-bottom: 0;">
        <div class="meta-box-title">2. Collaborative 3D Quadrotor Flights (ModalAI Sentinel; In Prep., Target: IEEE T-RL)</div>
        <p style="margin-bottom: 0.5rem;">
          In collaborative indoor motion-capture flights with <strong>AFRL</strong> partners (co-authors J. Lullo, K. Volle, and P. Ganesh), we evaluated simulation-trained <strong>L-MultiHyRL</strong> controllers on a physical <strong>ModalAI Sentinel quadrotor</strong> using 120 Hz mocap position feedback, a forward-propagated virtual reference attitude, 25 Hz policy evaluation, and virtual obstacles with synthetically injected perturbations:
        </p>
        <ul style="margin-bottom: 0.6rem; padding-left: 1.2rem; font-size: 0.92rem;">
          <li><strong>Obstacle avoidance (0.20–0.25 m virtual shifts):</strong> <strong>18/18</strong> collision-free flights for L-MultiHyRL vs. 11/18 for PPO.</li>
          <li><strong>3D attitude tracking ($\mathrm{SO}(3)$ disturbances):</strong> <strong>5/5</strong> chatter-free runs for L-MultiHyRL vs. 2/5 for PPO.</li>
        </ul>
        <div class="paper-chip-list">
          <a href="{{ '/projects/l_multihyrl_3d_avoidance/#3-collaborative-flight-validation-on-a-modalai-sentinel-quadrotor' | relative_url }}" class="paper-chip">
            <span>Read Quadrotor Validation Details (L-MultiHyRL)</span>
          </a>
        </div>
      </div>

      <div class="direction-canvas-wrap" style="display: flex; flex-direction: column; justify-content: space-between; flex: 1;">
        <div class="canvas-header">
          <span class="canvas-title">Collaborative AFRL Mocap Quadrotor Flights</span>
          <span class="canvas-live-dot">● In Prep. (IEEE T-RL)</span>
        </div>
        <div style="padding: 10px 12px; background: #ffffff; flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; gap: 10px;">
          <img
            src="{{ '/assets/img/lmultihyrl/fig14_hw_multi_2x3.png' | relative_url }}"
            alt="Collaborative ModalAI Sentinel quadrotor multi-obstacle motion-capture flight trajectories"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
          <img
            src="{{ '/assets/img/lmultihyrl/fig12_hw_attitude_strip.png' | relative_url }}"
            alt="Collaborative ModalAI Sentinel quadrotor SO(3) attitude tracking comparing PPO and L-MultiHyRL"
            class="img-fluid rounded"
            style="width: 100%; height: auto; display: block;"
          >
        </div>
        <div class="canvas-caption">
          <strong>Collaborative AFRL Mocap Validation (Virtual Obstacles):</strong> <strong>Top:</strong> Perturbed multi-obstacle flights (0.25 m virtual shifts) where PPO chatters and collides in 3/9 runs while L-MultiHyRL succeeds in 9/9. <strong>Bottom:</strong> $\mathrm{SO}(3)$ reference-attitude tracking under large disturbances, eliminating PPO trapping in 3/5 runs.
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
              alt="OnRobot RG2-FT gripper and 6-DoF Elfin e03 robotic manipulator hardware setup"
              class="img-fluid rounded"
              style="width: 100%; height: 100%; object-fit: contain; display: block;"
            >
          </div>
          <div class="col-6" style="display: flex; flex-direction: column; justify-content: space-between; gap: 6px; padding-left: 4px; padding-right: 0;">
            <img
              src="{{ '/assets/img/ccta26/1_No_Hysteresis_IEEE.jpg' | relative_url }}"
              alt="Baseline contact force chattering without hysteresis"
              class="img-fluid rounded"
              style="width: 100%; height: auto; display: block;"
            >
            <img
              src="{{ '/assets/img/ccta26/2_Ball_3N_to_1N_Hysteresis_V2.jpg' | relative_url }}"
              alt="Chatter-free hysteresis contact force regulation from 3 N to 1 N"
              class="img-fluid rounded"
              style="width: 100%; height: auto; display: block;"
            >
          </div>
        </div>
      </div>
      <div class="canvas-caption">
        <strong>Classical Hybrid Contact Control on a 6-DoF Manipulator:</strong> <strong>Left:</strong> Elfin e03 arm and OnRobot RG2-FT gripper. <strong>Right (Top):</strong> Discontinuous baseline switching causes rapid force oscillations. <strong>Right (Bottom):</strong> Hysteresis regulation between $3\text{ N}$ and $1\text{ N}$ without chattering.
      </div>
    </div>

    <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
      <div class="direction-meta-box" style="margin-bottom: 0; flex: 1; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div class="meta-box-title">Mentored M.Sc. Research: Classical Hybrid Control (IEEE CCTA 2026)</div>
          <p>
            Outside my RL dissertation, I mentored and co-authored with M.Sc. student <strong>India Spott</strong> (first author) on a classical (non-RL) two-level hybrid hysteresis controller for a 6-DoF Elfin e03 manipulator with an OnRobot RG2-FT force/torque gripper. The controller applies discrete hysteresis across free-space motion (<code>MOVE</code>) and quantized gripper force modes (<code>TIGHTEN</code>, <code>HOLD</code>, <code>LOOSEN</code>) to prevent contact-force oscillations under setpoint changes, object stiffness variations, and sensor drift.
          </p>
        </div>
        <div style="margin-top: 0.85rem; display: flex; flex-direction: column; gap: 0.7rem;">
          <div class="app-tag-list">
            <span class="app-tag">Classical Hybrid Control</span>
            <span class="app-tag">Hysteresis Contact Detection</span>
            <span class="app-tag">M.Sc. Mentoring</span>
          </div>
          <div class="paper-chip-list">
            <a href="{{ '/publications/#spott2026experimental' | relative_url }}" class="paper-chip chip-secondary">
              <span>View IEEE CCTA 2026 Publication Entry</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
