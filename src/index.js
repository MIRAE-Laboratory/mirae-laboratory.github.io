import React from "react";
import ReactDOM from "react-dom/client";
// Styles
import "./custom.scss";
// State
import { Provider } from "react-redux";
import { store } from "./app/store";
import App from "./App";
import * as serviceWorkerRegistration from "./serviceWorkerRegistration";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <Provider store={store}>
    <App />
  </Provider>
);

// 서비스 워커는 쓰지 않는다. 켜면(register) 도메인 전체의 페이지 이동을 가로채서
// miraelab.ai/UST_Lecture_AgenticAI 같은 프로젝트 페이지가 404 로 보이고,
// 사이트를 업데이트해도 방문자에게 옛 버전이 남는다.
// 이미 설치된 워커는 public/service-worker.js 가 스스로 해제한다.
serviceWorkerRegistration.unregister();
