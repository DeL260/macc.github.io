(function () {

  let template = document.createElement("template");

  template.innerHTML = `
<div id="macc-container" style="width:100%; height:100%;"></div>

  `;
 
  class VariableWidthMACC extends HTMLElement {

    constructor() {

      super();

      this._shadow = this.attachShadow({ mode: "open" });

      this._shadow.appendChild(template.content.cloneNode(true));

      this._container = this._shadow.querySelector("#macc-container");
 
      this._data = {

        project: [],

        abatement: [],

        mac: []

      };
 
      this._isInitialized = false;

    }
 
    // Required by SAC

    onCustomWidgetResize() {

      if (this._isInitialized) {

        Plotly.Plots.resize(this._container);

      }

    }
 
    // Required by SAC

    set project(value) {

      this._data.project = value || [];

      this._render();

    }
 
    set abatement(value) {

      this._data.abatement = (value || []).map(Number);

      this._render();

    }
 
    set mac(value) {

      this._data.mac = (value || []).map(Number);

      this._render();

    }
 
    // ---------------------------------------------

    // MAIN RENDER FUNCTION

    // ---------------------------------------------

    _render() {

      const project = this._data.project;

      const abate = this._data.abatement;

      const mac = this._data.mac;
 
      if (!project.length || !abate.length || !mac.length) {

        return;

      }
 
      const n = project.length;
 
      // Build rows

      let rows = [];

      for (let i = 0; i < n; i++) {

        rows.push({

          Project: project[i],

          Abatement: abate[i],

          MAC: mac[i]

        });

      }
 
      // Sort by MAC (standard MACC)

      rows.sort((a, b) => a.MAC - b.MAC);
 
      // -------------------------------------------------

      // Width capping

      // -------------------------------------------------

      const totalAbate = rows.reduce((s, r) => s + r.Abatement, 0);

      const capFactor = 0.20;              // cap at 20%

      const capLimit = totalAbate * capFactor;
 
      rows = rows.map(r => ({

        ...r,

        AbateShown: Math.min(r.Abatement, capLimit)

      }));
 
      // Compute cumulative X

      let cum = 0;

      rows = rows.map(r => {

        const x_start = cum;

        const x_end = cum + r.AbateShown;

        cum = x_end;

        return {

          ...r,

          x_mid: (x_start + x_end) / 2,

          CumShown: x_end

        };

      });
 
      // Scale cumulative for line height

      const maxMAC = Math.max(...rows.map(r => Math.abs(r.MAC)));

      const maxCum = Math.max(...rows.map(r => r.CumShown));
 
      rows = rows.map(r => ({

        ...r,

        CumScaled: (r.CumShown / maxCum) * maxMAC * 1.1

      }));
 
      // ---------------------------------------------

      // Plotly traces

      // ---------------------------------------------
 
      // Variable-width MAC bars

      const barTrace = {

        type: "bar",

        name: "MAC",

        x: rows.map(r => r.x_mid + 1),

        y: rows.map(r => r.MAC),

        width: rows.map(r => r.AbateShown),

        marker: {

          color: rows.map(r => (r.MAC < 0 ? "#27ae60" : "#e74c3c")),

          line: { color: "black", width: 1 }

        },

        hoverinfo: "text",

        text: rows.map(r =>

          `Project: ${r.Project}<br>` +

          `MAC: ${r.MAC.toFixed(2)} EUR/tCO₂e<br>` +

          `Abatement: ${r.Abatement} tCO₂e<br>` +

          `Width (Shown): ${r.AbateShown} tCO₂e`

        )

      };
 
      // Cumulative line (blue)

      const cumTrace = {

        type: "scatter",

        mode: "lines+markers",

        name: "Cumulative",

        x: rows.map(r => r.CumShown + 1),

        y: rows.map(r => r.CumScaled),

        line: { color: "blue", width: 3 },

        marker: { size: 8, color: "blue" },

        hoverinfo: "text",

        text: rows.map(r => `Cumulative Abatement: ${r.CumShown} tCO₂e`)

      };
 
      // ---------------------------------------------

      // Layout

      // ---------------------------------------------

      const layout = {

        title: {

          text: "Variable-Width Marginal Abatement Cost Curve (MACC)",

          font: { size: 18 }

        },

        xaxis: {

          title: "Total Abatement (tCO₂e)",

          type: "log",

          rangemode: "tozero"

        },

        yaxis: {

          title: "MAC (EUR / tCO₂e)",

          zeroline: true

        },

        margin: { t: 40, l: 60, r: 40, b: 40 },

        hoverlabel: { bgcolor: "white" },

        showlegend: false

      };
 
      // ---------------------------------------------

      // Render Chart

      // ---------------------------------------------

      Plotly.newPlot(this._container, [barTrace, cumTrace], layout, {

        displaylogo: false

      });
 
      this._isInitialized = true;

    }

  }
 
  customElements.define(

    "com-macc-widget-main",

    VariableWidthMACC

  );

})();
 
