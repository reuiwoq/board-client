import React, { useEffect, useState } from "react";
import BoardApiClient from "../services/BoardApiClient";
import SideView from "./SideView";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
const { Provider, Consumer } = React.createContext();
export { Consumer };

function BulletinBoardComponent() {
  const [boardContents, setBoardContents] = useState([]);
  const [sideInput, setSideInput] = useState(false);
  const [selectedData, setSelectedData] = useState({});

  let getArticles = () => {
    BoardApiClient.getArticleList()
      .then((response) => {
        if (response.ok) {
          let boardList = [];
          response.json().then((data) => {
            let maxNo = -1; // <== 추가
            data.json.forEach((item) => {
              // 글번호가 가장 큰(가장 최신 글) 레코드를 기본 선택하여 상세화면 제공
              if (item.article_no > maxNo) {
                maxNo = item.article_no;
                setSelectedData(item);
              }
              boardList.push(item);
            });
            setBoardContents(boardList);
          });
        }
      })
      .catch((err) => alert("목록 추출 오류: " + err));
  };

  const newArticle = (e) => {
    e.preventDefault();
    setSideInput(true);
  };

  const setSideState = (value) => {
    setSideInput(value);
  };

  useEffect(() => {
    getArticles();
  }, []);

  const setData = (record) => {
    setSelectedData(record);
    setSideInput(false);
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6">
          <h1>자유 게시판</h1>
          <table className="table table-success table-striped table-bordered">
            <thead className="border border-black">
              <tr>
                <th>글번호</th>
                <th>작성자</th>
                <th>제목</th>
                <th>작성일</th>
              </tr>
            </thead>
            <tbody>
              {boardContents.map((article) => (
                <tr
                  key={article.article_no}
                  onClick={() => {
                    setData(article);
                  }}
                >
                  <td>{article.article_no}</td>
                  <td>{article.write_id}</td>
                  <td>{article.title}</td>
                  <td>{new Date(article.write_date).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <a href="" onClick={(e) => newArticle(e)}>
            <span className="badge bg-success">새글 작성</span>
          </a>
        </div>
        <div className="col-md-6">
          <Provider value={setSideState}>
            <SideView params={{ flag: sideInput, record: selectedData }} />
          </Provider>
        </div>
      </div>
    </div>
  );
}

export default BulletinBoardComponent;
