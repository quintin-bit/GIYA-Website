(() => {
  'use strict';

  /* =========================================================================
     1. INTERACTIVE REVISION J HARDWARE HOTSPOTS
     ========================================================================= */
  const HARDWARE_PARTS = {
    cuff: {
      title: 'Upper-Arm Anchor Cuff',
      tag: 'Structural Fit · Carbon Matte',
      desc: 'Ergonomic contoured upper-arm cuff stabilizes the Revision J chassis above the elbow without restricting circulation. Visual alignment markers help aides and caregivers verify safe seating before any therapy motion begins.'
    },
    manifold: {
      title: 'Pneumatic Valve Manifold & Channel Array',
      tag: 'Soft-Actuation · Color-Coded',
      desc: 'Compact forearm-mounted pneumatic valve blocks (color-coded in teal, orange, and cobalt for rapid visual inspection) regulate controlled pressure and assist timing across each finger and wrist flexion channel.'
    },
    elbow: {
      title: 'Articulated Elbow & Forearm Shell',
      tag: 'ROM Guided · Carbon Housing',
      desc: 'Reinforced carbon-finish shell links upper-arm and forearm segments along a guided flexion–extension path, supporting patient-specific target angles (e.g., 35°–110°) prescribed by the Physical Therapist.'
    },
    fingers: {
      title: '5-Finger Pneumatic Bellow Actuators',
      tag: 'Fine Motor · Grasp & Curl',
      desc: 'Segmented soft-bellow finger sleeves guide synchronized finger curling, pinch, grasp, and controlled release—enabling both isolated Finger Curling and multi-phase Reach–Grasp–Release (RGR) training.'
    },
    controller: {
      title: 'Wrist Telemetry & Safety Pack',
      tag: 'Real-Time Sync · E-Stop Ready',
      desc: 'Streams live rep progress, phase state, and fit integrity to the GIYA tablet controller and kiosk monitor over local Wi-Fi or USB, with instant Pause, Resume, and Emergency Stop protection.'
    }
  };

  const hsTitle = document.getElementById('hs-title');
  const hsTag = document.getElementById('hs-tag');
  const hsDesc = document.getElementById('hs-desc');
  const hsButtons = document.querySelectorAll('[data-hotspot]');

  function selectHotspot(key) {
    const part = HARDWARE_PARTS[key];
    if (!part) return;
    hsTitle.textContent = part.title;
    hsTag.textContent = part.tag;
    hsDesc.textContent = part.desc;
    hsButtons.forEach((el) => {
      const isMatch = el.getAttribute('data-hotspot') === key;
      el.classList.toggle('active', isMatch);
      if (el.tagName === 'BUTTON') {
        el.setAttribute('aria-pressed', String(isMatch));
      }
    });
  }

  hsButtons.forEach((el) => {
    el.addEventListener('click', () => selectHotspot(el.getAttribute('data-hotspot')));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectHotspot(el.getAttribute('data-hotspot'));
      }
    });
  });

  /* =========================================================================
     2. INTERACTIVE 3-ROLE CARE ECOSYSTEM
     ========================================================================= */
  const ROLES = {
    pt: {
      title: 'Physical Therapist (PT)',
      desc: 'Clinical decision-maker with full authority over patient registration, rehab parameters, conflict-free scheduling, and real-time supervision across clinic and home sessions.',
      chips: [
        { text: 'Starts in Clinic (5 WS)', accent: true },
        { text: 'Can toggle Clinic ↔ In-House', accent: false },
        { text: 'Full clinical write access', accent: false }
      ],
      capabilities: [
        {
          title: 'Patient & Care Plan Prescriptions',
          body: 'Registers stroke profiles, target angles, speed %, sets/reps, and builds Weekly or Monthly Care Plans.'
        },
        {
          title: 'Proactive Conflict-Free Scheduling',
          body: 'Automatically caps clinic slots at 5 workstations (WS 1–5), blocks patient double-booking, and offers 1-tap Auto-Settle.'
        },
        {
          title: 'Per-Part Team Hub (Low Cognitive Load)',
          body: 'Separates Live Plans, Caregiver Session Reports, and Team Chat into clean tabs with alert badges and filters.'
        },
        {
          title: 'Remote Device-Only 3D Inspection',
          body: 'Switches the booth display to plain-background Device Only mode with remote Orbit, Tilt, and Zoom controls.'
        }
      ],
      mockTitle: 'PT Workspace · Care Team',
      mockStatus: 'Connected · 5 WS Active',
      mockCards: [
        {
          head: 'Live Plans · Elena Cruz',
          pill: 'Executing · WS 1',
          pillClass: 'green',
          sub: 'Reach–Grasp–Release · 14 / 24 reps',
          progress: 58
        },
        {
          head: 'Reports · Mateo Reyes',
          pill: 'Fatigue Alert',
          pillClass: 'amber',
          sub: 'Caregiver Note: Mild forearm fatigue on Set 2 — rested 10s',
          progress: 100
        },
        {
          head: 'Schedule Health · Clinic',
          pill: '0 Conflicts',
          pillClass: 'blue',
          sub: 'All 5 workstations balanced · In-House sessions exempt',
          progress: 82
        }
      ]
    },
    aide: {
      title: 'PT Aide (Clinic Floor)',
      desc: 'Handles hands-on setup and multi-patient execution inside the 5-workstation rural health office, following PT-approved parameters safely without altering clinical prescriptions.',
      chips: [
        { text: 'Starts strictly in Clinic (5 WS)', accent: true },
        { text: 'Read-only prescription safety', accent: false },
        { text: 'Multi-station batch execution', accent: false }
      ],
      capabilities: [
        {
          title: 'Accept & Load Delegated Plans',
          body: 'Receives PT-sent programs in Care Team, confirms receipt/acceptance, and opens them directly on the assigned workstation.'
        },
        {
          title: 'Assign All 5 Workstations',
          body: 'Prepares and starts up to 5 patients simultaneously (WS 1–5) with All 5 View or Focus WS N camera switching.'
        },
        {
          title: 'Guided Device Fit & Safety Checks',
          body: 'Verifies upper-arm cuff, forearm, and hand alignment before starting sessions; pauses or stops any station instantly.'
        },
        {
          title: 'Live Rep Telemetry Back to PT',
          body: 'Streams real-time workstation status, completed reps, and session completion straight to the PT’s Live Plans tab.'
        }
      ],
      mockTitle: 'PT Aide · Clinic Floor (5 WS)',
      mockStatus: '4 / 5 Workstations Occupied',
      mockCards: [
        {
          head: 'WS 1 · Lloyd Santos',
          pill: 'Running · Set 2/3',
          pillClass: 'green',
          sub: 'Finger Curling · 11 / 24 reps · Release phase',
          progress: 46
        },
        {
          head: 'WS 2 · Rosa Delgado',
          pill: '10s Rest Break',
          pillClass: 'blue',
          sub: 'Joint Flexion & Extension · Set 1 complete · Voice cue active',
          progress: 33
        },
        {
          head: 'WS 3 · Pedro Villanueva',
          pill: 'Ready to Start',
          pillClass: 'amber',
          sub: 'Forearm & Wrist Alignment · Plan loaded from PT',
          progress: 12
        }
      ]
    },
    caregiver: {
      title: 'Family Caregiver (In-House Care)',
      desc: 'Empowers family members to safely continue PT-prescribed rehabilitation at home with calm voice guidance, structured checklists, and instant comfort reporting back to the therapist.',
      chips: [
        { text: 'Starts in In-House Care', accent: true },
        { text: 'Can toggle In-House ↔ Clinic', accent: false },
        { text: '5-step guided home flow', accent: false }
      ],
      capabilities: [
        {
          title: '5-Step Guided Home Process',
          body: 'Walks families clearly through 1. PT Plan → 2. Fit Device → 3. Safety Check → 4. Execute Plan → 5. Report to PT.'
        },
        {
          title: 'Calm Voice Coaching & 10s Rests',
          body: 'Speaks clear, non-overlapping cues ("Open hand slowly", "Take a 10-second rest") so caregivers stay focused on the patient.'
        },
        {
          title: 'One-Tap Comfort & Fatigue Reporting',
          body: 'Tags each session as Completed Comfortably, Fatigue, or Discomfort / Stopped Early with optional notes for PT review.'
        },
        {
          title: 'Invite-Code Patient Isolation',
          body: 'Pairs strictly to the assigned family member’s care plan via caregiver invite code for privacy and clarity.'
        }
      ],
      mockTitle: 'Caregiver · In-House Home Care',
      mockStatus: 'Guided Step 4 of 5',
      mockCards: [
        {
          head: 'Today’s PT Plan · Lola Maria',
          pill: 'In-House Mode',
          pillClass: 'blue',
          sub: 'Finger Curling · 8 reps × 2 sets · Gentle 35% speed',
          progress: 75
        },
        {
          head: 'Voice Guide · Active Cue',
          pill: 'Between-Set Rest',
          pillClass: 'green',
          sub: '"Great job on Set 1. Rest for 10 seconds before Set 2."',
          progress: 60
        },
        {
          head: 'Post-Session Check-In',
          pill: 'Send to PT',
          pillClass: 'amber',
          sub: 'Tap Comfort Tag + add note → syncs straight to PT Reports tab',
          progress: 100
        }
      ]
    }
  };

  const rolePanel = document.getElementById('role-panel');
  const roleTabButtons = document.querySelectorAll('[data-role-tab]');

  function renderRole(roleKey) {
    const data = ROLES[roleKey];
    if (!data || !rolePanel) return;

    roleTabButtons.forEach((btn) => {
      const active = btn.getAttribute('data-role-tab') === roleKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const chipsHtml = data.chips
      .map((c) => `<span class="info-chip${c.accent ? ' accent' : ''}">${c.text}</span>`)
      .join('');

    const capsHtml = data.capabilities
      .map(
        (cap) => `
          <div class="cap-item">
            <strong>${cap.title}</strong>
            <span>${cap.body}</span>
          </div>`
      )
      .join('');

    const cardsHtml = data.mockCards
      .map(
        (card) => `
          <div class="mock-card">
            <div class="mock-row">
              <strong>${card.head}</strong>
              <span class="mock-pill ${card.pillClass}">${card.pill}</span>
            </div>
            <div style="font-size:12px;color:#4b5b76;">${card.sub}</div>
            <div class="mock-progress-bar">
              <div class="mock-progress-fill" style="width:${card.progress}%"></div>
            </div>
          </div>`
      )
      .join('');

    rolePanel.innerHTML = `
      <div>
        <h3>${data.title}</h3>
        <p class="role-panel-desc">${data.desc}</p>
        <div class="role-default-bar">${chipsHtml}</div>
        <div class="role-capabilities">${capsHtml}</div>
      </div>
      <div class="role-mock" aria-label="${data.mockTitle} interface preview">
        <div class="mock-topbar">
          <strong>${data.mockTitle}</strong>
          <span>${data.mockStatus}</span>
        </div>
        ${cardsHtml}
      </div>
    `;
  }

  roleTabButtons.forEach((btn) => {
    btn.addEventListener('click', () => renderRole(btn.getAttribute('data-role-tab')));
  });

  /* =========================================================================
     3. INTERACTIVE 3-MODE DISPLAY ENVIRONMENT PREVIEWER
     ========================================================================= */
  const ENVIRONMENTS = {
    clinic: {
      title: 'Clinic Floor · 5-Workstation Health Office',
      desc: 'Modeled for rural health clinics like Mercedes, Camarines Norte—allowing a single Physical Therapist and PT Aide to monitor up to five seated patients executing individualized Revision J plans in parallel.',
      bullets: [
        'Five dedicated workstations (WS 1–WS 5) arranged with clear clinic aisles and live nameplates.',
        'All 5 View overview or 1-tap Focus WS N zoom from the kiosk or companion tablet.',
        'Standee-matched Midnight Navy, Royal Cobalt, Cerulean, and warm architectural palette for clear daylight readability.'
      ],
      specs: [
        { label: 'Capacity', value: '5 Concurrent Stations' },
        { label: 'Default Roles', value: 'PT & PT Aide' }
      ],
      svg: `
        <svg viewBox="0 0 560 280" width="100%" aria-label="5-Workstation Clinic Floor Diagram">
          <defs>
            <linearGradient id="clinicBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#e5effc"/>
              <stop offset="100%" stop-color="#f5f1e8"/>
            </linearGradient>
          </defs>
          <rect width="560" height="280" rx="14" fill="url(#clinicBg)"/>
          <!-- Header pill strip -->
          <rect x="16" y="14" width="144" height="26" rx="13" fill="#0c245c"/>
          <text x="88" y="31" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">GIYA · Clinic (5 WS)</text>
          <rect x="408" y="14" width="136" height="26" rx="13" fill="#1950b5"/>
          <text x="476" y="31" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Mercedes Health Office</text>

          <!-- Floor perspective grid -->
          <polygon points="36,248 524,248 486,62 74,62" fill="#f7f4ec" stroke="#cbd5e1" stroke-width="1.5"/>
          <line x1="60" y1="154" x2="500" y2="154" stroke="#dbe5f1" stroke-dasharray="5 5"/>

          <!-- Top row: WS 1, WS 2, WS 3 -->
          <g transform="translate(86,78)">
            <rect width="110" height="62" rx="12" fill="#ffffff" stroke="#148be0" stroke-width="2"/>
            <circle cx="16" cy="18" r="5" fill="#10b981"/>
            <text x="27" y="22" fill="#0c245c" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">WS 1 · Elena</text>
            <text x="12" y="39" fill="#1950b5" font-size="9.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Reach–Grasp–Release</text>
            <rect x="12" y="46" width="86" height="6" rx="3" fill="#e2e8f0"/>
            <rect x="12" y="46" width="58" height="6" rx="3" fill="#10b981"/>
          </g>
          <g transform="translate(225,78)">
            <rect width="110" height="62" rx="12" fill="#ffffff" stroke="#148be0" stroke-width="2"/>
            <circle cx="16" cy="18" r="5" fill="#10b981"/>
            <text x="27" y="22" fill="#0c245c" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">WS 2 · Lloyd</text>
            <text x="12" y="39" fill="#1950b5" font-size="9.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Finger Curling</text>
            <rect x="12" y="46" width="86" height="6" rx="3" fill="#e2e8f0"/>
            <rect x="12" y="46" width="70" height="6" rx="3" fill="#1950b5"/>
          </g>
          <g transform="translate(364,78)">
            <rect width="110" height="62" rx="12" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
            <circle cx="16" cy="18" r="5" fill="#f59e0b"/>
            <text x="27" y="22" fill="#0c245c" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">WS 3 · Rosa</text>
            <text x="12" y="39" fill="#b45309" font-size="9.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">10s Rest · Set 2/3</text>
            <rect x="12" y="46" width="86" height="6" rx="3" fill="#e2e8f0"/>
            <rect x="12" y="46" width="44" height="6" rx="3" fill="#f59e0b"/>
          </g>

          <!-- Bottom row: WS 4, WS 5 + Reception Desk -->
          <g transform="translate(120,168)">
            <rect width="124" height="64" rx="12" fill="#ffffff" stroke="#148be0" stroke-width="2"/>
            <circle cx="16" cy="18" r="5" fill="#10b981"/>
            <text x="27" y="22" fill="#0c245c" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">WS 4 · Mateo</text>
            <text x="12" y="40" fill="#1950b5" font-size="9.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Joint Flexion &amp; Ext.</text>
            <rect x="12" y="48" width="100" height="6" rx="3" fill="#e2e8f0"/>
            <rect x="12" y="48" width="82" height="6" rx="3" fill="#148be0"/>
          </g>
          <g transform="translate(274,168)">
            <rect width="124" height="64" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>
            <circle cx="16" cy="18" r="5" fill="#94a3b8"/>
            <text x="27" y="22" fill="#475569" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">WS 5 · Open Slot</text>
            <text x="12" y="40" fill="#64748b" font-size="9.5" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">Ready for next check-in</text>
            <rect x="12" y="48" width="100" height="6" rx="3" fill="#e2e8f0"/>
          </g>
          <g transform="translate(422,174)">
            <rect width="78" height="52" rx="10" fill="#0c245c"/>
            <text x="39" y="24" text-anchor="middle" fill="#93c5fd" font-size="9" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">PT DESK</text>
            <text x="39" y="39" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">4 / 5 Live</text>
          </g>
        </svg>
      `
    },
    inhouse: {
      title: 'In-House Care · Guided Family Home Rehab',
      desc: 'Extends stroke recovery beyond clinic walls. Caregivers follow a calm, structured 5-step living-room workflow using the exact exercise prescription authored by the patient’s Physical Therapist.',
      bullets: [
        'Five clear caregiver stages: 1. PT Plan → 2. Fit Device → 3. Safety Check → 4. Execute Plan → 5. Report to PT.',
        'In-House schedules are automatically exempt from clinic 5-workstation capacity limits.',
        'Built-in voice guidance with 10-second between-set rests keeps home pacing comfortable and safe.'
      ],
      specs: [
        { label: 'Workflow', value: '5-Step Guided Care' },
        { label: 'Default Role', value: 'Caregiver (PT toggleable)' }
      ],
      svg: `
        <svg viewBox="0 0 560 280" width="100%" aria-label="In-House Care Guided Home Workflow">
          <defs>
            <linearGradient id="homeBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#f7f1e5"/>
              <stop offset="100%" stop-color="#e8f2fc"/>
            </linearGradient>
          </defs>
          <rect width="560" height="280" rx="14" fill="url(#homeBg)"/>
          <rect x="16" y="14" width="152" height="26" rx="13" fill="#0c245c"/>
          <text x="92" y="31" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">GIYA · In-House Care</text>
          <rect x="404" y="14" width="140" height="26" rx="13" fill="#10b981"/>
          <text x="474" y="31" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Synced to PT Plan</text>

          <!-- Cozy Home Card -->
          <rect x="26" y="58" width="508" height="122" rx="16" fill="#ffffff" stroke="#dce4f0" stroke-width="1.5"/>
          <text x="46" y="84" fill="#0c245c" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Guided Home Session · Patient &amp; Family Caregiver</text>
          <text x="46" y="103" fill="#4b5b76" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif">Clear step-by-step pacing with voice coaching and post-session comfort feedback</text>

          <!-- 5 Step Nodes -->
          <g transform="translate(44,120)">
            <rect width="84" height="44" rx="10" fill="#dbeafe"/>
            <text x="42" y="19" text-anchor="middle" fill="#1950b5" font-size="9.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">STEP 1</text>
            <text x="42" y="34" text-anchor="middle" fill="#0c245c" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">PT Plan</text>
          </g>
          <g transform="translate(140,120)">
            <rect width="84" height="44" rx="10" fill="#dbeafe"/>
            <text x="42" y="19" text-anchor="middle" fill="#1950b5" font-size="9.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">STEP 2</text>
            <text x="42" y="34" text-anchor="middle" fill="#0c245c" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Fit Device</text>
          </g>
          <g transform="translate(236,120)">
            <rect width="84" height="44" rx="10" fill="#dbeafe"/>
            <text x="42" y="19" text-anchor="middle" fill="#1950b5" font-size="9.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">STEP 3</text>
            <text x="42" y="34" text-anchor="middle" fill="#0c245c" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Safety Check</text>
          </g>
          <g transform="translate(332,120)">
            <rect width="84" height="44" rx="10" fill="#1950b5"/>
            <text x="42" y="19" text-anchor="middle" fill="#bae6fd" font-size="9.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">STEP 4</text>
            <text x="42" y="34" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Execute Plan</text>
          </g>
          <g transform="translate(428,120)">
            <rect width="84" height="44" rx="10" fill="#ecfdf5" stroke="#86efac"/>
            <text x="42" y="19" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">STEP 5</text>
            <text x="42" y="34" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Report to PT</text>
          </g>

          <!-- Voice & Comfort Bar -->
          <rect x="26" y="196" width="246" height="62" rx="14" fill="#0c245c"/>
          <text x="42" y="220" fill="#7dd3fc" font-size="10" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">VOICE GUIDANCE · ACTIVE</text>
          <text x="42" y="241" fill="#ffffff" font-size="11.5" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">"Curl fingers gently… 10s rest next."</text>

          <rect x="288" y="196" width="246" height="62" rx="14" fill="#ffffff" stroke="#bbf7d0" stroke-width="1.5"/>
          <text x="304" y="220" fill="#15803d" font-size="10" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">COMFORT LOG → PT REPORTS TAB</text>
          <text x="304" y="241" fill="#0f1b33" font-size="11.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Comfortable · Fatigue · Discomfort</text>
        </svg>
      `
    },
    device: {
      title: 'Device Only · Clean 3D Inspection & Remote Explore',
      desc: 'During live exercise execution, clinicians can switch the display from the full scene to an uncluttered plain-background close-up of the carbon-black Revision J wearable—framed automatically with zero cropping.',
      bullets: [
        'Toggled right inside the tablet app’s Step 3 · Run panel when inspecting actual exercise execution.',
        'Matched carbon-matte exoskeleton material finish across Clinic, In-House, and Device-Only views.',
        'Remote 3D Explore & Zoom pad on the tablet lets clinicians Orbit, Tilt, Zoom, or jump to 3/4, Side, Back, and Hand angles.'
      ],
      specs: [
        { label: 'Framing', value: 'Auto-Fit Fullscreen (No Crop)' },
        { label: 'Controls', value: 'Remote Orbit · Tilt · Zoom' }
      ],
      svg: `
        <svg viewBox="0 0 560 280" width="100%" aria-label="Device-Only Plain Background View with Remote Explore">
          <rect width="560" height="280" rx="14" fill="#edf2f3"/>
          <rect x="16" y="14" width="166" height="26" rx="13" fill="#0c245c"/>
          <text x="99" y="31" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">GIYA · Device Only View</text>

          <!-- Clean carbon-black wearable arm silhouette centered -->
          <g transform="translate(86,52)">
            <!-- Upper skin segment -->
            <rect x="24" y="36" width="54" height="44" rx="12" fill="#c79573"/>
            <!-- Carbon upper cuff -->
            <rect x="66" y="30" width="66" height="56" rx="12" fill="#2c3138" stroke="#475569" stroke-width="2"/>
            <!-- Pneumatic accents on cuff -->
            <rect x="78" y="42" width="14" height="8" rx="2" fill="#f59e0b"/>
            <rect x="78" y="54" width="14" height="8" rx="2" fill="#14b8a6"/>
            <!-- Elbow joint -->
            <circle cx="144" cy="58" r="24" fill="#1e232a" stroke="#64748b" stroke-width="2"/>
            <circle cx="144" cy="58" r="9" fill="#148be0"/>
            <!-- Forearm shell -->
            <path d="M158 38 L256 44 L256 84 L158 80 Z" fill="#2c3138" stroke="#475569" stroke-width="2"/>
            <!-- Manifold rows -->
            <rect x="176" y="49" width="12" height="7" rx="2" fill="#f59e0b"/>
            <rect x="192" y="49" width="12" height="7" rx="2" fill="#f59e0b"/>
            <rect x="208" y="49" width="12" height="7" rx="2" fill="#f59e0b"/>
            <rect x="176" y="61" width="12" height="7" rx="2" fill="#14b8a6"/>
            <rect x="192" y="61" width="12" height="7" rx="2" fill="#14b8a6"/>
            <rect x="208" y="61" width="12" height="7" rx="2" fill="#14b8a6"/>
            <rect x="176" y="72" width="44" height="5" rx="2" fill="#3b82f6"/>
            <!-- Palm pack & articulated fingers -->
            <rect x="252" y="36" width="32" height="54" rx="9" fill="#374151" stroke="#94a3b8" stroke-width="1.5"/>
            <rect x="286" y="34" width="54" height="10" rx="5" fill="#4b5563"/>
            <rect x="288" y="48" width="60" height="10" rx="5" fill="#4b5563"/>
            <rect x="288" y="62" width="56" height="10" rx="5" fill="#4b5563"/>
            <rect x="284" y="76" width="46" height="10" rx="5" fill="#4b5563"/>
            <rect x="270" y="92" width="38" height="10" rx="5" transform="rotate(24 270 92)" fill="#4b5563"/>
          </g>

          <!-- Tablet Remote Explore Bar -->
          <rect x="24" y="210" width="512" height="52" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="42" y="232" fill="#0c245c" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">TABLET 3D EXPLORE CONTROLLER</text>
          <text x="42" y="249" fill="#64748b" font-size="10" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">Orbit ◀ ▶ · Tilt ▲ ▼ · Zoom − +</text>
          <g transform="translate(310,222)">
            <rect x="0" y="0" width="46" height="26" rx="8" fill="#1950b5"/>
            <text x="23" y="17" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">3/4</text>
            <rect x="52" y="0" width="48" height="26" rx="8" fill="#e5edff"/>
            <text x="76" y="17" text-anchor="middle" fill="#1950b5" font-size="10" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Side</text>
            <rect x="106" y="0" width="48" height="26" rx="8" fill="#e5edff"/>
            <text x="130" y="17" text-anchor="middle" fill="#1950b5" font-size="10" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Back</text>
            <rect x="160" y="0" width="52" height="26" rx="8" fill="#e5edff"/>
            <text x="186" y="17" text-anchor="middle" fill="#1950b5" font-size="10" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Hand</text>
          </g>
        </svg>
      `
    }
  };

  const envStage = document.getElementById('env-stage');
  const envCopy = document.getElementById('env-copy');
  const envButtons = document.querySelectorAll('[data-env-tab]');

  function renderEnvironment(key) {
    const env = ENVIRONMENTS[key];
    if (!env || !envStage || !envCopy) return;

    envButtons.forEach((btn) => {
      const active = btn.getAttribute('data-env-tab') === key;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    envStage.innerHTML = env.svg;

    const bulletsHtml = env.bullets.map((b) => `<li>${b}</li>`).join('');
    const specsHtml = env.specs
      .map(
        (s) => `
          <div class="env-spec">
            <small>${s.label}</small>
            <strong>${s.value}</strong>
          </div>`
      )
      .join('');

    envCopy.innerHTML = `
      <div>
        <h3>${env.title}</h3>
        <p>${env.desc}</p>
        <ul class="env-bullets">${bulletsHtml}</ul>
      </div>
      <div class="env-spec-strip">${specsHtml}</div>
    `;
  }

  envButtons.forEach((btn) => {
    btn.addEventListener('click', () => renderEnvironment(btn.getAttribute('data-env-tab')));
  });

  /* =========================================================================
     4. INTERACTIVE 4 GUIDED EXERCISES SHOWCASE
     ========================================================================= */
  const EXERCISES = {
    rgr: {
      name: 'Reach–Grasp–Release (RGR)',
      badge: 'Functional Task Training',
      summary: 'Multi-joint functional arm rehabilitation guiding the patient from a natural resting dropped-arm pose through forward reach, hand grasp, controlled hold, release, and return.',
      phases: ['Reach', 'Position', 'Grasp', 'Hold', 'Release', 'Return'],
      params: [
        { label: 'Default Load', value: '8 Reps × 3 Sets' },
        { label: 'Pacing', value: 'PT Speed % Control' },
        { label: 'Set Rest', value: '10s Auto Rest' },
        { label: 'Actuation', value: 'Arm + 5 Fingers' }
      ],
      cue: '"Reach forward smoothly… close your fingers gently around the target… hold steady… release and relax back down."'
    },
    finger: {
      name: 'Finger Curling',
      badge: 'Fine Motor Dexterity',
      summary: 'Targeted pneumatic flexion and extension across all five articulated finger actuators to reduce post-stroke hand spasticity and rebuild grasping control.',
      phases: ['Prepare Open', 'Curl In', 'Hold Flexion', 'Slow Release', 'Rest'],
      params: [
        { label: 'Default Load', value: '10 Reps × 3 Sets' },
        { label: 'Target ROM', value: 'Adjustable Angle' },
        { label: 'Set Rest', value: '10s Auto Rest' },
        { label: 'Actuation', value: '5-Finger Bellows' }
      ],
      cue: '"Gently curl all fingers inward… hold comfortably… now open your hand slowly back to rest."'
    },
    flexion: {
      name: 'Joint Flexion & Extension',
      badge: 'Elbow Range of Motion',
      summary: 'Controlled, smooth elbow bending and straightening along PT-prescribed angle limits to restore upper-limb range of motion without overextending sensitive joints.',
      phases: ['Start Neutral', 'Guided Flexion', 'Peak Hold', 'Controlled Extension'],
      params: [
        { label: 'Default Load', value: '8–12 Reps × 2–3 Sets' },
        { label: 'Target ROM', value: '35°–110° Custom' },
        { label: 'Set Rest', value: '10s Auto Rest' },
        { label: 'Actuation', value: 'Elbow Hinge Channel' }
      ],
      cue: '"Bend your elbow smoothly toward your target angle… pause… now extend slowly with support."'
    },
    wrist: {
      name: 'Forearm & Wrist Alignment',
      badge: 'Stabilization & Posture',
      summary: 'Focuses on neutral forearm positioning and gentle wrist alignment to counter flexor synergy patterns and prepare the hand for functional daily activities.',
      phases: ['Stabilize Forearm', 'Align Wrist', 'Hold Neutral', 'Relax'],
      params: [
        { label: 'Default Load', value: '6–10 Reps × 2 Sets' },
        { label: 'Pressure', value: 'PT-Tuned kPa %' },
        { label: 'Set Rest', value: '10s Auto Rest' },
        { label: 'Actuation', value: 'Forearm & Wrist Cuff' }
      ],
      cue: '"Keep your forearm relaxed in the shell… lift and align your wrist gently… hold… release smoothly."'
    }
  };

  const exDetail = document.getElementById('exercise-detail');
  const exButtons = document.querySelectorAll('[data-exercise]');

  function renderExercise(key) {
    const ex = EXERCISES[key];
    if (!ex || !exDetail) return;

    exButtons.forEach((btn) => {
      const active = btn.getAttribute('data-exercise') === key;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const phasesHtml = ex.phases
      .map((p, idx) => `<span class="phase-step"><i>${idx + 1}</i>${p}</span>`)
      .join('');

    const paramsHtml = ex.params
      .map(
        (p) => `
          <div class="param-box">
            <small>${p.label}</small>
            <strong>${p.value}</strong>
          </div>`
      )
      .join('');

    exDetail.innerHTML = `
      <div>
        <div class="exercise-detail-head">
          <div>
            <h3>${ex.name}</h3>
            <p>${ex.summary}</p>
          </div>
          <span class="info-chip accent">${ex.badge}</span>
        </div>
        <div style="margin-top:20px;">
          <div style="font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.07em;color:#6b7c97;margin-bottom:10px;">
            Guided Motion Phases
          </div>
          <div class="phase-track">${phasesHtml}</div>
        </div>
      </div>
      <div class="param-grid">${paramsHtml}</div>
      <div class="voice-cue-box">
        <span style="font-size:18px;flex-shrink:0;" aria-hidden="true">🔊</span>
        <div>
          <strong style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#1950b5;">Sample Spoken Guidance Cue</strong>
          <span>${ex.cue}</span>
        </div>
      </div>
    `;
  }

  exButtons.forEach((btn) => {
    btn.addEventListener('click', () => renderExercise(btn.getAttribute('data-exercise')));
  });

  /* =========================================================================
     5. NAVIGATION, SCROLL PROGRESS & REVEAL ANIMATIONS
     ========================================================================= */
  const progressBar = document.getElementById('scroll-progress');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('main section[id]');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    navAnchors.forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }

    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) currentId = sec.id;
    });

    navAnchors.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  // Initial renders
  selectHotspot('manifold');
  renderRole('pt');
  renderEnvironment('clinic');
  renderExercise('rgr');
})();
