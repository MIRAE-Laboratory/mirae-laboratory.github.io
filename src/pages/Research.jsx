import React, { useEffect } from "react";
// State
import { useSelector } from "react-redux";
import { selectLang } from "../app/appSlice";
// Components
import { Card, Col, Container, Row, Spinner } from "react-bootstrap";
import Title from "../components/Title";
import HighlightCards from "../components/HighlightCards";
import ResearchFigure from "../components/ResearchFigure";
import ScrollToTopButton from "../components/ScrollToTopButton";
// Data
import { useJson } from "../useJson";
import { messages, pick } from "../i18n";
import { updateTitle } from "../utils";
import { siteName } from "../config";

// 연구분야, 주요 성과, 보유 기술 및 로드맵을 보여주는 페이지.
// 내용은 public/contents/research.md 와 professor.md(researchAreas)에서 온다.
const Research = () => {
  const lang = useSelector(selectLang);
  const research = useJson("/data/research.json");
  const professor = useJson("/data/professor.json");
  const t = (value) => pick(value, lang);

  useEffect(() => {
    updateTitle(`Research | ${siteName}`);
  }, []);

  if (research.loading) {
    return (
      <Container
        className="section py-5 d-flex justify-content-center align-items-center min-vh-50"
        aria-busy="true"
        aria-live="polite"
      >
        <Spinner animation="border" variant="primary" role="status" aria-label="Loading research" />
      </Container>
    );
  }

  if (research.error || !research.data) {
    return (
      <Container className="section py-5">
        <p className="text-center" style={{ color: "#dc3545" }}>
          {t(messages.loadError)}
        </p>
      </Container>
    );
  }

  const intro = research.data.intro;
  const highlights = research.data.highlights || [];
  const figures = research.data.figures || [];
  const areas = (professor.data && professor.data.researchAreas) || [];

  return (
    <main className="section py-5">
      <Container>
        <div className="d-flex justify-content-center mb-4">
          <Title size="h1" text="Research" />
        </div>

        {intro && (
          <p className="text-center mx-auto mb-5" style={{ maxWidth: "52rem", fontSize: "1.15rem" }}>
            {t(intro)}
          </p>
        )}

        {areas.length > 0 && (
          <section className="mb-5">
            <h2 className="h3 mb-4">{t(messages.researchAreas)}</h2>
            <Row xs={1} md={2} lg={3} className="g-4">
              {areas.map((area) => (
                <Col key={area.title}>
                  <Card
                    className="h-100 shadow-sm"
                    style={{ backgroundColor: "#ffffff", color: "#212529" }}
                  >
                    <Card.Body>
                      <Card.Title className="text-primary">{area.title}</Card.Title>
                      <ul className="small mb-0 ps-3">
                        {(area.items || []).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </section>
        )}

        {highlights.length > 0 && (
          <section className="mb-5">
            <h2 className="h3 mb-4">{t(messages.highlights)}</h2>
            <HighlightCards items={highlights} lang={lang} detailed />
          </section>
        )}

        {figures.length > 0 && (
          <section className="mb-4">
            <h2 className="h3 mb-4">{t(messages.techRoadmap)}</h2>
            {figures.map((figure) => (
              <ResearchFigure key={figure.file} figure={figure} lang={lang} />
            ))}
          </section>
        )}
      </Container>
      <ScrollToTopButton />
    </main>
  );
};

export default Research;
