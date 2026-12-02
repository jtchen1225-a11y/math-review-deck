/* 2026 澳門四校聯考 · 數學附加卷 (5 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "2026 附加卷",
    year: "2026",
    paper: "附加卷",
    title: "2026 澳門四校聯考 數學附加卷",
    color: "#7c3aed",
    sections: ["綜合題 1~5 題（每題20分）"],
    slides: [
      {
        "year": "2026",
        "paper": "附加卷",
        "qNum": "第1題",
        "topic": "空間立體幾何 · 正方體、線面垂直與圓錐體積",
        "score": "20分",
        "q": "$ABCD-EFGH$ 是正方體，其邊長為 $1$。設 $M$ 是體對角線 $EC$ 上一點，使得 $GM \\perp EC$。<br>(a) 證明 $\\triangle CMG$、$\\triangle CMB$ 和 $\\triangle CMD$ 是全等三角形。(5分)<br>(b) 證明 $CM$ 垂直於平面 $BDG$，且 $M$ 是平面 $BDG$ 上一點。(5分)<br>(c) 一圓錐有 $E$ 為頂點，其底圓通過 $B$、$D$ 和 $G$。求此圓錐的體積。(10分)",
        "knowledge": {
          "formulas": [
            "\\text{正方體體對角線 } |EC| = \\sqrt{1^2 + 1^2 + 1^2} = \\sqrt{3}",
            "V_{\\text{圓錐}} = \\frac{1}{3} \\pi r^2 h"
          ],
          "points": [
            "<b>對稱性與 SAS 全等</b>：在三個直角三角形 $ECG, ECB, ECD$ 中，$|EG|=|EB|=|ED|=\\sqrt{2}$，$|CG|=|CB|=|CD|=1$，故 $\\angle ECG = \\angle ECB = \\angle ECD$。",
            "<b>線面垂直判定</b>：證明 $CM \\perp MG, CM \\perp MD, CM \\perp MB$，即可得 $B, D, G, M$ 共面且 $CM \\perp$ 平面 $BDG$！",
            "<b>圓錐半徑與高</b>：由 $|MB|=|MD|=|MG|$ 知 $M$ 即為 $\\triangle BDG$ 的外接圓圓心（底圓圓心），$|EM|$ 即為圓錐的高！"
          ],
          "pitfall": "在 (c) 小問中，切勿將圓錐的「高」誤算成 $|EC|$ 或 $|MC|$！頂點是 $E$，底面是平面 $BDG$（含點 $M$），故高為 $|EM| = |EC| - |MC| = \\sqrt{3} - \\frac{\\sqrt{3}}{3} = \\frac{2\\sqrt{3}}{3}$。"
        },
        "solution": {
          "thinking": "利用正方體邊長與面對角線求出 $\\angle ECG$，證全等後推導線面垂直與共面，最後在 Rt$\\triangle CMG$ 中解出半徑 $|MG|$ 與高 $|EM|$。",
          "steps": [
            "(a) 由 $|EG| = \\sqrt{|EH|^2 + |HG|^2} = \\sqrt{2}$，得 $\\tan \\angle ECG = \\frac{|EG|}{|CG|} = \\sqrt{2}$。同理 $\\tan \\angle ECD = \\tan \\angle ECB = \\sqrt{2}$，故 $\\angle MCG = \\angle MCD = \\angle MCB$。",
            "又 $|BC| = |DC| = |GC| = 1$ 且 $MC$ 為公共邊，由 SAS 判別法得 $\\triangle CMG \\cong \\triangle CMB \\cong \\triangle CMD$。",
            "(b) 已知 $CM \\perp MG$，由 (a) 全等得 $\\angle CMD = \\angle CMB = \\angle CMG = 90^\\circ$，即 $CM \\perp MD$ 且 $CM \\perp MB$。",
            "因為 $CM \\perp MG$ 且 $CM \\perp MD$，所以 $CM \\perp$ 平面 $MGD$；又 $CM \\perp MB$，故點 $B$ 亦在平面 $MGD$ 內。",
            "由於 $B, D, G$ 不共線，平面 $MGD$ 即為平面 $BDG$。因此 $CM \\perp$ 平面 $BDG$ 且點 $M$ 在平面 $BDG$ 上。",
            "(c) 由 (a) 得 $|MB| = |MD| = |MG|$，故 $M$ 是過 $B, D, G$ 三點之圓的圓心，底圓半徑 $r = |MG|$。由 (b) 知 $EM \\perp$ 平面 $BDG$，故圓錐的高 $h = |EM|$。",
            "在 Rt$\\triangle CMG$ 中，$\\frac{|MG|}{|MC|} = \\tan \\angle MCG = \\sqrt{2}$，結合 $|MC|^2 + |MG|^2 = |CG|^2 = 1$，解得 $|MC| = \\frac{\\sqrt{3}}{3}$，$|MG| = \\frac{\\sqrt{6}}{3}$。",
            "又 $|EC| = \\sqrt{1^2 + 1^2 + 1^2} = \\sqrt{3}$，故 $|EM| = |EC| - |MC| = \\sqrt{3} - \\frac{\\sqrt{3}}{3} = \\frac{2\\sqrt{3}}{3}$。",
            "圓錐體積 $V = \\frac{1}{3}\\pi |MG|^2 |EM| = \\frac{1}{3}\\pi \\left(\\frac{6}{9}\\right) \\left(\\frac{2\\sqrt{3}}{3}\\right) = \\frac{4\\sqrt{3}\\pi}{27}$。"
          ],
          "ans": "(a)(b) 證畢；(c) 體積為 $\\frac{4\\sqrt{3}\\pi}{27}$",
          "quickTip": "坐標系秒算驗證：設 $E(0,0,0), C(1,1,1)$，則 $B(1,0,1), D(0,1,1), G(1,1,0)$。平面 $BDG$ 方程為 $x+y+z=2$，正三角形 $\\triangle BDG$ 邊長 $\\sqrt{2}$，外接圓半徑 $r = \\frac{\\sqrt{2}}{\\sqrt{3}} = \\frac{\\sqrt{6}}{3}$，點 $E$ 到平面距離 $h = \\frac{2}{\\sqrt{3}} = \\frac{2\\sqrt{3}}{3}$，體積 $\\frac{1}{3}\\pi r^2 h = \\frac{4\\sqrt{3}\\pi}{27}$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🧊 空間幾何結構：正方體體對角線 $EC$ 垂直截平面 $BDG$
            </div>
            <svg viewBox="0 0 340 220" width="100%" height="205" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <polygon points="85,165 215,165 255,130 125,130" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>
              <polygon points="85,75 215,75 255,40 125,40" fill="none" stroke="#334155" stroke-width="1.8"/>
              <line x1="85" y1="75" x2="85" y2="165" stroke="#334155" stroke-width="1.8"/>
              <line x1="215" y1="75" x2="215" y2="165" stroke="#334155" stroke-width="1.8"/>
              <line x1="255" y1="40" x2="255" y2="130" stroke="#334155" stroke-width="1.8"/>
              <line x1="125" y1="40" x2="125" y2="130" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>
              <polygon points="125,40 215,75 255,130" fill="rgba(124,58,237,0.12)" stroke="#7c3aed" stroke-width="2"/>
              <line x1="85" y1="165" x2="255" y2="40" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5,3"/>
              <circle cx="198" cy="82" r="4.5" fill="#e11d48"/>
              <text x="204" y="96" font-size="11" font-weight="800" fill="#e11d48">M</text>
              <text x="115" y="34" font-size="11" font-weight="700" fill="#1e293b">B</text>
              <text x="260" y="38" font-size="11" font-weight="700" fill="#1e293b">C</text>
              <text x="218" y="73" font-size="11" font-weight="700" fill="#1e293b">D</text>
              <text x="72" y="75" font-size="11" font-weight="700" fill="#1e293b">A</text>
              <text x="72" y="176" font-size="11" font-weight="700" fill="#1e293b">E</text>
              <text x="116" y="126" font-size="11" font-weight="700" fill="#64748b">F</text>
              <text x="260" y="138" font-size="11" font-weight="700" fill="#1e293b">G</text>
              <text x="216" y="180" font-size="11" font-weight="700" fill="#1e293b">H</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              $EC \\perp$ 平面 $BDG$ 於垂足 $M$，且 $|EM| : |MC| = 2 : 1$
            </div>
          `;
        }
      },
      {
        "year": "2026",
        "paper": "附加卷",
        "qNum": "第2題",
        "topic": "微積分 · 導數極值、拐點、對稱變換圖像與定積分面積",
        "score": "20分",
        "q": "已知函數 $f(x) = x^3 - x^2 - x$。<br>(a) (i) 求 $f'(x)$ 及 $f''(x)$。(2分)<br>(ii) 求 $f(x)$ 的局部極大值和局部極小值。(4分)<br>(iii) 求曲線 $y = f(x)$ 的拐點。(2分)<br>(iv) 繪出曲線 $y = f(x)$，$-2 \\le x \\le 2$。(3分)<br>(v) 繪出曲線 $y = -f(|x|)$，$-2 \\le x \\le 2$。(1分)<br>(b) 求由曲線 $y = f(x)$ 及直線 $y = x$ 所包圍的兩區域的總面積。(8分)",
        "knowledge": {
          "formulas": [
            "f'(x) = 3x^2 - 2x - 1 = (3x + 1)(x - 1), \\quad f''(x) = 6x - 2",
            "S = \\int_{-1}^{0} [f(x) - x] dx + \\int_{0}^{2} [x - f(x)] dx"
          ],
          "points": [
            "<b>圖像變換 $y = -f(|x|)$</b>：先保留 $y=f(x)$ 右半部（$x \\ge 0$）並偶對稱翻折至左半部得到 $f(|x|)$，再整體沿 $x$ 軸上下翻轉即得 $-f(|x|)$！",
            "<b>分段積分防負面積</b>：求包圍總面積務必分清兩區間 $[-1, 0]$ 與 $[0, 2]$ 誰在上誰在下。"
          ],
          "pitfall": "計算定積分 $\\int_{-1}^0 (x^3 - x^2 - 2x)dx$ 時，代入下限 $-1$ 要格外小心正負號：$(-1)^4/4 - (-1)^3/3 - (-1)^2 = \\frac{1}{4} + \\frac{1}{3} - 1 = -\\frac{5}{12}$，取負號得 $+\\frac{5}{12}$！"
        },
        "solution": {
          "thinking": "依序求一階、二階導數找出駐點與拐點；利用函數變換繪製 $-f(|x|)$；聯立 $f(x)=x$ 找出三個交點後分段積分。",
          "steps": [
            "(a)(i) $f'(x) = 3x^2 - 2x - 1$，$f''(x) = 6x - 2$。",
            "(ii) 令 $f'(x) = (3x + 1)(x - 1) = 0$，得駐點 $x = -\\frac{1}{3}$ 或 $x = 1$。",
            "當 $x < -\\frac{1}{3}$ 或 $x > 1$ 時 $f'(x) > 0$；當 $-\\frac{1}{3} < x < 1$ 時 $f'(x) < 0$。",
            "故局部極大值為 $f\\left(-\\frac{1}{3}\\right) = -\\frac{1}{27} - \\frac{1}{9} + \\frac{1}{3} = \\frac{5}{27}$；局部極小值為 $f(1) = 1 - 1 - 1 = -1$。",
            "(iii) 令 $f''(x) = 6x - 2 = 0 \\implies x = \\frac{1}{3}$。兩側 $f''(x)$ 變號，且 $f\\left(\\frac{1}{3}\\right) = \\frac{1}{27} - \\frac{1}{9} - \\frac{1}{3} = -\\frac{11}{27}$，故拐點為 $\\left(\\frac{1}{3}, -\\frac{11}{27}\\right)$。",
            "(iv)(v) 計算端點 $f(-2)=-10, f(2)=2$ 繪出 $y=f(x)$；將 $x \\ge 0$ 部分關於 $y$ 軸翻折再關於 $x$ 軸倒置（即 $y=-f(|x|)$，在 $x=\\pm 1$ 處取得極大值 $1$，$x=0$ 處為尖點 $(0,0)$）。",
            "(b) 聯立 $x^3 - x^2 - x = x \\implies x(x^2 - x - 2) = x(x + 1)(x - 2) = 0$，交點為 $x = -1, 0, 2$。",
            "在 $[-1, 0]$ 上 $f(x) \\ge x$；在 $[0, 2]$ 上 $x \\ge f(x)$。",
            "總面積 $S = \\int_{-1}^0 (x^3 - x^2 - 2x)dx + \\int_0^2 (2x + x^2 - x^3)dx$",
            "$= \\left[\\frac{x^4}{4} - \\frac{x^3}{3} - x^2\\right]_{-1}^0 + \\left[x^2 + \\frac{x^3}{3} - \\frac{x^4}{4}\\right]_0^2 = \\frac{5}{12} + \\left(4 + \\frac{8}{3} - 4\\right) = \\frac{5}{12} + \\frac{8}{3} = \\frac{37}{12}$。"
          ],
          "ans": "(a)(ii) 極大 $\\frac{5}{27}$，極小 $-1$；(iii) 拐點 $(\\frac{1}{3}, -\\frac{11}{27})$；(b) 總面積 $\\frac{37}{12}$",
          "quickTip": "偶函數翻折口訣：「$|x|$ 去左留右再對稱，外加負號上下翻」。故 $y=-f(|x|)$ 在 $x=0$ 處呈 V 型尖點，最大值為 $1$（在 $x=\\pm 1$）。"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📈 動態探究：$f(x)=x^3-x^2-x$ 切線斜率與面積區域
            </div>
            <div id="vis-sup-q2" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>切點 $x_0$：</label>
              <input type="range" id="supQ2Sl" min="-18" max="20" value="3" step="1">
              <span class="ival" id="supQ2Val">x = 0.3</span>
            </div>
            <div class="step-txt" id="supQ2Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-sup-q2');
          const slider = host.querySelector('#supQ2Sl');
          const valLbl = host.querySelector('#supQ2Val');
          const info = host.querySelector('#supQ2Info');
          const f = x => x*x*x - x*x - x;
          const df = x => 3*x*x - 2*x - 1;

          function update(v) {
            const x0 = v / 10;
            const y0 = f(x0);
            const m = df(x0);
            const W = 340, H = 210, ox = 150, oy = 110, scx = 55, scy = 24;
            const sx = x => ox + x * scx;
            const sy = y => oy - y * scy;
            let path = '';
            for (let x = -1.6; x <= 2.2; x += 0.05) {
              const p = `${sx(x).toFixed(1)},${sy(f(x)).toFixed(1)}`;
              path += (path === '' ? 'M' : 'L') + p;
            }
            const t1x = sx(x0 - 0.8), t1y = sy(y0 - 0.8 * m);
            const t2x = sx(x0 + 0.8), t2y = sy(y0 + 0.8 * m);

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="15" y1="${oy}" x2="${W-15}" y2="${oy}" stroke="#cbd5e1" stroke-width="1.3"/>
                <line x1="${ox}" y1="10" x2="${ox}" y2="${H-10}" stroke="#cbd5e1" stroke-width="1.3"/>
                <line x1="${sx(-1.5)}" y1="${sy(-1.5)}" x2="${sx(2.2)}" y2="${sy(2.2)}" stroke="#059669" stroke-width="1.6" stroke-dasharray="4,3"/>
                <path d="${path}" fill="none" stroke="#2563eb" stroke-width="2.4"/>
                <line x1="${t1x}" y1="${t1y}" x2="${t2x}" y2="${t2y}" stroke="#e11d48" stroke-width="2"/>
                <circle cx="${sx(x0)}" cy="${sy(y0)}" r="4.5" fill="#e11d48"/>
                <circle cx="${sx(-1/3)}" cy="${sy(5/27)}" r="3" fill="#059669"/>
                <circle cx="${sx(1)}" cy="${sy(-1)}" r="3" fill="#059669"/>
                <circle cx="${sx(1/3)}" cy="${sy(-11/27)}" r="3" fill="#7c3aed"/>
                <text x="${sx(2.0)+4}" y="${sy(2.0)}" font-size="10" fill="#059669">y=x</text>
              </svg>
            `;
            valLbl.textContent = `x = ${x0.toFixed(1)}`;
            info.innerHTML = `切點 $(${x0.toFixed(1)}, ${y0.toFixed(2)})$，斜率 $f'(x_0) = <b>${m.toFixed(2)}</b>$` +
              (Math.abs(x0 - 1) < 0.05 ? ' <span style="color:#059669;font-weight:800;">(極小值點)</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(3);
        }
      },
      {
        "year": "2026",
        "paper": "附加卷",
        "qNum": "第3題",
        "topic": "解析幾何 · 橢圓與圓交點、倍角與點到直線距離",
        "score": "20分",
        "q": "已知橢圓 $E : \\frac{x^2}{9} + \\frac{y^2}{4} = 1$，其焦點為 $F_1(-a, 0)$ 及 $F_2(a, 0)$，當中 $a > 0$。設 $C$ 是以 $F_1F_2$ 為直徑的圓。設 $E$ 與 $C$ 在第一象限的交點為 $Q$。<br>(a) 求 $a$ 的值，並求 $Q$ 的坐標。(5分)<br>(b) 設直線 $QF_2$ 與橢圓 $E$ 的另一交點為 $M \\ (M \\ne Q)$，求 $M$ 的坐標。(7分)<br>(c) 求 $\\tan \\angle QMF_1$。(4分)<br>(d) 求 $Q$ 與直線 $MF_1$ 的距離。(4分)",
        "knowledge": {
          "formulas": [
            "\\text{橢圓焦半徑關係：} a_{\\text{焦}}^2 = A^2 - B^2 = 9 - 4 = 5",
            "\\text{兩直線夾角正切：} \\tan\\theta = \\left|\\frac{k_1 - k_2}{1 + k_1 k_2}\\right|",
            "\\text{橢圓焦點三角形性質：} \\angle F_1 Q F_2 = 90^\\circ \\text{ (直徑所對圓周角)}"
          ],
          "points": [
            "<b>幾何簡化</b>：因 $Q$ 在以 $F_1F_2$ 為直徑的圓上，故 $\\angle F_1QF_2 = 90^\\circ$！直角三角形 $\\triangle QMF_1$ 中可直接利用畢氏定理與面積法！"
          ],
          "pitfall": "注意題幹用 $a$ 表示半焦距（即平常的 $c$），不要與橢圓長半軸 $3$ 混淆！"
        },
        "solution": {
          "thinking": "(a) 聯立橢圓與圓方程求 $Q$；(b) 寫出直線 $QF_2$ 方程並聯立橢圓求 $M$；(c)(d) 用斜率夾角公式與三角函數（或面積法）求 $\\tan\\angle QMF_1$ 與高。",
          "steps": [
            "(a) 由橢圓性質 $a = \\sqrt{9 - 4} = \\sqrt{5}$，圓 $C$ 的方程為 $x^2 + y^2 = 5$。",
            "聯立 $\\frac{x^2}{9} + \\frac{5 - x^2}{4} = 1 \\implies 4x^2 + 45 - 9x^2 = 36 \\implies 5x^2 = 9$。因 $Q$ 在第一象限，故 $Q\\left(\\frac{3\\sqrt{5}}{5}, \\frac{4\\sqrt{5}}{5}\\right)$。",
            "(b) 直線 $QF_2$ 過 $Q\\left(\\frac{3\\sqrt{5}}{5}, \\frac{4\\sqrt{5}}{5}\\right)$ 與 $F_2(\\sqrt{5}, 0)$，斜率 $m_{QF_2} = \\frac{\\frac{4\\sqrt{5}}{5} - 0}{\\frac{3\\sqrt{5}}{5} - \\sqrt{5}} = -2$，方程為 $y = -2x + 2\\sqrt{5}$。",
            "聯立橢圓方程：$4x^2 + 9(-2x + 2\\sqrt{5})^2 = 36 \\implies 40x^2 - 72\\sqrt{5}x + 144 = 0 \\implies 5x^2 - 9\\sqrt{5}x + 18 = 0$。",
            "因已知一根為 $x_Q = \\frac{3\\sqrt{5}}{5}$，由韋達定理另一根 $x_M = \\frac{9\\sqrt{5}}{5} - \\frac{3\\sqrt{5}}{5} = \\frac{6\\sqrt{5}}{5}$，代入直線得 $y_M = -\\frac{2\\sqrt{5}}{5}$，故 $M\\left(\\frac{6\\sqrt{5}}{5}, -\\frac{2\\sqrt{5}}{5}\\right)$。",
            "(c) 直線 $MQ$ 斜率 $m_{MQ} = -2$，直線 $MF_1$ 斜率 $m_{MF_1} = \\frac{0 - (-\\frac{2\\sqrt{5}}{5})}{-\\sqrt{5} - \\frac{6\\sqrt{5}}{5}} = -\\frac{2}{11}$。",
            "由兩直線夾角公式：$\\tan \\angle QMF_1 = \\left|\\frac{-2 - (-\\frac{2}{11})}{1 + (-2)(-\\frac{2}{11})}\\right| = \\left|\\frac{-\\frac{20}{11}}{\\frac{15}{11}}\\right| = \\frac{4}{3}$。",
            "(d) 計算 $|MQ| = \\sqrt{\\left(\\frac{6\\sqrt{5}}{5} - \\frac{3\\sqrt{5}}{5}\\right)^2 + \\left(-\\frac{2\\sqrt{5}}{5} - \\frac{4\\sqrt{5}}{5}\\right)^2} = \\sqrt{\\frac{9}{5} + \\frac{36}{5}} = \\sqrt{9} = 3$。",
            "由 $\\tan\\angle QMF_1 = \\frac{4}{3}$ 得 $\\sin\\angle QMF_1 = \\frac{4}{5}$，故 $Q$ 到直線 $MF_1$ 的距離為 $|MQ|\\sin\\angle QMF_1 = 3 \\times \\frac{4}{5} = \\frac{12}{5}$。"
          ],
          "ans": "(a) $a=\\sqrt{5}, Q(\\frac{3\\sqrt{5}}{5}, \\frac{4\\sqrt{5}}{5})$；(b) $M(\\frac{6\\sqrt{5}}{5}, -\\frac{2\\sqrt{5}}{5})$；(c) $\\frac{4}{3}$；(d) $\\frac{12}{5}$",
          "quickTip": "幾何秒殺 (c)(d)：因 $\\angle F_1QF_2 = 90^\\circ$，即 $QF_1 \\perp QM$！在 Rt$\\triangle QMF_1$ 中，$|QF_1| = \\sqrt{(x_Q+\\sqrt{5})^2 + y_Q^2} = 4$，$|QM| = 3$，故斜邊 $|MF_1| = 5$（3-4-5 直角三角形！），立即得 $\\tan\\angle QMF_1 = \\frac{4}{3}$，斜邊上的高 $d = \\frac{3 \\times 4}{5} = \\frac{12}{5}$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🥚 解析幾何視覺化：橢圓 $E$、焦距圓 $C$ 與直角 $\\triangle QMF_1$
            </div>
            <svg viewBox="0 0 340 215" width="100%" height="200" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <line x1="15" y1="108" x2="325" y2="108" stroke="#cbd5e1" stroke-width="1.3"/>
              <line x1="170" y1="10" x2="170" y2="205" stroke="#cbd5e1" stroke-width="1.3"/>
              <ellipse cx="170" cy="108" rx="126" ry="84" fill="rgba(37,99,235,0.05)" stroke="#2563eb" stroke-width="2"/>
              <circle cx="170" cy="108" r="93.9" fill="none" stroke="#059669" stroke-width="1.8" stroke-dasharray="4,3"/>
              <polygon points="76.1,108 226.4,32.9 282.8,145.6" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="2"/>
              <circle cx="76.1" cy="108" r="4" fill="#059669"/>
              <text x="58" y="124" font-size="10.5" font-weight="700" fill="#059669">F₁</text>
              <circle cx="263.9" cy="108" r="4" fill="#059669"/>
              <text x="268" y="102" font-size="10.5" font-weight="700" fill="#059669">F₂</text>
              <circle cx="226.4" cy="32.9" r="4.5" fill="#e11d48"/>
              <text x="230" y="28" font-size="11" font-weight="800" fill="#e11d48">Q</text>
              <circle cx="282.8" cy="145.6" r="4.5" fill="#e11d48"/>
              <text x="288" y="152" font-size="11" font-weight="800" fill="#e11d48">M</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              ★ $\\angle F_1 Q M = 90^\\circ$，且 $\\triangle QMF_1$ 邊長比恰為 $3 : 4 : 5$！
            </div>
          `;
        }
      },
      {
        "year": "2026",
        "paper": "附加卷",
        "qNum": "第4題",
        "topic": "複數代數與棣美弗定理 · 極式求根與三角恆等式",
        "score": "20分",
        "q": "設 $i = \\sqrt{-1}$。<br>(a) (i) 求方程 $z^2 - \\sqrt{3}z + 1 = 0$ 的兩個複數解並以極式 $\\cos\\theta + i\\sin\\theta$ 表示，其中 $-\\pi < \\theta \\le \\pi$。(5分)<br>(ii) 用 (i) 的結果，求方程 $z^4 - \\sqrt{3}z^2 + 1 = 0$ 的所有複數解並以極式 $\\cos\\theta + i\\sin\\theta$ 表示，其中 $-\\pi < \\theta \\le \\pi$。(5分)<br>(b) (i) 證明多項式 $z^4 - \\sqrt{3}z^2 + 1$ 有以下的因式分解：$z^4 - \\sqrt{3}z^2 + 1 = \\left(z^2 - 2z\\cos\\frac{\\pi}{12} + 1\\right)\\left(z^2 + 2z\\cos\\frac{\\pi}{12} + 1\\right)$。(6分)<br>(ii) 用 (i) 的結果，證明 $\\cos\\frac{\\pi}{12} = \\frac{\\sqrt{2 + \\sqrt{3}}}{2}$。(4分)",
        "knowledge": {
          "formulas": [
            "(\\cos\\theta + i\\sin\\theta)^2 = \\cos 2\\theta + i\\sin 2\\theta",
            "(z - e^{i\\alpha})(z - e^{-i\\alpha}) = z^2 - 2z\\cos\\alpha + 1"
          ],
          "points": [
            "<b>共軛根配對分解</b>：四次實係數方程的兩對共軛虛根，分別乘開即得到兩個實係數二次因式！",
            "<b>比較係數法</b>：將 (b)(i) 右式展開後比較 $z^2$ 的係數，直接建立 $\\cos^2\\frac{\\pi}{12}$ 與 $\\sqrt{3}$ 的等式。"
          ],
          "pitfall": "在 (a)(ii) 中求平方根時，注意輻角範圍要求 $-\\pi < \\theta \\le \\pi$！例如 $\\frac{\\pi}{12} + \\pi = \\frac{13\\pi}{12}$ 超出範圍，必須減 $2\\pi$ 寫成 $-\\frac{11\\pi}{12}$！"
        },
        "solution": {
          "thinking": "(a) 用求根公式與棣美弗定理求極式根；(b) 將四個線性因式按共軛對分組乘開，再比較 $z^2$ 係數求 $\\cos\\frac{\\pi}{12}$。",
          "steps": [
            "(a)(i) 由求根公式 $z = \\frac{\\sqrt{3} \\pm \\sqrt{3 - 4}}{2} = \\frac{\\sqrt{3}}{2} \\pm \\frac{1}{2}i$，極式為 $\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}$ 與 $\\cos\\left(-\\frac{\\pi}{6}\\right) + i\\sin\\left(-\\frac{\\pi}{6}\\right)$。",
            "(ii) 令 $w = z^2$，則 $z^2 = \\cos\\left(\\pm\\frac{\\pi}{6}\\right) + i\\sin\\left(\\pm\\frac{\\pi}{6}\\right)$。開平方並保證 $-\\pi < \\theta \\le \\pi$：",
            "① 由 $z^2 = \\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}$，得 $z_1 = \\cos\\frac{\\pi}{12} + i\\sin\\frac{\\pi}{12}$，$z_2 = \\cos\\left(-\\frac{11\\pi}{12}\\right) + i\\sin\\left(-\\frac{11\\pi}{12}\\right)$。",
            "② 由 $z^2 = \\cos\\left(-\\frac{\\pi}{6}\\right) + i\\sin\\left(-\\frac{\\pi}{6}\\right)$，得 $z_3 = \\cos\\left(-\\frac{\\pi}{12}\\right) + i\\sin\\left(-\\frac{\\pi}{12}\\right)$，$z_4 = \\cos\\frac{11\\pi}{12} + i\\sin\\frac{11\\pi}{12}$。",
            "(b)(i) 將四根代入因式分解並兩兩配對共軛根：",
            "$(z - z_1)(z - z_3) = z^2 - 2z\\cos\\frac{\\pi}{12} + 1$；",
            "$(z - z_2)(z - z_4) = z^2 - 2z\\cos\\frac{11\\pi}{12} + 1 = z^2 + 2z\\cos\\frac{\\pi}{12} + 1$（因 $\\cos\\frac{11\\pi}{12} = -\\cos\\frac{\\pi}{12}$）。",
            "相乘即得 $z^4 - \\sqrt{3}z^2 + 1 = \\left(z^2 - 2z\\cos\\frac{\\pi}{12} + 1\\right)\\left(z^2 + 2z\\cos\\frac{\\pi}{12} + 1\\right)$。",
            "(ii) 將上式右邊展開得 $(z^2 + 1)^2 - 4z^2\\cos^2\\frac{\\pi}{12} = z^4 + \\left(2 - 4\\cos^2\\frac{\\pi}{12}\\right)z^2 + 1$。",
            "比較 $z^2$ 係數得 $2 - 4\\cos^2\\frac{\\pi}{12} = -\\sqrt{3} \\implies \\cos^2\\frac{\\pi}{12} = \\frac{2 + \\sqrt{3}}{4}$。因 $\\cos\\frac{\\pi}{12} > 0$，故 $\\cos\\frac{\\pi}{12} = \\frac{\\sqrt{2 + \\sqrt{3}}}{2}$。"
          ],
          "ans": "(a)(i) $\\cos(\\pm\\frac{\\pi}{6})+i\\sin(\\pm\\frac{\\pi}{6})$；(ii) $\\pm\\frac{\\pi}{12}, \\pm\\frac{11\\pi}{12}$；(b) 證畢",
          "quickTip": "半角公式驗算：$\\cos\\frac{\\pi}{12} = \\sqrt{\\frac{1+\\cos\\frac{\\pi}{6}}{2}} = \\sqrt{\\frac{1+\\frac{\\sqrt{3}}{2}}{2}} = \\frac{\\sqrt{2+\\sqrt{3}}}{2}$，與比較係數結果完全一致！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🌀 Argand 複平面：$z^4 - \\sqrt{3}z^2 + 1 = 0$ 四根在單位圓上的共軛對稱
            </div>
            <svg viewBox="0 0 340 215" width="100%" height="200" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <line x1="25" y1="108" x2="315" y2="108" stroke="#cbd5e1" stroke-width="1.3"/>
              <line x1="170" y1="12" x2="170" y2="202" stroke="#cbd5e1" stroke-width="1.3"/>
              <circle cx="170" cy="108" r="80" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,3"/>
              <line x1="92.7" y1="87.3" x2="247.3" y2="128.7" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>
              <line x1="92.7" y1="128.7" x2="247.3" y2="87.3" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="3,2"/>
              <circle cx="247.3" cy="87.3" r="5" fill="#e11d48"/>
              <text x="255" y="84" font-size="11" font-weight="700" fill="#e11d48">π/12</text>
              <circle cx="247.3" cy="128.7" r="5" fill="#e11d48"/>
              <text x="255" y="138" font-size="11" font-weight="700" fill="#e11d48">-π/12</text>
              <circle cx="92.7" cy="87.3" r="5" fill="#2563eb"/>
              <text x="52" y="84" font-size="11" font-weight="700" fill="#2563eb">11π/12</text>
              <circle cx="92.7" cy="128.7" r="5" fill="#2563eb"/>
              <text x="45" y="138" font-size="11" font-weight="700" fill="#2563eb">-11π/12</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              四個根分別位於單位圓上 $\\pm 15^\\circ$ 與 $\\pm 165^\\circ$，上下兩對互為共軛複數！
            </div>
          `;
        }
      },
      {
        "year": "2026",
        "paper": "附加卷",
        "qNum": "第5題",
        "topic": "線性代數 · 變形范德蒙行列式與含參方程組",
        "score": "20分",
        "q": "(a) 因式分解行列式 $\\begin{vmatrix} 1 & a & a^4 \\\\ 1 & b & b^4 \\\\ 1 & c & c^4 \\end{vmatrix}$。(7分)<br>(b) (i) 求方程組 $(E)\\begin{cases} x + y + z = 2 \\\\ 3x + y - z = 4 \\end{cases}$ 的通解。(4分)<br>(ii) 求 $a, b$ 及 $c$ 的值使得所有 $(E)$ 的解都是方程組 $(E')\\begin{cases} x + y + z = 2 \\\\ 3x + y - z = 4 \\\\ ax^2 + by^2 + cz^2 = 3 \\end{cases}$ 的解。(5分)<br>(iii) 設在 $(E')$ 中 $a = b = c = 1$，求 $(E')$ 的解。(4分)",
        "knowledge": {
          "formulas": [
            "b^4 - a^4 = (b - a)(b + a)(b^2 + a^2)",
            "\\text{若 } At^2 + Bt + C = 0 \\text{ 對所有 } t \\in \\mathbb{R} \\text{ 成立，則 } A = B = C = 0"
          ],
          "points": [
            "<b>行列式降階技巧</b>：第 2 行減第 1 行、第 3 行減第 1 行，提出公因式 $(b-a)(c-a)$ 後降為 $2\\times 2$ 行列式！",
            "<b>恆等式係數為零</b>：(b)(ii) 將通解代入第三個二次方程，整理為關於自由參數 $t$ 的二次三項式，令其各項係數全為 $0$。"
          ],
          "pitfall": "行列式分解到 $(b-a)(c-a)[(c^2+a^2)(c+a) - (b^2+a^2)(b+a)]$ 時，需按 $(c-b)$ 併項因式分解，切勿直接硬乘展開而迷失方向！"
        },
        "solution": {
          "thinking": "(a) 行列式消元降階並提取公因式 $(b-a)(c-a)(c-b)$；(b) 先求 $(E)$ 的單參數通解，再代入二次方程討論恆成立條件與特例求解。",
          "steps": [
            "(a) 第 2, 3 行分別減去第 1 行，得 $\\begin{vmatrix} 1 & a & a^4 \\\\ 0 & b-a & b^4-a^4 \\\\ 0 & c-a & c^4-a^4 \\end{vmatrix}$。",
            "提出公因式 $(b-a)(c-a)$，化為 $(b-a)(c-a)\\begin{vmatrix} (b+a)(b^2+a^2) \\\\ (c+a)(c^2+a^2) \\end{vmatrix}$ 展開（按第一列展開）：",
            "$= (b-a)(c-a)[(c^2+a^2)(c+a) - (b^2+a^2)(b+a)]$",
            "$= (b-a)(c-a)[(c^3 - b^3) + a(c^2 - b^2) + a^2(c - b)]$",
            "$= (b-a)(c-a)(c-b)[(c^2+cb+b^2) + a(c+b) + a^2]$",
            "$= (b-a)(c-a)(c-b)(a^2 + b^2 + c^2 + ab + ac + bc)$。",
            "(b)(i) 兩式相加得 $4x + 2y = 6 \\implies y = 3 - 2x$，設 $z = t \\ (t \\in \\mathbb{R})$，由 $x + y + t = 2$ 解得通解：$x = 1 + t, \\ y = 1 - 2t, \\ z = t \\ (t \\in \\mathbb{R})$。",
            "(ii) 將通解代入 $ax^2 + by^2 + cz^2 = 3$：$a(1+t)^2 + b(1-2t)^2 + ct^2 = 3$。",
            "整理為關於 $t$ 的多項式：$(a + 4b + c)t^2 + (2a - 4b)t + (a + b - 3) = 0$。",
            "對所有 $t \\in \\mathbb{R}$ 恆成立，故 $\\begin{cases} a + 4b + c = 0 \\\\ 2a - 4b = 0 \\\\ a + b = 3 \\end{cases}$，解得 $a = 2, \\ b = 1, \\ c = -6$。",
            "(iii) 當 $a = b = c = 1$ 時，代入得 $6t^2 - 2t + 2 = 3 \\implies 6t^2 - 2t - 1 = 0$，解得 $t = \\frac{1 \\pm \\sqrt{7}}{6}$。",
            "代回通解得 $(x, y, z) = \\left(\\frac{7 + \\sqrt{7}}{6}, \\frac{4 - 2\\sqrt{7}}{6}, \\frac{1 + \\sqrt{7}}{6}\\right)$ 或 $\\left(\\frac{7 - \\sqrt{7}}{6}, \\frac{4 + 2\\sqrt{7}}{6}, \\frac{1 - \\sqrt{7}}{6}\\right)$。"
          ],
          "ans": "(a) $(b-a)(c-a)(c-b)(a^2+b^2+c^2+ab+ac+bc)$；(b)(i) $(1+t, 1-2t, t)$；(ii) $a=2,b=1,c=-6$；(iii) $t=\\frac{1\\pm\\sqrt{7}}{6}$",
          "quickTip": "(a) 題用「多項式因式定理」檢驗：當 $a=b$ 或 $b=c$ 或 $c=a$ 時行列式為 0，故必含 $(b-a)(c-a)(c-b)$；再看齊次次數為 $0+1+4=5$ 次，剩下的對稱齊次二次式只可能是 $k(a^2+b^2+c^2)+m(ab+ac+bc)$，代特值 $(a,b,c)=(0,1,2)$ 秒定 $k=m=1$！"
        }
      }
    ]
  });
})();
