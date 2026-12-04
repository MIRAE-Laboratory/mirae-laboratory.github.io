import React from "react";
import PropTypes from "prop-types";
// Language
import { messages, pick } from "../i18n";

const baseUrl = process.env.PUBLIC_URL || "";

// #region component
const propTypes = {
  figure: PropTypes.object.isRequired,
  lang: PropTypes.string.isRequired,
};

// 보유 기술·로드맵 그림 한 장 (내용: public/contents/research.md 의 figures).
// 그림은 항상 흰 바탕 위에 놓는다.
const ResearchFigure = ({ figure, lang }) => {
  const title = pick(figure.title, lang);
  const caption = pick(figure.caption, lang);
  const showLabelNote = lang === "en" && figure.labels === "ko";

  return (
    <figure className="mb-5">
      <div className="rounded border p-2 p-md-3" style={{ backgroundColor: "#ffffff" }}>
        <img
          src={`${baseUrl}${figure.file}`}
          alt={title}
          width={figure.width}
          height={figure.height}
          loading="lazy"
          className="w-100"
          style={{ height: "auto" }}
        />
      </div>
      <figcaption className="mt-2 text-center">
        {title && <strong className="d-block">{title}</strong>}
        {caption && <span className="d-block small text-muted">{caption}</span>}
        {showLabelNote && (
          <span className="d-block small text-muted fst-italic">
            {pick(messages.figureLabelsKorean, lang)}
          </span>
        )}
      </figcaption>
    </figure>
  );
};

ResearchFigure.propTypes = propTypes;
// #endregion

export default ResearchFigure;
