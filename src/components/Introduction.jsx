import React from "react";
// Styles
import styled from "styled-components";
// State
import { useSelector } from "react-redux";
import { selectLang } from "../app/appSlice";
// Router
import { Link } from "react-router-dom";
// Components
import { Element } from "react-scroll";
import { Badge, Container } from "react-bootstrap";
import Title from "./Title";
import HighlightCards from "./HighlightCards";
import ResearchFigure from "./ResearchFigure";
// Data
import { useJson } from "../useJson";
import { messages, pick } from "../i18n";

const baseUrl = process.env.PUBLIC_URL || "";
const bannerUrl = `${baseUrl}/contents/files/MIRAE_Banner.png`;

// #region styled-components
const StyledIntroduction = styled.section`
  .lead-text {
    font-size: 1.25rem;
    max-width: 52rem;
  }
`;
// #endregion

// #region component
// 첫 페이지 소개. 소개 문구·주요 성과·그림은 public/contents/research.md,
// 연구분야 이름은 public/contents/professor.md 의 researchAreas 에서 온다.
const Introduction = () => {
  const lang = useSelector(selectLang);
  const { data: research } = useJson("/data/research.json");
  const { data: professor } = useJson("/data/professor.json");
  const t = (value) => pick(value, lang);

  const areas = ((professor && professor.researchAreas) || [])
    .map((area) => area.title)
    .filter(Boolean);
  const highlights = (research && research.highlights) || [];
  const homeFigure = ((research && research.figures) || []).find((figure) => figure.home);

  return (
    <Element name={"Introduction"} id="Introduction">
      <StyledIntroduction className="section">
        <Container>
          <div className="text-center w-100 mb-3">
            <img
              src={bannerUrl}
              alt="MIRAE Lab"
              className="w-100"
              style={{ maxHeight: "200px", objectFit: "contain" }}
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          </div>
          <div className="d-flex flex-column justify-content-center text-center mb-4">
            <p className="h5 text-muted mb-1">{t(messages.affiliation)}</p>
            <Title size="h2" text={t(messages.labName)} />
            <p className="h5 text-muted mt-2">
              Multimodal Intelligent Reasoning &amp; Autonomous Evaluation
            </p>
          </div>

          {research && research.intro && (
            <p className="lead-text text-center mx-auto mb-4">{t(research.intro)}</p>
          )}

          {areas.length > 0 && (
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
              {areas.map((area) => (
                <Badge key={area} bg="primary" className="px-3 py-2 fs-6 fw-normal">
                  {area}
                </Badge>
              ))}
            </div>
          )}

          {highlights.length > 0 && (
            <div className="mb-5">
              <h3 className="h4 text-center mb-4">{t(messages.highlights)}</h3>
              <HighlightCards items={highlights} lang={lang} />
            </div>
          )}

          {homeFigure && <ResearchFigure figure={homeFigure} lang={lang} />}

          <div className="text-center">
            <Link to="/Research" className="btn btn-primary">
              {t(messages.learnMore)}
            </Link>
          </div>
        </Container>
      </StyledIntroduction>
    </Element>
  );
};

// #endregion

export default Introduction;
