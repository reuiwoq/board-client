import React, { useEffect, useState } from "react";
import BoardApiClient from "../services/BoardApiClient";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";

function viewArticle(props) {
  const [record, setRecord] = useState(props.data);

  // 변경된 내용을 저장하고 있는 레코드에 반영하는 함수
  const handleChange = (e) => {
    const { name, value } = e.target;
    setRecord({
      ...record,
      [name]: value,
    });
  };

  const updateData = (e) => {
    const formData = new FormData(document.querySelector("#input_form"));
    const json_data = JSON.stringify(Object.fromEntries(formData));

    BoardApiClient.updateArticle(json_data)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`${response.status} 에러가 발생했습니다.`);
        }
        return response.json();
      })
      .then((body) => {
        if (body.code === "success") {
          alert("수정완료!");
          window.location.reload();
        } else {
          alert("작업중 오류가 발생하였습니다 01.");
        }
      })
      .catch((err) => alert("===>" + err));
  };

  const deleteData = (e) => {
    const article_no = document.querySelector("#pr_article_no").value;
    const json_data = JSON.stringify({ article_no: article_no });

    BoardApiClient.deleteArticle(json_data)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`${response.status} 에러가 발생했습니다.`);
        }
        return response.json();
      })
      .then((body) => {
        if (body.code === "success") {
          alert("삭제완료!");
          window.location.reload();
        } else {
          alert("작업중 오류가 발생하였습니다 02.");
        }
      })
      .catch((err) => alert("===>" + err));
  };

  // 부모의 props의 전달보다 화면 렌더링이 더 빠르므로 렝더링 후 setRecord(props.data);을 실행
  // 이걸 안하면 화면에 데이터가 안나옴
  useEffect(() => {
    setRecord(props.data);
  }, [props.data.article_no]);

  return (
    <div className="input-container">
      <h2>&lt;게시물 보기&gt;</h2>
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
                  id="pr_title"
                  name="title"
                  maxLength="100"
                  value={record.title}
                  onChange={handleChange}
                  className="class-content form-control"
                />
                <input
                  type="hidden"
                  id="pr_article_no"
                  name="article_no"
                  value={props.data.article_no}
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
                  name="content"
                  id="pr_content"
                  rows="10"
                  maxLength="2000"
                  value={record.content}
                  onChange={handleChange}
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
                  id="pr_write_id"
                  name="write_id"
                  maxLength="100"
                  value={record.write_id}
                  onChange={handleChange}
                  className="class-content form-control"
                />
              </td>
            </tr>
            <tr>
              <td align="right" className="text-success">
                작성일:
              </td>
              <td colSpan="2">
                <input
                  type="text"
                  id="pr_write_date"
                  name="write_date"
                  disabled={true}
                  value={new Date(props.data.write_date).toLocaleString()}
                  className="class-content form-control"
                />
              </td>
            </tr>
            <tr>
              <td align="right"></td>
              <td colSpan="2">
                <input
                  type="button"
                  value="수정"
                  onClick={updateData}
                  className="btn btn-warning"
                />
                <input
                  type="button"
                  value="삭제"
                  onClick={deleteData}
                  className="btn btn-danger"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </form>
    </div>
  );
}

export default viewArticle;
