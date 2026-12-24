(() => {
  const SOUND_KEY = 'kiddos-sound-practice-v1';
  const MISSION_KEY = 'kiddos-real-world-missions-v1';
  const STORY_KEY = 'kiddos-branching-stories-v1';
  const EPISODE_KEY = 'kiddos-cartoon-quests-v1';
  const sounds = ['s', 'm', 'c', 'a', 't'];
  const soundExamples = {
    s: { word: 'sun', choices: ['sun', 'map', 'cat'], prompt: 'Which word starts with /s/?', say: 'sss, sun' },
    m: { word: 'map', choices: ['map', 'sun', 'cat'], prompt: 'Which word starts with /m/?', say: 'mmm, map' },
    c: { word: 'cat', choices: ['cat', 'sun', 'map'], prompt: 'Which word starts with /c/?', say: 'c, cat' },
    a: { word: 'ant', choices: ['ant', 'mop', 'sun'], prompt: 'Which word starts with /a/?', say: 'a as in ant' },
    t: { word: 'tap', choices: ['tap', 'map', 'cat'], prompt: 'Which word starts with /t/?', say: 't, tap' }
  };
  const missions = [
    { id: 's-hunt', label: 'Find three things that start with /s/', detail: 'Look around together and say each word slowly.' },
    { id: 'm-hunt', label: 'Find three things that start with /m/', detail: 'Try a mini sound hunt at home, in the car, or on a walk.' },
    { id: 'word-builder', label: 'Build a short word with objects', detail: 'Use buttons, blocks, or toys to stand for the sounds in sun or map.' }
  ];
  const branches = {
    picnic: 'Sam has a red cap. The cat naps in the sun. Sam and the cat sit.',
    pond: 'Sam and the cat sit by a pond. A frog hops. Sam can see the frog.',
    den: 'The cat is in a den. Sam sits by the cat. The cat can nap.'
  };
  const read = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      return fallback;
    }
  };
  const save = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  };
  let soundStats = read(SOUND_KEY, {});
  if (!soundStats || typeof soundStats !== 'object' || Array.isArray(soundStats)) soundStats = {};
  const missionsDone = read(MISSION_KEY, []);
  const completedMissions = new Set(Array.isArray(missionsDone) ? missionsDone.filter((id) => missions.some((mission) => mission.id === id)) : []);
  const completedStories = new Set(Array.isArray(read(STORY_KEY, [])) ? read(STORY_KEY, []) : []);
  const episodeStats = read(EPISODE_KEY, { completed: 0 });
  let episodeCompletions = Number.isSafeInteger(episodeStats?.completed) && episodeStats.completed >= 0 ? episodeStats.completed : 0;
  const setText = (selector, text) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = text;
  };
  const announce = (selector, text, kind = '') => {
    const element = document.querySelector(selector);
    if (!element) return;
    element.textContent = text;
    element.classList.toggle('good', kind === 'good');
    element.classList.toggle('try', kind === 'try');
  };
  const speak = (text, feedbackSelector) => {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      if (feedbackSelector) announce(feedbackSelector, 'Audio is not available in this browser. You can still read and play.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.78;
    window.speechSynthesis.speak(utterance);
  };
  const getStats = (sound) => {
    const stat = soundStats[sound];
    if (!stat || typeof stat !== 'object') return { attempts: 0, correct: 0, lastSeen: 0 };
    return {
      attempts: Number.isSafeInteger(stat.attempts) ? stat.attempts : 0,
      correct: Number.isSafeInteger(stat.correct) ? stat.correct : 0,
      lastSeen: Number.isSafeInteger(stat.lastSeen) ? stat.lastSeen : 0
    };
  };
  const recordAnswer = (sound, correct) => {
    if (!sounds.includes(sound)) return;
    const stat = getStats(sound);
    stat.attempts += 1;
    if (correct) stat.correct += 1;
    stat.lastSeen = Date.now();
    soundStats[sound] = stat;
    if (!save(SOUND_KEY, soundStats)) {
      announce('#review-feedback', 'Progress could not be saved on this device. You can keep practicing.');
    }
    renderReview();
    renderReport();
  };

  const episodeCaption = document.querySelector('#episode-caption');
  const episodeLines = [
    'Pipkin hops along the path to a sunny picnic.',
    'A bright sun shines above the picnic basket.',
    'Pipkin listens: sss... sun! Which picture starts with /s/?'
  ];
  let episodeTimer;
  const playEpisode = () => {
    if (!episodeCaption) return;
    window.clearTimeout(episodeTimer);
    document.querySelectorAll('.episode-choice').forEach((button) => {
      button.disabled = true;
      button.setAttribute('aria-pressed', 'false');
    });
    announce('#episode-feedback', 'Pipkin’s mini-cartoon is playing. Listen for /s/.');
    let line = 0;
    episodeCaption.textContent = episodeLines[line];
    const showNextLine = () => {
      line += 1;
      if (line < episodeLines.length) {
        episodeCaption.textContent = episodeLines[line];
        episodeTimer = window.setTimeout(showNextLine, 1800);
      } else {
        document.querySelectorAll('.episode-choice').forEach((button) => { button.disabled = false; });
        announce('#episode-feedback', 'The scene is ready! Choose the picture that starts with /s/.');
      }
    };
    episodeTimer = window.setTimeout(showNextLine, 1800);
  };
  document.querySelector('#episode-play')?.addEventListener('click', playEpisode);
  document.querySelector('#episode-replay')?.addEventListener('click', playEpisode);
  document.querySelector('#episode-listen')?.addEventListener('click', () => speak('Pipkin spots a picnic. Sss, sun. Which word starts with s?', '#episode-feedback'));
  document.querySelectorAll('.episode-choice').forEach((button) => {
    button.addEventListener('click', () => {
      const correct = button.dataset.episodeAnswer === 'sun';
      recordAnswer('s', correct);
      if (!correct) {
        announce('#episode-feedback', 'Good looking! Listen for /s/ at the start of sun. Try again.', 'try');
        return;
      }
      document.querySelectorAll('.episode-choice').forEach((choice) => {
        choice.disabled = true;
        choice.setAttribute('aria-pressed', choice === button ? 'true' : 'false');
      });
      episodeCompletions += 1;
      save(EPISODE_KEY, { completed: episodeCompletions, lastCompleted: Date.now() });
      episodeCaption.textContent = 'Pipkin finds the sunny picnic! Sun starts with /s/. What a sound explorer!';
      announce('#episode-feedback', 'Quest complete! You found the /s/ sound. Replay the scene whenever you like.', 'good');
      renderReport();
    });
  });

  const missionList = document.querySelector('#mission-list');
  const renderMissions = () => {
    if (!missionList) return;
    const rows = missions.map((mission) => {
      const label = document.createElement('label');
      label.className = 'mission-item';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = completedMissions.has(mission.id);
      checkbox.setAttribute('aria-label', mission.label);
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) completedMissions.add(mission.id);
        else completedMissions.delete(mission.id);
        if (!save(MISSION_KEY, [...completedMissions])) {
          checkbox.checked = !checkbox.checked;
          if (checkbox.checked) completedMissions.add(mission.id);
          else completedMissions.delete(mission.id);
          announce('#mission-result', 'This browser could not save the mission. You can still try it together.');
          renderMissions();
          return;
        }
        renderMissions();
        renderReport();
      });
      const copy = document.createElement('span');
      const title = document.createElement('strong');
      title.textContent = mission.label;
      const detail = document.createElement('span');
      detail.style.color = 'var(--muted)';
      detail.textContent = mission.detail;
      copy.append(title, document.createElement('br'), detail);
      label.append(checkbox, copy);
      return label;
    });
    missionList.replaceChildren(...rows);
    setText('#mission-result', `${completedMissions.size} of ${missions.length} offline missions checked off. Try them together—there is no rush.`);
  };
  renderMissions();

  let activeReviewSound = 's';
  let reviewRound = 0;
  const chooseReviewSound = () => {
    const practiced = sounds
      .filter((sound) => getStats(sound).attempts > 0)
      .sort((left, right) => {
        const leftStats = getStats(left);
        const rightStats = getStats(right);
        const leftAccuracy = leftStats.correct / leftStats.attempts;
        const rightAccuracy = rightStats.correct / rightStats.attempts;
        return leftAccuracy - rightAccuracy || leftStats.lastSeen - rightStats.lastSeen;
      });
    if (!practiced.length) {
      activeReviewSound = ['s', 'm', 'c', 'a', 't'][reviewRound % sounds.length];
    } else {
      const weakestCount = Math.max(1, Math.ceil(practiced.length / 2));
      const pool = practiced.slice(0, weakestCount);
      activeReviewSound = pool[reviewRound % pool.length];
    }
    reviewRound += 1;
  };
  const renderReview = () => {
    if (!document.querySelector('#review-options')) return;
    chooseReviewSound();
    const item = soundExamples[activeReviewSound];
    setText('#review-sound', `/${activeReviewSound}/`);
    setText('#review-prompt', item.prompt);
    document.querySelector('#review-options').replaceChildren(...item.choices.map((word) => {
      const choice = document.createElement('button');
      choice.type = 'button';
      choice.className = 'choice';
      choice.textContent = word;
      choice.addEventListener('click', () => {
        const correct = word === item.word;
        recordAnswer(activeReviewSound, correct);
        if (correct) {
          announce('#review-feedback', `Yes! ${word} starts with /${activeReviewSound}/. Try another sound when you’re ready.`, 'good');
          renderReview();
        } else {
          announce('#review-feedback', `Good try. Say the word slowly, then listen for /${activeReviewSound}/ at its start.`, 'try');
        }
      });
      return choice;
    }));
  };
  document.querySelector('#review-listen')?.addEventListener('click', () => speak(soundExamples[activeReviewSound].say, '#review-feedback'));
  renderReview();

  const makeTappableStory = (text) => {
    const story = document.querySelector('#branch-story');
    if (!story) return;
    const fragment = document.createDocumentFragment();
    text.split(/(\s+)/).forEach((part) => {
      if (!part || /^\s+$/.test(part)) {
        fragment.append(document.createTextNode(part));
        return;
      }
      const word = document.createElement('button');
      word.type = 'button';
      word.className = 'story-word';
      word.textContent = part;
      word.setAttribute('aria-label', `Hear ${part}`);
      word.addEventListener('click', () => speak(part.replace(/[.,!?]/g, '')));
      fragment.append(word);
    });
    story.replaceChildren(fragment);
  };
  let selectedBranch = 'picnic';
  const renderBranch = () => makeTappableStory(branches[selectedBranch]);
  document.querySelectorAll('.branch-choice').forEach((button) => {
    button.addEventListener('click', () => {
      selectedBranch = button.dataset.branch;
      document.querySelectorAll('.branch-choice').forEach((choice) => choice.setAttribute('aria-pressed', choice === button ? 'true' : 'false'));
      renderBranch();
    });
  });
  renderBranch();
  document.querySelector('#branch-listen')?.addEventListener('click', () => speak(branches[selectedBranch], '#story-feedback'));
  document.querySelector('#branch-read')?.addEventListener('click', () => {
    completedStories.add(selectedBranch);
    if (!save(STORY_KEY, [...completedStories])) {
      announce('#story-feedback', 'This browser could not save story progress, but you can keep reading.');
      return;
    }
    announce('#story-feedback', 'You read your story! Choose another path to make a new one.', 'good');
    renderReport();
  });

  const renderReport = () => {
    const totalAttempts = sounds.reduce((sum, sound) => sum + getStats(sound).attempts, 0);
    const adventures = read('kiddos-phonics-adventures-v1', { completed: [] });
    const adventureCount = Array.isArray(adventures?.completed) ? adventures.completed.length : 0;
    const stories = read(STORY_KEY, []);
    const originalStories = read('kiddos-original-storybook-v1', []);
    const storyCount = (Array.isArray(stories) ? stories.length : 0)
      + (Array.isArray(originalStories) ? originalStories.length : 0);
    const alphabet = read('kiddos-alphabet-adventure-v1', { completed: [] });
    const alphabetCount = Array.isArray(alphabet?.completed)
      ? alphabet.completed.reduce((total, round) => total + (Array.isArray(round)
        ? new Set(round.filter((letter) => /^[a-z]$/.test(letter))).size
        : 0), 0)
      : 0;
    const report = {
      attempts: totalAttempts,
      adventures: adventureCount,
      missions: completedMissions.size,
      episodes: episodeCompletions,
      stories: storyCount,
      alphabet: alphabetCount
    };
    setText('#report-sound-tries', String(report.attempts));
    setText('#report-adventures', `${report.adventures} / 4`);
    setText('#report-missions', `${report.missions} / ${missions.length}`);
    setText('#report-episodes', String(report.episodes));
    setText('#report-stories', String(report.stories));
    setText('#report-alphabet-activities', `${report.alphabet} / 520`);
    const practiced = sounds
      .filter((sound) => getStats(sound).attempts > 0)
      .sort((left, right) => {
        const leftStats = getStats(left);
        const rightStats = getStats(right);
        return leftStats.correct / leftStats.attempts - rightStats.correct / rightStats.attempts;
      });
    const weakest = practiced[0];
    setText('#report-next-step', weakest
      ? `Try a gentle review of /${weakest}/, then look for words with that sound together. This is a practice suggestion, not a score.`
      : 'Start with a short sound safari together. Practice history will suggest a sound to revisit.');
  };

  const captureAnswer = (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    if (target.closest('#safari-options button')) {
      capturedActions.set(event, { kind: 'safari', sound: 's' });
    } else if (target.closest('#check-word')) {
      capturedActions.set(event, { kind: 'build', sound: 'c' });
    } else {
      const sortButton = target.closest('[data-sort-sound]');
      if (sortButton) {
        capturedActions.set(event, { kind: 'sort', sound: document.querySelector('#sort-word')?.textContent?.startsWith('m') ? 'm' : 's' });
      }
    }
  };
  const capturedActions = new WeakMap();
  document.addEventListener('click', captureAnswer, true);
  document.addEventListener('click', (event) => {
    const action = capturedActions.get(event);
    if (!action) return;
    queueMicrotask(() => {
      const selector = action.kind === 'safari' ? '#safari-feedback' : action.kind === 'build' ? '#build-feedback' : '#sort-feedback';
      const feedback = document.querySelector(selector)?.textContent || '';
      const correct = action.kind === 'safari'
        ? feedback.includes('starts with /s/') || feedback.includes('Safari star earned')
        : action.kind === 'build'
          ? feedback.includes('You blended /c/ /a/ /t/')
          : feedback.includes('That’s right!') || feedback.includes('sorted all the words');
      recordAnswer(action.sound, correct);
    });
  });

  renderReport();
})();
