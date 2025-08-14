import React from "react";
import InputArticle from "./InputArticle";
import ViewArticle from "./ViewArticle";

const SideView = (props) => {
  const { flag, record } = props.params;

  if (flag) {
    // <== 수정
    return <InputArticle />;
  } else {
    return <ViewArticle data={record} />;
  }
};

export default SideView;
