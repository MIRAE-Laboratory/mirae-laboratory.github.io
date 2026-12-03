import React from "react";
// Styles
import styled, { keyframes } from "styled-components";
// Components
import { Container } from "react-bootstrap";
// Images
import Logo from "../images/logo.svg";
// State
import { useGetRepositoriesQuery } from "../app/apiSlice";
// Config
import { siteName } from "../config";
// Utils
import { updateTitle } from "../utils";

// #region styled-components
const Spin = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const StyledNotFound = styled.main`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 2 * var(--nav-height) - 1rem);

  span {
    font-size: 5rem;
  }

  p {
    font-size: 2rem;
  }

  .logo-img {
    width: 10rem;
  }

  @media (prefers-reduced-motion: no-preference) {
    img {
      animation: ${Spin} infinite 20s linear;
    }
  }
`;
// #endregion

// #region component
const NotFound = () => {
  const { data: repositories } = useGetRepositoriesQuery();

  React.useEffect(() => {
    updateTitle(`Page not found | ${siteName}`);
  }, []);

  // 주소의 대소문자만 다른 프로젝트 페이지(예: /ust_lecture_agenticai)는 올바른 주소로 보낸다.
  // 보정 함수는 public/index.html 의 인라인 스크립트에 있고, 거기 목록에 없는 저장소를
  // 여기서 GitHub API 결과(Pages 가 켜진 저장소)로 한 번 더 확인한다.
  React.useEffect(() => {
    if (!Array.isArray(repositories)) return;
    if (typeof window.__fixProjectPathCase !== "function") return;
    const names = repositories.filter((r) => r.has_pages).map((r) => r.name);
    window.__fixProjectPathCase(names);
  }, [repositories]);

  return (
    <>
      <StyledNotFound>
        <Container className="d-flex justify-content-center">
          <span>4</span>
          <img src={Logo} alt="React Logo" className="logo-img" />
          <span>4</span>
        </Container>
        <p className="text-center">Sorry, page not found...</p>
      </StyledNotFound>
    </>
  );
};
// #endregion

export default NotFound;
