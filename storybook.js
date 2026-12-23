(() => {
  const STORAGE_KEY = 'kiddos-original-storybook-v1';
  const stories = [
    {
      id: 'sams-red-cap', title: 'Sam’s Red Cap', level: 'First readers', pattern: 'Short a · CVC words',
      badge: '🧢', summary: 'Sam, a cat, and a cap have a small sunny-day mix-up.',
      focus: ['Sam', 'cap', 'cat', 'map', 'nap'],
      scenes: [
        { text: 'Sam has a red cap.', character: '🧒', object: '🧢', side: ['☀️', '🌱'], label: 'Sam holds a red cap in the sunshine.', sky: '#dff4ff', ground: '#d9efc8' },
        { text: 'A cat sits by the cap.', character: '🐈', object: '🧢', side: ['🌼', '🪴'], label: 'A curious cat finds Sam’s cap.', sky: '#fff2d6', ground: '#d9efc8' },
        { text: 'The cat naps on a mat.', character: '🐈', object: '🟫', side: ['🧢', '🌼'], label: 'The cat curls up for a nap on a mat.', sky: '#e8f6f7', ground: '#ead9c5' },
        { text: 'Sam has a map for the cat.', character: '🧒', object: '🗺️', side: ['🐈', '🧢'], label: 'Sam shows the cat a little map.', sky: '#dff4ff', ground: '#d9efc8' },
        { text: 'Sam and the cat sit in the sun.', character: '🧒', object: '☀️', side: ['🐈', '🧢'], label: 'Friends sit together in the warm sun.', sky: '#fff2d6', ground: '#d9efc8' }
      ],
      quiz: { question: 'Where did the cat nap?', options: ['On a mat', 'In a boat', 'By a tree'], answer: 'On a mat' }
    },
    {
      id: 'pipkins-big-wish', title: 'Pipkin’s Big Wish', level: 'First readers', pattern: 'Short i · CVC words',
      badge: '🐦', summary: 'Pipkin finds a tiny seed and helps it grow.',
      focus: ['Pipkin', 'big', 'sit', 'little', 'dig'],
      scenes: [
        { text: 'Pipkin sits by a little hill.', character: '🐦', object: '⛰️', side: ['🌤️', '🌱'], label: 'Pipkin rests beside a green hill.', sky: '#dff4ff', ground: '#d9efc8' },
        { text: 'Pipkin finds a little seed.', character: '🐦', object: '🌰', side: ['🔎', '🌷'], label: 'A tiny seed is tucked in the grass.', sky: '#e8f6f7', ground: '#d9efc8' },
        { text: 'Pipkin digs a pit for it.', character: '🐦', object: '🪴', side: ['🌰', '🪏'], label: 'Pipkin makes a small home for the seed.', sky: '#fff2d6', ground: '#c9a882' },
        { text: 'A bit of rain hits the seed.', character: '🐦', object: '🌧️', side: ['🌰', '💧'], label: 'Soft rain gives the seed a drink.', sky: '#dce9f8', ground: '#d9efc8' },
        { text: 'A big green sprig pops up.', character: '🐦', object: '🌱', side: ['🌼', '✨'], label: 'A bright green sprout peeks out.', sky: '#dff4ff', ground: '#d9efc8' }
      ],
      quiz: { question: 'What did Pipkin find?', options: ['A seed', 'A shell', 'A bell'], answer: 'A seed' }
    },
    {
      id: 'ship-in-the-shell', title: 'The Ship in the Shell', level: 'Growing readers', pattern: 'Digraphs · sh, ch, th',
      badge: '🐚', summary: 'A small shell leads a child to a very surprising ship.',
      focus: ['shell', 'ship', 'shines', 'chin', 'this'],
      scenes: [
        { text: 'Mia spots a shell on the shore.', character: '👧', object: '🐚', side: ['🌊', '🪣'], label: 'Mia spots a shell near the blue sea.', sky: '#dff4ff', ground: '#f5dfbd' },
        { text: 'The shell shines in the sun.', character: '👧', object: '🐚', side: ['✨', '☀️'], label: 'The shell glimmers as Mia picks it up.', sky: '#fff2d6', ground: '#f5dfbd' },
        { text: 'A tiny ship sits inside.', character: '👧', object: '⛵', side: ['🐚', '💫'], label: 'A little ship appears inside the shell.', sky: '#e8f6f7', ground: '#f5dfbd' },
        { text: '“This ship can swim!” says Mia.', character: '👧', object: '⛵', side: ['🌊', '🐬'], label: 'The tiny ship sails across the waves.', sky: '#dff4ff', ground: '#96d4e4' },
        { text: 'Mia and the ship splash past the fish.', character: '👧', object: '⛵', side: ['🐠', '🐚'], label: 'Mia waves as the ship glides by a fish.', sky: '#d9f3f5', ground: '#96d4e4' }
      ],
      quiz: { question: 'What was inside the shell?', options: ['A tiny ship', 'A red hat', 'A little drum'], answer: 'A tiny ship' }
    },
    {
      id: 'max-and-six-buns', title: 'Max and the Six Buns', level: 'Growing readers', pattern: 'Short vowels · final x',
      badge: '🧁', summary: 'Max packs six buns for a picnic with new friends.',
      focus: ['Max', 'six', 'box', 'mix', 'picnic'],
      scenes: [
        { text: 'Max has six hot buns.', character: '🧑‍🍳', object: '🧁', side: ['6️⃣', '🍽️'], label: 'Max counts six warm buns on the table.', sky: '#fff2d6', ground: '#ead9c5' },
        { text: 'Max puts the buns in a box.', character: '🧑‍🍳', object: '📦', side: ['🧁', '🎀'], label: 'The buns fit in a little picnic box.', sky: '#e8f6f7', ground: '#d9efc8' },
        { text: 'A fox spots the box.', character: '🦊', object: '📦', side: ['🌳', '🧁'], label: 'A friendly fox peeks around the tree.', sky: '#dff4ff', ground: '#d9efc8' },
        { text: 'Max and the fox mix jam and nuts.', character: '🧑‍🍳', object: '🥣', side: ['🦊', '🍓'], label: 'They make a tasty picnic snack together.', sky: '#fff2d6', ground: '#d9efc8' },
        { text: 'Six buns make a fine picnic.', character: '🧑‍🍳', object: '🧺', side: ['🦊', '🌼'], label: 'Max and the fox share their picnic in the park.', sky: '#dff4ff', ground: '#d9efc8' }
      ],
      quiz: { question: 'Who spots the box?', options: ['A fox', 'A duck', 'A frog'], answer: 'A fox' }
    },
    {
      id: 'rain-for-the-garden', title: 'Rain for the Garden', level: 'Growing readers', pattern: 'Vowel team · ai',
      badge: '🌧️', summary: 'A gentle rain helps a garden bloom before the garden party.',
      focus: ['rain', 'paint', 'train', 'snail', 'wait'],
      scenes: [
        { text: 'Nia and Jay wait to plant seeds.', character: '👧', object: '🌱', side: ['🌧️', '🪴'], label: 'Nia and Jay wait by a neat row of seeds.', sky: '#dff4ff', ground: '#c9a882' },
        { text: 'They paint a sign that says “Grow!”', character: '🧒', object: '🪧', side: ['🎨', '🌷'], label: 'The friends paint a bright garden sign.', sky: '#fff2d6', ground: '#d9efc8' },
        { text: 'A soft rain taps on the soil.', character: '👧', object: '🌧️', side: ['🌱', '☂️'], label: 'A quiet rain falls over the tiny seeds.', sky: '#dce9f8', ground: '#c9a882' },
        { text: 'A snail waits by a green leaf.', character: '🐌', object: '🍃', side: ['💧', '🌼'], label: 'A little snail explores the shiny leaves.', sky: '#e8f6f7', ground: '#d9efc8' },
        { text: 'Nia and Jay see the garden shine.', character: '👧', object: '🌻', side: ['🧒', '🐌'], label: 'The garden is ready for its sunny party.', sky: '#fff2d6', ground: '#d9efc8' }
      ],
      quiz: { question: 'What helps the seeds grow?', options: ['The soft rain', 'A toy train', 'A big cake'], answer: 'The soft rain' }
    },
    {
      id: 'kite-at-night', title: 'The Kite at Night', level: 'Growing readers', pattern: 'Magic e · long i',
      badge: '🪁', summary: 'A kite gets away at dusk, and friends work together to bring it home.',
      focus: ['kite', 'smile', 'line', 'shine', 'time'],
      scenes: [
        { text: 'Ike has a kite with a fine red tail.', character: '🧒', object: '🪁', side: ['🌳', '☁️'], label: 'Ike holds a red kite on a breezy hill.', sky: '#dff4ff', ground: '#d9efc8' },
        { text: 'The kite rises high in the sky.', character: '🧒', object: '🪁', side: ['💨', '🌤️'], label: 'The kite lifts above the trees.', sky: '#cfe9ff', ground: '#d9efc8' },
        { text: 'A gust pulls the line from Ike.', character: '🧒', object: '🪁', side: ['💨', '🌲'], label: 'The wind carries the kite toward the woods.', sky: '#dce9f8', ground: '#b8d5a5' },
        { text: 'Mia shines a light by the pine.', character: '👧', object: '🔦', side: ['🌲', '🪁'], label: 'Mia spots the kite near a tall pine tree.', sky: '#45577a', ground: '#526b58' },
        { text: 'Ike and Mia smile as they bring it home.', character: '🧒', object: '🪁', side: ['👧', '🌙'], label: 'The kite is safe, and the friends walk home.', sky: '#45577a', ground: '#526b58' }
      ],
      quiz: { question: 'Where did Mia find the kite?', options: ['By a pine tree', 'In a pond', 'On a train'], answer: 'By a pine tree' }
    },
    {
      id: 'team-of-green-seeds', title: 'A Team of Green Seeds', level: 'Growing readers', pattern: 'Vowel teams · ee, ea',
      badge: '🌿', summary: 'A class makes a seed team and grows greens for the town.',
      focus: ['team', 'green', 'seed', 'dream', 'leaves'],
      scenes: [
        { text: 'A team of kids sees green seeds.', character: '🧒', object: '🌰', side: ['👧', '🪴'], label: 'Friends gather seeds for their garden.', sky: '#e8f6f7', ground: '#d9efc8' },
        { text: 'They read each seed tag.', character: '👧', object: '🏷️', side: ['📖', '🌱'], label: 'The team reads the labels before planting.', sky: '#fff2d6', ground: '#d9efc8' },
        { text: 'Each seed sleeps deep in the soil.', character: '🧒', object: '🌱', side: ['💧', '☀️'], label: 'The seeds rest under soft, dark soil.', sky: '#dff4ff', ground: '#9e805f' },
        { text: 'Green leaves peek up to meet the sun.', character: '👧', object: '🌿', side: ['✨', '🐝'], label: 'Fresh green leaves reach into the sunshine.', sky: '#fff2d6', ground: '#d9efc8' },
        { text: 'The team shares each pea and bean.', character: '🧒', object: '🫛', side: ['👧', '🧺'], label: 'Everyone shares the food they grew.', sky: '#dff4ff', ground: '#d9efc8' }
      ],
      quiz: { question: 'What did the team grow?', options: ['Peas and beans', 'A kite', 'A red cap'], answer: 'Peas and beans' }
    },
    {
      id: 'cloud-and-the-crown', title: 'Cloud and the Crown', level: 'Growing readers', pattern: 'Diphthongs · ou, ow',
      badge: '👑', summary: 'A cloud and a mouse help return a lost crown to its owner.',
      focus: ['cloud', 'found', 'round', 'town', 'crown'],
      scenes: [
        { text: 'A little cloud floats over the town.', character: '☁️', object: '🏘️', side: ['🌤️', '🕊️'], label: 'A fluffy cloud sails over a quiet town.', sky: '#dff4ff', ground: '#d9efc8' },
        { text: 'A mouse finds a gold crown.', character: '🐭', object: '👑', side: ['🌼', '🔎'], label: 'A small mouse spots a shiny crown.', sky: '#fff2d6', ground: '#d9efc8' },
        { text: 'They look all around for its owner.', character: '🐭', object: '👑', side: ['🏘️', '☁️'], label: 'The mouse asks neighbors around town.', sky: '#e8f6f7', ground: '#d9efc8' },
        { text: 'A queen waves from a brown tower.', character: '👸', object: '🏰', side: ['🐭', '👑'], label: 'The queen sees her crown from the tower.', sky: '#dff4ff', ground: '#c8b7d9' },
        { text: 'The mouse brings the crown down.', character: '🐭', object: '👑', side: ['👸', '☁️'], label: 'The queen thanks the mouse for helping.', sky: '#fff2d6', ground: '#d9efc8' }
      ],
      quiz: { question: 'Who found the crown?', options: ['A mouse', 'A fish', 'A dog'], answer: 'A mouse' }
    },
    {
      id: 'fern-and-the-storm', title: 'Fern and the Storm', level: 'Growing readers', pattern: 'R-controlled vowels · ar, or, er',
      badge: '🌳', summary: 'Fern and a bird find a safe place when a storm rolls in.',
      focus: ['Fern', 'storm', 'bird', 'dark', 'corner'],
      scenes: [
        { text: 'Fern walks past a tall tree.', character: '🧒', object: '🌳', side: ['🐦', '🌾'], label: 'Fern walks through a green field.', sky: '#dff4ff', ground: '#d9efc8' },
        { text: 'A bird chirps by the garden.', character: '🐦', object: '🌷', side: ['🧒', '🪺'], label: 'A small bird hops near the flowers.', sky: '#fff2d6', ground: '#d9efc8' },
        { text: 'A dark storm starts to form.', character: '🧒', object: '⛈️', side: ['🐦', '🌲'], label: 'Gray clouds gather above the field.', sky: '#8591aa', ground: '#b8c5a5' },
        { text: 'Fern and the bird shelter in a barn.', character: '🧒', object: '🛖', side: ['🐦', '🌧️'], label: 'They wait safely in a warm barn.', sky: '#8591aa', ground: '#b8c5a5' },
        { text: 'The storm is over; the birds sing.', character: '🐦', object: '🌈', side: ['🧒', '🌤️'], label: 'Sunshine and birds return after the rain.', sky: '#dff4ff', ground: '#d9efc8' }
      ],
      quiz: { question: 'Where did Fern and the bird shelter?', options: ['In a barn', 'On a boat', 'In a cave'], answer: 'In a barn' }
    },
    {
      id: 'dragon-who-tries', title: 'The Dragon Who Tries', level: 'Brave readers', pattern: 'Blends · trigraphs · -ing endings',
      badge: '🐉', summary: 'A young dragon practices patiently until the whole village can fly a kite.',
      focus: ['dragon', 'three', 'brush', 'splash', 'trying'],
      scenes: [
        { text: 'Drew the dragon dreams of flying.', character: '🐉', object: '☁️', side: ['🪁', '✨'], label: 'Drew watches a kite dance in the breeze.', sky: '#dff4ff', ground: '#d9efc8' },
        { text: 'Three friends bring a bright kite.', character: '🐉', object: '🪁', side: ['🧒', '👧'], label: 'Friends bring a kite to help Drew practice.', sky: '#fff2d6', ground: '#d9efc8' },
        { text: 'Drew tries a soft, slow breath.', character: '🐉', object: '💨', side: ['🪁', '🌿'], label: 'Drew breathes gently so the kite can lift.', sky: '#e8f6f7', ground: '#d9efc8' },
        { text: 'The kite swings, spins, and rises.', character: '🐉', object: '🪁', side: ['✨', '🌤️'], label: 'The bright kite rises above the trees.', sky: '#dff4ff', ground: '#d9efc8' },
        { text: 'Drew is proud of the friends’ brave trying.', character: '🐉', object: '🎉', side: ['🧒', '🪁'], label: 'The village cheers for Drew and the team.', sky: '#fff2d6', ground: '#d9efc8' }
      ],
      quiz: { question: 'What did Drew and the friends fly?', options: ['A bright kite', 'A paper boat', 'A red balloon'], answer: 'A bright kite' }
    }
  ];

  const readCompleted = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return new Set(Array.isArray(saved) ? saved.filter((id) => stories.some((story) => story.id === id)) : []);
    } catch (error) {
      return new Set();
    }
  };
  const completed = readCompleted();
  let activeStoryIndex = 0;
  let activeScene = 0;
  let autoplay = false;
  let autoplayTimer;
  let utterance;
  const storyLibrary = document.getElementById('story-library');
  const reader = document.getElementById('story-reader');
  const setText = (selector, text) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = text;
  };
  const speak = (text) => {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setText('#reader-feedback', 'Audio is not available in this browser. You can still read the story.');
      return false;
    }
    window.speechSynthesis.cancel();
    utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.78;
    window.speechSynthesis.speak(utterance);
    return true;
  };
  const stopStory = () => {
    autoplay = false;
    window.clearTimeout(autoplayTimer);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    document.getElementById('story-play').textContent = '▶ Play story';
  };
  const updateStoryProgress = () => {
    setText('#story-progress', `${completed.size} of ${stories.length} stories read`);
    document.querySelector('[role="progressbar"]').setAttribute('aria-valuenow', String(completed.size));
    document.getElementById('story-meter').style.width = `${completed.size / stories.length * 100}%`;
    renderLibrary();
  };
  const renderLibrary = () => {
    storyLibrary.replaceChildren(...stories.map((story, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'story-card';
      button.setAttribute('aria-pressed', String(index === activeStoryIndex && !reader.hidden));
      const badge = document.createElement('span');
      badge.className = 'story-emoji';
      badge.textContent = story.badge;
      const title = document.createElement('strong');
      title.textContent = `${completed.has(story.id) ? '✓ ' : ''}${story.title}`;
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = story.pattern;
      const summary = document.createElement('span');
      summary.className = 'muted';
      summary.textContent = `${story.level} · ${story.summary}`;
      button.append(badge, title, tag, summary);
      button.addEventListener('click', () => openStory(index));
      return button;
    }));
  };
  const renderCaption = (story, scene) => {
    const container = document.getElementById('scene-caption');
    const normalizeWord = (word) => word.toLowerCase().replace(/[^a-z]/g, '');
    const targetWords = new Set(story.focus.map(normalizeWord));
    const fragment = document.createDocumentFragment();
    scene.text.split(/(\s+)/).forEach((part) => {
      if (!part || /^\s+$/.test(part)) {
        fragment.append(document.createTextNode(part));
        return;
      }
      const word = document.createElement('button');
      word.type = 'button';
      word.className = `story-word${targetWords.has(normalizeWord(part)) ? ' target-word' : ''}`;
      word.textContent = part;
      word.setAttribute('aria-label', `Hear ${part}`);
      word.addEventListener('click', () => speak(part.replace(/[^a-z']/gi, '')));
      fragment.append(word);
    });
    container.replaceChildren(fragment);
  };
  const renderScene = () => {
    const story = stories[activeStoryIndex];
    const scene = story.scenes[activeScene];
    reader.hidden = false;
    setText('#reader-title', story.title);
    setText('#reader-tag', story.pattern);
    setText('#reader-summary', story.summary);
    setText('#reader-number', `Scene ${activeScene + 1} of ${story.scenes.length}`);
    const sceneCard = document.getElementById('story-scene');
    sceneCard.style.setProperty('--scene-sky', scene.sky);
    sceneCard.style.setProperty('--scene-ground', scene.ground);
    sceneCard.setAttribute('aria-label', scene.label);
    setText('#scene-character', scene.character);
    setText('#scene-object', scene.object);
    document.getElementById('scene-side').replaceChildren(...scene.side.map((symbol) => {
      const item = document.createElement('span');
      item.textContent = symbol;
      return item;
    }));
    renderCaption(story, scene);
    document.getElementById('scene-counter').replaceChildren(...story.scenes.map((_, index) => {
      const marker = document.createElement('span');
      if (index === activeScene) marker.className = 'current';
      else if (index < activeScene) marker.className = 'read';
      marker.setAttribute('aria-label', `Scene ${index + 1}${index < activeScene ? ' read' : ''}`);
      return marker;
    }));
    document.getElementById('scene-previous').disabled = activeScene === 0;
    document.getElementById('scene-next').textContent = activeScene === story.scenes.length - 1 ? 'Story question →' : 'Next scene →';
    document.getElementById('story-quiz').hidden = activeScene !== story.scenes.length - 1;
    renderQuiz();
    renderLibrary();
  };
  const renderQuiz = () => {
    const story = stories[activeStoryIndex];
    setText('#quiz-question', story.quiz.question);
    setText('#quiz-instruction', 'Choose an answer. You can return to any scene to listen again.');
    const container = document.getElementById('quiz-choices');
    const shuffledOptions = [...story.quiz.options].sort((a, b) => a.localeCompare(b));
    container.replaceChildren(...shuffledOptions.map((option) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'action';
      button.textContent = option;
      button.addEventListener('click', () => {
        if (option !== story.quiz.answer) {
          setText('#quiz-feedback', 'Good try! You can listen to the last scene again, then choose once more.');
          document.getElementById('quiz-feedback').className = 'feedback try';
          return;
        }
        completed.add(story.id);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
          setText('#quiz-feedback', `Great reading! You finished “${story.title}.” Pick another story whenever you’re ready.`);
          document.getElementById('quiz-feedback').className = 'feedback good';
          container.querySelectorAll('button').forEach((choice) => { choice.disabled = true; });
          updateStoryProgress();
        } catch (error) {
          setText('#quiz-feedback', 'Correct! This device could not save story progress.');
          document.getElementById('quiz-feedback').className = 'feedback try';
        }
      });
      return button;
    }));
    setText('#quiz-feedback', '');
    document.getElementById('quiz-feedback').className = 'feedback';
  };
  const openStory = (index) => {
    stopStory();
    activeStoryIndex = index;
    activeScene = 0;
    setText('#reader-feedback', 'Listen to each scene, or read the words together.');
    document.getElementById('reader-feedback').className = 'feedback';
    renderScene();
    reader.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const goToScene = (index) => {
    const story = stories[activeStoryIndex];
    if (index < 0 || index >= story.scenes.length) return;
    activeScene = index;
    renderScene();
    if (autoplay) readCurrentAndContinue();
  };
  const readCurrentAndContinue = () => {
    if (!autoplay) return;
    const story = stories[activeStoryIndex];
    const scene = story.scenes[activeScene];
    setText('#reader-feedback', `Reading scene ${activeScene + 1}. Listen for the highlighted sound pattern.`);
    const advance = () => {
      if (!autoplay) return;
      if (activeScene < story.scenes.length - 1) {
        activeScene += 1;
        renderScene();
        autoplayTimer = window.setTimeout(readCurrentAndContinue, 250);
      } else {
        autoplay = false;
        document.getElementById('story-play').textContent = '↻ Read story again';
        document.getElementById('story-quiz').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setText('#reader-feedback', 'Story finished! Try the gentle story question below.');
      }
    };
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      autoplayTimer = window.setTimeout(advance, Math.max(2300, scene.text.length * 75));
      return;
    }
    window.speechSynthesis.cancel();
    utterance = new SpeechSynthesisUtterance(scene.text);
    utterance.lang = 'en-US';
    utterance.rate = 0.78;
    utterance.onend = advance;
    utterance.onerror = advance;
    window.speechSynthesis.speak(utterance);
  };

  document.getElementById('story-play').addEventListener('click', () => {
    if (autoplay) {
      stopStory();
      setText('#reader-feedback', 'Story paused. Continue whenever you like.');
      return;
    }
    if (document.getElementById('story-play').textContent.includes('Read story again')) {
      activeScene = 0;
      renderScene();
    }
    autoplay = true;
    document.getElementById('story-play').textContent = 'Ⅱ Pause story';
    readCurrentAndContinue();
  });
  document.getElementById('story-listen-scene').addEventListener('click', () => {
    stopStory();
    speak(stories[activeStoryIndex].scenes[activeScene].text);
  });
  document.getElementById('story-stop').addEventListener('click', () => {
    stopStory();
    setText('#reader-feedback', 'Story stopped. Choose a scene or play again whenever you’re ready.');
  });
  document.getElementById('scene-previous').addEventListener('click', () => {
    stopStory();
    goToScene(activeScene - 1);
  });
  document.getElementById('scene-next').addEventListener('click', () => {
    stopStory();
    if (activeScene < stories[activeStoryIndex].scenes.length - 1) goToScene(activeScene + 1);
    else {
      document.getElementById('story-quiz').hidden = false;
      document.getElementById('story-quiz').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
  renderLibrary();
  updateStoryProgress();
})();
