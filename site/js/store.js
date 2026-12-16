// Progress lives in this browser only: { [questionId]: { seen, right, streak, last } } per course.
// Storage can be blocked (private mode); the app still works for the visit.

const memory = {};
const key = (courseId) => `tutor:progress:${courseId}`;
// The last practice final per course: { pct, right, total, at }. Kept in memory when storage is blocked.
const finals = {};
const finalKey = (courseId) => `tutor:final:${courseId}`;
// A practice final in progress (session.js toSaved), so a reload or a quit doesn't lose it.
const runs = {};
const runKey = (courseId) => `tutor:final-run:${courseId}`;

export function load(courseId) {
  try {
    const raw = localStorage.getItem(key(courseId));
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Progress could not be read:', e);
  }
  return memory[courseId] ?? {};
}

export function save(courseId, progress) {
  memory[courseId] = progress;
  try {
    localStorage.setItem(key(courseId), JSON.stringify(progress));
  } catch (e) {
    console.warn('Progress could not be saved:', e);
  }
}

export function reset(courseId) {
  delete memory[courseId];
  delete finals[courseId];
  delete runs[courseId];
  try {
    localStorage.removeItem(key(courseId));
    localStorage.removeItem(finalKey(courseId));
    localStorage.removeItem(runKey(courseId));
  } catch (e) {
    console.warn('Progress could not be cleared:', e);
  }
}

// False when this browser won't keep progress (private mode, blocked storage).
export function canSave() {
  try {
    localStorage.setItem('tutor:probe', '1');
    localStorage.removeItem('tutor:probe');
    return true;
  } catch {
    return false;
  }
}

// The grade picked last, so the next visit opens on it.
let gradeMemory = null;

export function getGrade() {
  try {
    return Number(localStorage.getItem('tutor:grade')) || gradeMemory;
  } catch {
    return gradeMemory;
  }
}

export function setGrade(grade) {
  gradeMemory = grade;
  try {
    localStorage.setItem('tutor:grade', String(grade));
  } catch (e) {
    console.warn('Grade could not be saved:', e);
  }
}

// Storage is the truth (another tab may have changed it); memory only when storage is blocked.
export function getFinal(courseId) {
  try {
    const raw = localStorage.getItem(finalKey(courseId));
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.warn('Final score could not be read:', e);
    return finals[courseId] ?? null;
  }
}

export function setFinal(courseId, result) {
  finals[courseId] = result;
  try {
    localStorage.setItem(finalKey(courseId), JSON.stringify(result));
  } catch (e) {
    console.warn('Final score could not be saved:', e);
  }
}

// Storage is the truth (another tab may have changed it); memory only when storage is blocked.
export function getRun(courseId) {
  try {
    const raw = localStorage.getItem(runKey(courseId));
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.warn('Final in progress could not be read:', e);
    return runs[courseId] ?? null;
  }
}

export function setRun(courseId, saved) {
  runs[courseId] = saved;
  try {
    if (saved) localStorage.setItem(runKey(courseId), JSON.stringify(saved));
    else localStorage.removeItem(runKey(courseId));
  } catch (e) {
    console.warn('Final in progress could not be saved:', e);
  }
}
