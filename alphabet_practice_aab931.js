(() => {
  const STORAGE_KEY = 'kiddos-alphabet-adventure-v1';
  const letters = 'abcdefghijklmnopqrstuvwxyz'.split('');
  const letterData = [
    ['apple', 'a', 'vowel'], ['ball', 'b', 'consonant'], ['cat', 'c', 'consonant'],
    ['dog', 'd', 'consonant'], ['egg', 'e', 'vowel'], ['fish', 'f', 'consonant'],
    ['goat', 'g', 'consonant'], ['hat', 'h', 'consonant'], ['igloo', 'i', 'vowel'],
    ['jam', 'j', 'consonant'], ['kite', 'k', 'consonant'], ['leaf', 'l', 'consonant'],
    ['moon', 'm', 'consonant'], ['nest', 'n', 'consonant'], ['octopus', 'o', 'vowel'],
    ['pig', 'p', 'consonant'], ['queen', 'kw', 'consonant'], ['rabbit', 'r', 'consonant'],
    ['sun', 's', 'consonant'], ['top', 't', 'consonant'], ['umbrella', 'u', 'vowel'],
    ['van', 'v', 'consonant'], ['web', 'w', 'consonant'], ['xylophone', 'z', 'consonant'],
    ['yak', 'y', 'consonant'], ['zebra', 'z', 'consonant']
  ].map(([word, sound, kind], index) => ({ letter: letters[index], word, sound, kind, position: index + 1 }));

  const rounds = [
    { title: 'Find the lowercase match', mode: 'lowercase' },
    { title: 'Find the uppercase match', mode: 'uppercase' },
    { title: 'Hear the first sound', mode: 'hear-first' },
    { title: 'Match letter to picture word', mode: 'letter-word' },
    { title: 'Vowel or consonant?', mode: 'vowel-consonant' },
    { title: 'Find its alphabet neighbors', mode: 'before' },
    { title: 'What comes next?', mode: 'after' },
    { title: 'Find the missing letter', mode: 'missing' },
    { title: 'Choose a word that starts with it', mode: 'starts-word' },
    { title: 'Spot the letter in a word', mode: 'in-word' },
    { title: 'Hear the letter name', mode: 'letter-name' },
    { title: 'Find its alphabet position', mode: 'position' },
    { title: 'Match the sound clue', mode: 'sound-clue' },
    { title: 'Pick the matching letter pair', mode: 'pair' },
    { title: 'Choose a word with the same first sound', mode: 'same-sound' },
    { title: 'Find the first letter', mode: 'first-letter' },
    { title: 'Find the letter in the alphabet line', mode: 'alphabet-line' },
    { title: 'Build a word from its first sound', mode: 'build-word' },
    { title: 'Read the letter in a short sentence', mode: 'sentence' },
    { title: 'Review: sound, name, and word', mode: 'review' }
  ];

  const readProgress = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const completed = Array.isArray(saved.completed) ? saved.completed : [];
      return {
        completed: rounds.map((_, index) => {
          const set = new Set(Array.isArray(completed[index]) ? completed[index].filter((letter) => letters.includes(letter)) : []);
          return letters.filter((letter) => set.has(letter));
        })
      };
    } catch (error) {
      return { completed: rounds.map(() => []) };
    }
  };
  const progress = readProgress();
  const saveProgress = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      return true;
    } catch (error) {
      feedback.textContent = 'This device could not save progress. You can keep practicing, but it may not be remembered.';
      feedback.className = 'feedback try';
      return false;
    }
  };
  const nav = document.getElementById('exercise-nav');
  const map = document.getElementById('alphabet-map');
  const choices = document.getElementById('answer-choices');
  const feedback = document.getElementById('answer-feedback');
  let activeRound = 0;
  let activeLetter = 0;
  let currentQuestion;
  let answered = false;

  const distractorLetters = (index, offsets = [1, 3, 7]) =>
    offsets.map((offset) => letters[(index + offset) % letters.length]);
  const shuffled = (values, seed) => {
    const result = [...new Set(values)];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swap = (seed * 7 + index * 11) % (index + 1);
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result;
  };
  const wordOptions = (index) => shuffled([
    letterData[index].word,
    letterData[(index + 5) % 26].word,
    letterData[(index + 11) % 26].word,
    letterData[(index + 19) % 26].word
  ], index + activeRound);
  const numericOptions = (index) => {
    const answer = index + 1;
    const distractors = shuffled(
      [index, index + 2, index - 1, index + 3, index - 2, index + 4]
        .filter((position) => position >= 1 && position <= 26 && position !== answer)
        .map(String),
      index + activeRound
    ).slice(0, 3);
    return shuffled([String(answer), ...distractors], index + activeRound);
  };
  const makeQuestion = (index, roundIndex) => {
    const data = letterData[index];
    const lowerChoices = shuffled([data.letter, ...distractorLetters(index)], index + roundIndex);
    const upperChoices = lowerChoices.map((letter) => letter.toUpperCase());
    const wordChoices = wordOptions(index);
    const selectedRound = rounds[roundIndex];
    const question = { title: selectedRound.title, prompt: '', display: data.letter.toUpperCase(), example: '', choices: [], answer: '', say: data.letter };
    switch (selectedRound.mode) {
      case 'lowercase':
        question.prompt = 'Choose the lowercase letter that matches.';
        question.choices = lowerChoices;
        question.answer = data.letter;
        question.example = data.letter === 'x'
          ? 'X starts xylophone with /z/ in this special example.'
          : `${data.letter.toUpperCase()} makes /${data.sound}/`;
        break;
      case 'uppercase':
        question.prompt = 'Choose the capital letter that matches.';
        question.display = data.letter;
        question.choices = upperChoices;
        question.answer = data.letter.toUpperCase();
        question.example = data.word;
        break;
      case 'hear-first':
        question.prompt = `Listen to the word. What sound starts ${data.word}?`;
        question.display = '🔊';
        question.choices = lowerChoices;
        question.answer = data.letter;
        question.example = data.word;
        question.say = data.word;
        break;
      case 'letter-word':
      case 'starts-word':
      case 'same-sound':
      case 'build-word':
        question.prompt = selectedRound.mode === 'same-sound'
          ? `Which word begins with the same sound as ${data.word}?`
          : `Which word begins with /${data.sound}/?`;
        question.display = `/${data.sound}/`;
        question.choices = wordChoices;
        question.answer = data.word;
        question.example = `Letter ${data.letter.toUpperCase()} · ${data.word}`;
        question.say = `${data.letter}, ${data.word}`;
        break;
      case 'vowel-consonant':
        question.prompt = `Is ${data.letter.toUpperCase()} a vowel or a consonant?`;
        question.choices = shuffled(['vowel', 'consonant'], index + roundIndex);
        question.answer = data.kind;
        question.example = `${data.letter.toUpperCase()} is a ${data.kind}.`;
        question.say = data.letter;
        break;
      case 'before': {
        const previous = letters[(index + 25) % 26];
        const following = letters[(index + 1) % 26];
        question.prompt = index === 0
          ? 'A is the first letter. What comes just after A?'
          : `What letter comes just before ${data.letter.toUpperCase()}?`;
        question.choices = shuffled([index === 0 ? following : previous, index === 0 ? previous : following, letters[(index + 4) % 26], letters[(index + 9) % 26]], index + roundIndex);
        question.answer = index === 0 ? following : previous;
        question.example = index === 0 ? 'A, B, C' : `${previous.toUpperCase()}, ${data.letter.toUpperCase()}, ${following.toUpperCase()}`;
        break;
      }
      case 'after': {
        const previous = letters[(index + 25) % 26];
        const following = letters[(index + 1) % 26];
        question.prompt = index === 25
          ? 'Z is the last letter. What comes just before Z?'
          : `What letter comes just after ${data.letter.toUpperCase()}?`;
        question.choices = shuffled([index === 25 ? previous : following, index === 25 ? following : previous, letters[(index + 4) % 26], letters[(index + 9) % 26]], index + roundIndex);
        question.answer = index === 25 ? previous : following;
        question.example = index === 25 ? 'X, Y, Z' : `${previous.toUpperCase()}, ${data.letter.toUpperCase()}, ${following.toUpperCase()}`;
        break;
      }
      case 'missing':
      case 'alphabet-line': {
        const line = index === 0
          ? '___ · B · C'
          : index === 25
            ? 'X · Y · ___'
            : `${letters[index - 1].toUpperCase()} · ___ · ${letters[index + 1].toUpperCase()}`;
        question.prompt = selectedRound.mode === 'missing'
          ? `Fill the missing letter: ${line}`
          : `Which letter belongs in the alphabet line? ${line}`;
        question.display = line;
        question.choices = shuffled([data.letter, letters[(index + 3) % 26], letters[(index + 7) % 26], letters[(index + 12) % 26]], index + roundIndex);
        question.answer = data.letter;
        question.example = 'Say the letters in order.';
        break;
      }
      case 'in-word':
        question.prompt = `Which word has the letter ${data.letter.toUpperCase()} in it?`;
        question.choices = wordChoices;
        question.answer = data.word;
        question.example = `${data.word} has the letter ${data.letter.toUpperCase()}.`;
        question.say = data.word;
        break;
      case 'letter-name':
        question.prompt = `Which letter name do you hear?`;
        question.display = '🔊';
        question.choices = upperChoices;
        question.answer = data.letter.toUpperCase();
        question.example = 'Listen, then choose its name.';
        question.say = data.letter;
        break;
      case 'position':
        question.prompt = `What is ${data.letter.toUpperCase()}’s place in the alphabet?`;
        question.choices = numericOptions(index);
        question.answer = String(data.position);
        question.example = `${data.letter.toUpperCase()} is letter ${data.position}.`;
        question.say = `${data.letter}, number ${data.position}`;
        break;
      case 'sound-clue':
        question.prompt = `Which letter begins the word ${data.word}?`;
        question.display = data.word;
        question.choices = upperChoices;
        question.answer = data.letter.toUpperCase();
        question.example = `Listen for /${data.sound}/ at the start.`;
        question.say = data.word;
        break;
      case 'pair':
        question.prompt = `Choose the matching capital and lowercase pair for ${data.word}.`;
        question.choices = shuffled([
          `${data.letter.toUpperCase()} ${data.letter}`,
          `${data.letter.toUpperCase()} ${letters[(index + 2) % 26]}`,
          `${letters[(index + 3) % 26].toUpperCase()} ${data.letter}`,
          `${letters[(index + 4) % 26].toUpperCase()} ${letters[(index + 4) % 26]}`
        ], index + roundIndex);
        question.answer = `${data.letter.toUpperCase()} ${data.letter}`;
        question.example = `${data.letter.toUpperCase()} ${data.letter} · ${data.word}`;
        break;
      case 'first-letter':
        question.prompt = `What is the first letter in ${data.word}?`;
        question.display = data.word;
        question.choices = upperChoices;
        question.answer = data.letter.toUpperCase();
        question.example = `${data.word} begins with ${data.letter.toUpperCase()}.`;
        question.say = data.word;
        break;
      case 'sentence':
        question.prompt = `Listen to the sentence. Which word starts with /${data.sound}/?`;
        question.display = `“${data.word} is here.”`;
        question.choices = wordChoices;
        question.answer = data.word;
        question.example = `The first sound in ${data.word} is /${data.sound}/.`;
        question.say = `${data.word} is here.`;
        break;
      case 'review':
        question.prompt = `Pick the word that starts with ${data.letter.toUpperCase()}.`;
        question.display = `${data.letter.toUpperCase()} · /${data.sound}/`;
        question.choices = wordChoices;
        question.answer = data.word;
        question.example = `${data.letter} says /${data.sound}/ in ${data.word}.`;
        question.say = `${data.letter}, ${data.sound}, ${data.word}`;
        break;
      default:
        question.prompt = 'Choose the matching letter.';
        question.choices = lowerChoices;
        question.answer = data.letter;
        question.example = data.word;
    }
    return question;
  };

  const completedInRound = (roundIndex) => new Set(progress.completed[roundIndex]);
  const totalCompleted = () => progress.completed.reduce((total, round) => total + round.length, 0);
  const findNextLetter = (roundIndex, start = 0) => {
    const completed = completedInRound(roundIndex);
    for (let offset = 0; offset < letters.length; offset += 1) {
      const index = (start + offset) % letters.length;
      if (!completed.has(letters[index])) return index;
    }
    return start % letters.length;
  };
  const speak = (text) => {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      feedback.textContent = 'Audio is not available in this browser. You can still read and play.';
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.74;
    window.speechSynthesis.speak(utterance);
  };
  const updateOverallProgress = () => {
    const completed = totalCompleted();
    document.getElementById('overall-progress').textContent = `${completed} of 520 letter activities practiced`;
    document.querySelector('[role="progressbar"]').setAttribute('aria-valuenow', String(completed));
    document.getElementById('overall-meter').style.width = `${completed / 520 * 100}%`;
    const row = document.getElementById('letter-progress');
    row.replaceChildren(...letters.map((letter, index) => {
      const dot = document.createElement('span');
      if (progress.completed[activeRound].includes(letter)) dot.className = 'done';
      dot.setAttribute('aria-label', `${letter.toUpperCase()}: ${progress.completed[activeRound].includes(letter) ? 'practiced' : 'not yet practiced'}`);
      if (index === activeLetter) dot.style.outline = '2px solid #835500';
      return dot;
    }));
    document.querySelectorAll('.exercise-tab').forEach((button, index) => {
      const finished = progress.completed[index].length === 26;
      button.dataset.done = String(finished);
      button.setAttribute('aria-label', `Exercise ${index + 1}: ${rounds[index].title}; ${progress.completed[index].length} of 26 letters practiced`);
    });
    document.querySelectorAll('.letter-tile').forEach((button, index) => {
      const done = progress.completed[activeRound].includes(letters[index]);
      button.setAttribute('aria-label', `${done ? 'Practiced' : 'Practice'} ${letters[index].toUpperCase()}`);
      button.setAttribute('aria-current', index === activeLetter ? 'true' : 'false');
    });
  };
  const renderRoundNav = () => {
    nav.replaceChildren(...rounds.map((round, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'exercise-tab';
      button.textContent = String(index + 1);
      button.setAttribute('aria-current', index === activeRound ? 'step' : 'false');
      button.title = round.title;
      button.addEventListener('click', () => {
        activeRound = index;
        activeLetter = findNextLetter(index);
        feedback.textContent = 'Take your time. You can listen again.';
        feedback.className = 'feedback';
        render();
      });
      return button;
    }));
  };
  const renderLetterMap = () => {
    map.replaceChildren(...letters.map((letter, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'letter-tile';
      button.textContent = letter.toUpperCase();
      button.addEventListener('click', () => {
        activeLetter = index;
        feedback.textContent = 'Take your time. You can listen again.';
        feedback.className = 'feedback';
        render();
      });
      return button;
    }));
  };
  const answerQuestion = (selected, button) => {
    if (answered) return;
    if (selected !== currentQuestion.answer) {
      feedback.textContent = 'Good try! Listen again, look at the letter, and try another answer.';
      feedback.className = 'feedback try';
      button.setAttribute('aria-pressed', 'true');
      return;
    }
    answered = true;
    const completed = completedInRound(activeRound);
    completed.add(letters[activeLetter]);
    progress.completed[activeRound] = [...completed];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      feedback.textContent = 'Correct! This device could not save progress, so it may not be remembered.';
      feedback.className = 'feedback try';
      return;
    }
    feedback.textContent = `Wonderful! ${currentQuestion.example}`;
    feedback.className = 'feedback good';
    choices.querySelectorAll('button').forEach((choice) => {
      choice.disabled = true;
      if (choice === button) choice.setAttribute('aria-pressed', 'true');
    });
    updateOverallProgress();
    if (completed.size === letters.length) {
      feedback.textContent = `You practiced all 26 letters in “${rounds[activeRound].title}”! Choose another round, or visit any letter again.`;
    }
  };
  const render = () => {
    const data = letterData[activeLetter];
    currentQuestion = makeQuestion(activeLetter, activeRound);
    answered = progress.completed[activeRound].includes(data.letter);
    document.getElementById('round-label').textContent = `Round ${activeRound + 1} of ${rounds.length} · ${progress.completed[activeRound].length} of 26 letters done`;
    document.getElementById('activity-title').textContent = rounds[activeRound].title;
    document.getElementById('activity-instructions').textContent = currentQuestion.prompt;
    document.getElementById('round-count').textContent = `Letter ${activeLetter + 1} of 26`;
    document.getElementById('target-prompt').textContent = currentQuestion.prompt;
    document.getElementById('target-display').textContent = currentQuestion.display;
    document.getElementById('target-example').textContent = currentQuestion.example;
    document.getElementById('previous-letter').disabled = activeLetter === 0;
    document.getElementById('next-letter').textContent = activeLetter === 25 ? 'Last letter' : 'Next letter →';
    choices.replaceChildren(...currentQuestion.choices.map((option) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'choice';
      button.textContent = option;
      button.disabled = answered;
      if (answered && option === currentQuestion.answer) button.setAttribute('aria-pressed', 'true');
      button.addEventListener('click', () => answerQuestion(option, button));
      return button;
    }));
    if (answered) {
      feedback.textContent = `You have practiced ${data.letter.toUpperCase()} in this round. Choose another letter or round.`;
      feedback.className = 'feedback good';
    } else {
      feedback.textContent = 'Take your time. You can listen again.';
      feedback.className = 'feedback';
    }
    renderRoundNav();
    updateOverallProgress();
  };
  document.getElementById('listen-prompt').addEventListener('click', () => speak(currentQuestion.say));
  document.getElementById('say-example').addEventListener('click', () => speak(`${letterData[activeLetter].letter}, ${letterData[activeLetter].word}`));
  document.getElementById('previous-letter').addEventListener('click', () => {
    if (activeLetter > 0) activeLetter -= 1;
    render();
  });
  document.getElementById('next-letter').addEventListener('click', () => {
    if (activeLetter < 25) activeLetter += 1;
    render();
  });
  document.getElementById('next-round').addEventListener('click', () => {
    activeRound = (activeRound + 1) % rounds.length;
    activeLetter = findNextLetter(activeRound);
    render();
  });
  renderLetterMap();
  render();
})();
