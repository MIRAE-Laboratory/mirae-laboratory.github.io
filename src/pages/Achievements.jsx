import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
// State
import { useSelector } from "react-redux";
import { selectLang } from "../app/appSlice";
// Components
import { Container, Row, Col, Card, Spinner, Badge } from "react-bootstrap";
import Title from "../components/Title";
import ScrollToTopButton from "../components/ScrollToTopButton";
import { Icon } from "@iconify/react";
// Data
import { useJson } from "../useJson";
import { ACHIEVEMENT_TYPES, buildAchievements } from "../achievements";
import { messages, pick } from "../i18n";
import { updateTitle } from "../utils";
import { siteName } from "../config";

const TYPE_LABEL = {
  paper: messages.achPaper,
  patent: messages.achPatent,
  software: messages.achSoftware,
  award: messages.achAward,
  book: messages.achBook,
};

const TYPE_BADGE = {
  paper: { bg: "primary" },
  patent: { bg: "success" },
  software: { bg: "secondary" },
  award: { bg: "warning", text: "dark" },
  book: { bg: "dark" },
};

// 논문·특허·프로그램·수상·저서를 최신순으로 보여준다.
// 내용은 Professor 페이지와 같은 목록(public/contents/professor.md)에서 오고,
// 소개 글(public/contents/archive/*.md)이 있는 논문은 요약이 함께 나온다.
const Achievements = () => {
  const lang = useSelector(selectLang);
  const profile = useJson("/data/professor.json");
  const archive = useJson("/data/archive-index.json");
  const [filter, setFilter] = useState("all");
  const t = (value) => pick(value, lang);

  useEffect(() => {
    updateTitle(`Achievements | ${siteName}`);
  }, []);

  const items = useMemo(
    () => buildAchievements(profile.data, archive.data, lang),
    [profile.data, archive.data, lang]
  );

  if (profile.loading || archive.loading) {
    return (
      <Container
        className="section py-5 d-flex justify-content-center align-items-center min-vh-50"
        aria-busy="true"
        aria-live="polite"
      >
        <Spinner
          animation="border"
          variant="primary"
          role="status"
          aria-label="Loading achievements"
        />
      </Container>
    );
  }

  if (profile.error && archive.error) {
    return (
      <Container className="section py-5">
        <p className="text-center" style={{ color: "#dc3545" }}>
          {t(messages.loadError)}
        </p>
      </Container>
    );
  }

  const count = (type) => items.filter((item) => item.type === type).length;
  const categories = [
    { key: "all", label: t(messages.achAll), total: items.length },
    ...ACHIEVEMENT_TYPES.filter((type) => count(type) > 0).map((type) => ({
      key: type,
      label: t(TYPE_LABEL[type]),
      total: count(type),
    })),
  ];
  const shown = filter === "all" ? items : items.filter((item) => item.type === filter);

  return (
    <main className="section py-5">
      <Container>
        <div className="d-flex justify-content-center mb-4">
          <Title size="h1" text="Achievements" />
        </div>
        <div
          className="d-flex flex-wrap justify-content-center gap-2 mb-4"
          role="group"
          aria-label="Filter by category"
        >
          {categories.map((category) => (
            <Badge
              key={category.key}
              bg={filter === category.key ? "primary" : "secondary"}
              className="px-3 py-2"
              role="button"
              tabIndex={0}
              onClick={() => setFilter(category.key)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFilter(category.key);
                }
              }}
              style={{ cursor: "pointer" }}
            >
              {category.label} {category.total}
            </Badge>
          ))}
        </div>
        <Row xs={1} className="g-3 align-items-start">
          {shown.map((item) => (
            <Col key={item.id}>
              <Card
                className="h-100 shadow-sm"
                style={{ backgroundColor: "#ffffff", color: "#212529" }}
              >
                <Card.Body className="py-3">
                  <div className="d-flex justify-content-between align-items-start gap-2">
                    <Card.Title as="h2" className="h6 mb-1" style={{ color: "#212529" }}>
                      {item.title}
                    </Card.Title>
                    <Badge bg={TYPE_BADGE[item.type].bg} text={TYPE_BADGE[item.type].text}>
                      {t(TYPE_LABEL[item.type])}
                    </Badge>
                  </div>
                  {item.authors.length > 0 && (
                    <Card.Subtitle className="mb-1 small">{item.authors.join(", ")}</Card.Subtitle>
                  )}
                  {item.meta && (
                    <Card.Text className="small text-muted mb-1">{item.meta}</Card.Text>
                  )}
                  {lang === "ko" && item.summary.length > 0 && (
                    <Card.Text as="div" className="small text-muted mb-1">
                      <ul className="mb-0 ps-3">
                        {item.summary.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </Card.Text>
                  )}
                  {(item.slug || item.url) && (
                    <div className="d-flex flex-wrap gap-3 small">
                      {item.slug && (
                        <Link to={`/Archive/item/${item.slug}`}>{t(messages.achSummary)}</Link>
                      )}
                      {item.url && (
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                          <Icon icon="mdi:open-in-new" /> {t(messages.achSource)}
                        </a>
                      )}
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        {shown.length === 0 && <p className="text-center text-muted">{t(messages.achEmpty)}</p>}
      </Container>
      <ScrollToTopButton />
    </main>
  );
};

export default Achievements;
