export function parseCommand(command: string): any {

  command = command
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .replace(/\b(movie|please|open|play|show)\b/g, '')
    .trim();

  if (!command || command.length < 2) {
    return { type: 'UNKNOWN' };
  }

  const movies = [
    { id: 2, name: 'interstellar' },
    { id: 3, name: 'the dark knight' },
    { id: 4, name: 'avengers endgame' },
    { id: 5, name: 'titanic' },
    { id: 6, name: 'joker' },
    { id: 7, name: 'spider man no way home' },
    { id: 8, name: 'doctor strange' },
    { id: 9, name: 'iron man' },
    { id: 10, name: 'black panther' },
    { id: 11, name: 'thor ragnarok' },
    { id: 12, name: 'captain america' },
    { id: 13, name: 'guardians of the galaxy' },
    { id: 14, name: 'matrix' },
    { id: 15, name: 'john wick' },
    { id: 18, name: 'logan' },
    { id: 19, name: 'avatar' },
    { id: 20, name: 'gladiator' },
  ];

  if (/\b(hello|hi|hey)\b/.test(command)) {
    return { type: 'GREETING' };
  }

  if (/\b(products?)\b/.test(command)) {
    return { type: 'NAVIGATE', route: '/products' };
  }

  if (/\b(posts?)\b/.test(command)) {
    return { type: 'NAVIGATE', route: '/post' };
  }

  if (/\b(movies?)\b/.test(command)) {
    return { type: 'NAVIGATE', route: '/movies' };
  }

  if (/\b(form)\b/.test(command)) {
    return { type: 'NAVIGATE', route: '/form' };
  }

  if (command.startsWith('email')) {
    return {
      type: 'FORM',
      field: 'email',
      value: command.replace('email', '').trim(),
    };
  }

  if (command.startsWith('password')) {
    return {
      type: 'FORM',
      field: 'password',
      value: command.replace('password', '').trim(),
    };
  }

  if (/\b(submit|save|done)\b/.test(command)) {
    return { type: 'SUBMIT' };
  }

  if (/\b(clear|reset)\b/.test(command)) {
    return { type: 'CLEAR' };
  }

  // 🔥 FUZZY MATCH
  let bestMatch = null;
  let bestScore = 0;

  for (let movie of movies) {
    let cleanMovie = movie.name
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/\bthe\b/g, '')
      .trim();

    let score = similarity(command, cleanMovie);

    if (score > bestScore) {
      bestScore = score;
      bestMatch = movie;
    }
  }

  if (bestScore > 0.6 && bestMatch) {
    return {
      type: 'NAVIGATE',
      route: '/movies/details/' + bestMatch.id,
    };
  }

  return { type: 'UNKNOWN' };
}

function similarity(a: string, b: string) {
  let matches = 0;

  a.split('').forEach(char => {
    if (b.includes(char)) matches++;
  });

  return matches / Math.max(a.length, b.length);
}