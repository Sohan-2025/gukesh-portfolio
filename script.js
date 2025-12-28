const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  const target = parseInt(counter.getAttribute("data-target"), 10);
  let current = 0;

  const step = Math.max(1, Math.floor(target / 100));

  function update() {
    current += step;
    if (current >= target) {
      counter.textContent = target;
    } else {
      counter.textContent = current;
      requestAnimationFrame(update);
    }
  }

  update();
});

// Gallery modal
function openImage(src) {
  document.getElementById("modal").style.display = "flex";
  document.getElementById("modal-img").src = src;
}

function closeImage() {
  document.getElementById("modal").style.display = "none";
}

function toggleDetail(element) {
  const detail = element.querySelector(".detail");
  detail.style.display =
    detail.style.display === "block" ? "none" : "block";
}

const ctx = document.getElementById("ratingChart");

new Chart(ctx, {
  type: "line",
  data: {
    labels: [
      "2014","2015","2016","2017","2018",
      "2019","2020","2021","2022","2023","2024"
    ],
    datasets: [{
      label: "FIDE Rating",
      data: [1500, 1750, 2150, 2350, 2450, 2550, 2650, 2680, 2750, 2780, 2754],
      borderColor: "#7dd3fc",
      backgroundColor: "rgba(125, 211, 252, 0.2)",
      tension: 0.4,
      fill: true
    }]
  },
  options: {
  responsive: true,
  interaction: {
    mode: 'nearest',
    intersect: true   // ✅ tooltip only on points
  },
  plugins: {
    tooltip: {
      enabled: true,
      callbacks: {
        label: function (context) {
          return `Rating: ${context.parsed.y}`;
        }
      }
    },
    legend: { display: false }
  },
  elements: {
    point: {
      radius: 4,        // visible dots
      hoverRadius: 7,   // bigger on hover
      backgroundColor: '#4fc3f7'
    },
    line: {
      tension: 0.35,
      borderWidth: 3
    }
  },
  scales: {
    y: {
      beginAtZero: false
    }
  }
}
});

