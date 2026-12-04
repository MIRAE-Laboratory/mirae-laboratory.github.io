import React from "react";
import PropTypes from "prop-types";
// Components
import { Badge, Card, Col, Row } from "react-bootstrap";
// Language
import { pick } from "../i18n";

// #region component
const propTypes = {
  items: PropTypes.array.isRequired,
  lang: PropTypes.string.isRequired,
  detailed: PropTypes.bool,
};
const defaultProps = { detailed: false };

// 연구실 주요 성과 카드 (내용: public/contents/research.md 의 highlights).
// detailed 가 true 면 요약 대신 설명 본문을 보여준다(Research 페이지).
const HighlightCards = ({ items, lang, detailed }) => {
  return (
    <Row xs={1} md={2} className="g-4">
      {items.map((item) => (
        <Col key={item.id}>
          <Card
            className="h-100 shadow-sm"
            style={{ backgroundColor: "#ffffff", color: "#212529" }}
          >
            <Card.Body>
              <Card.Title className="mb-1" style={{ color: "#212529" }}>
                {pick(item.title, lang)}
              </Card.Title>
              {item.subtitle && (
                <Card.Subtitle className="mb-2 small">{pick(item.subtitle, lang)}</Card.Subtitle>
              )}
              {item.status && (
                <div className="mb-2">
                  <Badge bg="warning" text="dark">
                    {pick(item.status, lang)}
                  </Badge>
                </div>
              )}
              <Card.Text className="mb-0" style={{ color: "#212529" }}>
                {pick(detailed ? item.body || item.summary : item.summary, lang)}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

HighlightCards.propTypes = propTypes;
HighlightCards.defaultProps = defaultProps;
// #endregion

export default HighlightCards;
