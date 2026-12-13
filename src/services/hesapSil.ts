import { deleteUser, reauthenticateWithPopup } from 'firebase/auth';
import { collection, deleteDoc, doc, getDoc, getDocs, query, setDoc, where } from 'firebase/firestore';
import { auth, db, googleProvider } from './firebase';

/**
 * Oturumdaki kullanıcının bütün kayıtlarını ve giriş hesabını kalıcı olarak siler.
 * Önce kimlik yeniden doğrulanır; doğrulama iptal edilirse hiçbir şey silinmez.
 */
export async function hesabimiSil(): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Oturum yok');
  await reauthenticateWithPopup(user, googleProvider);

  const profil = await getDoc(doc(db, 'users', user.uid));
  // Sınıf belgesi silinmez (silinirse kodu başkası alıp eski öğrencileri görebilir); kişisel alanları boşaltılır.
  if (profil.exists() && profil.data().role === 'teacher' && profil.data().classCode !== 'DKA-5A') {
    const sinif = doc(db, 'classrooms', profil.data().classCode);
    const sinifKaydi = await getDoc(sinif);
    if (sinifKaydi.exists() && sinifKaydi.data().teacherId === user.uid) {
      await setDoc(sinif, { teacherName: '', school: '', className: '' }, { merge: true });
    }
  }

  const etkinlikler = await getDocs(query(collection(db, 'userActivities'), where('userId', '==', user.uid)));
  await Promise.all(etkinlikler.docs.map((d) => deleteDoc(d.ref)));
  await deleteDoc(doc(db, 'leaderboard', user.uid));
  await deleteDoc(doc(db, 'users', user.uid));
  await deleteUser(user);
}
