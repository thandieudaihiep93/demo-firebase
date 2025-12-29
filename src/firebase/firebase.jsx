import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
    apiKey: "AIzaSyALra_Uev46eJyp8LBu0WVplfRTUD9iSPc",
    authDomain: "fir-01-f51bd.firebaseapp.com",
    projectId: "fir-01-f51bd",
    storageBucket: "fir-01-f51bd.firebasestorage.app",
    messagingSenderId: "942338833218",
    appId: "1:942338833218:web:4e21569ad6eae5681766db",
    measurementId: "G-H1XSYV4LJF",
};

const app = initializeApp(firebaseConfig);

//  fire store datatbase
export const db = getFirestore(app);
