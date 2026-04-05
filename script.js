// Line Chart
new Chart(document.getElementById("lineChart"), {
  type: "line",
  data: {
    labels: ["10am","11am","12pm","1pm","2pm","3pm"],
    datasets: [{
      label: "Analytics",
      data: [2000,5000,3000,7000,6000,8000],
      borderWidth: 2,
      fill: true,
      tension: 0.4
    }]
  }
});

// Pie Chart
new Chart(document.getElementById("pieChart"), {
  type: "doughnut",
  data: {
    labels: ["Send","Cash Out","Withdraw"],
    datasets: [{
      data: [33,55,12]
    }]
  }
});