importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyA_SZAbdqlxhzFqOcL8hGwjG9tV-mGB7Do",
  authDomain: "my-order26.firebaseapp.com",
  projectId: "my-order26",
  storageBucket: "my-order26.firebasestorage.app",
  messagingSenderId: "304096237962",
  appId: "1:304096237962:web:dd4165c956342a21f1d073"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "My Order Alert";
  const options = {
    body: payload.notification?.body || "Notification အသစ် ဝင်လာပါပြီ",
    vibrate: [600, 200, 600],
    requireInteraction: true
  };
  self.registration.showNotification(title, options);
});
