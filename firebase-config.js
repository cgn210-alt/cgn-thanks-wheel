// 빙글빙글, 나의 땡스! Firebase 설정 (cgn-apple 프로젝트의 thanksWheel 경로를 함께 씁니다)
// Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)에 나오는 값을 그대로 붙여 넣으세요.
var FIREBASE_CONFIG = {
  apiKey:            "AIzaSyA4uHiIJ6Lam-yy4CIhD0iiS1shoVzU9eo",
  authDomain:        "cgn-apple.firebaseapp.com",
  databaseURL:       "https://cgn-apple-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId:         "cgn-apple",
  storageBucket:     "cgn-apple.firebasestorage.app",
  messagingSenderId: "1084161899442",
  appId:             "1:1084161899442:web:e7e63b417b20f43e5742ab"
};

// 마스터 — 관리자 페이지에서 참여 링크를 만들고 현황을 볼 수 있는 계정
// database.rules.json 의 값과 같아야 합니다
var MASTER_EMAIL = "cgn210@cgnmail.net";
