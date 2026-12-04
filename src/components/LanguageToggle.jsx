import React from "react";
// State
import { useDispatch, useSelector } from "react-redux";
import { selectLang, setLang } from "../app/appSlice";
import PropTypes from "prop-types";
// Language
import { messages, pick, storeLanguage } from "../i18n";

// #region component
const propTypes = {
  closeDelay: PropTypes.number,
  setExpanded: PropTypes.func.isRequired,
};
const defaultProps = { closeDelay: 250 };

// 한국어/영어 전환 버튼. 고른 언어는 브라우저에 저장되어 다음 방문에도 유지된다.
const LanguageToggle = ({ closeDelay, setExpanded }) => {
  const lang = useSelector(selectLang);
  const dispatch = useDispatch();
  const next = lang === "ko" ? "en" : "ko";

  return (
    <button
      type="button"
      className="btn btn-sm btn-outline-light my-2 my-sm-0 me-sm-3 align-self-start align-self-sm-center"
      aria-label={pick(messages.switchLanguage, lang)}
      onClick={() => {
        storeLanguage(next);
        dispatch(setLang(next));
        setTimeout(() => {
          setExpanded(false);
        }, closeDelay);
      }}
    >
      {pick(messages.otherLanguage, lang)}
    </button>
  );
};

LanguageToggle.propTypes = propTypes;
LanguageToggle.defaultProps = defaultProps;
// #endregion

export default LanguageToggle;
