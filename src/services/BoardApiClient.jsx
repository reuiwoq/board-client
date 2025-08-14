class BoardApiClient {
  static SERVER_URL = "http://localhost:3000";
  static GET_BOARD = "/board";

  static getArticleList() {
    return fetch(
      BoardApiClient.SERVER_URL + BoardApiClient.GET_BOARD + "?type=list",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  static writeArticle(json_data) {
    return fetch(
      BoardApiClient.SERVER_URL + BoardApiClient.GET_BOARD + "?type=insert",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: json_data,
      }
    );
  }

  static updateArticle(json_data) {
    console.log("update article");
    return fetch(
      BoardApiClient.SERVER_URL + BoardApiClient.GET_BOARD + "?type=update",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: json_data,
      }
    );
  }

  static deleteArticle(json_data) {
    console.log("delete article");
    return fetch(
      BoardApiClient.SERVER_URL + BoardApiClient.GET_BOARD + "?type=delete",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: json_data,
      }
    );
  }
}

export default BoardApiClient;
