---
layout: page
title: "Intrinsic Practical Stability in Discrete-Time RL"
description: "Proving That Unmodified Discounted Reinforcement Learning Guarantees Closed-Loop Practical Asymptotic Stability"
img: assets/img/publication_preview/PracticalStability_DiscountingApproximation.png
video: /assets/video/IntrinsicRLStabilityLight.mp4
importance: 1
category: work
related_publications: true
---

<div class="callout-box callout-emerald">
  <h4>Reinforcement Learning Conference (RLC 2026)</h4>
  <p>
    This article summarizes our paper, <strong>"Intrinsic Closed-Loop Practical Asymptotic Stability in Discrete-Time Reinforcement Learning"</strong> by <em>Jan de Priester and Ricardo G. Sanfelice</em>, published in the <strong>Reinforcement Learning Journal (RLC 2026)</strong>. For the complete mathematical definitions and formal proofs, see the full paper:
    <a href="{{ '/assets/pdf/intrinsic_practical_stability_RL.pdf' | relative_url }}" target="_blank" style="font-weight: 700; margin-left: 6px;">[Read Paper PDF →]</a>
  </p>
</div>

Deep reinforcement learning (RL) performs well on complex continuous control tasks such as legged locomotion, autonomous drone racing, and manipulation. Many of these tasks are set-stabilization problems: rather than driving a system to a single equilibrium point, the controller must steer the state $x_k$ from any initial condition $x_0$ toward a desired target set $\mathcal{A}$ (such as a repeating walking gait or a spatial path) and keep it there.

To certify closed-loop stability before deployment, many existing methods modify the RL algorithm during training, for example by jointly training neural Lyapunov functions, imposing Lyapunov decrease constraints on policy updates, or wrapping policies in external safety filters. While these methods are valuable for training-time safety during exploration, they alter the core RL objective, which can restrict exploration and complicate training.

In this work, we show a complementary result:
> **Modifying the core RL objective is often unnecessary to guarantee the closed-loop stability of a deployed policy.** For deterministic discrete-time continuous control tasks under mild regularity conditions, near-optimal policies trained on the unmodified discounted RL objective intrinsically guarantee **Uniform Practical Asymptotic Stability (UPAS)**.

---

### 1. Why Discounted RL Produces Practical Stability

In control theory, **asymptotic stability** requires trajectories starting from $x_0$ to converge exactly to the target set $\mathcal{A}$ (left below). **Practical asymptotic stability** relaxes this slightly: trajectories converge into and remain inside a small bounded neighborhood of radius $\rho \gt 0$ around $\mathcal{A}$ (right below).

<div class="row justify-content-sm-center align-items-center mt-4 mb-2">
  <div class="col-sm-6">
    {% include figure.liquid loading="eager" path="assets/img/intrinsic_rl/Asymp_Stab.png" title="Asymptotic Stability" alt="Diagram showing a closed-loop trajectory starting at x_0 converging strictly to target set A" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm-6">
    {% include figure.liquid loading="eager" path="assets/img/intrinsic_rl/pract_asympt_stab.png" title="Practical Asymptotic Stability" alt="Diagram showing a closed-loop trajectory converging into a bounded blue neighborhood of radius rho around target set A" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  <strong>Left (Asymptotic Stability):</strong> Trajectories from $x_0$ converge strictly to the target set $\mathcal{A}$. <strong>Right (Practical Asymptotic Stability):</strong> Trajectories converge into and stay inside a bounded neighborhood of radius $\rho$ (blue region) around $\mathcal{A}$.
</div>

Standard RL policies settle into a small steady-state offset near the target for two structural reasons:

1. **Discounting creates a finite effective horizon ($\gamma \in (0, 1)$):** Standard RL maximizes a discounted sum of rewards weighted by $\gamma^k$ at step $k$. Because $\gamma^k$ decays exponentially with $k$, distant rewards carry less weight than immediate control costs. Once the state gets close enough to $\mathcal{A}$, the immediate effort needed to shrink the remaining error outweighs the discounted future benefit. Steady-state error in discounted RL is therefore a direct consequence of the discounted objective rather than an algorithmic flaw.
2. **Neural network approximation introduces small suboptimality ($\delta \gt 0$):** Practical deep RL optimizes over finite-capacity neural networks rather than all continuous functions. A near-optimal network policy with suboptimality $\delta \gt 0$ slightly widens the steady-state band around the target.

<div class="row justify-content-sm-center mt-3 mb-3">
  <div class="col-sm-8">
    {% include figure.liquid loading="eager" path="assets/img/intrinsic_rl/discounting2.png" title="Effect of Discounting on Future Rewards" alt="Bar chart comparing undiscounted reward weights (gamma = 1) against exponentially decaying discounted weights (gamma = 0.8)" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  <strong>Discounting Shortens the Effective Horizon:</strong> Compared to an undiscounted return ($\gamma = 1$, blue), a discount factor such as $\gamma = 0.8$ (red) exponentially diminishes the weight on future step rewards $\gamma^k R(x_k, u_k)$ as time step $k$ increases.
</div>

<div class="interactive-lab-card">
  <div class="direction-canvas-wrap">
    <div class="canvas-header">
      <span class="canvas-title">Conceptual Animation: Practical Stability Around a Quadruped Locomotion Limit Cycle</span>
      <span class="canvas-live-dot">● Two-Phase Convergence</span>
    </div>
    <video
      src="{{ '/assets/video/IntrinsicRLStabilityLight.mp4' | relative_url }}"
      autoplay
      loop
      muted
      playsinline
      controls
    ></video>
    <div class="canvas-caption">
      <strong>Illustrative Visualization of Theorem 4.5 on a Periodic Gait:</strong> Each joint of a galloping quadruped tracks a target limit cycle (dashed loops). <strong>Phase 1 (fixed $\gamma = 0.90$):</strong> As training reduces approximation error $\delta$, the stability band contracts toward the exact discounted bound. <strong>Phase 2 ($\gamma \to 1$):</strong> Increasing the discount factor toward $1$ shrinks the remaining offset toward the exact target gait. (This animation is a conceptual illustration; the RLC 2026 paper validates the bounds analytically and on 1D numerical benchmarks.)
    </div>
  </div>
</div>

---

### 2. Interactive 1D Numerical Example: How $\gamma$ and $\delta$ Shape Steady-State Error

In Examples 3 and 4 of the paper, we illustrate these bounds on the 1D discrete-time system $x^+ = x + 0.1u$ with compact state and action spaces $\mathcal{X} = \mathcal{U} = [-1, 1]$, target set $\mathcal{A} = \lbrace 0 \rbrace$, and distance indicator $\omega(x) = \lvert x \rvert$ for $x \in [-1, 1]$. The reward function penalizes both distance and control effort:

$$R(x, u) = -\big(x^2 + 0.5\lvert u \rvert\big).$$

Near the origin, the linear control penalty ($0.5\lvert u \rvert$) dominates the quadratic state penalty ($x^2$). Once the state enters the analytical deadzone of radius $\nu(\gamma) = \frac{5(1-\gamma)}{2\gamma}$, the exact optimal policy applies $u = 0$ because a corrective action costs more immediately than its discounted future benefit. To model an imperfectly trained neural network, Example 4 evaluates piecewise-linear ReLU policies whose input weight $w \in [0.6, 1.0]$ scales the perceived state, enlarging the steady-state bound to $\tilde{\nu}(\gamma, \delta) = \min\big(\nu(\gamma)/w, 1\big)$ with uniform value error $\delta = \max_{x \in [-1, 1]} \lvert V^\ast(x) - \hat{V}(x) \rvert$ (where $V^\ast$ and $\hat{V}$ denote the optimal and approximate value functions).

<details style="margin-bottom: 1rem;">
  <summary style="cursor: pointer; font-weight: 600; color: var(--global-theme-color);">Show exact 1D optimal and piecewise-linear ReLU policy formulas</summary>
  <div style="margin-top: 0.65rem; padding: 0.75rem 1rem; background: var(--global-code-bg-color); border-radius: 8px; font-size: 0.92rem;">
    With time step $\Delta t = 0.1$ and control weight $c = 0.5$, the exact discounted deadzone radius is $\nu(\gamma) = \frac{c(1-\gamma)}{2\gamma \Delta t} = \frac{5(1-\gamma)}{2\gamma}$. The piecewise-linear ReLU policy $\hat{u} : [-1, 1] \to [-1, 1]$ is defined for each $x \in [-1, 1]$ by
    $$\hat{u}(x) = \operatorname{clip}\!\Big(-10\max\big(wx - \nu(\gamma), 0\big) + 10\max\big(-wx - \nu(\gamma), 0\big),\ -1,\ 1\Big).$$
    Setting $w = 1$ recovers the exact optimal policy ($\delta = 0$), while $w \in (0, 1)$ widens the deadzone to $\tilde{\nu}(\gamma, \delta) = \min\big(\nu(\gamma)/w, 1\big)$.
  </div>
</details>

Use the interactive simulator below (adapted from the paper's code and generalized across $\gamma$) to adjust the discount factor $\gamma$, network weight $w$ (inducing $\delta$), and initial distance $\lvert x_0 \rvert$:

<div class="interactive-lab-card" id="upas-interactive-lab">
  <div class="direction-canvas-wrap">
    <div class="canvas-header">
      <span class="canvas-title">Interactive Simulator: Examples 3 &amp; 4 (1D Closed-Loop RL Dynamics)</span>
      <span class="canvas-live-dot">● Interactive Browser Model</span>
    </div>

    <!-- Top Live Telemetry Readouts -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 0.65rem; margin-bottom: 0.9rem; padding: 0.65rem 0.85rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; font-size: 0.82rem;">
      <div>
        <div style="color: #64748b; font-weight: 600; font-size: 0.72rem; text-transform: uppercase;">Discount Factor (γ)</div>
        <div id="upas-readout-gamma" style="font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 0.98rem; color: #0f172a;">0.900</div>
      </div>
      <div>
        <div style="color: #64748b; font-weight: 600; font-size: 0.72rem; text-transform: uppercase;">Exact Bound ν(γ)</div>
        <div id="upas-readout-nu" style="font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 0.98rem; color: #1d4ed8;">0.278</div>
      </div>
      <div>
        <div style="color: #64748b; font-weight: 600; font-size: 0.72rem; text-transform: uppercase;">Value Approx. Error (δ)</div>
        <div id="upas-readout-delta" style="font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 0.98rem; color: #d97706;">0.045</div>
      </div>
      <div>
        <div style="color: #64748b; font-weight: 600; font-size: 0.72rem; text-transform: uppercase;">Approx. Bound ν̃(γ, δ)</div>
        <div id="upas-readout-nutilde" style="font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 0.98rem; color: #059669;">0.347</div>
      </div>
    </div>

    <!-- Dual Side-by-Side Interactive Canvases (Figure 1 & Figure 2) -->
    <div class="row g-3">
      <div class="col-md-6">
        <div style="font-size: 0.78rem; font-weight: 700; color: #334155; text-align: center; margin-bottom: 0.3rem;">
          Example 3: Effect of Discount Factor γ (Exact Policy)
        </div>
        <canvas id="upas-canvas-gamma" width="540" height="340" style="width: 100%; height: auto; border-radius: 8px; border: 1px solid #cbd5e1; background: #ffffff;"></canvas>
      </div>
      <div class="col-md-6">
        <div style="font-size: 0.78rem; font-weight: 700; color: #334155; text-align: center; margin-bottom: 0.3rem;">
          Example 4: Effect of Network Error δ (at Selected γ)
        </div>
        <canvas id="upas-canvas-delta" width="540" height="340" style="width: 100%; height: auto; border-radius: 8px; border: 1px solid #cbd5e1; background: #ffffff;"></canvas>
      </div>
    </div>

    <!-- Interactive Sliders & Paper Presets -->
    <div style="margin-top: 0.95rem; padding-top: 0.85rem; border-top: 1px solid #e2e8f0; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem;">
      <!-- Control 1: Discount Factor Gamma -->
      <div style="background: #f8fafc; padding: 0.75rem 0.9rem; border-radius: 10px; border: 1px solid #e2e8f0;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
          <label for="upas-slider-gamma" style="font-size: 0.8rem; font-weight: 700; color: #1e293b; margin: 0;">1. Discount Factor γ</label>
          <span id="upas-lbl-gamma" style="font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; font-weight: 700; color: #1d4ed8;">γ = 0.90</span>
        </div>
        <input id="upas-slider-gamma" type="range" min="0.82" max="0.99" step="0.005" value="0.90" style="width: 100%; accent-color: #1d4ed8; cursor: pointer;">
        <div style="display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.45rem;">
          <button type="button" class="canvas-btn upas-g-preset" data-g="0.85">γ = 0.85</button>
          <button type="button" class="canvas-btn upas-g-preset active" data-g="0.90">γ = 0.90</button>
          <button type="button" class="canvas-btn upas-g-preset" data-g="0.96">γ = 0.96</button>
          <button type="button" class="canvas-btn upas-g-preset" data-g="0.99">γ = 0.99</button>
        </div>
      </div>

      <!-- Control 2: Network Approximation Error Delta (via ReLU Weight w) -->
      <div style="background: #f8fafc; padding: 0.75rem 0.9rem; border-radius: 10px; border: 1px solid #e2e8f0;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
          <label for="upas-slider-w" style="font-size: 0.8rem; font-weight: 700; color: #1e293b; margin: 0;">2. Network Accuracy (w, δ)</label>
          <span id="upas-lbl-w" style="font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; font-weight: 700; color: #d97706;">δ = 0.045 (w = 0.80)</span>
        </div>
        <input id="upas-slider-w" type="range" min="0.60" max="1.00" step="0.01" value="0.80" style="width: 100%; accent-color: #d97706; cursor: pointer;">
        <div style="display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.45rem;">
          <button type="button" class="canvas-btn upas-w-preset" data-w="0.60">w = 0.60</button>
          <button type="button" class="canvas-btn upas-w-preset active" data-w="0.80">w = 0.80</button>
          <button type="button" class="canvas-btn upas-w-preset" data-w="0.90">w = 0.90</button>
          <button type="button" class="canvas-btn upas-w-preset" data-w="1.00">w = 1.00 (δ = 0)</button>
        </div>
      </div>

      <!-- Control 3: Initial State x0 & Reference Toggle -->
      <div style="background: #f8fafc; padding: 0.75rem 0.9rem; border-radius: 10px; border: 1px solid #e2e8f0; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
            <label for="upas-slider-x0" style="font-size: 0.8rem; font-weight: 700; color: #1e293b; margin: 0;">3. Initial Distance |x₀|</label>
            <span id="upas-lbl-x0" style="font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; font-weight: 700; color: #059669;">|x₀| = 1.00</span>
          </div>
          <input id="upas-slider-x0" type="range" min="0.20" max="1.00" step="0.05" value="1.00" style="width: 100%; accent-color: #059669; cursor: pointer;">
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.45rem;">
          <label style="font-size: 0.76rem; color: #475569; display: flex; align-items: center; gap: 0.35rem; cursor: pointer; margin: 0;">
            <input id="upas-chk-refs" type="checkbox" checked style="accent-color: #1d4ed8;">
            Show Paper Reference Curves
          </label>
          <button type="button" id="upas-btn-reset" class="canvas-btn">Reset Defaults</button>
        </div>
      </div>
    </div>

    <div class="canvas-caption" style="margin-top: 0.75rem;">
      <strong>Left (Example 3, Discount Factor $\gamma$):</strong> Reference curves for $\gamma \in \lbrace 0.85, 0.90, 0.96, 0.99 \rbrace$ and the live trajectory (bold blue) enter the exact steady-state bound $\nu(\gamma) = \frac{5(1-\gamma)}{2\gamma}$ (dashed), which shrinks toward zero as $\gamma$ increases. <strong>Right (Example 4, Approximation Error $\delta$):</strong> At the selected $\gamma$, increasing $w$ toward $1$ reduces $\delta$ toward $0$ and contracts the analytical bound $\tilde{\nu}(\gamma, \delta)$ (red dashed) onto $\nu(\gamma)$ (black dashed).
    </div>
  </div>
</div>

<script>
(function() {
  const C_VAL = 0.5;
  const DT_VAL = 0.1;
  const STEPS = 30;

  function exactBound(gamma) {
    return C_VAL * (1.0 - gamma) / (2.0 * gamma * DT_VAL);
  }

  function exactPolicy(x, gamma) {
    const nu = exactBound(gamma);
    const absX = Math.abs(x);
    if (absX <= nu) return 0.0;
    const signX = x >= 0 ? 1.0 : -1.0;
    return -signX * Math.min((absX - nu) / DT_VAL, 1.0);
  }

  function approxNetPolicy(x, gamma, w) {
    const nu = exactBound(gamma);
    const h1 = Math.max(w * x - nu, 0.0);
    const h2 = Math.max(-w * x - nu, 0.0);
    const u = (-1.0 / DT_VAL) * h1 + (1.0 / DT_VAL) * h2;
    return Math.max(-1.0, Math.min(1.0, u));
  }

  function simulateSystem(policyFn, x0) {
    const traj = [Math.abs(x0)];
    let x = x0;
    for (let k = 0; k < STEPS; k++) {
      let u = policyFn(x);
      u = Math.max(-1.0, Math.min(1.0, u));
      x = Math.max(-1.0, Math.min(1.0, x + u * DT_VAL));
      traj.push(Math.abs(x));
    }
    return traj;
  }

  // Uniform value error delta = max_{x in [0,1]} |V*(x) - V_hat(x)|
  function computeUniformDelta(gamma, w) {
    if (Math.abs(w - 1.0) < 1e-6) return 0.0;
    const N = 200;
    const SIM_HORIZON = 220;
    let maxDiff = 0.0;
    for (let i = 0; i <= N; i++) {
      const xInit = i / N;
      let xEx = xInit, xAp = xInit;
      let vEx = 0.0, vAp = 0.0;
      let cg = 1.0;
      for (let t = 0; t < SIM_HORIZON; t++) {
        const uEx = exactPolicy(xEx, gamma);
        const uAp = approxNetPolicy(xAp, gamma, w);
        vEx += cg * (-(xEx * xEx) - C_VAL * Math.abs(uEx));
        vAp += cg * (-(xAp * xAp) - C_VAL * Math.abs(uAp));
        xEx = Math.max(-1.0, Math.min(1.0, xEx + uEx * DT_VAL));
        xAp = Math.max(-1.0, Math.min(1.0, xAp + uAp * DT_VAL));
        cg *= gamma;
      }
      const tailFactor = cg / (1.0 - gamma);
      vEx += tailFactor * (-(xEx * xEx));
      vAp += tailFactor * (-(xAp * xAp));
      const diff = Math.abs(vEx - vAp);
      if (diff > maxDiff) maxDiff = diff;
    }
    return maxDiff;
  }

  const canvasGamma = document.getElementById('upas-canvas-gamma');
  const canvasDelta = document.getElementById('upas-canvas-delta');
  if (!canvasGamma || !canvasDelta) return;

  const sliderGamma = document.getElementById('upas-slider-gamma');
  const sliderW = document.getElementById('upas-slider-w');
  const sliderX0 = document.getElementById('upas-slider-x0');
  const chkRefs = document.getElementById('upas-chk-refs');
  const btnReset = document.getElementById('upas-btn-reset');

  const lblGamma = document.getElementById('upas-lbl-gamma');
  const lblW = document.getElementById('upas-lbl-w');
  const lblX0 = document.getElementById('upas-lbl-x0');

  const roGamma = document.getElementById('upas-readout-gamma');
  const roNu = document.getElementById('upas-readout-nu');
  const roDelta = document.getElementById('upas-readout-delta');
  const roNuTilde = document.getElementById('upas-readout-nutilde');

  const gPresets = document.querySelectorAll('.upas-g-preset');
  const wPresets = document.querySelectorAll('.upas-w-preset');

  function drawMarker(ctx, type, cx, cy, size, color, lineWidth) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    if (type === 'square') {
      ctx.strokeRect(cx - size, cy - size, size * 2, size * 2);
    } else if (type === 'circle') {
      ctx.arc(cx, cy, size, 0, Math.PI * 2);
      ctx.stroke();
    } else if (type === 'triangle') {
      ctx.moveTo(cx, cy - size * 1.15);
      ctx.lineTo(cx - size * 1.1, cy + size * 0.9);
      ctx.lineTo(cx + size * 1.1, cy + size * 0.9);
      ctx.closePath();
      ctx.stroke();
    } else if (type === 'plus') {
      ctx.moveTo(cx - size * 1.1, cy);
      ctx.lineTo(cx + size * 1.1, cy);
      ctx.moveTo(cx, cy - size * 1.1);
      ctx.lineTo(cx, cy + size * 1.1);
      ctx.stroke();
    }
    ctx.restore();
  }

  function setupAxes(ctx, W, H) {
    const pad = { left: 54, right: 18, top: 18, bottom: 42 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const toX = (k) => pad.left + (k / STEPS) * plotW;
    const toY = (val) => pad.top + ((1.05 - val) / 1.10) * plotH;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    for (let k = 0; k <= 30; k += 5) {
      const x = toX(k);
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, pad.top + plotH);
      ctx.stroke();
    }
    for (let yv = 0.0; yv <= 1.001; yv += 0.2) {
      const y = toY(yv);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + plotW, y);
      ctx.stroke();
    }

    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(pad.left, pad.top, plotW, plotH);

    ctx.fillStyle = '#334155';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let k = 0; k <= 30; k += 5) {
      ctx.fillText(String(k), toX(k), pad.top + plotH + 6);
    }
    ctx.font = 'italic 600 14px Georgia, serif';
    ctx.fillText('k', pad.left + plotW / 2, pad.top + plotH + 23);

    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let yv = 0.0; yv <= 1.001; yv += 0.2) {
      ctx.fillText(yv.toFixed(1), pad.left - 7, toY(yv));
    }

    ctx.save();
    ctx.translate(15, pad.top + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.font = 'italic 600 13.5px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('ω(xₖ) = |xₖ|', 0, 0);
    ctx.restore();

    return { pad, plotW, plotH, toX, toY };
  }

  function plotCurve(ctx, axes, traj, boundY, color, markerType, alpha, isLive) {
    ctx.save();
    ctx.globalAlpha = alpha;

    if (boundY !== null && boundY <= 1.05) {
      ctx.strokeStyle = color;
      ctx.lineWidth = isLive ? 2.0 : 1.4;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(axes.pad.left, axes.toY(boundY));
      ctx.lineTo(axes.pad.left + axes.plotW, axes.toY(boundY));
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = isLive ? 3.0 : 1.9;
    ctx.beginPath();
    for (let k = 0; k <= STEPS; k++) {
      const px = axes.toX(k);
      const py = axes.toY(traj[k]);
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const mSize = isLive ? 4.4 : 3.4;
    for (let k = 0; k <= STEPS; k++) {
      drawMarker(ctx, markerType, axes.toX(k), axes.toY(traj[k]), mSize, color, isLive ? 1.8 : 1.3);
    }
    ctx.restore();
  }

  function drawLegend(ctx, items, xRight, yTop) {
    const rowH = 19;
    const boxW = 152;
    const boxH = items.length * rowH + 10;
    const boxX = xRight - boxW;
    const boxY = yTop;

    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 6);
    ctx.fill();
    ctx.stroke();

    items.forEach((item, idx) => {
      const cy = boxY + 14 + idx * rowH;
      ctx.strokeStyle = item.color;
      ctx.lineWidth = item.bold ? 2.6 : 1.8;
      if (item.dashed) ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(boxX + 9, cy);
      ctx.lineTo(boxX + 33, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      if (item.marker) {
        drawMarker(ctx, item.marker, boxX + 21, cy, 3.5, item.color, 1.5);
      }
      ctx.fillStyle = item.bold ? '#0f172a' : '#334155';
      ctx.font = (item.bold ? '700 ' : '500 ') + '11.5px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.label, boxX + 40, cy);
    });
    ctx.restore();
  }

  function renderAll() {
    const gActive = parseFloat(sliderGamma.value);
    const wActive = parseFloat(sliderW.value);
    const x0Active = parseFloat(sliderX0.value);
    const showRefs = chkRefs.checked;

    const nuActive = exactBound(gActive);
    const deltaActive = computeUniformDelta(gActive, wActive);
    const trajExactActive = simulateSystem((x) => exactPolicy(x, gActive), x0Active);
    const trajApproxActive = simulateSystem((x) => approxNetPolicy(x, gActive, wActive), x0Active);
    // Analytical steady-state bound from Example 4: independent of x0 and always >= nu(gamma)
    const nuTildeActive = Math.min(nuActive / wActive, 1.0);

    lblGamma.textContent = `γ = ${gActive.toFixed(3)}`;
    lblW.textContent = `δ = ${deltaActive.toFixed(3)} (w = ${wActive.toFixed(2)})`;
    lblX0.textContent = `|x₀| = ${x0Active.toFixed(2)}`;

    roGamma.textContent = gActive.toFixed(3);
    roNu.textContent = nuActive.toFixed(3);
    roDelta.textContent = deltaActive.toFixed(3);
    roNuTilde.textContent = nuTildeActive.toFixed(3);

    gPresets.forEach((btn) => {
      btn.classList.toggle('active', Math.abs(parseFloat(btn.dataset.g) - gActive) < 0.003);
    });
    wPresets.forEach((btn) => {
      const bw = parseFloat(btn.dataset.w);
      btn.classList.toggle('active', Math.abs(bw - wActive) < 0.008);
      if (Math.abs(bw - 1.0) < 1e-6) {
        btn.textContent = 'w = 1.00 (δ = 0)';
      } else {
        const bd = computeUniformDelta(gActive, bw);
        btn.textContent = `w = ${bw.toFixed(2)} (δ ≈ ${bd.toFixed(2)})`;
      }
    });

    const ctx1 = canvasGamma.getContext('2d');
    const axes1 = setupAxes(ctx1, canvasGamma.width, canvasGamma.height);

    const refGammas = [
      { g: 0.85, color: '#17becf', marker: 'square' },
      { g: 0.90, color: '#ff7f0e', marker: 'circle' },
      { g: 0.96, color: '#2ca02c', marker: 'triangle' },
      { g: 0.99, color: '#7f7f7f', marker: 'plus' }
    ];

    const legend1 = [];
    if (showRefs) {
      refGammas.forEach((rg) => {
        const isSelected = Math.abs(rg.g - gActive) < 0.003;
        const t = simulateSystem((x) => exactPolicy(x, rg.g), x0Active);
        plotCurve(ctx1, axes1, t, exactBound(rg.g), rg.color, rg.marker, isSelected ? 0.95 : 0.42, isSelected);
        legend1.push({ label: `γ = ${rg.g.toFixed(2)}`, color: rg.color, marker: rg.marker, bold: isSelected });
      });
    }

    plotCurve(ctx1, axes1, trajExactActive, nuActive, '#1d4ed8', 'circle', 1.0, true);
    legend1.unshift({ label: `Live: γ = ${gActive.toFixed(3)}`, color: '#1d4ed8', marker: 'circle', bold: true });
    drawLegend(ctx1, legend1, axes1.pad.left + axes1.plotW - 8, axes1.pad.top + 8);

    const ctx2 = canvasDelta.getContext('2d');
    const axes2 = setupAxes(ctx2, canvasDelta.width, canvasDelta.height);

    if (nuActive <= 1.05) {
      ctx2.save();
      ctx2.strokeStyle = '#0f172a';
      ctx2.lineWidth = 2.0;
      ctx2.setLineDash([6, 4]);
      ctx2.beginPath();
      ctx2.moveTo(axes2.pad.left, axes2.toY(nuActive));
      ctx2.lineTo(axes2.pad.left + axes2.plotW, axes2.toY(nuActive));
      ctx2.stroke();
      ctx2.restore();
    }

    const refWeights = [
      { w: 0.90, color: '#2ca02c', marker: 'triangle' },
      { w: 0.80, color: '#ff7f0e', marker: 'circle' },
      { w: 0.60, color: '#17becf', marker: 'square' }
    ];

    const legend2 = [];
    if (showRefs) {
      refWeights.forEach((rw) => {
        const isSelected = Math.abs(rw.w - wActive) < 0.008;
        const dVal = computeUniformDelta(gActive, rw.w);
        const t = simulateSystem((x) => approxNetPolicy(x, gActive, rw.w), x0Active);
        plotCurve(ctx2, axes2, t, null, rw.color, rw.marker, isSelected ? 0.95 : 0.42, isSelected);
        legend2.push({ label: `δ = ${dVal.toFixed(2)} (w=${rw.w.toFixed(1)})`, color: rw.color, marker: rw.marker, bold: isSelected });
      });
    }

    plotCurve(ctx2, axes2, trajApproxActive, nuTildeActive, '#dc2626', 'circle', 1.0, true);
    legend2.unshift({ label: `Live: δ = ${deltaActive.toFixed(2)}`, color: '#dc2626', marker: 'circle', bold: true });
    legend2.push({ label: `Ideal ν(γ) = ${nuActive.toFixed(2)}`, color: '#0f172a', marker: null, dashed: true, bold: false });
    drawLegend(ctx2, legend2, axes2.pad.left + axes2.plotW - 8, axes2.pad.top + 8);
  }

  sliderGamma.addEventListener('input', renderAll);
  sliderW.addEventListener('input', renderAll);
  sliderX0.addEventListener('input', renderAll);
  chkRefs.addEventListener('change', renderAll);

  gPresets.forEach((btn) => {
    btn.addEventListener('click', () => {
      sliderGamma.value = btn.dataset.g;
      renderAll();
    });
  });

  wPresets.forEach((btn) => {
    btn.addEventListener('click', () => {
      sliderW.value = btn.dataset.w;
      renderAll();
    });
  });

  btnReset.addEventListener('click', () => {
    sliderGamma.value = '0.90';
    sliderW.value = '0.80';
    sliderX0.value = '1.00';
    chkRefs.checked = true;
    renderAll();
  });

  renderAll();
})();
</script>

---

### 3. How the Theoretical Guarantee Works

To prove that unmodified deep RL guarantees closed-loop practical stability, we adapt discrete-time **Input-to-State Stability (ISS)** (a control-theoretic framework that bounds how bounded disturbances shift a stable system away from its target) and extend tools from discounted Model Predictive Control (MPC) to neural network policies:

- **Modeling suboptimality as bounded disturbances:** We treat the gap between the maximum achievable return on $\mathcal{A}$ and the optimal value function as a Lyapunov-like energy candidate. Applying the Bellman equation shows that both horizon truncation from discounting ($\gamma \in (0, 1)$) and neural network suboptimality ($\delta \gt 0$) act as bounded disturbances in the energy decrease inequality.
- **Bridging expected return to worst-case pointwise guarantees:** RL algorithms maximize an expected return averaged over an initial state distribution, whereas closed-loop stability requires a guarantee at every individual state. Restricting policy search to a compact class of continuous feedback laws (such as fixed-architecture feedforward neural networks with continuous activations and bounded weights) with a strictly positive initial state distribution establishes two results:
  1. **Exact RL (Lemma 3.8 and Theorem 3.9):** When the policy class contains a continuous pointwise-optimal feedback law, any policy maximizing the expected return is pointwise optimal at every state, steering trajectories into a discount-dependent neighborhood of radius $\nu(\gamma)$ around $\mathcal{A}$.
  2. **Approximate RL (Lemma 4.4 and Theorem 4.5):** Bounding the expected return suboptimality of a neural network policy by $\delta \gt 0$ implies a uniform worst-case bound on its pointwise value error across the state space, steering trajectories into an expanded neighborhood of radius $\tilde{\nu}(\gamma, \delta)$ around $\mathcal{A}$.

<div class="row justify-content-sm-center mt-4 mb-2">
  <div class="col-sm-8">
    {% include figure.liquid loading="eager" path="assets/img/intrinsic_rl/PracticalStability_DiscountingApproximation.png" title="Theorems 3.9 and 4.5: Practical Stability Neighborhoods" alt="Schematic showing target set A surrounded by exact discounted bound nu(gamma) in blue and approximate neural network bound nu_tilde(gamma, delta) in green" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  <strong>Exact vs. Approximate Practical Stability Bounds (Theorems 3.9 and 4.5):</strong> Under an exact optimal discounted policy, trajectories converge into a neighborhood of radius $\nu(\gamma)$ (blue) around $\mathcal{A}$. Neural network approximation error $\delta \gt 0$ widens the bound to $\tilde{\nu}(\gamma, \delta)$ (green), which contracts back to $\nu(\gamma)$ as $\delta \to 0$ and then toward $\mathcal{A}$ as $\gamma \to 1$.
</div>

The order of these two limits matters: the bound $\tilde{\nu}(\gamma, \delta)$ vanishes as $\delta \to 0$ first (at fixed $\gamma$) and, subsequently, as $\gamma \to 1$. Keeping a fixed nonzero approximation error $\delta \gt 0$ while pushing $\gamma \to 1$ does not guarantee convergence to $\mathcal{A}$, because a longer effective horizon can amplify how that policy error enters the closed-loop bound.

<div class="callout-box">
  <h4>Core Assumptions</h4>
  <ul style="margin-bottom: 0; padding-left: 1.2rem;">
    <li><strong>Deterministic, Continuous Dynamics on Compact Spaces (Section 3.1 and Assumption 3.1):</strong> The discrete-time dynamics and reward function are deterministic and continuous, and the state and action spaces are compact (matching physical systems with bounded workspaces and actuator limits). Extending these guarantees to stochastic dynamics is left for future work.</li>
    <li><strong>Target-Aligned Reward and Stabilizing Baseline (Assumption 3.6):</strong> Relative to the maximum reward on $\mathcal{A}$, the reward strictly penalizes distance from $\mathcal{A}$, and at least one continuous stabilizing baseline policy exists whose shifted cumulative cost is bounded uniformly across $\gamma \in (0, 1)$.</li>
    <li><strong>Continuous Optimal Policy (Assumption 3.7):</strong> The task admits a continuous pointwise-optimal feedback law. <em>(This excludes tasks where the optimal policy is discontinuous, such as bang-bang control or obstacle avoidance around topological obstructions, which we address via hybrid switching in our <a href="{{ '/projects/l_multihyrl_3d_avoidance/' | relative_url }}">HyRL and MultiHyRL</a> work.)</em></li>
  </ul>
</div>

<div class="callout-box callout-emerald">
  <h4>Practical Takeaway: Choosing a Finite Discount Factor (Corollary 3.9.1)</h4>
  <p>
    Although the exact steady-state bound vanishes as $\gamma \to 1$, pushing $\gamma$ arbitrarily close to $1$ often causes high variance and unstable RL training. Corollary 3.9.1 shows that taking the strict limit is unnecessary: for any required accuracy tolerance $\rho \gt 0$ (such as keeping a robot within a specified distance of its target), there exists a discount factor $\gamma^\ast \in (0, 1)$ such that any $\gamma \in [\gamma^\ast, 1)$ meets that tolerance under the exact optimal policy. Combined with Theorem 4.5, a parameterized neural network policy meets the same specification once training reduces its approximation error $\delta$ sufficiently for that $\gamma$.
  </p>
</div>

For the full mathematical formulation, including value-functional continuity, neural network universal approximation bounds, and the complete stability proofs, see our RLC 2026 paper {% cite dePriester2026RLC %}.
