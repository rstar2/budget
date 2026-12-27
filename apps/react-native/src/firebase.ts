import AsyncStorage from "@react-native-async-storage/async-storage";
import { FirebaseApp, getApp, getApps, initializeApp } from "firebase/app";
import {
    Auth,
    Unsubscribe,
    User,
    getAuth,
    getReactNativePersistence,
    initializeAuth,
    onAuthStateChanged as fbOnAuthStateChanged,
    signInWithEmailAndPassword,
    signOut as fbSignOut,
} from "firebase/auth";
import {
    CollectionReference,
    DocumentData,
    DocumentReference,
    Firestore,
    Query,
    QueryDocumentSnapshot,
    QuerySnapshot,
    Timestamp,
    WithFieldValue,
    addDoc as fbAddDoc,
    collection as fbCollection,
    deleteDoc as fbDeleteDoc,
    doc as fbDoc,
    getFirestore,
    onSnapshot as fbOnSnapshot,
} from "firebase/firestore";

import { env } from "./env";

const firebaseConfig = {
    apiKey: env.firebase.apiKey,
    authDomain: env.firebase.authDomain,
    projectId: env.firebase.projectId,
    messagingSenderId: env.firebase.messagingSenderId,
    appId: env.firebase.appId,
};

// guarded init: Firebase rejects double initialization, which Fast Refresh
// would otherwise hit every time this module re-evaluates
export const app: FirebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

const initAuth = (): Auth => {
    try {
        return initializeAuth(app, {
            persistence: getReactNativePersistence(AsyncStorage),
        });
    } catch {
        return getAuth(app);
    }
};
export const auth: Auth = initAuth();
// memory cache: Firestore's persistentLocalCache needs IndexedDB, which is
// unavailable on React Native (it falls back to memory with a warning anyway)
export const db: Firestore = getFirestore(app);

class Firebase {
    private readonly auth: Auth;
    private readonly db: Firestore;

    constructor(auth: Auth, db: Firestore) {
        this.auth = auth;
        this.db = db;
    }

    // ---------- Auth ------------

    onAuthStateChanged(onNext: (user: User | null) => void): Unsubscribe {
        return fbOnAuthStateChanged(this.auth, onNext);
    }

    async signIn(email: string, password: string): Promise<void> {
        await signInWithEmailAndPassword(this.auth, email, password);
    }

    async signOut(): Promise<void> {
        return fbSignOut(this.auth);
    }

    // ---------- Firestore ------------

    collection(nameCol: string): CollectionReference<DocumentData, DocumentData> {
        return fbCollection(this.db, nameCol);
    }

    doc(collectionRef: CollectionReference, docId: string): DocumentReference {
        return fbDoc(collectionRef, docId);
    }

    async addDoc<AppModelType, DbModelType extends DocumentData>(
        collectionRef: CollectionReference<AppModelType, DbModelType>,
        data: WithFieldValue<AppModelType>,
    ) {
        return fbAddDoc(collectionRef, data);
    }

    async deleteDoc(docRef: DocumentReference): Promise<void> {
        return fbDeleteDoc(docRef);
    }

    onSnapshot(query: Query, onNext: (snapshot: QuerySnapshot) => void): Unsubscribe {
        return fbOnSnapshot(query, onNext);
    }
}

const firebase = new Firebase(auth, db);
export default firebase;

// utilities

export type Doc = Readonly<{
    id: string;
    [key: string]: unknown;
}>;

/**
 * Parse a document
 */
export const parseDoc = (doc: QueryDocumentSnapshot): Doc => {
    return { id: doc.id, ...toJS(doc.data()) };
};

/**
 * Parse any documents
 */
export const parseDocs = (snapshot: QuerySnapshot): Doc[] => {
    const docs: Doc[] = [];
    snapshot.forEach((doc) => docs.push(parseDoc(doc)));
    return docs;
};

/**
 * Convert "Firestore" types to plain JS types (like Timestamp to Date)
 */
const toJS = (data: DocumentData) => {
    return Object.keys(data).reduce((res, key) => {
        const value = data[key];
        res[key] = value instanceof Timestamp ? value.toDate() : value;
        return res;
    }, {} as DocumentData);
};
