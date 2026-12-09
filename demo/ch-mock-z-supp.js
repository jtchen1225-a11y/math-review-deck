/* 澳門四校聯考數學模擬卷 Mock Z · 附加卷 (5 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "Mock Z 附加卷",
    year: "Mock Z",
    paper: "附加卷",
    title: "澳門四校聯考 數學模擬卷 Mock Z 附加卷",
    color: "#9333ea",
    sections: ["綜合題 1~5 題（每題20分，選答3題）"],
    slides: [
      {
        "year": "Mock Z",
        "paper": "附加卷",
        "qNum": "第1題",
        "topic": "空間向量與立體幾何 · 截面面積、二面角與四面體體積比",
        "score": "20分",
        "q": "在四面體 $PABC$ 中，$A(0,0,0)$、$B(4,0,0)$、$C(0,4,0)$、$P(0,0,6)$。$M$、$N$ 分別為 $PB$、$PC$ 的中點。<br>(a) 求 $\\triangle AMN$ 的面積。(6分)<br>(b) 求平面 $AMN$ 與底面 $ABC$ 的銳二面角之餘弦。(6分)<br>(c) 求四面體 $PAMN$ 及剩餘部分的體積。(8分)",
        "knowledge": {
          "formulas": [
            "S_{\\triangle AMN} = \\frac{1}{2}\\left|\\overrightarrow{AM} \\times \\overrightarrow{AN}\\right|",
            "\\cos\\theta = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|}",
            "\\frac{V_{PAMN}}{V_{PABC}} = \\frac{|PA|}{|PA|} \\cdot \\frac{|PM|}{|PB|} \\cdot \\frac{|PN|}{|PC|}"
          ],
          "points": [
            "<b>外積一箭雙鵰</b>：求出 $\\overrightarrow{AM} \\times \\overrightarrow{AN}$ 後，其模長的一半即為 (a) 的面積，其本身（或化簡後）即為 (b) 所需之平面法向量！",
            "<b>共頂點三稜體積比</b>：四面體 $PAMN$ 與 $PABC$ 共頂點 $P$，三條側稜長度比為 $1 : \\frac{1}{2} : \\frac{1}{2}$，故體積比直接為 $1 \\times \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$！"
          ],
          "pitfall": "在 (b) 中題目明確要求「銳二面角之餘弦」，公式分子務必加絕對值 $|\\vec{n}_1 \\cdot \\vec{n}_2|$ 確保結果為正；在 (c) 中別漏求「剩餘部分的體積」！"
        },
        "solution": {
          "thinking": "先由中點公式定出 $M, N$ 坐標；利用向量外積一次解決面積與法向量；最後用共頂點比例速算體積。",
          "steps": [
            "(a) 由中點公式，$M = \\left(\\frac{0+4}{2}, 0, \\frac{6+0}{2}\\right) = (2, 0, 3)$，$N = \\left(0, \\frac{0+4}{2}, \\frac{6+0}{2}\\right) = (0, 2, 3)$。",
            "向量 $\\overrightarrow{AM} = (2, 0, 3)$，$\\overrightarrow{AN} = (0, 2, 3)$。",
            "計算外積：$$\\overrightarrow{AM} \\times \\overrightarrow{AN} = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ 2 & 0 & 3 \\\\ 0 & 2 & 3 \\end{vmatrix} = (-6, -6, 4)$$",
            "其模長為 $\\left|\\overrightarrow{AM} \\times \\overrightarrow{AN}\\right| = \\sqrt{(-6)^2 + (-6)^2 + 4^2} = \\sqrt{88} = 2\\sqrt{22}$。",
            "故 $S_{\\triangle AMN} = \\frac{1}{2} \\times 2\\sqrt{22} = \\sqrt{22}$。",
            "(b) 平面 $AMN$ 的法向量可取 $\\vec{n}_1 = (-3, -3, 2)$，底面 $ABC$（即 $xy$ 平面）的法向量為 $\\vec{n}_2 = (0, 0, 1)$。",
            "所求銳二面角 $\\theta$ 之餘弦為：$$\\cos\\theta = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|} = \\frac{|2|}{\\sqrt{(-3)^2 + (-3)^2 + 2^2} \\cdot 1} = \\frac{2}{\\sqrt{22}} = \\frac{\\sqrt{22}}{11}$$",
            "(c) 原四面體 $PABC$ 中 $PA \\perp$ 底面 $ABC$，體積為 $V_{PABC} = \\frac{1}{3} \\cdot \\left(\\frac{1}{2} \\times 4 \\times 4\\right) \\times 6 = 16$。",
            "以 $P$ 為共同頂點，$PM = \\frac{1}{2}PB$，$PN = \\frac{1}{2}PC$，故 $V_{PAMN} = \\frac{1}{2} \\times \\frac{1}{2} V_{PABC} = \\frac{1}{4} \\times 16 = 4$。",
            "剩餘部分（多面體 $ABCMN$）的體積為 $16 - 4 = 12$。"
          ],
          "ans": "(a) $\\sqrt{22}$；(b) $\\frac{2}{\\sqrt{22}}$（即 $\\frac{\\sqrt{22}}{11}$）；(c) $V_{PAMN} = 4$，剩餘部分體積 $12$",
          "quickTip": "面積射影定理秒驗 (b)：$\\triangle AMN$ 在底面 $ABC$ 上的正射影為 $\\triangle AM'N'$，其中 $M'(2,0,0), N'(0,2,0)$，射影面積為 $\\frac{1}{2} \\times 2 \\times 2 = 2$，故 $\\cos\\theta = \\frac{S_{\\text{射影}}}{S_{\\triangle AMN}} = \\frac{2}{\\sqrt{22}}$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🧊 空間幾何結構：四面體 $PABC$ 與中點截面 $\\triangle AMN$
            </div>
            <svg viewBox="0 0 340 220" width="100%" height="205" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <polygon points="120,152 248,182 58,176" fill="rgba(148,163,184,0.12)" stroke="#475569" stroke-width="1.6"/>
              <line x1="120" y1="24" x2="120" y2="152" stroke="#334155" stroke-width="1.8"/>
              <line x1="120" y1="24" x2="248" y2="182" stroke="#334155" stroke-width="1.8"/>
              <line x1="120" y1="24" x2="58" y2="176" stroke="#334155" stroke-width="1.8"/>
              <polygon points="120,152 184,103 89,100" fill="rgba(147,51,234,0.18)" stroke="#9333ea" stroke-width="2.2" stroke-dasharray="5,3"/>
              <circle cx="120" cy="24" r="3.8" fill="#1e293b"/>
              <text x="128" y="28" font-size="11.5" font-weight="800" fill="#1e293b">P(0,0,6)</text>
              <circle cx="120" cy="152" r="3.8" fill="#1e293b"/>
              <text x="108" y="168" font-size="11.5" font-weight="800" fill="#1e293b">A(0,0,0)</text>
              <circle cx="248" cy="182" r="3.8" fill="#1e293b"/>
              <text x="254" y="186" font-size="11.5" font-weight="800" fill="#1e293b">B(4,0,0)</text>
              <circle cx="58" cy="176" r="3.8" fill="#1e293b"/>
              <text x="14" y="182" font-size="11.5" font-weight="800" fill="#1e293b">C(0,4,0)</text>
              <circle cx="184" cy="103" r="4.5" fill="#9333ea"/>
              <text x="192" y="102" font-size="11.5" font-weight="800" fill="#9333ea">M(2,0,3)</text>
              <circle cx="89" cy="100" r="4.5" fill="#9333ea"/>
              <text x="26" y="100" font-size="11.5" font-weight="800" fill="#9333ea">N(0,2,3)</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              $M, N$ 分別為 $PB, PC$ 中點 $\\implies V_{PAMN} = \\frac{1}{4} V_{PABC} = 4$
            </div>
          `;
        }
      },
      {
        "year": "Mock Z",
        "paper": "附加卷",
        "qNum": "第2題",
        "topic": "微積分應用 · 導數最優化與定積分面積比",
        "score": "20分",
        "q": "曲線 $y = 4 - x^2$ 在第一象限內。一矩形頂點為 $(0,0)$、$(x,0)$、$(x, 4 - x^2)$、$(0, 4 - x^2)$，其中 $0 < x < 2$。<br>(a) 寫出矩形面積函數 $A(x)$，並求其導數 $A'(x)$。(6分)<br>(b) 求最大面積及相應的長、寬。(6分)<br>(c) 求曲線與正半軸所圍面積，及最大矩形面積佔該面積的比例。(8分)",
        "knowledge": {
          "formulas": [
            "A(x) = x(4 - x^2) = 4x - x^3, \\quad A'(x) = 4 - 3x^2",
            "S = \\int_0^2 (4 - x^2)\\,dx = \\left[4x - \\frac{x^3}{3}\\right]_0^2"
          ],
          "points": [
            "<b>閉/開區間唯一極值檢驗</b>：求得駐點 $x = \\frac{2}{\\sqrt{3}}$ 後，必須說明「左側 $A'(x) > 0$、右側 $A'(x) < 0$」（或 $A''(x) = -6x < 0$）才能斷定為最大值！",
            "<b>拋物線弓形面積</b>：$\\int_0^2 (4 - x^2)\\,dx = \\frac{16}{3}$，剛好是外接矩形 $2 \\times 4 = 8$ 的 $\\frac{2}{3}$！"
          ],
          "pitfall": "在 (b) 中除了最大面積 $\\frac{16\\sqrt{3}}{9}$，切勿忘記同時寫出相應的「長、寬」（$\\frac{8}{3}$ 與 $\\frac{2\\sqrt{3}}{3}$）！"
        },
        "solution": {
          "thinking": "(a) 由頂點坐標寫出面積函數並求導；(b) 令 $A'(x) = 0$ 並檢驗單調性求最大面積；(c) 用定積分求曲邊區域面積並作比。",
          "steps": [
            "(a) 矩形底邊長為 $x$，高為 $y = 4 - x^2$，故面積函數為：",
            "$$A(x) = x(4 - x^2) = 4x - x^3 \\quad (0 < x < 2)$$",
            "求導得：$A'(x) = 4 - 3x^2$。",
            "(b) 令 $A'(x) = 4 - 3x^2 = 0$，因 $0 < x < 2$，得唯一駐點 $x = \\frac{2}{\\sqrt{3}} = \\frac{2\\sqrt{3}}{3}$。",
            "當 $0 < x < \\frac{2}{\\sqrt{3}}$ 時 $A'(x) > 0$；當 $\\frac{2}{\\sqrt{3}} < x < 2$ 時 $A'(x) < 0$（或 $A''\\left(\\frac{2}{\\sqrt{3}}\\right) = -4\\sqrt{3} < 0$），故此處取得最大值。",
            "此時高為 $y = 4 - \\left(\\frac{2}{\\sqrt{3}}\\right)^2 = 4 - \\frac{4}{3} = \\frac{8}{3}$。",
            "最大面積為 $A_{\\max} = \\frac{2\\sqrt{3}}{3} \\times \\frac{8}{3} = \\frac{16\\sqrt{3}}{9}$，相應長為 $\\frac{8}{3}$、寬為 $\\frac{2\\sqrt{3}}{3}$。",
            "(c) 曲線與 $x, y$ 正半軸所圍面積為：",
            "$$S = \\int_0^2 (4 - x^2)\\,dx = \\left[4x - \\frac{x^3}{3}\\right]_0^2 = 8 - \\frac{8}{3} = \\frac{16}{3}$$",
            "最大矩形面積佔該面積的比例為：$$\\frac{A_{\\max}}{S} = \\frac{\\frac{16\\sqrt{3}}{9}}{\\frac{16}{3}} = \\frac{\\sqrt{3}}{3}$$"
          ],
          "ans": "(a) $A(x) = 4x - x^3$，$A'(x) = 4 - 3x^2$；(b) 最大面積 $\\frac{16\\sqrt{3}}{9}$，長 $\\frac{8}{3}$、寬 $\\frac{2\\sqrt{3}}{3}$；(c) 面積 $\\frac{16}{3}$，比例 $\\frac{\\sqrt{3}}{3}$",
          "quickTip": "美麗結論：拋物線 $y = c - ax^2$ 第一象限內接最大矩形佔曲邊總面積的比例恆為 $\\frac{1}{\\sqrt{3}} \\approx 57.7\\%$，與係數 $a, c$ 無關！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📈 動態探究：拖動 $x$ 觀察第一象限內接矩形面積 $A(x) = x(4-x^2)$
            </div>
            <div id="vis-mz-sup2" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>頂點 $x$：</label>
              <input type="range" id="mzSup2Slider" min="10" max="190" value="115" step="1">
              <span class="ival" id="mzSup2Val">x = 1.15</span>
            </div>
            <div class="step-txt" id="mzSup2Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mz-sup2');
          const slider = host.querySelector('#mzSup2Slider');
          const valLbl = host.querySelector('#mzSup2Val');
          const info = host.querySelector('#mzSup2Info');

          function update(v) {
            const x = v / 100;
            const y = 4 - x * x;
            const area = x * y;
            const maxArea = 16 * Math.sqrt(3) / 9;
            const W = 340, H = 205, ox = 45, oy = 178, scx = 115, scy = 38;
            const sx = u => ox + u * scx;
            const sy = u => oy - u * scy;

            let curve = '';
            for (let t = 0; t <= 2.001; t += 0.05) {
              const p = `${sx(t).toFixed(1)},${sy(4 - t * t).toFixed(1)}`;
              curve += (curve === '' ? 'M' : 'L') + p;
            }
            const areaPath = curve + ` L${sx(2).toFixed(1)},${sy(0).toFixed(1)} L${sx(0).toFixed(1)},${sy(0).toFixed(1)} Z`;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <path d="${areaPath}" fill="rgba(148,163,184,0.16)" stroke="none"/>
                <line x1="20" y1="${oy}" x2="${W-15}" y2="${oy}" stroke="#94a3b8" stroke-width="1.4"/>
                <line x1="${ox}" y1="12" x2="${ox}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.4"/>
                <rect x="${sx(0)}" y="${sy(y).toFixed(1)}" width="${(x*scx).toFixed(1)}" height="${(y*scy).toFixed(1)}" fill="rgba(147,51,234,0.22)" stroke="#9333ea" stroke-width="2.2"/>
                <path d="${curve}" fill="none" stroke="#2563eb" stroke-width="2.4"/>
                <circle cx="${sx(x).toFixed(1)}" cy="${sy(y).toFixed(1)}" r="4.5" fill="#e11d48"/>
                <text x="${(sx(x)+6).toFixed(1)}" y="${(sy(y)-4).toFixed(1)}" font-size="10.5" font-weight="700" fill="#e11d48">(${x.toFixed(2)}, ${y.toFixed(2)})</text>
                <text x="${sx(2)+4}" y="${oy+14}" font-size="10.5" font-weight="700" fill="#475569">2</text>
                <text x="${ox-16}" y="${sy(4)+4}" font-size="10.5" font-weight="700" fill="#475569">4</text>
              </svg>
            `;
            const isMax = Math.abs(x - 2 / Math.sqrt(3)) < 0.03;
            valLbl.textContent = `x = ${x.toFixed(2)}` + (isMax ? ' (最大)' : '');
            info.innerHTML = `矩形面積 $A(x) = <b>${area.toFixed(3)}</b>$（最大 $\\frac{16\\sqrt{3}}{9} \\approx ${maxArea.toFixed(3)}$，佔比 ${(area / (16 / 3) * 100).toFixed(1)}\\%）` +
              (isMax ? '<br><span style="color:#059669; font-weight:800;">★ $x = \\frac{2}{\\sqrt{3}} \\approx 1.155$ 時面積最大，佔比恰好為 $\\frac{\\sqrt{3}}{3}$！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(115);
        }
      },
      {
        "year": "Mock Z",
        "paper": "附加卷",
        "qNum": "第3題",
        "topic": "解析幾何與不等式 · 橢圓垂直半徑定值與四邊形面積最值",
        "score": "20分",
        "q": "在橢圓 $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ 上取兩點 $A, B$，使 $OA \\perp OB$（$O$ 為原點）。設 $r = |OA|, s = |OB|$，四邊形頂點依序為 $A, B, -A, -B$。<br>(a) 證明 $\\frac{1}{r^2} + \\frac{1}{s^2} = \\frac{41}{400}$。(6分)<br>(b) 求該四邊形面積的最小值及取等號的方向。(6分)<br>(c) 求面積的最大值及取等號的方向。(8分)",
        "knowledge": {
          "formulas": [
            "A(r\\cos\\theta, r\\sin\\theta), \\quad B(-s\\sin\\theta, s\\cos\\theta)",
            "S_{A,B,-A,-B} = \\frac{1}{2}(2r)(2s) = 2rs",
            "\\frac{1}{r^2} + \\frac{1}{s^2} \\ge \\frac{2}{rs}"
          ],
          "points": [
            "<b>極坐標參數法</b>：設 $OA$ 方向角為 $\\theta$，則 $OB$ 方向角為 $\\theta + \\frac{\\pi}{2}$，利用 $\\cos^2\\theta + \\sin^2\\theta = 1$ 瞬間消去 $\\theta$ 證出定值！",
            "<b>有界變量二次函數求最大積</b>：令 $u = \\frac{1}{r^2}$，因 $r \\in [b, a] = [4, 5]$，故 $u \\in \\left[\\frac{1}{25}, \\frac{1}{16}\\right]$。開口向下的二次函數 $u\\left(\\frac{41}{400} - u\\right)$ 在閉區間端點取最小值，對應 $rs$ 取最大值！"
          ],
          "pitfall": "在 (b) 中四邊形是對角線長為 $2r$ 與 $2s$ 的垂直對角線四邊形（菱形），面積為 $\\frac{1}{2}(2r)(2s) = 2rs$，切勿誤寫成 $\\frac{1}{2}rs$ 或 $rs$！"
        },
        "solution": {
          "thinking": "(a) 用極坐標代入橢圓方程相加消去角度；(b) 用基本不等式求 $2rs$ 最小值；(c) 化為閉區間上二次函數求 $\\frac{1}{r^2 s^2}$ 最小值，從而得 $2rs$ 最大值。",
          "steps": [
            "(a) 設射線 $OA$ 的方向角為 $\\theta$，則 $A(r\\cos\\theta, r\\sin\\theta)$。因 $OA \\perp OB$，不妨設 $B$ 的方向角為 $\\theta + \\frac{\\pi}{2}$，即 $B(-s\\sin\\theta, s\\cos\\theta)$。",
            "代入橢圓方程 $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ 得：$$\\frac{1}{r^2} = \\frac{\\cos^2\\theta}{25} + \\frac{\\sin^2\\theta}{16}, \\quad \\frac{1}{s^2} = \\frac{\\sin^2\\theta}{25} + \\frac{\\cos^2\\theta}{16}$$",
            "兩式相加，利用 $\\cos^2\\theta + \\sin^2\\theta = 1$ 得：$$\\frac{1}{r^2} + \\frac{1}{s^2} = \\frac{1}{25} + \\frac{1}{16} = \\frac{41}{400}$$",
            "(b) 該四邊形對角線分別為 $2r$ 與 $2s$ 且互相垂直平分，故面積為 $S = \\frac{1}{2}(2r)(2s) = 2rs$。",
            "由基本不等式：$\\frac{41}{400} = \\frac{1}{r^2} + \\frac{1}{s^2} \\ge \\frac{2}{rs} \\implies rs \\ge \\frac{800}{41}$，故 $S = 2rs \\ge \\frac{1600}{41}$。",
            "當且僅當 $r = s$（即 $\\cos^2\\theta = \\sin^2\\theta$）時取等號，對應方向為直線 $y = x$ 與 $y = -x$。",
            "(c) 設 $u = \\frac{1}{r^2}$。因 $\\cos^2\\theta + \\sin^2\\theta = 1$，$u$ 為 $\\frac{1}{25}$ 與 $\\frac{1}{16}$ 的凸組合，故 $\\frac{1}{25} \\le u \\le \\frac{1}{16}$，且 $\\frac{1}{s^2} = \\frac{41}{400} - u$。",
            "考慮乘積 $g(u) = \\frac{1}{r^2 s^2} = u\\left(\\frac{41}{400} - u\\right)$，其為關於 $u$ 的開口向下拋物線，在閉區間 $\\left[\\frac{1}{25}, \\frac{1}{16}\\right]$ 上的最小值必在端點處取得。",
            "端點值 $g\\left(\\frac{1}{25}\\right) = g\\left(\\frac{1}{16}\\right) = \\frac{1}{25} \\cdot \\frac{1}{16} = \\frac{1}{400}$，故 $\\frac{1}{r^2 s^2} \\ge \\frac{1}{400} \\implies rs \\le 20$。",
            "因此面積最大值為 $S_{\\max} = 2 \\times 20 = 40$，當且僅當 $OA, OB$ 沿兩坐標軸方向（$r, s$ 分別為 $5$ 與 $4$）時取得。"
          ],
          "ans": "(a) 證畢；(b) 最小面積 $\\frac{1600}{41}$（沿 $y = \\pm x$）；(c) 最大面積 $40$（沿兩坐標軸）",
          "quickTip": "記住橢圓垂直半徑核心結論：$\\frac{1}{|OA|^2} + \\frac{1}{|OB|^2} = \\frac{1}{a^2} + \\frac{1}{b^2}$；原點到直線 $AB$ 的距離恆為定值 $d = \\frac{ab}{\\sqrt{a^2+b^2}}$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🔄 動態探究：旋轉垂直半徑 $OA \\perp OB$，驗證 $\\frac{1}{r^2}+\\frac{1}{s^2} = \\frac{41}{400}$ 與面積極值
            </div>
            <div id="vis-mz-sup3" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>方向角 $\\theta$：</label>
              <input type="range" id="mzSup3Slider" min="0" max="90" value="45" step="1">
              <span class="ival" id="mzSup3Val">45°</span>
            </div>
            <div class="step-txt" id="mzSup3Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mz-sup3');
          const slider = host.querySelector('#mzSup3Slider');
          const valLbl = host.querySelector('#mzSup3Val');
          const info = host.querySelector('#mzSup3Info');

          function update(deg) {
            const th = deg * Math.PI / 180;
            const c = Math.cos(th), s = Math.sin(th);
            const r = 1 / Math.sqrt((c * c) / 25 + (s * s) / 16);
            const sLen = 1 / Math.sqrt((s * s) / 25 + (c * c) / 16);
            const area = 2 * r * sLen;

            const ax = r * c, ay = r * s;
            const bx = -sLen * s, by = sLen * c;

            const W = 340, H = 205, cx = 170, cy = 102, sc = 23;
            const sx = u => cx + u * sc;
            const sy = u => cy - u * sc;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="15" y1="${cy}" x2="${W-15}" y2="${cy}" stroke="#94a3b8" stroke-width="1.1"/>
                <line x1="${cx}" y1="8" x2="${cx}" y2="${H-8}" stroke="#94a3b8" stroke-width="1.1"/>
                <ellipse cx="${cx}" cy="${cy}" rx="${5*sc}" ry="${4*sc}" fill="none" stroke="#0284c7" stroke-width="1.8"/>
                <polygon points="${sx(ax).toFixed(1)},${sy(ay).toFixed(1)} ${sx(bx).toFixed(1)},${sy(by).toFixed(1)} ${sx(-ax).toFixed(1)},${sy(-ay).toFixed(1)} ${sx(-bx).toFixed(1)},${sy(-by).toFixed(1)}" fill="rgba(147,51,234,0.16)" stroke="#9333ea" stroke-width="2"/>
                <line x1="${sx(-ax).toFixed(1)}" y1="${sy(-ay).toFixed(1)}" x2="${sx(ax).toFixed(1)}" y2="${sy(ay).toFixed(1)}" stroke="#e11d48" stroke-width="1.8"/>
                <line x1="${sx(-bx).toFixed(1)}" y1="${sy(-by).toFixed(1)}" x2="${sx(bx).toFixed(1)}" y2="${sy(by).toFixed(1)}" stroke="#059669" stroke-width="1.8"/>
                <circle cx="${sx(ax).toFixed(1)}" cy="${sy(ay).toFixed(1)}" r="4" fill="#e11d48"/>
                <circle cx="${sx(bx).toFixed(1)}" cy="${sy(by).toFixed(1)}" r="4" fill="#059669"/>
              </svg>
            `;
            const isMin = Math.abs(deg - 45) <= 1;
            const isMax = deg === 0 || deg === 90;
            valLbl.textContent = `${deg}°` + (isMin ? ' (最小)' : isMax ? ' (最大)' : '');
            info.innerHTML = `$r = ${r.toFixed(2)},\\ s = ${sLen.toFixed(2)}$，面積 $2rs = <b>${area.toFixed(2)}</b>$（範圍 $[\\frac{1600}{41} \\approx 39.02,\\ 40]$）` +
              (isMin ? '<br><span style="color:#e11d48; font-weight:800;">★ $r = s$（$y = \\pm x$ 方向）取得最小面積 $\\frac{1600}{41}$！</span>' :
               isMax ? '<br><span style="color:#059669; font-weight:800;">★ 沿坐標軸方向取得最大面積 $40$！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(45);
        }
      },
      {
        "year": "Mock Z",
        "paper": "附加卷",
        "qNum": "第4題",
        "topic": "複數與三角 · 單位圓共軛性質、棣莫弗公式與三角方程",
        "score": "20分",
        "q": "複數 $z$ 滿足 $|z| = 1$ 且 $z + \\overline{z} = 1$。<br>(a) 求全部滿足條件的複數 $z$。(6分)<br>(b) 不逐次展開，證明 $z^3 = -1$ 及 $z^6 = 1$。(6分)<br>(c) 由棣莫弗公式導出 $\\cos 5\\theta$ 的多項式表示，再解方程 $\\cos 5\\theta = \\cos\\theta$（$0 \\le \\theta < 2\\pi$）。(8分)",
        "knowledge": {
          "formulas": [
            "|z| = 1 \\iff z\\overline{z} = 1 \\iff \\overline{z} = \\frac{1}{z}",
            "(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta",
            "\\cos 5\\theta - \\cos\\theta = -2\\sin 3\\theta\\sin 2\\theta"
          ],
          "points": [
            "<b>立方和公式妙用</b>：由 $z + \\frac{1}{z} = 1$ 整理出 $z^2 - z + 1 = 0$，兩邊同乘 $(z + 1)$ 立即得 $z^3 + 1 = 0$，完全無需逐次乘冪！",
            "<b>解 $\\cos 5\\theta = \\cos\\theta$ 兩法互驗</b>：和差化積 $-2\\sin 3\\theta\\sin 2\\theta = 0$（或 $5\\theta = \\pm\\theta + 2k\\pi$），注意 $0$ 與 $\\pi$ 會重複出現，去重後共 $8$ 解！"
          ],
          "pitfall": "解三角方程時範圍為 $0 \\le \\theta < 2\\pi$（不含 $2\\pi$！），且 $\\sin 3\\theta = 0$ 與 $\\sin 2\\theta = 0$ 有公共解 $0$ 和 $\\pi$，最後務必去重並完整列出全部 $8$ 個解！"
        },
        "solution": {
          "thinking": "(a) 設 $z = x + yi$ 由實部與模長求解；(b) 利用 $\\overline{z} = 1/z$ 化為二次方程再乘 $(z+1)$；(c) 用二項式展開取實部導出 $\\cos 5\\theta$，再和差化積解方程。",
          "steps": [
            "(a) 設 $z = x + yi \\ (x, y \\in \\mathbb{R})$。由 $z + \\overline{z} = 2x = 1$ 得實部 $x = \\frac{1}{2}$。",
            "由 $|z|^2 = x^2 + y^2 = 1$ 得 $y^2 = 1 - \\frac{1}{4} = \\frac{3}{4} \\implies y = \\pm\\frac{\\sqrt{3}}{2}$。",
            "故全部滿足條件的複數為 $z = \\frac{1 \\pm \\sqrt{3}i}{2}$。",
            "(b) 因 $|z| = 1$，故 $z \\ne 0$ 且 $z\\overline{z} = 1 \\implies \\overline{z} = \\frac{1}{z}$。",
            "代入 $z + \\overline{z} = 1$ 得 $z + \\frac{1}{z} = 1 \\implies z^2 - z + 1 = 0$。",
            "兩邊同乘 $(z + 1)$ 得 $(z + 1)(z^2 - z + 1) = 0 \\implies z^3 + 1 = 0$，故 $z^3 = -1$。",
            "兩邊平方即得 $z^6 = (-1)^2 = 1$。",
            "(c) 由棣莫弗公式，$\\cos 5\\theta = \\operatorname{Re}\\big((\\cos\\theta + i\\sin\\theta)^5\\big) = \\cos^5\\theta - 10\\cos^3\\theta\\sin^2\\theta + 5\\cos\\theta\\sin^4\\theta$。",
            "代入 $\\sin^2\\theta = 1 - \\cos^2\\theta$ 化簡：",
            "$$\\cos 5\\theta = \\cos^5\\theta - 10\\cos^3\\theta(1 - \\cos^2\\theta) + 5\\cos\\theta(1 - \\cos^2\\theta)^2 = 16\\cos^5\\theta - 20\\cos^3\\theta + 5\\cos\\theta$$",
            "解 $\\cos 5\\theta = \\cos\\theta$：由和差化積得 $\\cos 5\\theta - \\cos\\theta = -2\\sin 3\\theta\\sin 2\\theta = 0$。",
            "① $\\sin 3\\theta = 0 \\implies 3\\theta = k\\pi \\implies \\theta = 0, \\frac{\\pi}{3}, \\frac{2\\pi}{3}, \\pi, \\frac{4\\pi}{3}, \\frac{5\\pi}{3}$；",
            "② $\\sin 2\\theta = 0 \\implies 2\\theta = m\\pi \\implies \\theta = 0, \\frac{\\pi}{2}, \\pi, \\frac{3\\pi}{2}$。",
            "合併去重，在 $[0, 2\\pi)$ 內共有 $8$ 解：$\\theta \\in \\left\\{0, \\frac{\\pi}{3}, \\frac{\\pi}{2}, \\frac{2\\pi}{3}, \\pi, \\frac{4\\pi}{3}, \\frac{3\\pi}{2}, \\frac{5\\pi}{3}\\right\\}$。"
          ],
          "ans": "(a) $z = \\frac{1 \\pm \\sqrt{3}i}{2}$；(b) 證畢；(c) $\\cos 5\\theta = 16\\cos^5\\theta - 20\\cos^3\\theta + 5\\cos\\theta$，8 解為 $0, \\frac{\\pi}{3}, \\frac{\\pi}{2}, \\frac{2\\pi}{3}, \\pi, \\frac{4\\pi}{3}, \\frac{3\\pi}{2}, \\frac{5\\pi}{3}$",
          "quickTip": "檢查 $\\cos 5\\theta$ 係數和：令 $\\theta = 0$（$\\cos\\theta = 1$），$16 - 20 + 5 = 1 = \\cos 0$，一秒驗算係數無誤！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🟣 複平面幾何：單位圓上的 $z = e^{\\pm i\\pi/3}$ 與 $\\cos 5\\theta = \\cos\\theta$ 的 8 個解
            </div>
            <svg viewBox="0 0 340 210" width="100%" height="198" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <line x1="50" y1="105" x2="290" y2="105" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="170" y1="12" x2="170" y2="198" stroke="#94a3b8" stroke-width="1.2"/>
              <circle cx="170" cy="105" r="76" fill="none" stroke="#0284c7" stroke-width="1.8"/>
              <line x1="208" y1="20" x2="208" y2="190" stroke="#9333ea" stroke-width="1.5" stroke-dasharray="4,3"/>
              <text x="212" y="28" font-size="10" font-weight="700" fill="#9333ea">Re(z) = 1/2</text>
              <circle cx="246" cy="105" r="4" fill="#059669"/>
              <circle cx="208" cy="39.2" r="5" fill="#e11d48"/>
              <circle cx="170" cy="29" r="4" fill="#059669"/>
              <circle cx="132" cy="39.2" r="4" fill="#059669"/>
              <circle cx="94" cy="105" r="4" fill="#059669"/>
              <circle cx="132" cy="170.8" r="4" fill="#059669"/>
              <circle cx="170" cy="181" r="4" fill="#059669"/>
              <circle cx="208" cy="170.8" r="5" fill="#e11d48"/>
              <text x="215" y="42" font-size="10.5" font-weight="800" fill="#e11d48">z1 (π/3)</text>
              <text x="215" y="176" font-size="10.5" font-weight="800" fill="#e11d48">z2 (5π/3)</text>
              <text x="252" y="102" font-size="10" font-weight="700" fill="#059669">0</text>
              <text x="176" y="25" font-size="10" font-weight="700" fill="#059669">π/2</text>
              <text x="80" y="102" font-size="10" font-weight="700" fill="#059669">π</text>
              <text x="176" y="193" font-size="10" font-weight="700" fill="#059669">3π/2</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              紅點為 (a) 之解 $z = \\frac{1\\pm\\sqrt{3}i}{2}$；全部 8 個標記點即為 (c) 在 $[0, 2\\pi)$ 的 8 個解
            </div>
          `;
        }
      },
      {
        "year": "Mock Z",
        "paper": "附加卷",
        "qNum": "第5題",
        "topic": "線性代數 · 范德蒙德行列式與含參線性方程組討論",
        "score": "20分",
        "q": "考慮線性方程組：$$\\begin{cases} x + y + z = 1 \\\\ x + ky + k^2 z = p \\\\ x + k^2 y + k^4 z = q \\end{cases}$$<br>(a) 求係數行列式並找出全部奇異參數 $k$。(6分)<br>(b) 對這三個奇異參數，分別求有解的充要條件及全部解。(8分)<br>(c) 當 $p = k$、$q = k^2$ 且 $k$ 不是奇異值時，不用克拉默法則求唯一解，並說明理由。(6分)",
        "knowledge": {
          "formulas": [
            "D = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & k & k^2 \\\\ 1 & k^2 & k^4 \\end{vmatrix} = (k - 1)(k^2 - 1)(k^2 - k) = k(k - 1)^3(k + 1)"
          ],
          "points": [
            "<b>范德蒙德行列式（Vandermonde）</b>：三列分別為 $(1, k, k^2)$ 的 $0, 1, 2$ 次方，行列式直接等於兩兩之差相乘 $(k - 1)(k^2 - 1)(k^2 - k)$！",
            "<b>矩陣列組合直覺</b>：方程組 $A\\mathbf{x} = \\mathbf{b}$ 即 $x\\mathbf{c}_1 + y\\mathbf{c}_2 + z\\mathbf{c}_3 = \\mathbf{b}$。當 $\\mathbf{b} = \\mathbf{c}_2$ 時，$(0, 1, 0)$ 顯然是解；再由 $D \\ne 0$ 保證唯一性！"
          ],
          "pitfall": "在 (b) 中 $k = 1$ 時三個方程完全相同，有兩個自由參數（解空間二維）；而 $k = 0$ 與 $k = -1$ 時秩為 $2$，僅有一個自由參數！切勿漏寫「參數為任意實數」及「相容條件不成立時無解」。"
        },
        "solution": {
          "thinking": "(a) 用初等行變換（或范德蒙德行列式公式）因式分解求零點；(b) 逐一代入 $k = 0, 1, -1$ 化簡原方程組求相容條件與通解；(c) 觀察右端向量即為係數矩陣第二列。",
          "steps": [
            "(a) 係數行列式為范德蒙德行列式，將第 2、3 行分別減去第 1 行：",
            "$$D = \\begin{vmatrix} 1 & 1 & 1 \\\\ 0 & k-1 & k^2-1 \\\\ 0 & k^2-1 & k^4-1 \\end{vmatrix} = (k-1)(k^2-1)\\begin{vmatrix} 1 & 1 \\\\ k+1 & k^2+1 \\end{vmatrix}$$",
            "$$= (k - 1)(k^2 - 1)(k^2 - k) = k(k - 1)^3(k + 1)$$",
            "令 $D = 0$，得全部奇異參數為 $k = 0$、$k = 1$、$k = -1$。",
            "(b) ① 當 $k = 0$ 時，方程組化為 $x + y + z = 1$，$x = p$，$x = q$。",
            "有解充要條件為 $p = q$；此時全部解為 $(x, y, z) = (p,\\ t,\\ 1 - p - t)$（$t \\in \\mathbb{R}$）；若 $p \\ne q$ 則無解。",
            "② 當 $k = 1$ 時，方程組化為 $x + y + z = 1$，$x + y + z = p$，$x + y + z = q$。",
            "有解充要條件為 $p = q = 1$；此時全部解為 $(x, y, z) = (1 - s - t,\\ s,\\ t)$（$s, t \\in \\mathbb{R}$）；否則無解。",
            "③ 當 $k = -1$ 時，方程組化為 $x + y + z = 1$，$x - y + z = p$，$x + y + z = q$。",
            "有解充要條件為 $q = 1$；由前兩式相減得 $y = \\frac{1 - p}{2}$、相加得 $x + z = \\frac{1 + p}{2}$，全部解為 $(x, y, z) = \\left(t,\\ \\frac{1-p}{2},\\ \\frac{1+p}{2} - t\\right)$（$t \\in \\mathbb{R}$）；若 $q \\ne 1$ 則無解。",
            "(c) 當 $p = k, q = k^2$ 時，右端常數向量 $(1, k, k^2)^T$ 恰好等於係數矩陣的第二列向量，即 $0 \\cdot \\mathbf{c}_1 + 1 \\cdot \\mathbf{c}_2 + 0 \\cdot \\mathbf{c}_3 = (1, k, k^2)^T$，故 $(x, y, z) = (0, 1, 0)$ 直接滿足原方程組。",
            "又因 $k \\notin \\{0, 1, -1\\}$，由 (a) 知係數行列式 $D \\ne 0$，方程組有唯一解，故唯一解必為 $(x, y, z) = (0, 1, 0)$。"
          ],
          "ans": "(a) $D = k(k-1)^3(k+1)$，奇異值 $0, 1, -1$；(b) 見步驟詳解；(c) 唯一解 $(0, 1, 0)$",
          "quickTip": "記住 (c) 的「一眼看出特解 + $D \\ne 0$ 證唯一」技巧：只要右端向量是係數矩陣第 $j$ 列的 $c$ 倍，唯一解立刻就是第 $j$ 個分量為 $c$、其餘為 $0$！"
        }
      }
    ]
  });
})();
