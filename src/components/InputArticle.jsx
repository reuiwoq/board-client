import React from "react";
import BoardApiClient from "../services/BoardApiClient";
import "../App.css";
import { Consumer } from "./BoardList";

const InputArticle = () => {
  const saveData = (e) => {
    const formData = new FormData(document.querySelector("#input_form"));
    const json_data = JSON.stringify(Object.fromEntries(formData));

    BoardApiClient.writeArticle(json_data)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`${response.status} 에러가 발생했습니다.`);
        }
        return response.json();
      })
      .then((body) => {
        if (body.code === "success") {
          alert("저장완료!");
          window.location.reload();
        } else {
          alert("작업중 오류가 발생하였습니다 01.");
        }
      })
      .catch((err) => alert("===>" + err));
  };

  return (
    <div className="input-container">
      <h2 className="text-secondary">&lt;게시물 보기&gt;</h2>
      <form name="input_form" id="input_form" method="post">
        <table border="0" align="center" className="input-table">
          <tbody>
            <tr>
              <td align="right" className="text-success">
                글제목:
              </td>
              <td colSpan="2">
                <input
                  type="text"
                  id="in_title"
                  name="in_title"
                  maxLength="100"
                  className="class-content form-control"
                />
              </td>
            </tr>
            <tr>
              <td align="right" valign="top" className="text-success">
                <br />
                글내용:
              </td>
              <td colSpan="2">
                <textarea
                  name="in_content"
                  id="in_content"
                  rows="10"
                  maxLength="2000"
                  className="class-content form-control"
                ></textarea>
              </td>
            </tr>
            <tr>
              <td align="right" className="text-success">
                작성자:
              </td>
              <td colSpan="2">
                <input
                  type="text"
                  id="in_write_id"
                  name="in_write_id"
                  maxLength="100"
                  className="class-content form-control"
                />
              </td>
            </tr>
            <tr>
              <td align="right"></td>
              <td colSpan="2">
                <input
                  type="button"
                  value="저장"
                  onClick={(e) => saveData(e)} // updateArticle
                  className="btn btn-warning"
                />
                <Consumer>
                  {(contextValue) => (
                    <input
                      type="button"
                      value="취소"
                      onClick={(e) => contextValue(false)} // deleteArticle
                      className="btn btn-danger"
                    />
                  )}
                </Consumer>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
    </div>
  );
};

export default InputArticle;
