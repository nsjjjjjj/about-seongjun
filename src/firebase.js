import { initializeApp } from 'firebase/app'
import { getAnalytics, isSupported } from 'firebase/analytics'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: 'ssalmuk-e3a30.firebaseapp.com',
  databaseURL: 'https://ssalmuk-e3a30-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'ssalmuk-e3a30',
  storageBucket: 'ssalmuk-e3a30.firebasestorage.app',
  messagingSenderId: '1011712967173',
  appId: '1:1011712967173:web:973b5754ac5efb46e3126c',
  measurementId: 'G-3KE9CSLZEP',
}

if (!firebaseConfig.apiKey) {
  throw new Error('VITE_FIREBASE_API_KEY is required to initialize Firebase.')
}

const firebaseApp = initializeApp(firebaseConfig)
const auth = getAuth(firebaseApp)
const firestore = getFirestore(firebaseApp)

isSupported()
  .then((supported) => {
    if (supported) getAnalytics(firebaseApp)
  })
  .catch(() => {})

export { auth, firestore }
