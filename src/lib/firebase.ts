import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, getDoc, getDocs, onSnapshot, updateDoc, query, orderBy, addDoc, limit } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';
import { getStorage } from 'firebase/storage';

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDp-D_lQHCmaZzxclHhgEPj8tfbLMPPT1Y',
  authDomain: 'status-code-418.firebaseapp.com',
  projectId: 'status-code-418',
  storageBucket: 'status-code-418.firebasestorage.app',
  messagingSenderId: '108910520136',
  appId: '1:108910520136:web:7617759f815a18d29af57d',
  measurementId: 'G-4ZPE1TCDBE'
};

const app = initializeApp(FIREBASE_CONFIG);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

const SECONDARY_CONFIG = {
  apiKey: "AIzaSyDtuNPTHZ0tFFHYeBIjeRdqLbo4HMr323c",
  authDomain: "status-code-418-f4366.firebaseapp.com",
  projectId: "status-code-418-f4366",
  storageBucket: "status-code-418-f4366.firebasestorage.app",
  messagingSenderId: "292545013614",
  appId: "1:292545013614:web:230668e6ac96b08683c37f",
  measurementId: "G-HYJMCWXRD8"
};

const secondaryApp = initializeApp(SECONDARY_CONFIG, "ArcadiaDB");
export const arcadiaDb = getFirestore(secondaryApp);

export async function syncUserToFirestore(user: any) {
  const userRef = doc(db, 'users', user.id);
  await setDoc(userRef, {
    ...user,
    lastUpdated: new Date().toISOString()
  }, { merge: true });
}

export async function getUserFromFirestore(userId: string) {
  const userRef = doc(db, 'users', userId);
  const userSnap = await getDoc(userRef);
  return userSnap.exists() ? userSnap.data() : null;
}

export async function getAllUsersFromFirestore() {
  const usersRef = collection(db, 'users');
  const querySnapshot = await getDocs(usersRef);
  const users: any[] = [];
  querySnapshot.forEach((doc) => {
    users.push(doc.data());
  });
  return users;
}

export function listenToUsers(callback: (users: any[]) => void) {
  const usersRef = collection(db, 'users');
  const unsubscribe = onSnapshot(usersRef, (snapshot) => {
    const users: any[] = [];
    snapshot.forEach((doc) => {
      users.push(doc.data());
    });
    callback(users);
  });
  return unsubscribe;
}

export async function updateCourseProgress(userId: string, courseKey: string, progressData: any) {
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, {
    [courseKey]: progressData,
    lastUpdated: new Date().toISOString()
  });
}

export async function saveSubmission(submission: any) {
  const submissionsRef = collection(db, 'submissions');
  const docRef = await addDoc(submissionsRef, submission);
  return docRef.id;
}

export async function saveChallengeScore(courseType: string, levelNumber: number, score: number, gameType: string) {
  const userStr = localStorage.getItem('currentUser');
  if (!userStr) return false;
  
  const user = JSON.parse(userStr);
  
  const runRecord = {
    userId: user.id,
    userName: user.name,
    userAvatar: user.avatar || '',
    course: courseType,
    level: levelNumber,
    gameType: gameType,
    score: score,
    timestamp: new Date().toISOString()
  };
  
  await addDoc(collection(arcadiaDb, "challenge_runs"), runRecord);
  
  const profileRef = doc(arcadiaDb, "arcadia_profiles", user.id);
  const profileSnap = await getDoc(profileRef);
  let perfectRunsIncr = (score === 10) ? 1 : 0;
  
  if (profileSnap.exists()) {
    const data = profileSnap.data();
    await setDoc(profileRef, {
      totalXP: (data.totalXP || 0) + score,
      perfectRuns: (data.perfectRuns || 0) + perfectRunsIncr,
      lastPlayed: new Date().toISOString(),
      userName: user.name,
      userAvatar: user.avatar || ''
    }, { merge: true });
  } else {
    await setDoc(profileRef, {
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar || '',
      totalXP: score,
      perfectRuns: perfectRunsIncr,
      lastPlayed: new Date().toISOString()
    });
  }
  
  return true;
}

export async function getGlobalRanking(limitCount = 10) {
  const q = query(
    collection(arcadiaDb, "arcadia_profiles"), 
    orderBy("totalXP", "desc"), 
    limit(limitCount)
  );
  const snapshot = await getDocs(q);
  let ranking: any[] = [];
  snapshot.forEach(doc => ranking.push(doc.data()));
  
  ranking.sort((a, b) => {
    if (b.totalXP === a.totalXP) {
      return (b.perfectRuns || 0) - (a.perfectRuns || 0);
    }
    return b.totalXP - a.totalXP;
  });
  
  return ranking;
}