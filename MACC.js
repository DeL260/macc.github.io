class MACCWidget extends HTMLElement {

    constructor() {
        super();

        // Shadow DOM
        this._shadow = this.attachShadow({ mode: "open" });

        // Chart container
        this.container = document.createElement("div");
        this.container.style.width = "100%";
        this.container.style.height = "100%";
        this._shadow.appendChild(this.container);

        // Default widget properties
        this.props = {
            targetYear: 2030,
            carbonPrice: 50,
            discountRate: 0.07,
            budget: 1000000000,
            abatementTarget: 60000,
            selectionMode: "budget"
        };

        // -------------------------------------------------
        // Built-in test data (from your R/Shiny application)
        // -------------------------------------------------
        this.data = [
            { Project_Name:"LED Lighting Retrofit", Status:"Committed", Category:"Energy", Region:"UK", Start_Year:2025, End_Year:2035, Abatement_Annual_tCO2e:850, Capex:180000, Opex_Annual:-45000 },
            { Project_Name:"Solar PV - Site A", Status:"Committed", Category:"Energy", Region:"UK", Start_Year:2025, End_Year:2035, Abatement_Annual_tCO2e:2200, Capex:1500000, Opex_Annual:-120000 },
            { Project_Name:"EV Fleet Phase 1", Status:"Committed", Category:"Fleet", Region:"UK", Start_Year:2025, End_Year:2030, Abatement_Annual_tCO2e:640, Capex:620000, Opex_Annual:80000 },
            { Project_Name:"Heat Pump Programme", Status:"Candidate", Category:"Energy", Region:"UK", Start_Year:2026, End_Year:2035, Abatement_Annual_tCO2e:1100, Capex:980000, Opex_Annual:-30000 },
            { Project_Name:"Process Optimisation", Status:"Candidate", Category:"Process", Region:"EU", Start_Year:2025, End_Year:2030, Abatement_Annual_tCO2e:430, Capex:250000, Opex_Annual:10000 },
            { Project_Name:"Green Tariff Switch", Status:"Committed", Category:"Energy", Region:"UK", Start_Year:2025, End_Year:2030, Abatement_Annual_tCO2e:1800, Capex:5000, Opex_Annual:150000 },
            { Project_Name:"Building Insulation", Status:"Candidate", Category:"Energy", Region:"EU", Start_Year:2026, End_Year:2035, Abatement_Annual_tCO2e:950, Capex:750000, Opex_Annual:-20000 },
            { Project_Name:"EV Fleet Phase 2", Status:"Candidate", Category:"Fleet", Region:"UK", Start_Year:2027, End_Year:2035, Abatement_Annual_tCO2e:1250, Capex:900000, Opex_Annual:95000 },
            { Project_Name:"Biogas Boilers", Status:"Candidate", Category:"Energy", Region:"EU", Start_Year:2026, End_Year:2032, Abatement_Annual_tCO2e:780, Capex:1100000, Opex_Annual:60000 },
            { Project_Name:"Supply Chain Engagement", Status:"Candidate", Category:"Supply Chain", Region:"APAC", Start_Year:2026, End_Year:2030, Abatement_Annual_tCO2e:560, Capex:80000, Opex_Annual:25000 },
            { Project_Name:"Data Centre Cooling", Status:"Committed", Category:"IT", Region:"US", Start_Year:2025, End_Year:2030, Abatement_Annual_tCO2e:320, Capex:420000, Opex_Annual:-80000 },
            { Project_Name:"Renewable PPAs", Status:"Candidate", Category:"Energy", Region:"UK", Start_Year:2026, End_Year:2035, Abatement_Annual_tCO2e:3100, Capex:200000, Opex_Annual:180000 },
            { Project_Name:"Employee Travel Policy", Status:"Candidate", Category:"Travel", Region:"UK", Start_Year:2025, End_Year:2030, Abatement_Annual_tCO2e:210, Capex:15000, Opex_Annual:5000 },
            { Project_Name:"Logistics Routing AI", Status:"Candidate", Category:"Logistics", Region:"EU", Start_Year:2026, End_Year:2030, Abatement_Annual_tCO2e:480, Capex:350000, Opex_Annual:20000 },
            { Project_Name:"Refrigerant Mgmt", Status:"Candidate", Category:"Process", Region:"US", Start_Year:2025, End_Year:2030, Abatement_Annual_tCO2e:190, Capex:90000, Opex_Annual:-15000 },
            { Project_Name:"Embodied Carbon Specs", Status:"Candidate", Category:"Supply Chain", Region:"APAC", Start_Year:2027, End_Year:2035, Abatement_Annual_tCO2e:670, Capex:30000, Opex_Annual:8000 },
            { Project_Name:"Supplier Audits", Status:"Candidate", Category:"Supply Chain", Region:"APAC", Start_Year:2026, End_Year:2030, Abatement_Annual_tCO2e:340, Capex:60000, Opex_Annual:30000 },
            { Project_Name:"Carbon Capture Pilot", Status:"Candidate", Category:"Carbon Removal", Region:"UK", Start_Year:2028, End_Year:2035, Abatement_Annual_tCO2e:1500, Capex:3500000, Opex_Annual:200000 },
            { Project_Name:"Nature-based Offsets", Status:"Candidate", Category:"Carbon Removal", Region:"UK", Start_Year:2026, End_Year:2035, Abatement_Annual_tCO2e:2800, Capex:400000, Opex_Annual:-50000 },
            { Project_Name:"Hydrogen Trials", Status:"Candidate", Category:"Energy", Region:"UK", Start_Year:2028, End_Year:2035, Abatement_Annual_tCO2e:420, Capex:2800000, Opex_Annual:120000 }
        ];
    }

    //----------------------------------------------------------------------
    // Data binding from SAC
    //----------------------------------------------------------------------
    set dataBindings(binding) {
        if (!binding || !binding.data) return;

        this.data = binding.data.map(row => ({
            Project_Name: row.Project_Name,
            Status: row.Status,
            Category: row.Category,
            Region: row.Region,
            Start_Year: Number(row.Start_Year),
            End_Year: Number(row.End_Year),
            Abatement_Annual_tCO2e: Number(row.Abatement_Annual_tCO2e),
            Capex: Number(row.Capex),
            Opex_Annual: Number(row.Opex_Annual)
        }));

        this._render();
    }

    //----------------------------------------------------------------------
    // Property setters (SAC Inspector Panel)
    //----------------------------------------------------------------------
    set targetYear(v)      { this.props.targetYear = Number(v); this._render(); }
    set carbonPrice(v)     { this.props.carbonPrice = Number(v); this._render(); }
    set discountRate(v)    { this.props.discountRate = Number(v); this._render(); }
    set budget(v)          { this.props.budget = Number(v); this._render(); }
    set abatementTarget(v) { this.props.abatementTarget = Number(v); this._render(); }
    set selectionMode(v)   { this.props.selectionMode = v; this._render(); }
    set width(v)           { this.container.style.width  = v + "px"; this._render(); }
    set height(v)          { this.container.style.height = v + "px"; this._render(); }

    //----------------------------------------------------------------------
    // Core MACC calculations (ported 1:1 from your R code)
    //----------------------------------------------------------------------
    calcMetrics(df, targetYear, discountRate) {
        return df.map(row => {
            const endY = Math.min(row.End_Year, targetYear);
            const years = Math.max(0, endY - row.Start_Year + 1);
            const abate = row.Abatement_Annual_tCO2e * years;

            const r = discountRate;
            const opexNPV =
                years === 0
                    ? 0
                    : (r === 0
                        ? row.Opex_Annual * years
                        : row.Opex_Annual * (1 - Math.pow(1 + r, -years)) / r);

            const totalCost = row.Capex + opexNPV;
            const mac = totalCost / Math.max(abate, 1e-9);

            return { ...row, Years: years, Abate_to_Target: abate, NPV_TotalCost: totalCost, MAC: mac };
        });
    }

    selectGreedy(df, budget, abateReq, mode) {
        const sorted = df.slice().sort((a,b) => a.MAC - b.MAC);
        let cost = 0;
        let abate = 0;

        return sorted.map(row => {
            const newCost = cost + row.NPV_TotalCost;
            const newAbate = abate + row.Abate_to_Target;

            let selected = false;
            if (mode === "budget" && newCost <= budget) {
                selected = true;
                cost = newCost;
                abate = newAbate;
            }
            if (mode === "abatement" && abate < abateReq) {
                selected = true;
                cost = newCost;
                abate = newAbate;
            }

            return { ...row, Selected: selected };
        });
    }

    addGeometry(df) {
        const sorted = df.slice().sort((a,b) => a.MAC - b.MAC);
        let cum = 0;

        return sorted.map(row => {
            const start = cum;
            const end = cum + row.Abate_to_Target;
            cum = end;
            return { ...row, CumStart: start, CumEnd: end };
        });
    }

    colourScale(macArr) {
        const min = Math.min(...macArr);
        const max = Math.max(...macArr);
        const range = max - min;

        return macArr.map(m => {
            if (!isFinite(m) || range === 0) return "rgba(74,222,128,0.85)";
            let t = (m - min) / range;
            t = Math.max(0, Math.min(1, t));

            const r = t < 0.5 ? 74 + (251-74)*(t/0.5) : 251 + (239-251)*((t-0.5)/0.5);
            const g = t < 0.5 ? 222 + (191-222)*(t/0.5) : 191 + (68-191)*((t-0.5)/0.5);
            const b = t < 0.5 ? 128 + (36-128)*(t/0.5) : 36 + (68-36)*((t-0.5)/0.5);

            return `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},0.85)`;
        });
    }

    //----------------------------------------------------------------------
    // Render MACC curve using Plotly
    //----------------------------------------------------------------------
    _render() {
        const Plotly = this._shadow.ownerDocument.defaultView.Plotly || window.Plotly;
        if (!Plotly) { setTimeout(() => this._render(), 50); return; }

        let df = this.calcMetrics(this.data, this.props.targetYear, this.props.discountRate);
        df = this.selectGreedy(df, this.props.budget, this.props.abatementTarget, this.props.selectionMode);
        df = this.addGeometry(df);

        const colours = this.colourScale(df.map(d => d.MAC));
        const xMax = Math.max(...df.map(d => d.CumEnd), 0);

        const traces = df.map((row,i) => ({
            x: [row.CumStart, row.CumEnd, row.CumEnd, row.CumStart, row.CumStart],
            y: [0,0,row.MAC,row.MAC,0],
            type: "scatter",
            mode: "lines",
            fill: "toself",
            fillcolor: colours[i],
            line: {
                color: row.Status === "Committed" ? "rgba(15,23,42,0.9)" : "rgba(15,23,42,0.3)",
                width: row.Status === "Committed" ? 2 : 1
            },
            hoverinfo: "text",
            text: `<b>${row.Project_Name}</b><br>MAC: £${row.MAC.toFixed(2)}`,
            showlegend: false
        }));

        if (this.props.abatementTarget > 0) {
            traces.push({
                x: [this.props.abatementTarget, this.props.abatementTarget],
                y: [-9999, 9999],
                type: "scatter",
                mode: "lines",
                name: "Target",
                line: { color: "#1e293b", width: 2, dash: "dash" }
            });
        }

        if (this.props.carbonPrice > 0) {
            traces.push({
                x: [0, xMax],
                y: [this.props.carbonPrice, this.props.carbonPrice],
                type: "scatter",
                mode: "lines",
                name: "Carbon Price",
                line: { color:"#6366f1", width:2, dash:"dash" }
            });
        }

        const layout = {
            xaxis:{ title:"Cumulative Abatement (tCO₂e)" },
            yaxis:{ title:"MAC (£/tCO₂e)" },
            hovermode:"closest",
            paper_bgcolor:"white",
            plot_bgcolor:"#f8fafc",
            margin:{ l:70, r:20, t:10, b:60 }
        };

        this.container.innerHTML = "";
        Plotly.newPlot(this.container, traces, layout);
    }
}

// IMPORTANT — must match the manifest tag name:
customElements.define("com-macc-widget-main", MACCWidget);
