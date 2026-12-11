let tableHtml = '<table class="table-space" border="1">';
tableHtml = tableHtml + "<caption>개설과목</caption>";

const tableHeaders = ["과목코드", "과목명", "학점", "요일", "시간", "정원", "신청"];

const courses = [
  {
    code: "CS101",
    name: "웹 프로그래밍 기초",
    credit: 3,
    day: "월",
    time: "09:00-12:00",
    capacity: 30,
  },
  {
    code: "CS102",
    name: "자바 입문",
    credit: 3,
    day: "화",
    time: "13:00-15:00",
    capacity: 30,
  },
  {
    code: "DB201",
    name: "데이터베이스",
    credit: 2,
    day: "수",
    time: "09:00-12:00",
    capacity: 25,
  },
  {
    code: "CS103",
    name: "알고리즘 기초",
    credit: 2,
    day: "목",
    time: "13:00-15:00",
    capacity: 25,
  },
];


tableHtml = tableHtml + "<thead><tr>";
for (let i = 0; i < tableHeaders.length; i++) {
  tableHtml = tableHtml + "<th>" + tableHeaders[i] + "</th>";
}
tableHtml = tableHtml + "</tr></thead>";

let total = 0;
tableHtml = tableHtml + "<tbody>";
for (let i = 0; i < courses.length; i++) {
  tableHtml = tableHtml + "<tr>";
  tableHtml = tableHtml + "<td>" + courses[i].code + "</td>";
  tableHtml = tableHtml + "<td>" + courses[i].name + "</td>";
  tableHtml = tableHtml + '<td style="text-align: center;">' + courses[i].credit + "</td>";
  tableHtml = tableHtml + '<td style="text-align: center;">' + courses[i].day + "</td>";

if (i % 2 === 0) {
  tableHtml = tableHtml + '<td rowspan = "2">' + courses[i].time + "</td>";
}

  tableHtml = tableHtml + '<td class="num" style="text-align: center;">' + courses[i].capacity + "</td>";

  tableHtml = tableHtml + '<td><a href="https://httpbin.org/get?course=' + courses[i].code + '">신청</a></td>';
  tableHtml = tableHtml + "</tr>";

  total = total + courses[i].credit;
}


tableHtml = tableHtml + "</tbody>";

tableHtml = tableHtml + '<tfoot><tr><th colspan="2" style="text-align: center;">총 학점</th>';
tableHtml = tableHtml + '<td class="num", style="text-align: center;" >' + total + "</td>";
tableHtml = tableHtml + '<td colspan="4" style="text-align: center;"></td></tr></tfoot>';

tableHtml = tableHtml + "</table>";
document.querySelector("#area").innerHTML = tableHtml;

const summary = document.querySelector("#summary");
summary.textContent=`개설 과목 ${courses.length}개 · 총 ${total}학점`
