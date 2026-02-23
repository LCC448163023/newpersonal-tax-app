const data = {
  summary: {
    totalIncome: 134697.13,
    totalTax: 1205.51,
  },
  items: [
    {
      title: "工资薪金",
      month: "2025-12",
      subtype: "正常工资薪金",
      withholdingAgent: "广东南油对外服务有限公司",
      income: 7935.0,
      declaredTax: 64.84,
    },
    {
      title: "工资薪金",
      month: "2025-12",
      subtype: "正常工资薪金",
      withholdingAgent: "惠州市海坤实业有限公司",
      income: 480.0,
      declaredTax: 0.0,
    },
    {
      title: "工资薪金",
      month: "2025-11",
      subtype: "正常工资薪金",
      withholdingAgent: "广东南油对外服务有限公司",
      income: 8235.0,
      declaredTax: 73.95,
    },
    {
      title: "工资薪金",
      month: "2025-10",
      subtype: "正常工资薪金",
      withholdingAgent: "广东南油对外服务有限公司",
      income: 0.0,
      declaredTax: 0.0,
    },
  ],
};

function fmtMoney(n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return "--";
  return v.toFixed(2);
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function render() {
  setText("totalIncome", `${fmtMoney(data.summary.totalIncome)}元`);
  setText("totalTax", `${fmtMoney(data.summary.totalTax)}元`);

  const list = document.getElementById("list");
  const tpl = document.getElementById("tpl-item");
  if (!list || !tpl) return;

  list.innerHTML = "";

  for (const item of data.items) {
    const node = tpl.content.firstElementChild.cloneNode(true);
    node.querySelector(".item__title").textContent = item.title;
    node.querySelector(".item__month").textContent = item.month;

    const lines = node.querySelectorAll(".item__line");
    // 0: subtype
    lines[0].querySelector(".v").textContent = item.subtype;
    // 1: agent
    lines[1].querySelector(".v").textContent = item.withholdingAgent;
    // 2: income
    lines[2].querySelector(".v").textContent = `${fmtMoney(item.income)}元`;
    // 3: tax
    lines[3].querySelector(".v").textContent = `${fmtMoney(item.declaredTax)}元`;

    list.appendChild(node);
  }
}

document.addEventListener("DOMContentLoaded", render);

