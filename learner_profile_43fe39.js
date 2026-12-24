(() => {
  const PROFILE_KEY = 'kiddos-learner-profile-v1';
  const STAGE_KEY = 'kiddos-selected-stage-v1';
  const CERTIFICATE_KEY = 'kiddos-stage-milestones-v1';
  const DEFAULT_AVATAR = 'images/mascot-bird.svg';
  const stages = {
    early: {
      title: 'Early Learners',
      age: 'Ages 4–6',
      milestones: [
        { id: 'hear-match', label: 'Hears and matches letter sounds', lesson: 'Hear & Match /a/', href: 'phonics_hear_match_a.html' },
        { id: 'trace-say', label: 'Traces and says letter sounds', lesson: 'Trace & Say B, M, S', href: 'trace_say_b_m_s.html' },
        { id: 'spell-words', label: 'Builds and reads simple words', lesson: 'Spell Sun & Cup', href: 'spell_sun_cup.html' },
        { id: 'speak-greeting', label: 'Reads and says a short phrase', lesson: 'Say “Good morning”', href: 'say_good_morning.html' }
      ]
    },
    growing: {
      title: 'Growing Readers',
      age: 'Ages 7–9',
      milestones: [
        { id: 'blend-segment', label: 'Blends and separates sounds in words', lesson: 'Blending & Segmenting Lab', href: 'blending_segmenting_lab.html' },
        { id: 'read-build', label: 'Builds words and reads a short sentence', lesson: 'Build & Read', href: 'growing_build_read.html' },
        { id: 'blends-digraphs', label: 'Reads common blends and digraphs', lesson: 'Blends & Digraphs', href: 'phonics_blends_digraphs.html' },
        { id: 'long-vowels', label: 'Recognizes long-vowel spelling patterns', lesson: 'Magic E & Diphthongs', href: 'phonics_magic_e_diphthongs.html' }
      ]
    },
    advanced: {
      title: 'Advanced Fluency',
      age: 'Ages 10+',
      milestones: [
        { id: 'sound-groups', label: 'Recognizes a range of phonics sounds', lesson: '42 Phonics Sounds', href: '42_phonics_sounds_7_groups.html' },
        { id: 'spelling-rules', label: 'Applies spelling patterns and rules', lesson: 'Soft/Hard C & G', href: 'phonics_c_g_spelling_rules.html' },
        { id: 'heart-words', label: 'Reads and spells high-frequency words', lesson: 'Sight & Heart Words', href: 'sight_heart_words_pre_k_3.html' },
        { id: 'story-dialogue', label: 'Reads a story and practices dialogue', lesson: 'Story & Dialogue', href: 'advanced_story_dialogue.html' }
      ]
    }
  };

  const safeRead = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      return fallback;
    }
  };
  const safeWrite = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  };
  const storedProfile = safeRead(PROFILE_KEY, null);
  let profile = storedProfile && typeof storedProfile.name === 'string'
    ? { name: storedProfile.name.slice(0, 30), photo: typeof storedProfile.photo === 'string' ? storedProfile.photo : '' }
    : null;
  let refreshCertificate = () => {};

  const setProfileDisplay = () => {
    const name = profile?.name || 'Reader';
    document.querySelectorAll('[data-learner-avatar]').forEach((image) => {
      image.src = profile?.photo || DEFAULT_AVATAR;
      image.alt = profile?.photo ? `${name}'s profile photo` : 'KiDDoS Paradise learning bird';
    });
    document.querySelectorAll('[data-learner-name]').forEach((element) => { element.textContent = name; });
    document.querySelectorAll('[data-learner-title]').forEach((element) => { element.textContent = `2. ${name}’s gradual progress`; });
    const greeting = document.querySelector('#learning-home-greeting');
    if (greeting) greeting.textContent = `Hi, ${name}!`;
    refreshCertificate();
  };
  setProfileDisplay();

  const dialogStyle = document.createElement('style');
  dialogStyle.textContent = `
    #learner-profile-dialog { width: min(92vw, 460px); max-height: 90vh; overflow-y: auto; padding: 0; border: 1px solid #e0bfb8; border-radius: 20px; color: #251816; background: #fff8f6; font: 16px/1.5 Outfit, sans-serif; }
    #learner-profile-dialog::backdrop { background: rgb(37 24 22 / 48%); }
    .learner-dialog-inner { display: grid; gap: 16px; padding: 24px; }
    .learner-dialog-inner h2 { margin: 0; font: 700 26px/1.15 "Bricolage Grotesque", sans-serif; }
    .learner-dialog-inner p { margin: 0; color: #59413c; }
    .learner-dialog-inner label { display: grid; gap: 6px; font-weight: 600; }
    .learner-dialog-inner input[type="text"], .learner-dialog-inner input[type="file"] { width: 100%; min-height: 48px; padding: 10px; border: 1px solid #8c716b; border-radius: 10px; background: white; color: #251816; font: inherit; }
    .learner-profile-preview { width: 88px; height: 88px; border: 1px solid #e0bfb8; border-radius: 50%; object-fit: cover; background: white; }
    .learner-profile-actions { display: flex; flex-wrap: wrap; gap: 10px; }
    .learner-profile-actions button { min-height: 48px; flex: 1 1 135px; padding: 10px 14px; border: 1px solid #a93119; border-radius: 10px; background: #a93119; color: white; font: 600 15px Outfit, sans-serif; cursor: pointer; }
    .learner-profile-actions button[type="button"] { border-color: #e0bfb8; background: white; color: #251816; }
    #learner-profile-message { min-height: 24px; font-size: 14px; }
    #certificate-preview[hidden] { display: none !important; }
    @media print {
      body * { visibility: hidden !important; }
      #certificate-preview, #certificate-preview * { visibility: visible !important; }
      #certificate-preview { display: block !important; position: fixed !important; inset: 5mm !important; width: auto !important; border: 0 !important; background: white !important; color: #251816 !important; }
      #certificate-preview button, #certificate-preview .material-symbols-outlined { display: none !important; }
      #certificate-preview h3 { margin: 30mm 0 12mm; font-size: 30pt; }
      #certificate-copy { font-size: 18pt; }
      @page { size: landscape; margin: 12mm; }
    }
  `;
  document.head.append(dialogStyle);

  const dialog = document.createElement('dialog');
  dialog.id = 'learner-profile-dialog';
  dialog.setAttribute('aria-labelledby', 'learner-profile-heading');
  dialog.innerHTML = `
    <form class="learner-dialog-inner" id="learner-profile-form">
      <div>
        <p class="learner-profile-eyebrow" style="color:#a93119;font-weight:700">Your learning profile</p>
        <h2 id="learner-profile-heading">Let’s set up your profile</h2>
        <p id="learner-profile-description">Choose a name and optional photo. This profile stays on this device; there is no account or cloud upload.</p>
      </div>
      <label for="learner-profile-name">What should we call you?
        <input id="learner-profile-name" name="name" type="text" maxlength="30" autocomplete="given-name" required>
      </label>
      <div style="display:flex;align-items:center;gap:14px">
        <img class="learner-profile-preview" id="learner-profile-preview" alt="Profile photo preview">
        <label for="learner-profile-photo" style="flex:1">Add a profile photo (optional)
          <input id="learner-profile-photo" name="photo" type="file" accept="image/*">
        </label>
      </div>
      <button type="button" id="learner-profile-remove-photo" style="justify-self:start;min-height:40px;padding:6px 12px;border:1px solid #e0bfb8;border-radius:10px;background:white;color:#251816;font:600 14px Outfit,sans-serif">Use the learning bird instead</button>
      <p id="learner-profile-message" role="status" aria-live="polite"></p>
      <div class="learner-profile-actions">
        <button type="submit">Save profile</button>
        <button type="button" id="learner-profile-cancel">Maybe later</button>
      </div>
    </form>`;
  document.body.append(dialog);

  const nameInput = dialog.querySelector('#learner-profile-name');
  const photoInput = dialog.querySelector('#learner-profile-photo');
  const preview = dialog.querySelector('#learner-profile-preview');
  const profileMessage = dialog.querySelector('#learner-profile-message');
  let selectedPhoto;
  const openDialog = () => {
    nameInput.value = profile?.name || '';
    preview.src = profile?.photo || DEFAULT_AVATAR;
    selectedPhoto = undefined;
    photoInput.value = '';
    profileMessage.textContent = '';
    dialog.querySelector('#learner-profile-heading').textContent = profile ? 'Edit learner profile' : 'Let’s set up your profile';
    dialog.showModal();
    nameInput.focus();
  };
  document.querySelectorAll('[data-profile-edit]').forEach((button) => button.addEventListener('click', openDialog));
  dialog.querySelector('#learner-profile-cancel').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    try { sessionStorage.setItem('kiddos-profile-prompt-dismissed', '1'); } catch (error) { /* Session storage is optional. */ }
  });
  if (!profile && document.querySelector('[data-profile-onboarding]')) {
    let dismissed = false;
    try { dismissed = sessionStorage.getItem('kiddos-profile-prompt-dismissed') === '1'; } catch (error) { /* Session storage is optional. */ }
    if (!dismissed) openDialog();
  }
  photoInput.addEventListener('change', () => {
    const [file] = photoInput.files || [];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 8 * 1024 * 1024) {
      photoInput.value = '';
      selectedPhoto = undefined;
      profileMessage.textContent = 'Choose a JPEG, PNG, or WebP image smaller than 8 MB.';
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    preview.onload = () => URL.revokeObjectURL(objectUrl);
    preview.src = objectUrl;
    selectedPhoto = file;
    profileMessage.textContent = 'Photo selected. It will be resized and saved on this device.';
  });
  dialog.querySelector('#learner-profile-remove-photo').addEventListener('click', () => {
    selectedPhoto = null;
    photoInput.value = '';
    preview.src = DEFAULT_AVATAR;
    profileMessage.textContent = 'The learning bird will be used instead of a photo.';
  });
  const makeSmallPhoto = (file) => new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      if (Math.max(image.naturalWidth, image.naturalHeight) > 8000) {
        reject(new Error('This photo is too large to process. Choose an image under 8,000 pixels wide.'));
        return;
      }
      const side = Math.min(image.naturalWidth, image.naturalHeight);
      const x = (image.naturalWidth - side) / 2;
      const y = (image.naturalHeight - side) / 2;
      const canvas = document.createElement('canvas');
      canvas.width = 320;
      canvas.height = 320;
      const context = canvas.getContext('2d');
      if (!context) { reject(new Error('Photo processing is unavailable.')); return; }
      context.drawImage(image, x, y, side, side, 0, 0, 320, 320);
      resolve(canvas.toDataURL('image/jpeg', 0.78));
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('This image could not be opened. Try another photo.'));
    };
    image.src = objectUrl;
  });
  dialog.querySelector('#learner-profile-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (!name) {
      nameInput.focus();
      profileMessage.textContent = 'Please enter a name to continue.';
      return;
    }
    try {
      const photo = selectedPhoto instanceof File ? await makeSmallPhoto(selectedPhoto) : selectedPhoto === null ? '' : profile?.photo || '';
      const nextProfile = { name, photo };
      if (!safeWrite(PROFILE_KEY, nextProfile)) {
        profileMessage.textContent = 'This browser could not save the profile. Check device storage and try again.';
        return;
      }
      profile = nextProfile;
      setProfileDisplay();
      dialog.close();
    } catch (error) {
      profileMessage.textContent = error.message || 'The profile could not be saved.';
    }
  });

  const allowedStages = Object.keys(stages);
  let selectedStage = safeRead(STAGE_KEY, 'early');
  if (!allowedStages.includes(selectedStage)) selectedStage = 'early';
  if (safeRead(STAGE_KEY, null) === null) safeWrite(STAGE_KEY, selectedStage);
  const rememberStage = (stage) => {
    if (allowedStages.includes(stage)) {
      selectedStage = stage;
      if (!safeWrite(STAGE_KEY, stage)) {
        const status = document.getElementById('certificate-status');
        if (status) status.textContent = 'This browser could not save the selected stage.';
      }
    }
  };
  document.querySelectorAll('.stage-btn').forEach((button) => button.addEventListener('click', () => rememberStage(button.dataset.stage)));
  document.querySelectorAll('.stage-pick-card').forEach((button) => button.addEventListener('click', () => {
    rememberStage(button.dataset.stagePick);
    renderCertificates();
  }));
  const certificateList = document.getElementById('certificate-stage-list');
  const certificatePreview = document.getElementById('certificate-preview');
  let certificates = safeRead(CERTIFICATE_KEY, {});
  if (!certificates || typeof certificates !== 'object' || Array.isArray(certificates)) certificates = {};
  const getCompleted = (stage) => {
    const possible = Array.isArray(certificates[stage]) ? certificates[stage] : [];
    return possible.filter((item) => stages[stage].milestones.some((milestone) => milestone.id === item));
  };
  const setCertificateStatus = (message) => {
    const element = document.getElementById('certificate-status');
    if (element) element.textContent = message;
  };
  const escapeXml = (text) => String(text).replace(/[<>&'"]/g, (character) => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;'
  }[character]));
  refreshCertificate = () => {
    if (!certificatePreview || !certificateList) return;
    const stage = stages[selectedStage];
    const completed = getCompleted(selectedStage);
    const ready = completed.length === stage.milestones.length;
    certificatePreview.hidden = !ready;
    if (ready) {
      const name = profile?.name || 'Reader';
      document.getElementById('certificate-heading').textContent = `A certificate for ${name}!`;
      document.getElementById('certificate-copy').textContent =
        `For completing the ${stage.title} stage (${stage.age}) and practicing ${stage.milestones.map((milestone) => milestone.label.toLowerCase()).join(', ')}. Awarded ${new Date().toLocaleDateString()}.`;
      setCertificateStatus(`${name} has completed all ${stage.milestones.length} ${stage.title} milestones. The certificate is ready to download or print.`);
    } else {
      setCertificateStatus(`${completed.length} of ${stage.milestones.length} ${stage.title} milestones complete. Check them off as your child demonstrates each skill.`);
    }
  };
  const renderCertificates = () => {
    if (!certificateList) return;
    const stage = stages[selectedStage];
    const completed = getCompleted(selectedStage);
    const card = document.createElement('article');
    card.className = 'rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm';
    const title = document.createElement('h3');
    title.className = 'font-headline text-headline-sm text-light-on-surface';
    title.textContent = `${stage.title} · ${stage.age}`;
    card.append(title);
    const note = document.createElement('p');
    note.className = 'font-body text-body-sm text-light-on-surface-variant';
    note.textContent = 'Grown-up check-in: tick a skill when your child can show it confidently.';
    card.append(note);
    stage.milestones.forEach((milestone) => {
      const row = document.createElement('label');
      row.className = 'flex items-start gap-gutter-sm py-gutter-xs';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = completed.includes(milestone.id);
      checkbox.setAttribute('aria-label', `Mark complete: ${milestone.label}`);
      checkbox.addEventListener('change', () => {
        const next = new Set(getCompleted(selectedStage));
        if (checkbox.checked) next.add(milestone.id);
        else next.delete(milestone.id);
        certificates[selectedStage] = [...next];
        if (!safeWrite(CERTIFICATE_KEY, certificates)) {
          checkbox.checked = !checkbox.checked;
          setCertificateStatus('This browser could not save the stage checklist. Check device storage and try again.');
          return;
        }
        refreshCertificate();
      });
      const label = document.createElement('span');
      label.className = 'font-body text-body-sm text-light-on-surface';
      label.textContent = milestone.label;
      const link = document.createElement('a');
      link.className = 'font-body text-body-sm text-light-primary underline';
      link.href = milestone.href;
      link.textContent = `Open ${milestone.lesson}`;
      row.append(checkbox, label);
      const wrapper = document.createElement('div');
      wrapper.className = 'flex flex-col gap-gutter-xs border-t border-light-outline-variant pt-gutter-sm';
      wrapper.append(row, link);
      card.append(wrapper);
    });
    certificateList.replaceChildren(card);
    refreshCertificate();
  };
  renderCertificates();
  const currentStageButton = document.querySelector(`.stage-btn[data-stage="${selectedStage}"]`);
  const currentStageCard = document.querySelector(`.stage-pick-card[data-stage-pick="${selectedStage}"]`);
  if (currentStageButton && currentStageButton.getAttribute('aria-pressed') !== 'true') currentStageButton.click();
  if (currentStageCard && currentStageCard.getAttribute('aria-pressed') !== 'true') currentStageCard.click();

  const certificateSvg = () => {
    const stage = stages[selectedStage];
    const name = escapeXml(profile?.name || 'Reader');
    const date = escapeXml(new Date().toLocaleDateString());
    const stageTitle = escapeXml(`${stage.title} · ${stage.age}`);
    const milestoneLines = stage.milestones.map((milestone, index) =>
      `<text x="600" y="${480 + index * 42}" text-anchor="middle" class="skill">${escapeXml(milestone.label)}</text>`
    ).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850">
      <rect width="1200" height="850" fill="#fff8f6"/><rect x="34" y="34" width="1132" height="782" rx="28" fill="none" stroke="#a93119" stroke-width="8"/><rect x="52" y="52" width="1096" height="746" rx="20" fill="none" stroke="#e0bfb8" stroke-width="2"/>
      <text x="600" y="165" text-anchor="middle" class="brand">KiDDoS PARADISE</text><text x="600" y="265" text-anchor="middle" class="title">Certificate of Achievement</text><text x="600" y="330" text-anchor="middle" class="copy">This certificate is proudly awarded to</text><text x="600" y="405" text-anchor="middle" class="name">${name}</text><path d="M280 426h640" stroke="#a93119" stroke-width="2"/>
      <text x="600" y="465" text-anchor="middle" class="copy">for completing the ${stageTitle} phonics stage</text>${milestoneLines}
      <text x="600" y="690" text-anchor="middle" class="date">Awarded ${date}</text><text x="600" y="755" text-anchor="middle" class="brand">Keep learning, one sound at a time!</text>
      <style>.brand{font:700 22px Outfit,Arial,sans-serif;letter-spacing:4px;fill:#835500}.title{font:700 48px Georgia,serif;fill:#251816}.copy{font:24px Outfit,Arial,sans-serif;fill:#59413c}.name{font:700 56px Georgia,serif;fill:#a93119}.skill{font:21px Outfit,Arial,sans-serif;fill:#251816}.date{font:20px Outfit,Arial,sans-serif;fill:#59413c}</style>
    </svg>`;
  };
  const downloadButton = document.getElementById('download-certificate');
  if (downloadButton) downloadButton.addEventListener('click', () => {
    if (getCompleted(selectedStage).length !== stages[selectedStage].milestones.length) return;
    const blob = new Blob([certificateSvg()], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(profile?.name || 'Reader').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${selectedStage}-phonics-certificate.svg`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });
  const printButton = document.getElementById('print-certificate');
  if (printButton) printButton.addEventListener('click', () => {
    if (getCompleted(selectedStage).length === stages[selectedStage].milestones.length) window.print();
  });
})();
