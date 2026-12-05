import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner, Accordion } from "react-bootstrap";
import { useSelector } from "react-redux";
import { selectLang } from "../app/appSlice";
import { messages, pick } from "../i18n";
import Title from "../components/Title";
import ScrollToTopButton from "../components/ScrollToTopButton";
import { updateTitle } from "../utils";
import { siteName } from "../config";

const baseUrl = process.env.PUBLIC_URL || "";

// 아래쪽 펼치기 구역. 여기 적힌 구역은 처음부터 펼쳐진 상태로 보인다.
// (처음에 접어 두려면 해당 이름을 빼거나, 전부 접으려면 [] 로 바꾼다)
const OPEN_SECTIONS = [
  "careerTeaching",
  "careerTransfer",
  "careerRnd",
  "pubInt",
  "pubDom",
  "patents",
  "software",
  "books",
  "contributions",
  "media",
];

const Professor = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const lang = useSelector(selectLang);

  useEffect(() => {
    updateTitle(`Professor | ${siteName}`);
  }, []);

  useEffect(() => {
    fetch(`${baseUrl}/data/professor.json`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data) => {
        setProfile(data);
        setError(null);
      })
      .catch(() => setError("Failed to load professor profile."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Container className="section py-5 d-flex justify-content-center align-items-center min-vh-50" aria-busy="true" aria-live="polite">
        <Spinner animation="border" variant="primary" role="status" aria-label="Loading professor" />
      </Container>
    );
  }

  if (error || !profile) {
    return (
      <Container className="section py-5">
        <p className="text-center" style={{ color: "#dc3545" }}>{error || "No profile data."}</p>
      </Container>
    );
  }

  // 영어 화면에서는 professor.md 의 en 아래에 적힌 항목을 쓰고, 없는 항목은 한국어 내용을 그대로 쓴다.
  const en = lang === "en" && profile.en ? profile.en : null;
  const field = (key) =>
    en && en[key] !== undefined && en[key] !== null ? en[key] : profile[key];
  const t = (value) => pick(value, lang);

  const displayName =
    lang === "en"
      ? profile.nameEn || profile.name
      : `${profile.name}${profile.nameEn ? ` (${profile.nameEn})` : ""}`;
  const titles = ["title1", "title2", "title3", "title4", "title5"].map(field).filter(Boolean);
  const researchAreas = field("researchAreas") || [];
  const education = field("education") || [];
  const awards = field("awards") || [];
  const imageUrl = profile.imageUrl || null;
  const imageSrc = imageUrl && !imageUrl.startsWith("http") ? (baseUrl + imageUrl) : imageUrl;
  const cvPdfUrl = profile.cvPdfUrl || null;
  const academicCvPdfUrl = profile.academicCvPdfUrl || null;
  const careerTeaching = field("careerTeaching") || [];
  const careerTransfer = field("careerTransfer") || [];
  const careerRnd = field("careerRnd") || [];
  const publicationsInternational = field("publicationsInternational") || [];
  const publicationsDomestic = field("publicationsDomestic") || [];
  const patents = field("patents") || [];
  const software = field("software") || [];
  const books = field("books") || [];
  const contributions = field("contributions") || [];
  const media = field("media") || [];

  const renderLinkableText = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, i) =>
      part.match(urlRegex) ? (
        <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-break">{part}</a>
      ) : (
        part
      )
    );
  };

  return (
    <main className="section py-5">
      <Container>
        <div className="d-flex justify-content-center mb-4">
          <Title size="h1" text="Professor" />
        </div>

        <Card className="shadow-sm mb-5" style={{ backgroundColor: "#ffffff", color: "#212529" }}>
          <Card.Body>
            <Row>
              <Col md={4} className="text-center mb-3 mb-md-0">
                {imageSrc ? (
                  <>
                    <img
                      src={imageSrc}
                      alt={displayName}
                      className="img-fluid rounded"
                      style={{ maxHeight: "280px", objectFit: "contain" }}
                      onError={(e) => {
                        e.target.style.display = "none";
                        const fallback = e.target.nextElementSibling;
                        if (fallback) fallback.style.display = "flex";
                      }}
                    />
                    <div
                      className="rounded d-none align-items-center justify-content-center"
                      style={{ height: "200px", backgroundColor: "#007bff", color: "#ffffff" }}
                      aria-hidden
                    >
                      <span style={{ fontSize: "4rem" }}>{displayName.charAt(0) || "?"}</span>
                    </div>
                  </>
                ) : (
                  <div
                    className="rounded d-flex align-items-center justify-content-center mx-auto"
                    style={{ width: "200px", height: "200px", backgroundColor: "#007bff", color: "#ffffff" }}
                    aria-hidden
                  >
                    <span style={{ fontSize: "4rem" }}>{displayName.charAt(0) || "?"}</span>
                  </div>
                )}
              </Col>
              <Col md={8}>
                <Card.Title className="h3">{displayName}</Card.Title>
                {titles.map((title, i) => (
                  <Card.Subtitle
                    key={title}
                    className={`text-muted ${i < titles.length - 1 ? "mb-2" : "mb-3"}`}
                  >
                    {title}
                  </Card.Subtitle>
                ))}
                {profile.contactTel && (
                  <p className="mb-1">
                    <strong>Tel:</strong> {profile.contactTel}
                  </p>
                )}
                {profile.contactEmail && (
                  <p className="mb-0">
                    <strong>Email:</strong>{" "}
                    <a href={`mailto:${profile.contactEmail}`}>{profile.contactEmail}</a>
                  </p>
                )}
                {(cvPdfUrl || academicCvPdfUrl) && (
                  <div className="mt-2">
                    {cvPdfUrl && (
                      <a
                        href={baseUrl + cvPdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-secondary btn-sm me-1"
                      >
                        CV (PDF)
                      </a>
                    )}
                    {academicCvPdfUrl && (
                      <a
                        href={baseUrl + encodeURI(academicCvPdfUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-secondary btn-sm"
                      >
                        {t(messages.profAcademicCv)}
                      </a>
                    )}
                  </div>
                )}
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {researchAreas.length > 0 && (
          <Card className="shadow-sm mb-4">
            <Card.Header as="h5" className="bg-transparent border-bottom-0">
              {t(messages.researchAreas)}
            </Card.Header>
            <Card.Body>
              {researchAreas.map((area, i) => (
                <div key={i} className="mb-4">
                  <h6 className="text-primary">{area.title}</h6>
                  <ul className="small mb-0">
                    {(area.items || []).map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </Card.Body>
          </Card>
        )}

        <Row>
          {education.length > 0 && (
            <Col lg={6}>
              <Card className="shadow-sm mb-4">
                <Card.Header as="h5" className="bg-transparent border-bottom-0">
                  {t(messages.profEducation)}
                </Card.Header>
                <Card.Body>
                  <ul className="small list-unstyled mb-0">
                    {education.map((e, i) => (
                      <li key={i} className="mb-2">
                        <span className="text-muted">{e.period}</span>
                        <br />
                        <strong>{e.role}</strong> · {e.org}
                      </li>
                    ))}
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          )}
          {awards.length > 0 && (
            <Col lg={6}>
              <Card className="shadow-sm mb-4">
                <Card.Header as="h5" className="bg-transparent border-bottom-0">
                  {t(messages.profAwards)}
                </Card.Header>
                <Card.Body>
                  <ul className="small mb-0">
                    {awards.map((a, i) => (
                      <li key={i} className="mb-1">
                        {a}
                      </li>
                    ))}
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          )}
        </Row>

        {(careerTeaching.length > 0 || careerTransfer.length > 0 || careerRnd.length > 0 ||
          publicationsInternational.length > 0 || publicationsDomestic.length > 0 ||
          patents.length > 0 || software.length > 0 || books.length > 0 ||
          contributions.length > 0 || media.length > 0) && (
          <Accordion alwaysOpen defaultActiveKey={OPEN_SECTIONS} className="mb-4" flush>
            {careerTeaching.length > 0 && (
              <Accordion.Item eventKey="careerTeaching">
                <Accordion.Header>{t(messages.profTeaching)}</Accordion.Header>
                <Accordion.Body>
                  <ul className="small list-unstyled mb-0">
                    {careerTeaching.map((e, i) => (
                      <li key={i} className="mb-2">
                        <span className="text-muted">{e.period}</span> · <strong>{e.role}</strong> · {e.org}
                      </li>
                    ))}
                  </ul>
                </Accordion.Body>
              </Accordion.Item>
            )}
            {careerTransfer.length > 0 && (
              <Accordion.Item eventKey="careerTransfer">
                <Accordion.Header>{t(messages.profTransfer)}</Accordion.Header>
                <Accordion.Body>
                  <ul className="small list-unstyled mb-0">
                    {careerTransfer.map((e, i) => (
                      <li key={i} className="mb-2">
                        <span className="text-muted">{e.period}</span> · {e.title} · {e.org}
                      </li>
                    ))}
                  </ul>
                </Accordion.Body>
              </Accordion.Item>
            )}
            {careerRnd.length > 0 && (
              <Accordion.Item eventKey="careerRnd">
                <Accordion.Header>{t(messages.profRnd)}</Accordion.Header>
                <Accordion.Body>
                  <ul className="small list-unstyled mb-0">
                    {careerRnd.map((e, i) => (
                      <li key={i} className="mb-2">
                        <span className="text-muted">{e.period}</span> · {e.title} · {e.org}
                      </li>
                    ))}
                  </ul>
                </Accordion.Body>
              </Accordion.Item>
            )}
            {publicationsInternational.length > 0 && (
              <Accordion.Item eventKey="pubInt">
                <Accordion.Header>{t(messages.profPubInt)}</Accordion.Header>
                <Accordion.Body>
                  <ul className="small mb-0">
                    {publicationsInternational.map((p, i) => (
                      <li key={i} className="mb-2">{renderLinkableText(p)}</li>
                    ))}
                  </ul>
                </Accordion.Body>
              </Accordion.Item>
            )}
            {publicationsDomestic.length > 0 && (
              <Accordion.Item eventKey="pubDom">
                <Accordion.Header>{t(messages.profPubDom)}</Accordion.Header>
                <Accordion.Body>
                  <ul className="small mb-0">
                    {publicationsDomestic.map((p, i) => (
                      <li key={i} className="mb-2">{renderLinkableText(p)}</li>
                    ))}
                  </ul>
                </Accordion.Body>
              </Accordion.Item>
            )}
            {patents.length > 0 && (
              <Accordion.Item eventKey="patents">
                <Accordion.Header>{t(messages.profPatents)}</Accordion.Header>
                <Accordion.Body>
                  <ul className="small mb-0">
                    {patents.map((p, i) => (
                      <li key={i} className="mb-1">{p}</li>
                    ))}
                  </ul>
                </Accordion.Body>
              </Accordion.Item>
            )}
            {software.length > 0 && (
              <Accordion.Item eventKey="software">
                <Accordion.Header>{t(messages.profSoftware)}</Accordion.Header>
                <Accordion.Body>
                  <ul className="small mb-0">
                    {software.map((s, i) => (
                      <li key={i} className="mb-1">{s}</li>
                    ))}
                  </ul>
                </Accordion.Body>
              </Accordion.Item>
            )}
            {books.length > 0 && (
              <Accordion.Item eventKey="books">
                <Accordion.Header>{t(messages.profBooks)}</Accordion.Header>
                <Accordion.Body>
                  <ul className="small mb-0">
                    {books.map((b, i) => (
                      <li key={i} className="mb-2">{renderLinkableText(b)}</li>
                    ))}
                  </ul>
                </Accordion.Body>
              </Accordion.Item>
            )}
            {contributions.length > 0 && (
              <Accordion.Item eventKey="contributions">
                <Accordion.Header>{t(messages.profContributions)}</Accordion.Header>
                <Accordion.Body>
                  <ul className="small mb-0">
                    {contributions.map((c, i) => (
                      <li key={i} className="mb-2">{renderLinkableText(c)}</li>
                    ))}
                  </ul>
                </Accordion.Body>
              </Accordion.Item>
            )}
            {media.length > 0 && (
              <Accordion.Item eventKey="media">
                <Accordion.Header>{t(messages.profMedia)}</Accordion.Header>
                <Accordion.Body>
                  <ul className="small mb-0">
                    {media.map((m, i) => (
                      <li key={i} className="mb-2">{renderLinkableText(m)}</li>
                    ))}
                  </ul>
                </Accordion.Body>
              </Accordion.Item>
            )}
          </Accordion>
        )}
      </Container>
      <ScrollToTopButton />
    </main>
  );
};

export default Professor;
