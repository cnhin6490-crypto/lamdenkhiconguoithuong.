    // =========================================================================
    // 1. KHO SƠ ĐỒ SVG TRỰC QUAN CHO CÁC CÂU HỎI CÓ HÌNH ẢNH TRONG ĐỀ
    // =========================================================================
    const SVG_DIAGRAMS = {
      // Bài 1 - Phần III - Câu 1: Cấu trúc đoạn polynucleotide đánh số 1, 2, 3, 4
      bai1_p3_q1: `
        <div class="my-3 p-3 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center">
          <svg viewBox="0 0 360 290" class="w-full max-w-sm h-auto text-slate-800 dark:text-slate-200">
            <defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/></marker></defs>
            <!-- Đường nối xương sống -->
            <line x1="190" y1="20" x2="190" y2="275" stroke="currentColor" stroke-width="2" stroke-dasharray="3,3" opacity="0.3"/>
            
            <!-- Nucleotide 1 -->
            <polygon points="175,35 190,22 205,35 200,52 180,52" fill="#94a3b8" stroke="currentColor" stroke-width="1.8"/>
            <line x1="175" y1="35" x2="145" y2="45" stroke="currentColor" stroke-width="1.8"/>
            <polygon points="120,35 133,28 145,35 145,50 133,57 120,50" fill="#ffffff" stroke="currentColor" stroke-width="1.8"/>
            <line x1="200" y1="52" x2="215" y2="65" stroke="currentColor" stroke-width="1.8"/>
            <circle cx="215" cy="74" r="9" fill="#e2e8f0" stroke="currentColor" stroke-width="1.8"/>

            <!-- Khung nét đứt số 1 (chỉ đường + phosphate sai vị trí) -->
            <rect x="168" y="16" width="58" height="68" rx="6" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4,3"/>
            <text x="115" y="24" font-size="14" font-weight="bold" fill="#ef4444">1</text>
            <line x1="126" y1="20" x2="166" y2="25" stroke="#ef4444" stroke-width="1.5" marker-end="url(#arrow)"/>

            <!-- Nucleotide 2 -->
            <line x1="215" y1="83" x2="198" y2="95" stroke="currentColor" stroke-width="1.8"/>
            <polygon points="175,105 190,92 205,105 200,122 180,122" fill="#94a3b8" stroke="currentColor" stroke-width="1.8"/>
            <line x1="175" y1="105" x2="145" y2="115" stroke="currentColor" stroke-width="1.8"/>
            <polygon points="120,105 133,98 145,105 145,120 133,127 120,120" fill="#ffffff" stroke="currentColor" stroke-width="1.8"/>
            <line x1="200" y1="122" x2="215" y2="135" stroke="currentColor" stroke-width="1.8"/>
            <circle cx="215" cy="144" r="9" fill="#e2e8f0" stroke="currentColor" stroke-width="1.8"/>

            <!-- Khung nét đứt số 2 (chỉ 2 base nitrogen) -->
            <rect x="112" y="23" width="40" height="108" rx="6" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,3"/>
            <text x="65" y="82" font-size="14" font-weight="bold" fill="#f59e0b">2</text>
            <line x1="78" y1="78" x2="110" y2="78" stroke="#f59e0b" stroke-width="1.5"/>

            <!-- Nucleotide 3 -->
            <line x1="215" y1="153" x2="198" y2="165" stroke="currentColor" stroke-width="1.8"/>
            <polygon points="175,175 190,162 205,175 200,192 180,192" fill="#94a3b8" stroke="currentColor" stroke-width="1.8"/>
            <line x1="175" y1="175" x2="148" y2="185" stroke="currentColor" stroke-width="1.8"/>
            <!-- Base vòng đôi -->
            <polygon points="105,172 118,165 131,172 131,187 118,194 105,187" fill="#ffffff" stroke="currentColor" stroke-width="1.8"/>
            <polygon points="131,172 145,176 148,189 136,196 131,187" fill="#ffffff" stroke="currentColor" stroke-width="1.8"/>
            <line x1="200" y1="192" x2="215" y2="205" stroke="currentColor" stroke-width="1.8"/>
            <circle cx="215" cy="214" r="9" fill="#e2e8f0" stroke="currentColor" stroke-width="1.8"/>

            <!-- Khung nét đứt số 3 (chỉ đường + phosphate) -->
            <rect x="168" y="156" width="58" height="68" rx="6" fill="none" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="4,3"/>
            <text x="115" y="152" font-size="14" font-weight="bold" fill="#3b82f6">3</text>
            <line x1="127" y1="149" x2="166" y2="162" stroke="#3b82f6" stroke-width="1.5"/>

            <!-- Nucleotide 4 (Chuẩn 1 nucleotide hoàn chỉnh: Base + Đường + Phosphate) -->
            <line x1="215" y1="223" x2="198" y2="233" stroke="currentColor" stroke-width="1.8"/>
            <polygon points="175,242 190,230 205,242 200,258 180,258" fill="#94a3b8" stroke="currentColor" stroke-width="1.8"/>
            <line x1="175" y1="242" x2="145" y2="252" stroke="currentColor" stroke-width="1.8"/>
            <polygon points="120,242 133,235 145,242 145,257 133,264 120,257" fill="#ffffff" stroke="currentColor" stroke-width="1.8"/>
            <line x1="200" y1="258" x2="215" y2="268" stroke="currentColor" stroke-width="1.8"/>
            <circle cx="215" cy="274" r="9" fill="#e2e8f0" stroke="currentColor" stroke-width="1.8"/>

            <!-- Khung nét đứt số 4 -->
            <rect x="112" y="226" width="116" height="58" rx="8" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="5,3"/>
            <text x="65" y="256" font-size="15" font-weight="bold" fill="#10b981">4</text>
            <line x1="78" y1="252" x2="110" y2="252" stroke="#10b981" stroke-width="2"/>
          </svg>
          <span class="text-xs text-slate-500 dark:text-slate-400 mt-1">Hình minh họa đoạn mạch polynucleotide (hình tròn: nhóm phosphate, ngũ giác: đường 5C, lục giác: base)</span>
        </div>
      `,

      // Bài 1 - Phần III - Câu 2: Đoạn DNA mạch kép T - G - T - C - A
      bai1_p3_q2: `
        <div class="my-3 p-3 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center">
          <svg viewBox="0 0 420 175" class="w-full max-w-md h-auto text-slate-800 dark:text-slate-200">
            <!-- Khung xương mạch trên -->
            <rect x="20" y="15" width="380" height="22" rx="4" fill="#e2e8f0" stroke="currentColor" stroke-width="1.8"/>
            <!-- Khung xương mạch dưới -->
            <rect x="20" y="138" width="380" height="22" rx="4" fill="#e2e8f0" stroke="currentColor" stroke-width="1.8"/>

            <!-- Cặp 1: T - ? (A) -->
            <polygon points="48,37 72,37 72,72 60,84 48,72" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
            <text x="60" y="63" text-anchor="middle" font-size="15" font-weight="bold" fill="#0f172a">T</text>
            <polygon points="48,138 48,92 60,104 72,92 72,138" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <text x="60" y="124" text-anchor="middle" font-size="13" font-weight="bold" fill="#64748b">?</text>

            <!-- Cặp 2: G - ? (C) -->
            <polygon points="123,37 147,37 147,82 135,92 123,82" fill="#dbeafe" stroke="#0f172a" stroke-width="1.8"/>
            <text x="135" y="68" text-anchor="middle" font-size="15" font-weight="bold" fill="#0f172a">G</text>
            <polygon points="123,138 123,100 135,90 147,100 147,138" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <text x="135" y="124" text-anchor="middle" font-size="13" font-weight="bold" fill="#64748b">?</text>

            <!-- Cặp 3: T - ? (A) -->
            <polygon points="198,37 222,37 222,72 210,84 198,72" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
            <text x="210" y="63" text-anchor="middle" font-size="15" font-weight="bold" fill="#0f172a">T</text>
            <polygon points="198,138 198,92 210,104 222,92 222,138" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <text x="210" y="124" text-anchor="middle" font-size="13" font-weight="bold" fill="#64748b">?</text>

            <!-- Cặp 4: C - ? (G) -->
            <polygon points="273,37 297,37 297,72 285,84 273,72" fill="#dcfce7" stroke="#0f172a" stroke-width="1.8"/>
            <text x="285" y="63" text-anchor="middle" font-size="15" font-weight="bold" fill="#0f172a">C</text>
            <polygon points="273,138 273,92 285,104 297,92 297,138" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <text x="285" y="124" text-anchor="middle" font-size="13" font-weight="bold" fill="#64748b">?</text>

            <!-- Cặp 5: A - ? (T) -->
            <polygon points="348,37 372,37 372,82 360,92 348,82" fill="#fce7f3" stroke="#0f172a" stroke-width="1.8"/>
            <text x="360" y="68" text-anchor="middle" font-size="15" font-weight="bold" fill="#0f172a">A</text>
            <polygon points="348,138 348,100 360,90 372,100 372,138" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <text x="360" y="124" text-anchor="middle" font-size="13" font-weight="bold" fill="#64748b">?</text>
          </svg>
          <span class="text-xs text-slate-500 dark:text-slate-400 mt-1">Sơ đồ đoạn phân tử DNA mạch kép với trình tự mạch trên: T - G - T - C - A</span>
        </div>
      `,

      // Bài 2 - Phần III - Câu 3: Gene 1, Gene 2 tạo protein; Gene 3 tạo tRNA
      bai2_p3_q3: `
        <div class="my-3 p-3 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center">
          <svg viewBox="0 0 460 220" class="w-full max-w-lg h-auto text-slate-800 dark:text-slate-200">
            <!-- Nhãn DNA -->
            <text x="28" y="34" font-size="15" font-weight="bold" fill="currentColor">DNA</text>
            <!-- Thanh DNA nền -->
            <rect x="75" y="22" width="360" height="14" rx="3" fill="#cbd5e1"/>
            
            <!-- Gene 1 -->
            <rect x="85" y="22" width="75" height="14" fill="#1e3a8a"/>
            <text x="122" y="15" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Gene 1</text>
            
            <!-- Gene 2 -->
            <rect x="215" y="22" width="75" height="14" fill="#dc2626"/>
            <text x="252" y="15" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Gene 2</text>

            <!-- Gene 3 -->
            <rect x="345" y="22" width="75" height="14" fill="#334155"/>
            <text x="382" y="15" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Gene 3</text>

            <!-- Mũi tên Phiên mã -->
            <line x1="122" y1="42" x2="122" y2="85" stroke="currentColor" stroke-width="1.8"/>
            <polygon points="118,82 126,82 122,90" fill="currentColor"/>
            <text x="130" y="68" font-size="12" fill="currentColor">Phiên mã</text>

            <line x1="252" y1="42" x2="252" y2="85" stroke="currentColor" stroke-width="1.8"/>
            <polygon points="248,82 256,82 252,90" fill="currentColor"/>
            <text x="260" y="68" font-size="12" fill="currentColor">Phiên mã</text>

            <line x1="382" y1="42" x2="382" y2="85" stroke="currentColor" stroke-width="1.8"/>
            <polygon points="378,82 386,82 382,90" fill="currentColor"/>
            <text x="390" y="68" font-size="12" fill="currentColor">Phiên mã</text>

            <!-- mRNA 1 -->
            <text x="65" y="102" font-size="12" font-weight="600" fill="currentColor">mRNA</text>
            <path d="M 85 112 Q 105 102 122 112 T 160 112" fill="none" stroke="#1e3a8a" stroke-width="2.5"/>

            <!-- mRNA 2 -->
            <text x="195" y="102" font-size="12" font-weight="600" fill="currentColor">mRNA</text>
            <path d="M 215 112 Q 235 102 252 112 T 290 112" fill="none" stroke="#dc2626" stroke-width="2.5"/>

            <!-- tRNA hình cỏ 3 lá ở Gene 3 -->
            <path d="M 378 96 L 378 112 A 10 10 0 1 0 368 122 L 378 122 L 378 132 A 10 10 0 1 0 388 132 L 388 122 L 398 122 A 10 10 0 1 0 388 112 L 388 96" fill="none" stroke="currentColor" stroke-width="2"/>
            <text x="382" y="162" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">tRNA</text>

            <!-- Mũi tên Dịch mã cho Gene 1 & 2 -->
            <line x1="122" y1="122" x2="122" y2="165" stroke="currentColor" stroke-width="1.8"/>
            <polygon points="118,162 126,162 122,170" fill="currentColor"/>
            <text x="130" y="148" font-size="12" fill="currentColor">Dịch mã</text>

            <line x1="252" y1="122" x2="252" y2="165" stroke="currentColor" stroke-width="1.8"/>
            <polygon points="248,162 256,162 252,170" fill="currentColor"/>
            <text x="260" y="148" font-size="12" fill="currentColor">Dịch mã</text>

            <!-- Sản phẩm Protein -->
            <circle cx="122" cy="192" r="18" fill="#1e3a8a"/>
            <text x="122" y="218" text-anchor="middle" font-size="11" fill="currentColor">Protein 1</text>

            <circle cx="252" cy="192" r="18" fill="#dc2626"/>
            <text x="252" y="218" text-anchor="middle" font-size="11" fill="currentColor">Protein 2</text>
          </svg>
        </div>
      `,

      // Bài 3 - Phần III - Câu 3: 4 hình trật tự operon Lac
      bai3_p3_q3: `
        <div class="my-3 p-3 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700">
          <svg viewBox="0 0 540 185" class="w-full h-auto text-slate-800 dark:text-slate-200">
            <!-- Hình 1: P - O - lacZ - lacY - lacA -->
            <g transform="translate(15, 22)">
              <text x="22" y="-6" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">P</text>
              <rect x="0" y="0" width="45" height="18" fill="#1e293b" stroke="currentColor" stroke-width="1.2"/>
              <text x="67" y="-6" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">O</text>
              <rect x="45" y="0" width="45" height="18" fill="#cbd5e1" stroke="currentColor" stroke-width="1.2"/>
              <text x="112" y="-6" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">lacZ</text>
              <rect x="90" y="0" width="45" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
              <text x="157" y="-6" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">lacY</text>
              <rect x="135" y="0" width="45" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
              <text x="202" y="-6" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">lacA</text>
              <rect x="180" y="0" width="45" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
              <text x="112" y="38" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Hình 1</text>
            </g>

            <!-- Hình 2: O - P - lacZ - lacY - lacA -->
            <g transform="translate(295, 22)">
              <text x="22" y="-6" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">O</text>
              <rect x="0" y="0" width="45" height="18" fill="#cbd5e1" stroke="currentColor" stroke-width="1.2"/>
              <text x="67" y="-6" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">P</text>
              <rect x="45" y="0" width="45" height="18" fill="#1e293b" stroke="currentColor" stroke-width="1.2"/>
              <text x="112" y="-6" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">lacZ</text>
              <rect x="90" y="0" width="45" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
              <text x="157" y="-6" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">lacY</text>
              <rect x="135" y="0" width="45" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
              <text x="202" y="-6" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">lacA</text>
              <rect x="180" y="0" width="45" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
              <text x="112" y="38" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Hình 2</text>
            </g>

            <!-- Hình 3: lacY - lacZ - O - lacA - P -->
            <g transform="translate(15, 112)">
              <text x="22" y="-6" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">lacY</text>
              <rect x="0" y="0" width="45" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
              <text x="67" y="-6" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">lacZ</text>
              <rect x="45" y="0" width="45" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
              <text x="112" y="-6" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">O</text>
              <rect x="90" y="0" width="45" height="18" fill="#cbd5e1" stroke="currentColor" stroke-width="1.2"/>
              <text x="157" y="-6" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">lacA</text>
              <rect x="135" y="0" width="45" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
              <text x="202" y="-6" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">P</text>
              <rect x="180" y="0" width="45" height="18" fill="#1e293b" stroke="currentColor" stroke-width="1.2"/>
              <text x="112" y="38" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Hình 3</text>
            </g>

            <!-- Hình 4: lacA - lacY - lacZ - O - P -->
            <g transform="translate(295, 112)">
              <text x="22" y="-6" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">lacA</text>
              <rect x="0" y="0" width="45" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
              <text x="67" y="-6" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">lacY</text>
              <rect x="45" y="0" width="45" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
              <text x="112" y="-6" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">lacZ</text>
              <rect x="90" y="0" width="45" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
              <text x="157" y="-6" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">O</text>
              <rect x="135" y="0" width="45" height="18" fill="#cbd5e1" stroke="currentColor" stroke-width="1.2"/>
              <text x="202" y="-6" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">P</text>
              <rect x="180" y="0" width="45" height="18" fill="#1e293b" stroke="currentColor" stroke-width="1.2"/>
              <text x="112" y="38" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Hình 4</text>
            </g>
          </svg>
        </div>
      `,

      // Bài 7 - Phần III - Câu 3: Quá trình nhân đôi của cặp NST tương đồng
      bai7_p3_q3: `
        <div class="my-3 p-3 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center">
          <svg viewBox="0 0 440 230" class="w-full max-w-md h-auto text-slate-800 dark:text-slate-200">
            <!-- Số 1: Cặp NST đơn tương đồng -->
            <text x="80" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">1</text>
            <path d="M 62 34 L 62 28 L 98 28 L 98 34" fill="none" stroke="currentColor" stroke-width="1.4"/>
            <line x1="80" y1="25" x2="80" y2="28" stroke="currentColor" stroke-width="1.4"/>

            <!-- NST đơn trái -->
            <path d="M 56 42 C 56 36, 66 36, 66 42 L 66 95 C 62 100, 62 105, 66 110 L 66 175 C 66 181, 56 181, 56 175 L 56 110 C 60 105, 60 100, 56 95 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
            <circle cx="61" cy="102" r="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4"/>

            <!-- NST đơn phải -->
            <path d="M 94 42 C 94 36, 104 36, 104 42 L 104 95 C 100 100, 100 105, 104 110 L 104 175 C 104 181, 94 181, 94 175 L 94 110 C 98 105, 98 100, 94 95 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
            <circle cx="99" cy="102" r="4" fill="#fef08a" stroke="#0f172a" stroke-width="1.4"/>

            <!-- Chú thích số 2 chỉ vào tâm động -->
            <line x1="103" y1="104" x2="145" y2="145" stroke="#ef4444" stroke-width="1.8"/>
            <text x="150" y="158" font-size="14" font-weight="bold" fill="#ef4444">2</text>

            <!-- Mũi tên Nhân đôi -->
            <text x="195" y="96" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Nhân đôi</text>
            <line x1="150" y1="105" x2="235" y2="105" stroke="currentColor" stroke-width="2"/>
            <polygon points="232,100 242,105 232,110" fill="currentColor"/>

            <!-- Số 3: Cặp NST kép tương đồng -->
            <text x="325" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">3</text>
            <path d="M 285 34 L 285 28 L 365 28 L 365 34" fill="none" stroke="currentColor" stroke-width="1.4"/>
            <line x1="325" y1="25" x2="325" y2="28" stroke="currentColor" stroke-width="1.4"/>

            <!-- NST kép trái (chữ X) -->
            <path d="M 268 42 C 268 36, 277 36, 277 42 L 283 96 L 289 42 C 289 36, 298 36, 298 42 L 290 102 L 298 175 C 298 181, 289 181, 289 175 L 283 110 L 277 175 C 277 181, 268 181, 268 175 L 276 102 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
            <circle cx="283" cy="102" r="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4"/>

            <!-- NST kép phải (chữ X) -->
            <path d="M 352 42 C 352 36, 361 36, 361 42 L 367 96 L 373 42 C 373 36, 382 36, 382 42 L 374 102 L 382 175 C 382 181, 373 181, 373 175 L 367 110 L 361 175 C 361 181, 352 181, 352 175 L 360 102 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
            <circle cx="367" cy="102" r="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4"/>

            <!-- Số 4 & 5: Hai chromatid chị em -->
            <path d="M 271 184 L 271 190 L 295 190 L 295 184" fill="none" stroke="currentColor" stroke-width="1.4"/>
            <text x="283" y="207" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">4</text>

            <path d="M 355 184 L 355 190 L 379 190 L 379 184" fill="none" stroke="currentColor" stroke-width="1.4"/>
            <text x="367" y="207" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">5</text>
          </svg>
        </div>
      `
    };

    // =========================================================================
    // 2. CƠ SỞ DỮ LIỆU ĐẦY ĐỦ 100% TỪ FILE BAKHI.DOCX
    // =========================================================================
    const LESSONS = [
      { id: 1, short: "Bài 1", title: "Bài 1: DNA – Cơ chế tái bản" },
      { id: 2, short: "Bài 2", title: "Bài 2: Gene – Hệ gene – Truyền đạt TTDT" },
      { id: 3, short: "Bài 3", title: "Bài 3: Điều hòa biểu hiện gene" },
      { id: 4, short: "Bài 4", title: "Bài 4: Đột biến gene" },
      { id: 5, short: "Bài 5", title: "Bài 5: Công nghệ gene" },
      { id: 7, short: "Bài 7", title: "Bài 7: Cấu trúc – Chức năng NST" }
    ];

    const PARTS = [
      { id: 1, short: "Phần I: Trắc nghiệm", full: "Phần I: Trắc nghiệm nhiều lựa chọn" },
      { id: 2, short: "Phần II: Đúng - Sai", full: "Phần II: Trắc nghiệm Đúng - Sai" },
      { id: 3, short: "Phần III: Trả lời ngắn", full: "Phần III: Trả lời ngắn" }
    ];

    const QUESTIONS = [
      // ==================== BÀI 1 ====================
      // Phần I
      {
        id: "b1_p1_1", lesson: 1, part: 1, origNum: 1,
        question: "Đơn phân của DNA là",
        options: ["glucose.", "nucleotide.", "amino acid.", "nucleosome."],
        correct: 1,
        explanation: "DNA là đại phân tử hữu cơ được cấu tạo theo nguyên tắc đa phân, đơn phân là các nucleotide (gồm 4 loại A, T, G, C)."
      },
      {
        id: "b1_p1_2", lesson: 1, part: 1, origNum: 2,
        question: "Loại nucleotide nào sau đây không phải là đơn phân cấu tạo nên phân tử DNA?",
        options: ["Adenine (A).", "Thymine (T).", "Uracil (U).", "Cytosine (C)."],
        correct: 2,
        explanation: "DNA chỉ có 4 loại đơn phân là A, T, G, C. Uracil (U) là đơn phân đặc trưng của RNA."
      },
      {
        id: "b1_p1_3", lesson: 1, part: 1, origNum: 3,
        question: "Chức năng của phân tử DNA là",
        options: [
          "cấu trúc nên màng tế bào và các bào quan.",
          "mang thông tin di truyền, bảo quản và truyền đạt thông tin di truyền.",
          "cấu trúc nên enzyme, hormone, kháng thể.",
          "cấu trúc nên tính trạng trên cơ thể sinh vật."
        ],
        correct: 1,
        explanation: "DNA giữ vai trò mang, bảo quản và truyền đạt thông tin di truyền qua các thế hệ tế bào và cơ thể."
      },
      {
        id: "b1_p1_4", lesson: 1, part: 1, origNum: 4,
        question: "Mỗi DNA con sau tái bản đều có một mạch của DNA mẹ, mạch còn lại được hình thành từ các nucleotide tự do. Đây là cơ sở của nguyên tắc",
        options: ["bổ sung.", "bán bảo toàn.", "bổ sung và bảo toàn.", "bổ sung và bán bảo toàn."],
        correct: 1,
        explanation: "Nguyên tắc bán bảo toàn (giữ lại một nửa) nghĩa là mỗi DNA con giữ lại 1 mạch cũ của mẹ và tổng hợp 1 mạch mới."
      },
      {
        id: "b1_p1_5", lesson: 1, part: 1, origNum: 5,
        question: "Trong quá trình tái bản DNA, các đoạn Okazaki được nối lại với nhau thành mạch liên tục nhờ enzyme nối, enzyme nối đó là",
        options: ["DNA girase.", "DNA polymerase.", "Helicase.", "DNA ligase."],
        correct: 3,
        explanation: "Enzyme DNA ligase xúc tác hình thành liên kết phosphodiester để nối các đoạn Okazaki thành mạch DNA hoàn chỉnh."
      },
      {
        id: "b1_p1_6", lesson: 1, part: 1, origNum: 6,
        question: "Quá trình tái bản DNA được thực hiện theo nguyên tắc nào?",
        options: [
          "Nguyên tắc bổ sung.",
          "Nguyên tắc bảo toàn.",
          "Nguyên tắc bổ sung và nguyên tắc bán bảo toàn.",
          "Nguyên tắc bổ sung và nguyên tắc bảo toàn."
        ],
        correct: 2,
        explanation: "Tái bản DNA diễn ra theo 2 nguyên tắc cơ bản: nguyên tắc bổ sung (A-T, G-C) và nguyên tắc bán bảo toàn."
      },
      {
        id: "b1_p1_7", lesson: 1, part: 1, origNum: 7,
        question: "Vai trò của enzyme DNA polymerase trong quá trình tái bản DNA là",
        options: [
          "tháo xoắn phân tử DNA.",
          "lắp ráp các nucleotide tự do theo nguyên tắc bổ sung với mỗi mạch khuôn của DNA.",
          "bẻ gãy các liên kết hydrogen giữa hai mạch của DNA.",
          "nối các đoạn Okazaki với nhau."
        ],
        correct: 1,
        explanation: "DNA polymerase có nhiệm vụ kéo dài mạch mới bằng cách gắn các nucleotide tự do theo nguyên tắc bổ sung với mạch khuôn."
      },
      {
        id: "b1_p1_8", lesson: 1, part: 1, origNum: 8,
        question: "Trong phân tử DNA mạch kép, các nucleotide giữa hai mạch đơn liên kết với nhau bằng liên kết hydrogen theo nguyên tắc bổ sung. Phát biểu nào sau đây đúng?",
        options: [
          "A liên kết với T bằng 3 liên kết hydrogen.",
          "G liên kết với C bằng 2 liên kết hydrogen.",
          "A liên kết với T bằng 2 liên kết hydrogen.",
          "A liên kết với U bằng 2 liên kết hydrogen."
        ],
        correct: 2,
        explanation: "Theo nguyên tắc bổ sung trong DNA: A liên kết với T bằng 2 liên kết hydrogen, còn G liên kết với C bằng 3 liên kết hydrogen."
      },
      {
        id: "b1_p1_9", lesson: 1, part: 1, origNum: 9,
        question: "Quá trình tái bản DNA diễn ra chủ yếu ở giai đoạn nào trong chu kỳ tế bào?",
        options: [
          "Pha G1 của kỳ trung gian.",
          "Pha S của kỳ trung gian.",
          "Pha G2 của kỳ trung gian.",
          "Kỳ đầu của quá trình phân bào."
        ],
        correct: 1,
        explanation: "Trong chu kì tế bào, DNA nhân đôi (tái bản) diễn ra ở pha S (tổng hợp) thuộc kì trung gian."
      },
      {
        id: "b1_p1_10", lesson: 1, part: 1, origNum: 10,
        question: "Trong quá trình nhân đôi DNA, enzyme ligase có vai trò gì?",
        options: [
          "Tháo xoắn phân tử DNA mẹ.",
          "Tổng hợp đoạn mồi RNA.",
          "Lắp ráp các nucleotide tự do vào mạch khuôn.",
          "Nối các đoạn Okazaki lại với nhau tạo thành mạch liên tục."
        ],
        correct: 3,
        explanation: "Enzyme ligase nối các đoạn Okazaki trên mạch tổng hợp gián đoạn thành mạch polynucleotide hoàn chỉnh."
      },
      {
        id: "b1_p1_11", lesson: 1, part: 1, origNum: 11,
        question: "Đặc điểm nào sau đây chứng tỏ quá trình nhân đôi DNA diễn ra theo nguyên tắc bán bảo toàn?",
        options: [
          "Mạch mới luôn được tổng hợp theo chiều 5' đến 3'.",
          "Hai phân tử DNA con tạo ra hoàn toàn giống nhau và giống phân tử DNA mẹ.",
          "Trong mỗi phân tử DNA con, có một mạch của DNA mẹ và một mạch mới được tổng hợp.",
          "Sự nhân đôi xảy ra trên nhiều đơn vị tái bản cùng lúc ở sinh vật nhân thực."
        ],
        correct: 2,
        explanation: "Bán bảo toàn nghĩa là giữ lại một nửa: mỗi DNA con gồm 1 mạch cũ từ mẹ và 1 mạch mới tổng hợp."
      },
      {
        id: "b1_p1_12", lesson: 1, part: 1, origNum: 12,
        question: "Khái niệm đoạn Okazaki dùng để chỉ:",
        options: [
          "Các đoạn RNA mồi được tổng hợp đầu tiên trên cả hai mạch khuôn.",
          "Các đoạn polynucleotide ngắn được tổng hợp gián đoạn trên mạch khuôn có chiều 5′ → 3′.",
          "Các đoạn protein giữ cho chạc chữ Y không bị đóng xoắn trở lại.",
          "Các đoạn DNA bị đứt gãy do tác động của tia tử ngoại."
        ],
        correct: 1,
        explanation: "Vì DNA polymerase chỉ tổng hợp mạch mới theo chiều 5'→3' nên trên mạch khuôn 5'→3', mạch mới được tổng hợp ngắt quãng thành từng đoạn ngắn gọi là đoạn Okazaki."
      },
      {
        id: "b1_p1_13", lesson: 1, part: 1, origNum: 13,
        question: "Trong quá trình nhân đôi DNA ở sinh vật nhân thực, enzyme DNA Ligase có vai trò:",
        options: [
          "Cắt bỏ các đoạn mồi RNA khỏi mạch mới.",
          "Lắp ráp các nucleotide tự do vào đầu 3'-OH của mạch đang tổng hợp.",
          "Phá vỡ các liên kết hydrogen để tháo xoắn DNA mẹ.",
          "Tạo liên kết phosphodiester để nối các đoạn Okazaki thành một mạch DNA hoàn chỉnh."
        ],
        correct: 3,
        explanation: "DNA ligase xúc tác hình thành liên kết cộng hóa trị (phosphodiester) giữa đầu 3'-OH của đoạn này với đầu 5'-P của đoạn kế tiếp để nối các đoạn Okazaki."
      },

      // Bài 1 - Phần II (Đúng - Sai)
      {
        id: "b1_p2_1", lesson: 1, part: 2, origNum: 1,
        question: "Khi đánh giá hoạt động của các enzyme trong cơ chế tái bản DNA, những phát biểu dưới đây đúng hay sai?",
        items: [
          {
            label: "a)",
            text: "Quá trình tái bản DNA cần sự phối hợp của nhiều enzyme như Helicase, DNA polymerase và DNA Ligase.",
            answer: true,
            explanation: "Đúng. Helicase tháo xoắn tách mạch, DNA polymerase lắp ráp nucleotide mới, còn DNA ligase nối các đoạn Okazaki."
          },
          {
            label: "b)",
            text: "Enzyme DNA polymerase có thể tự bám vào mạch khuôn để tổng hợp mạch mới mà không cần đoạn mồi.",
            answer: false,
            explanation: "Sai. DNA polymerase chỉ có thể gắn thêm nucleotide vào đầu 3'-OH tự do có sẵn nên bắt buộc phải có đoạn mồi RNA do enzyme primase tạo ra."
          },
          {
            label: "c)",
            text: "Trên mạch khuôn có chiều 3′ → 5′, DNA polymerase tổng hợp mạch mới liên tục theo cùng chiều di chuyển của chạc chữ Y.",
            answer: true,
            explanation: "Đúng. Mạch khuôn 3'→5' thì mạch mới tổng hợp theo chiều 5'→3' cùng chiều tháo xoắn của chạc chữ Y nên diễn ra liên tục."
          },
          {
            label: "d)",
            text: "Khi kết thúc quá trình nhân đôi, enzyme Helicase cắt đứt hai mạch DNA mẹ để giải phóng hai phân tử DNA con.",
            answer: false,
            explanation: "Sai. Helicase chỉ phá vỡ liên kết hydrogen giữa 2 mạch để tách mạch chứ không cắt đứt khung đường - phosphate của mạch DNA."
          }
        ]
      },
      {
        id: "b1_p2_2", lesson: 1, part: 2, origNum: 2,
        question: "Cho các phát biểu sau đây về cơ chế tái bản DNA ở sinh vật nhân thực:",
        items: [
          {
            label: "a)",
            text: "Quá trình nhân đôi xảy ra ở nhiều điểm khởi đầu sao chép (tạo thành nhiều đơn vị tái bản) giúp tăng tốc độ nhân đôi.",
            answer: true,
            explanation: "Đúng. DNA sinh vật nhân thực rất dài nên có nhiều đơn vị tái bản hoạt động cùng lúc để rút ngắn thời gian nhân đôi."
          },
          {
            label: "b)",
            text: "Enzyme DNA polymerase có khả năng tự tháo xoắn phân tử DNA mẹ để lộ ra hai mạch khuôn.",
            answer: false,
            explanation: "Sai. Nhiệm vụ tháo xoắn là của enzyme Helicase (và topoisomerase), DNA polymerase không có khả năng tháo xoắn."
          },
          {
            label: "c)",
            text: "Mạch polynucleotide mới luôn được tổng hợp kéo dài theo chiều 5' đến 3'.",
            answer: true,
            explanation: "Đúng. Enzyme DNA polymerase chỉ hoạt động theo một chiều duy nhất là kéo dài đầu 3'-OH của mạch mới (tức chiều 5' → 3')."
          },
          {
            label: "d)",
            text: "Đột biến gene có thể phát sinh nếu có sự kết cặp sai lệch các nucleotide trong quá trình nhân đôi này.",
            answer: true,
            explanation: "Đúng. Sự kết cặp nhầm (ví dụ do base dạng hiếm hoặc tác nhân đột biến) nếu không được sửa sai sẽ dẫn đến đột biến gene."
          }
        ]
      },
      {
        id: "b1_p2_3", lesson: 1, part: 2, origNum: 3,
        question: "Khi nói về quá trình tái bản DNA, mỗi phát biểu sau đây là Đúng hay Sai?",
        items: [
          {
            label: "(a)",
            text: "Quá trình tái bản DNA diễn ra theo nguyên tắc bổ sung và bán bảo toàn.",
            answer: true,
            explanation: "Đúng. Đây là 2 nguyên tắc cơ bản đảm bảo thông tin di truyền được sao chép chính xác."
          },
          {
            label: "(b)",
            text: "Trên mỗi phân tử DNA của sinh vật nhân sơ chỉ có một điểm khởi đầu tái bản DNA.",
            answer: true,
            explanation: "Đúng. Phân tử DNA vòng ở vi khuẩn (nhân sơ) kích thước nhỏ nên chỉ có 1 đơn vị tái bản duy nhất."
          },
          {
            label: "(c)",
            text: "Enzyme DNA polymerase làm nhiệm vụ tháo xoắn phân tử DNA và kéo dài mạch mới.",
            answer: false,
            explanation: "Sai. DNA polymerase chỉ kéo dài mạch mới, không có chức năng tháo xoắn phân tử DNA."
          },
          {
            label: "(d)",
            text: "Trong mỗi phân tử DNA được tạo thành thì một mạch là mới được tổng hợp, còn mạch kia là của DNA ban đầu.",
            answer: true,
            explanation: "Đúng. Đây chính là biểu hiện của nguyên tắc bán bảo toàn."
          }
        ]
      },

      // Bài 1 - Phần III (Trả lời ngắn)
      {
        id: "b1_p3_1", lesson: 1, part: 3, origNum: 1,
        question: "Hình bên mô tả một đoạn polynucleotide. Cấu trúc số mấy trong hình này là một nucleotide?",
        svg: SVG_DIAGRAMS.bai1_p3_q1,
        acceptedAnswers: ["4"],
        displayAnswer: "4",
        placeholder: "Nhập số...",
        explanation: "Cấu trúc số 4 bao gồm đầy đủ 3 thành phần cấu tạo nên 1 nucleotide hoàn chỉnh: 1 gốc phosphate (hình tròn), 1 đường pentose 5 carbon (hình ngũ giác) và 1 base nitrogenous (hình lục giác)."
      },
      {
        id: "b1_p3_2", lesson: 1, part: 3, origNum: 2,
        question: "Cho biết không có đột biến xảy ra, đoạn phân tử DNA trên có bao nhiêu liên kết hidrogen?",
        svg: SVG_DIAGRAMS.bai1_p3_q2,
        acceptedAnswers: ["12"],
        displayAnswer: "12",
        placeholder: "Nhập số lượng liên kết H...",
        explanation: "Mạch trên có trình tự T - G - T - C - A nên mạch dưới bổ sung là A - C - A - G - T. Ta có 3 cặp A-T (mỗi cặp 2 liên kết H) và 2 cặp G-C (mỗi cặp 3 liên kết H). Tổng số liên kết hydrogen = 3 × 2 + 2 × 3 = 12."
      },
      {
        id: "b1_p3_3", lesson: 1, part: 3, origNum: 3,
        question: "Trong các ý sau đây, có ý nào nói đến chức năng của DNA? Hãy viết thành dãy số từ bé đến lớn:\n(1) Truyền thông tin tới ribosome.\n(2) Mang thông tin di truyền.\n(3) Cấu tạo nên ribosome là nơi tổng hợp protein.\n(4) Truyền đạt thông tin di truyền.\n(5) Vận chuyển acid amin tới ribosome.\n(6) Bảo quản thông tin di truyền.",
        acceptedAnswers: ["246", "2, 4, 6", "2,4,6"],
        displayAnswer: "246",
        placeholder: "Nhập dãy số liền nhau...",
        explanation: "Chức năng của DNA là: (2) Mang thông tin di truyền, (4) Truyền đạt thông tin di truyền và (6) Bảo quản thông tin di truyền. Ý (1) là chức năng của mRNA, (3) là rRNA, (5) là tRNA."
      },

      // ==================== BÀI 2 ====================
      // Phần I
      {
        id: "b2_p1_1", lesson: 2, part: 1, origNum: 1,
        question: "Mỗi gene mã hoá protein điển hình gồm các vùng theo trình tự là",
        options: [
          "vùng điều hoà, vùng vận hành, vùng mã hoá.",
          "vùng điều hoà, vùng mã hoá, vùng kết thúc.",
          "vùng điều hoà, vùng vận hành, vùng kết thúc.",
          "vùng vận hành, vùng mã hoá, vùng kết thúc."
        ],
        correct: 1,
        explanation: "Cấu trúc một gene mã hóa protein gồm 3 vùng theo chiều 3' → 5' trên mạch khuôn: Vùng điều hòa → Vùng mã hóa → Vùng kết thúc."
      },
      {
        id: "b2_p1_2", lesson: 2, part: 1, origNum: 2,
        question: "Mỗi gene mã hoá protein điển hình gồm các vùng theo trình tự là (Câu 2 trong đề)",
        options: [
          "vùng điều hoà, vùng vận hành, vùng mã hoá.",
          "vùng điều hoà, vùng mã hoá, vùng kết thúc.",
          "vùng điều hoà, vùng vận hành, vùng kết thúc.",
          "vùng vận hành, vùng mã hoá, vùng kết thúc."
        ],
        correct: 1,
        explanation: "Cấu trúc một gene điển hình gồm 3 vùng: Vùng điều hòa, vùng mã hóa và vùng kết thúc (Vùng vận hành O chỉ có ở operon của sinh vật nhân sơ)."
      },
      {
        id: "b2_p1_3", lesson: 2, part: 1, origNum: 3,
        question: "Loại nucleic acid tham gia vào thành phần cấu tạo nên ribosome là",
        options: ["rRNA.", "mRNA.", "tRNA.", "DNA."],
        correct: 0,
        explanation: "rRNA (RNA ribosome) kết hợp với protein để cấu tạo nên ribosome – nơi diễn ra quá trình dịch mã tổng hợp protein."
      },
      {
        id: "b2_p1_4", lesson: 2, part: 1, origNum: 4,
        question: "Loại RNA nào có cấu tạo mạch thẳng?",
        options: ["tRNA.", "rRNA.", "mRNA.", "mRNA, tRNA."],
        correct: 2,
        explanation: "mRNA (RNA thông tin) có cấu trúc mạch đơn thẳng, không có liên kết hydrogen bổ sung nội phân tử như tRNA và rRNA."
      },
      {
        id: "b2_p1_5", lesson: 2, part: 1, origNum: 5,
        question: "Phân tử nào sau đây được dùng làm khuôn cho quá trình dịch mã?",
        options: ["tRNA.", "mRNA.", "rRNA.", "DNA."],
        correct: 1,
        explanation: "mRNA mang thông tin mã hóa trình tự amino acid từ gene ra tế bào chất để làm khuôn trực tiếp cho ribosome dịch mã."
      },
      {
        id: "b2_p1_6", lesson: 2, part: 1, origNum: 6,
        question: "Bộ ba đối mã có ở phân tử nào?",
        options: ["mRNA.", "ADN.", "tRNA.", "rRNA."],
        correct: 2,
        explanation: "Phân tử tRNA (RNA vận chuyển) mang một thùy chứa bộ ba đối mã (anticodon) để khớp bổ sung với bộ ba mã sao (codon) trên mRNA."
      },
      {
        id: "b2_p1_7", lesson: 2, part: 1, origNum: 7,
        question: "Loại enzyme nào sau đây trực tiếp tham gia vào quá trình phiên mã các gene cấu trúc ở sinh vật nhân sơ?",
        options: ["DNA polymerase.", "Ligase.", "Restrictase.", "RNA polymerase."],
        correct: 3,
        explanation: "RNA polymerase vừa có khả năng tháo xoắn cục bộ DNA vừa xúc tác tổng hợp mạch RNA mới trong quá trình phiên mã."
      },
      {
        id: "b2_p1_8", lesson: 2, part: 1, origNum: 8,
        question: "Quá trình tổng hợp cDNA bổ sung từ mạch khuôn RNA được gọi là",
        options: ["phiên mã.", "phiên mã ngược.", "tái bản.", "dịch mã."],
        correct: 1,
        explanation: "Phiên mã ngược là quá trình tổng hợp mạch DNA bổ sung (cDNA) dựa trên khuôn mẫu của phân tử RNA nhờ enzyme phiên mã ngược."
      },
      {
        id: "b2_p1_9", lesson: 2, part: 1, origNum: 9,
        question: "Trong 64 bộ ba mã di truyền, có 3 bộ ba không mã hoá cho amino acid nào. Các bộ ba đó là",
        options: [
          "3’AGU5’, 3’GAU5’, 3’AAU5’.",
          "5’AUG3’, 5’UGA3’, 5’UAG3’.",
          "3’UAG5’, 3’UAA5’, 3’UGA5’.",
          "5’ UUG5’, 5’ UAA5’, 5’UGA5’."
        ],
        correct: 0,
        explanation: "Ba bộ ba kết thúc theo chiều 5' → 3' là 5'UAA3', 5'UAG3', 5'UGA3'. Khi viết theo chiều 3' → 5' lần lượt là 3'AAU5', 3'GAU5', 3'AGU5' (đáp án A)."
      },
      {
        id: "b2_p1_10", lesson: 2, part: 1, origNum: 10,
        question: "Mã di truyền có tính đặc hiệu, tức là",
        options: [
          "các loài đều dùng chung một bộ mã di truyền, trừ một vài ngoại lệ.",
          "đọc từ một điểm xác định, theo từng bộ ba và không gối lên nhau.",
          "nhiều bộ ba cùng xác định một amino acid.",
          "một bộ ba mã hoá chỉ mã hoá cho một loại amino acid."
        ],
        correct: 3,
        explanation: "Tính đặc hiệu của mã di truyền nghĩa là 1 bộ ba chỉ mã hóa cho duy nhất 1 loại amino acid (không mã hóa đồng thời 2 loại khác nhau)."
      },
      {
        id: "b2_p1_11", lesson: 2, part: 1, origNum: 11,
        question: "Mã di truyền mang tính thoái hoá, tức là",
        options: [
          "nhiều bộ ba khác nhau cùng mã hoá cho một loại amino acid.",
          "đọc từ một điểm xác định, theo từng bộ ba và không gối lên nhau.",
          "các loài đều dùng chung một bộ mã di truyền, trừ một vài ngoại lệ.",
          "một bộ ba mã hóa chỉ mã hoá cho một loại amino acid."
        ],
        correct: 0,
        explanation: "Tính thoái hóa nghĩa là nhiều bộ ba khác nhau có thể cùng mã hóa cho một loại amino acid (trừ AUG và UGG)."
      },
      {
        id: "b2_p1_12", lesson: 2, part: 1, origNum: 12,
        question: "Trong các bộ ba sau đây, bộ ba nào là bộ ba mở đầu?",
        options: ["3'AGU 5'.", "3' UAG 5'.", "3' GUA 5'.", "5' AGU 3'."],
        correct: 2,
        explanation: "Bộ ba mở đầu theo chiều 5' → 3' là 5'AUG3'. Khi viết theo chiều 3' → 5' thì 5'AUG3' chính là 3'GUA5' (đáp án C)."
      },
      {
        id: "b2_p1_13", lesson: 2, part: 1, origNum: 13,
        question: "Nguyên liệu của quá trình dịch mã là",
        options: ["acid béo.", "nucleotide.", "peptide.", "amino acid."],
        correct: 3,
        explanation: "Dịch mã là quá trình tổng hợp chuỗi polypeptide (protein) nên nguyên liệu trực tiếp là các amino acid tự do."
      },
      {
        id: "b2_p1_14", lesson: 2, part: 1, origNum: 14,
        question: "Thành phần nào sau đây không tham gia trực tiếp vào quá trình dịch mã?",
        options: ["DNA.", "mRNA.", "tRNA.", "Ribosome."],
        correct: 0,
        explanation: "DNA nằm trong nhân tế bào (ở sinh vật nhân thực) và chỉ làm khuôn cho phiên mã, không tham gia trực tiếp vào dịch mã."
      },

      // Bài 2 - Phần II (Đúng - Sai)
      {
        id: "b2_p2_1", lesson: 2, part: 2, origNum: 1,
        question: "Khi nói về mã di truyền, hãy cho biết mỗi nhận định sau đây đúng hay sai?",
        items: [
          {
            label: "(a)",
            text: "Trong 64 bộ ba có 59 bộ ba có tính thoái hóa.",
            answer: true,
            explanation: "Đúng. Có 64 bộ ba, trừ 3 bộ ba kết thúc không mã hóa aa, còn 61 bộ ba. Trong 61 bộ ba này có 2 bộ ba duy nhất mã hóa cho Met (AUG) và Trp (UGG), nên có 61 - 2 = 59 bộ ba có tính thoái hóa."
          },
          {
            label: "(b)",
            text: "Các bộ ba UUU và UUC cùng mã hóa cho Phenylalanine. Đây là tính thoái hóa của mã di truyền.",
            answer: true,
            explanation: "Đúng. Nhiều bộ ba khác nhau (UUU, UUC) cùng quy định 1 loại amino acid (Phe) chính là tính thoái hóa."
          },
          {
            label: "(c)",
            text: "Các nhà khoa học phát hiện ra bộ ba UUU ở người, UUU ở lúa, UUU ở gà… cùng mã hóa cho Phenylalanine. Đây là tính đặc hiệu của mã di truyền.",
            answer: false,
            explanation: "Sai. Các loài sinh vật khác nhau đều dùng chung một bộ mã di truyền thì đó là tính PHỔ BIẾN của mã di truyền."
          },
          {
            label: "(d)",
            text: "Mỗi mã di truyền có thể mã hoá cho một hoặc một số loại amino acid.",
            answer: false,
            explanation: "Sai. Theo tính đặc hiệu, mỗi bộ ba chỉ mã hóa cho duy nhất một loại amino acid."
          }
        ]
      },
      {
        id: "b2_p2_2", lesson: 2, part: 2, origNum: 2,
        question: "Khi nói về ứng dụng của giải mã hệ gene người thì phát biểu nào đúng, phát biểu nào sai?",
        items: [
          {
            label: "a)",
            text: "Xác định các gene liên quan đến nhiều bệnh di truyền.",
            answer: true,
            explanation: "Đúng. Bản đồ hệ gene người giúp xác định vị trí và chức năng các gene gây bệnh di truyền."
          },
          {
            label: "b)",
            text: "Cung cấp thông tin phục vụ cho các nghiên cứu di truyền.",
            answer: true,
            explanation: "Đúng. Giải mã hệ gene là nguồn dữ liệu khổng lồ phục vụ nghiên cứu tiến hóa, di truyền học và sinh học phân tử."
          },
          {
            label: "c)",
            text: "Ứng dụng trong sản xuất các sản phẩm từ gene.",
            answer: true,
            explanation: "Đúng. Biết trình tự gene giúp tách dòng và sản xuất protein tái tổ hợp (insulin, hormone...)."
          },
          {
            label: "d)",
            text: "Là cơ sở để nghiên cứu các phương pháp chẩn đoán và điều trị bệnh.",
            answer: true,
            explanation: "Đúng. Giúp phát triển y học cá thể hóa, liệu pháp gene và thuốc điều trị nhắm trúng đích."
          }
        ]
      },

      // Bài 2 - Phần III (Trả lời ngắn)
      {
        id: "b2_p3_1", lesson: 2, part: 3, origNum: 1,
        question: "Cho các cơ chế sau: phiên mã, dịch mã, phiên mã ngược và tái bản DNA. Ở cấp độ phân tử nguyên tắc bổ sung được thể hiện trong mấy cơ chế kể trên?",
        acceptedAnswers: ["4"],
        displayAnswer: "4",
        placeholder: "Nhập số lượng cơ chế...",
        explanation: "Cả 4 cơ chế (tái bản DNA, phiên mã, phiên mã ngược, dịch mã) đều diễn ra theo nguyên tắc bổ sung giữa các nucleotide."
      },
      {
        id: "b2_p3_2", lesson: 2, part: 3, origNum: 2,
        question: "Có bao nhiêu thành phần dưới đây tham gia trực tiếp vào quá trình dịch mã?\n• Gene\n• tRNA\n• Ribosome\n• mRNA\n• RNA polymerase\n• Amino acid",
        acceptedAnswers: ["4"],
        displayAnswer: "4",
        placeholder: "Nhập số lượng thành phần...",
        explanation: "Có 4 thành phần tham gia trực tiếp vào dịch mã là: tRNA, Ribosome, mRNA và Amino acid. Còn Gene và RNA polymerase tham gia vào quá trình phiên mã."
      },
      {
        id: "b2_p3_3", lesson: 2, part: 3, origNum: 3,
        question: "Cho các đoạn gene và cơ chế di truyền như hình bên, hãy cho biết có bao nhiêu gen quy định sản phẩm protein?",
        svg: SVG_DIAGRAMS.bai2_p3_q3,
        acceptedAnswers: ["2"],
        displayAnswer: "2",
        placeholder: "Nhập số lượng gene...",
        explanation: "Quan sát sơ đồ thấy Gene 1 và Gene 2 phiên mã tạo mRNA rồi tiếp tục dịch mã tạo sản phẩm protein. Còn Gene 3 chỉ phiên mã tạo tRNA (không dịch mã thành protein). Vậy có 2 gene."
      },

      // ==================== BÀI 3 ====================
      // Phần I
      {
        id: "b3_p1_1", lesson: 3, part: 1, origNum: 1,
        question: "Mô hình cấu trúc của operon Lac ở vi khuẩn E. coli (theo Jacop và Monod, 1961) bao gồm các thành phần nào sau đây?",
        options: [
          "Gene điều hòa, vùng khởi động (P) và vùng vận hành (O).",
          "Cụm gene cấu trúc và vùng vận hành (O).",
          "Cụm gene cấu trúc, vùng khởi động (P) của cụm gene cấu trúc và vùng vận hành (O).",
          "Gene điều hòa, cụm gene cấu trúc, vùng khởi động (P) của cụm gene cấu trúc và vùng vận hành (O)."
        ],
        correct: 2,
        explanation: "Cấu trúc một operon Lac gồm 3 thành phần: vùng khởi động (P), vùng vận hành (O) và cụm gene cấu trúc (lacZ, lacY, lacA). Gene điều hòa lacI nằm ngoài operon."
      },
      {
        id: "b3_p1_2", lesson: 3, part: 1, origNum: 2,
        question: "Điều hòa hoạt động của gene thực chất là",
        options: [
          "kiểm soát quá trình tạo ra sản phẩm của gene.",
          "điều hòa lượng nucleotide (A, T, G, C) tham gia tổng hợp DNA.",
          "điều hòa lượng nucleotide (A, U, G, C) tham gia tổng hợp RNA.",
          "điều hòa lượng glucose tham gia tổng hợp tinh bột."
        ],
        correct: 0,
        explanation: "Điều hòa biểu hiện gene là kiểm soát xem gene có được phiên mã, dịch mã hay không và tạo ra bao nhiêu sản phẩm (mRNA, protein) tùy theo nhu cầu tế bào."
      },
      {
        id: "b3_p1_3", lesson: 3, part: 1, origNum: 3,
        question: "Trong cơ chế điều hòa biểu hiện gene của operon Lac ở vi khuẩn E. coli, protein điều hòa (protein ức chế) do gene nào sau đây mã hóa?",
        options: [
          "Gene điều hòa lacI.",
          "Gene cấu trúc lacZ.",
          "Gene cấu trúc lacY.",
          "Gene cấu trúc lacA."
        ],
        correct: 0,
        explanation: "Gene điều hòa lacI nằm trước operon Lac có nhiệm vụ tổng hợp nên protein ức chế (protein điều hòa)."
      },
      {
        id: "b3_p1_4", lesson: 3, part: 1, origNum: 4,
        question: "Cấu trúc Operon Lac ở vi khuẩn Escherichia coli không bao gồm",
        options: [
          "vùng vận hành (operator).",
          "vùng khởi động (promoter).",
          "các gen cấu trúc Lac Z, Lac Y, Lac A.",
          "gene điều hòa (Lac I)."
        ],
        correct: 3,
        explanation: "Gene điều hòa lacI nằm độc lập phía trước và không nằm trong cấu trúc của operon Lac."
      },
      {
        id: "b3_p1_5", lesson: 3, part: 1, origNum: 5,
        question: "Trong một operon, vùng trình tự nucleotide đặc biệt để protein điều hòa (ức chế) bám vào ngăn cản quá trình phiên mã là vùng",
        options: ["promoter.", "operator.", "gen lacI.", "vùng kết thúc."],
        correct: 1,
        explanation: "Vùng vận hành (operator - O) là vị trí đặc hiệu để protein ức chế liên kết vào nhằm ngăn chặn enzyme RNA polymerase trượt qua."
      },
      {
        id: "b3_p1_6", lesson: 3, part: 1, origNum: 6,
        question: "Ở sinh vật nhân sơ, sự điều hòa hoạt động gene chủ yếu diễn ra ở cấp",
        options: ["trước phiên mã.", "phiên mã.", "dịch mã.", "sau dịch mã."],
        correct: 1,
        explanation: "Ở sinh vật nhân sơ (như vi khuẩn E. coli), phiên mã và dịch mã diễn ra gần như đồng thời nên điều hòa biểu hiện gene chủ yếu ở mức phiên mã."
      },
      {
        id: "b3_p1_7", lesson: 3, part: 1, origNum: 7,
        question: "Ở vi khuẩn E.coli khi nói về hoạt động của các gene cấu trúc trong operon Lac, các gene này có số lần nhân đôi",
        options: [
          "bằng nhau và số lần phiên mã bằng nhau.",
          "bằng nhau và số lần phiên mã khác nhau.",
          "khác nhau và số lần phiên mã bằng nhau.",
          "khác nhau và số lần phiên mã khác nhau."
        ],
        correct: 0,
        explanation: "Các gene lacZ, lacY, lacA nằm trên cùng 1 phân tử DNA nên nhân đôi bằng nhau; đồng thời chung 1 vùng P và O nên phiên mã cùng lúc tạo 1 phân tử mRNA chung → số lần phiên mã cũng bằng nhau."
      },
      {
        id: "b3_p1_8", lesson: 3, part: 1, origNum: 8,
        question: "Trong cơ chế điều hòa biểu hiện gene của Operon Lac ở vi khuẩn E. coli, sự kiện nào sau đây diễn ra cả khi môi trường có lactose và khi môi trường không có lactose?",
        options: [
          "Protein ức chế liên kết với vùng vận hành O.",
          "Các gene cấu trúc gene lacZ, lacY, và lacA phiên mã tạo mRNA.",
          "Gen điều hòa lacI tổng hợp protein điều hòa.",
          "Enzyme RNA polymerase liên kết với vùng khởi động của Operon Lac và tiến hành phiên mã các gene lacZ, lacY, và lacA."
        ],
        correct: 2,
        explanation: "Gene điều hòa lacI luôn hoạt động (phiên mã, dịch mã tạo protein điều hòa) bất kể môi trường có lactose hay không."
      },
      {
        id: "b3_p1_9", lesson: 3, part: 1, origNum: 9,
        question: "Trong cơ chế điều hòa hoạt động của operon Lac ở E. Coli, khi môi trường không có lactose thì protein ức chế (protein điều hòa) sẽ ức chế quá trình phiên mã bằng cách nào?",
        options: [
          "Liên kết vào vùng P",
          "Liên kết vào gene điều hòa",
          "Liên kết vào vùng O",
          "Liên kết vào vùng mã hóa"
        ],
        correct: 2,
        explanation: "Khi không có lactose, protein ức chế ở trạng thái hoạt động sẽ gắn chặt vào vùng vận hành (O), chặn đường di chuyển của RNA polymerase."
      },
      {
        id: "b3_p1_10", lesson: 3, part: 1, origNum: 10,
        question: "Gene điều hòa operon hoạt động khi môi trường",
        options: [
          "Không có chất ức chế",
          "Có chất cảm ứng",
          "Không có chất cảm ứng",
          "Có hoặc không có chất cảm ứng."
        ],
        correct: 3,
        explanation: "Gene điều hòa lacI biểu hiện liên tục cả khi môi trường có hoặc không có chất cảm ứng (lactose)."
      },
      {
        id: "b3_p1_11", lesson: 3, part: 1, origNum: 11,
        question: "Đối với biểu hiện gene của operon lac ở vi khuẩn E. coli, allolactose có vai trò",
        options: [
          "hoạt hóa RNA – polymerase.",
          "ức chế gene điều hòa (lacI).",
          "hoạt hóa vùng P.",
          "vô hiệu hóa protein ức chế."
        ],
        correct: 3,
        explanation: "Allolactose đóng vai trò là chất cảm ứng, liên kết với protein ức chế làm biến đổi cấu hình không gian khiến protein này mất khả năng bám vào vùng O (bị vô hiệu hóa)."
      },
      {
        id: "b3_p1_12", lesson: 3, part: 1, origNum: 12,
        question: "Trong cơ chế điều hoà biểu hiện gene của Operon Lac ở E. coli protein ức chế do gene điều hoà (lacI) tổng hợp có chức năng gắn vào vùng",
        options: [
          "O để khởi động quá trình phiên mã của các gene cấu trúc.",
          "O để ức chế quá trình phiên mã của các gene cấu trúc.",
          "P để ức chế quá trình phiên mã của các gene cấu trúc.",
          "P để khởi động quá trình phiên mã của các gene cấu trúc."
        ],
        correct: 1,
        explanation: "Protein ức chế bám vào vùng vận hành (O) để ức chế (ngăn cản) quá trình phiên mã của cụm gene cấu trúc."
      },
      {
        id: "b3_p1_13", lesson: 3, part: 1, origNum: 13,
        question: "Ở sinh vật nhân sơ, operon là",
        options: [
          "nhóm gene cấu trúc có liên quan về chức năng phân bố thành từng cụm có chung một cơ chế điều hoà.",
          "nhóm gene cấu trúc phân bố liền nhau tập trung thành từng cụm.",
          "nhóm các gene ở vùng O cùng chi phối các biểu hiện của một gene cấu trúc.",
          "nhóm các gene cấu trúc có chức năng khác nhau phân bố thành từng cụm có chung một gene điều hoà."
        ],
        correct: 0,
        explanation: "Operon là cụm các gene cấu trúc có liên quan về chức năng nằm liền kề nhau và được điều hòa chung bởi một vùng khởi động (P) và một vùng vận hành (O)."
      },
      {
        id: "b3_p1_14", lesson: 3, part: 1, origNum: 14,
        question: "Điều hoà biểu hiện của gene ở sinh vật nhân sơ diễn ra chủ yếu ở giai đoạn",
        options: [
          "Phiên mã.",
          "Dịch mã và biến đổi sau dịch mã.",
          "Phiên mã và biến đổi sau phiên mã.",
          "Dịch mã."
        ],
        correct: 0,
        explanation: "Ở sinh vật nhân sơ, điều hòa hoạt động gene chủ yếu diễn ra ở giai đoạn phiên mã."
      },
      {
        id: "b3_p1_15", lesson: 3, part: 1, origNum: 15,
        question: "Điều hòa biểu hiện của gene chính là điều hòa lượng",
        options: [
          "mRNA, tRNA, rRNA tạo ra để tham gia tổng hợp protein.",
          "enzyme tạo ra để tham gia tổng hợp protein.",
          "sản phẩm của gene đó được tạo ra.",
          "ATP cần thiết cho quá trình tổng hợp protein."
        ],
        correct: 2,
        explanation: "Điều hòa biểu hiện gene là điều hòa lượng sản phẩm của gene (mRNA hoặc chuỗi polypeptide/protein) được tạo ra trong tế bào."
      },

      // Bài 3 - Phần II (Đúng - Sai)
      {
        id: "b3_p2_1", lesson: 3, part: 2, origNum: 1,
        question: "Khi nói về Operon Lac ở vi khuẩn E.coli, các phát biểu đây là đúng hay sai?",
        items: [
          {
            label: "(a)",
            text: "Gen điều hòa lacI nằm trong thành phần cấu trúc của Operon Lac.",
            answer: false,
            explanation: "Sai. Gene lacI nằm phía trước và điều hòa hoạt động của operon Lac nhưng không thuộc cấu trúc của operon Lac."
          },
          {
            label: "(b)",
            text: "Vùng vận hành (O) là nơi protein ức chế có thể liên kết làm ngăn cản sự phiên mã.",
            answer: true,
            explanation: "Đúng. Khi protein ức chế bám vào vùng O, enzyme RNA polymerase không thể trượt qua để phiên mã."
          },
          {
            label: "(c)",
            text: "Khi môi trường không có lactose thì gen điều hòa lacI vẫn có thể phiên mã.",
            answer: true,
            explanation: "Đúng. Gene điều hòa lacI luôn phiên mã bình thường dù môi trường có hay không có lactose."
          },
          {
            label: "(d)",
            text: "Khi gen cấu trúc lacZ phiên mã 10 lần thì gen cấu trúc lacY cũng phiên mã 10 lần.",
            answer: true,
            explanation: "Đúng. Vì lacZ, lacY, lacA dùng chung một vùng P và O nên luôn phiên mã đồng thời tạo ra một mRNA chung."
          }
        ]
      },
      {
        id: "b3_p2_2", lesson: 3, part: 2, origNum: 2,
        question: "Khi nói về hoạt động Operon Lac ở vi khuẩn E.coli, các nhận định dưới đây là đúng hay sai?",
        items: [
          {
            label: "(a)",
            text: "Khi môi trường có lactose, một lượng nhỏ lactose chuyển thành allolactose liên kết và làm thay đổi cấu trúc của protein ức chế.",
            answer: true,
            explanation: "Đúng. Allolactose gắn vào protein ức chế làm thay đổi cấu hình không gian, khiến nó rời khỏi vùng O."
          },
          {
            label: "(b)",
            text: "Operon Lac của vi khuẩn E. Coli có thành phần trật tự là gen điều hòa – vùng O – vùng P và nhóm gen cấu trúc.",
            answer: false,
            explanation: "Sai. Trật tự đúng của Operon Lac là: Vùng khởi động (P) – Vùng vận hành (O) – Nhóm gene cấu trúc (lacZ, lacY, lacA), và không gồm gene điều hòa."
          },
          {
            label: "(c)",
            text: "Vùng O là nơi RNA polymerase có thể liên kết và khởi động quá trình phiên mã.",
            answer: false,
            explanation: "Sai. RNA polymerase bám vào vùng khởi động (P - Promoter), còn vùng O là nơi protein ức chế bám vào."
          },
          {
            label: "(d)",
            text: "Trong cơ chế điều hòa biểu hiện gene của operon lac ở vi khuẩn E.coli, chất trực tiếp liên kết và làm biến đổi cấu hình của protein ức chế là Lactose.",
            answer: false,
            explanation: "Sai. Chất trực tiếp liên kết với protein ức chế là đồng phân allolactose (được chuyển hóa từ lactose)."
          }
        ]
      },

      // Bài 3 - Phần III (Trả lời ngắn)
      {
        id: "b3_p3_1", lesson: 3, part: 3, origNum: 1,
        question: "Cho các thành phần sau: vùng promoter, vùng operator, gene lacZ, gene lacY, gene lacA, gene lacI. Có bao nhiêu thành phần thuộc cấu trúc operon Lac?",
        acceptedAnswers: ["5"],
        displayAnswer: "5",
        placeholder: "Nhập số lượng thành phần...",
        explanation: "Có 5 thành phần thuộc operon Lac là: vùng promoter (P), vùng operator (O), gene lacZ, gene lacY và gene lacA. (Trừ gene lacI)."
      },
      {
        id: "b3_p3_2", lesson: 3, part: 3, origNum: 2,
        question: "Con người đã ứng dụng những hiểu biết về điều hòa biểu hiện gene trong bao nhiêu lĩnh vực được nêu dưới đây?\n1. Nông nghiệp\n2. Y học\n3. Công nghệ sinh học\n4. Nghiên cứu di truyền\n5. Vật lí hạt nhân",
        acceptedAnswers: ["4"],
        displayAnswer: "4",
        placeholder: "Nhập số lượng lĩnh vực...",
        explanation: "Có 4 lĩnh vực ứng dụng điều hòa biểu hiện gene là: Nông nghiệp, Y học, Công nghệ sinh học và Nghiên cứu di truyền (trừ Vật lí hạt nhân)."
      },
      {
        id: "b3_p3_3", lesson: 3, part: 3, origNum: 3,
        question: "Hình số mấy mô tả đúng trật tự của operon lac?",
        svg: SVG_DIAGRAMS.bai3_p3_q3,
        acceptedAnswers: ["1"],
        displayAnswer: "1",
        placeholder: "Nhập số hình (1, 2, 3 hoặc 4)...",
        explanation: "Hình 1 mô tả đúng trật tự chuẩn của operon Lac từ trái sang phải: Vùng khởi động (P) → Vùng vận hành (O) → lacZ → lacY → lacA."
      },

      // ==================== BÀI 4 ====================
      // Phần I
      {
        id: "b4_p1_1", lesson: 4, part: 1, origNum: 1,
        question: "Những biến đổi trong cấu trúc của gene, liên quan đến một hoặc một số cặp nucleotide gọi là",
        options: [
          "mất đoạn gene.",
          "thường biến.",
          "đột biến gene.",
          "đột biến nhiễm sắc thể."
        ],
        correct: 2,
        explanation: "Đột biến gene là những biến đổi trong cấu trúc của gene liên quan đến một hoặc một số cặp nucleotide."
      },
      {
        id: "b4_p1_2", lesson: 4, part: 1, origNum: 2,
        question: "Tác nhân gây đột biến gene nào sau đây thuộc nhóm sinh học?",
        options: ["5-bromouracil.", "Virus HPV.", "Nhiệt độ.", "Tia UV."],
        correct: 1,
        explanation: "Virus HPV (hoặc virus viêm gan B, virus herpes...) là tác nhân sinh học. 5-BU là hóa chất; nhiệt độ và tia UV là tác nhân vật lí."
      },
      {
        id: "b4_p1_3", lesson: 4, part: 1, origNum: 3,
        question: "Một gene sau đột biến có chiều dài không đổi nhưng giảm một liên kết hydrogen. Gene này bị đột biến thuộc dạng",
        options: [
          "Thay thế một cặp G – C bằng một cặp A – T",
          "Thêm một cặp nucleotide",
          "Thay thế một cặp A – T bằng một cặp G – C",
          "Mất một cặp nucleotide"
        ],
        correct: 0,
        explanation: "Chiều dài không đổi chứng tỏ đây là đột biến thay thế cặp nucleotide. Giảm 1 liên kết H nghĩa là thay cặp có 3 liên kết H (G-C) bằng cặp có 2 liên kết H (A-T)."
      },
      {
        id: "b4_p1_4", lesson: 4, part: 1, origNum: 4,
        question: "Khi xảy ra dạng đột biến mất một cặp nucleotide, số liên kết hydrogen của gene thay đổi theo hướng nào sau đây?",
        options: [
          "Giảm xuống 2 liên kết",
          "Giảm xuống 5 liên kết",
          "Giảm xuống 3 liên kết",
          "Có thể giảm 2 hay 3 liên kết."
        ],
        correct: 3,
        explanation: "Nếu mất 1 cặp A-T thì số liên kết H giảm 2; nếu mất 1 cặp G-C thì số liên kết H giảm 3."
      },
      {
        id: "b4_p1_5", lesson: 4, part: 1, origNum: 5,
        question: "Loại đột biến nào sau đây làm cho codon này biến thành codon khác và hai codon đó mã hóa cho hai amino acid khác nhau?",
        options: [
          "Đột biến sai nghĩa",
          "Đột biến đồng nghĩa",
          "Đột biến vô nghĩa",
          "Đột biến dịch khung."
        ],
        correct: 0,
        explanation: "Đột biến sai nghĩa làm thay đổi bộ ba mã hóa amino acid này thành bộ ba mã hóa amino acid khác. (Đồng nghĩa: không đổi aa; Vô nghĩa: thành bộ ba kết thúc)."
      },
      {
        id: "b4_p1_6", lesson: 4, part: 1, origNum: 6,
        question: "Loại đột biến gene làm cho bộ ba mã hóa cho amino acid trở thành bộ ba kết thúc quá trình dịch mã được gọi là?",
        options: [
          "Đột biến sai nghĩa",
          "Đột biến đồng nghĩa",
          "Đột biến vô nghĩa",
          "Đột biến dịch khung."
        ],
        correct: 2,
        explanation: "Đột biến vô nghĩa biến đổi codon mã hóa amino acid thành một trong 3 bộ ba kết thúc (UAA, UAG, UGA), làm chuỗi polypeptide bị ngắn lại."
      },
      {
        id: "b4_p1_7", lesson: 4, part: 1, origNum: 7,
        question: "Dạng đột biến điểm làm dịch khung đọc mã di truyền là?",
        options: [
          "Thay thế A – T thành T – A",
          "Thay thế cặp G – C thành A – T",
          "Mất cặp nucleotide A – T hay G – C",
          "Thay thế A – T thành G – C"
        ],
        correct: 2,
        explanation: "Đột biến thêm hoặc mất 1 cặp nucleotide làm thay đổi toàn bộ khung đọc mã di truyền từ vị trí đột biến trở về sau (đột biến dịch khung)."
      },
      {
        id: "b4_p1_8", lesson: 4, part: 1, origNum: 8,
        question: "Tác nhân nào sau đây không phải là tác nhân vật lí gây đột biến?",
        options: ["Sốc nhiệt", "Tia tử ngoại", "Acridine", "Tia phóng xạ"],
        correct: 2,
        explanation: "Acridine (hoặc 5-BU, EMS) là tác nhân hóa học gây đột biến, không phải tác nhân vật lí."
      },
      {
        id: "b4_p1_9", lesson: 4, part: 1, origNum: 9,
        question: "Đột biến gene thường xuất hiện do?",
        options: [
          "Rối loạn quá trình tự tái bản của DNA",
          "Rối loạn quá trình phiên mã của DNA",
          "Rối loạn quá trình sinh tổng hợp protein",
          "Rối loạn quá trình điều hòa hoạt động."
        ],
        correct: 0,
        explanation: "Đột biến gene thường phát sinh trong quá trình tái bản DNA do sự kết cặp không đúng nguyên tắc bổ sung hoặc tác động của tác nhân đột biến."
      },
      {
        id: "b4_p1_10", lesson: 4, part: 1, origNum: 10,
        question: "Đột biến làm thay đổi trình tự nucleotide liên quan đến một cặp nucleotide trong gene được gọi là gì?",
        options: [
          "Đột biến điểm.",
          "Đột biến cấu trúc.",
          "Đột biến đa bội.",
          "Đột biến lệch bội."
        ],
        correct: 0,
        explanation: "Đột biến gene chỉ liên quan đến một cặp nucleotide duy nhất (mất, thêm hoặc thay thế 1 cặp nu) được gọi là đột biến điểm."
      },
      {
        id: "b4_p1_11", lesson: 4, part: 1, origNum: 11,
        question: "Theo cơ chế phát sinh, đột biến gene được phân chia thành các dạng nào sau đây?",
        options: [
          "Thay thế, đảo vị trí và mất một cặp nucleotide.",
          "Thay thế, thêm và mất một cặp nucleotide.",
          "Đảo đoạn, lặp đoạn và chuyển đoạn.",
          "Mất đoạn, thêm đoạn và thay thế một đoạn nucleotide."
        ],
        correct: 1,
        explanation: "Đột biến điểm gồm 3 dạng cơ bản: thay thế một cặp nucleotide, thêm một cặp nucleotide và mất một cặp nucleotide."
      },
      {
        id: "b4_p1_12", lesson: 4, part: 1, origNum: 12,
        question: "Tác nhân vật lí nào sau đây có thể làm hai base Thymine (T) trên cùng một mạch liên kết với nhau, dẫn đến đột biến thêm hoặc mất một cặp nucleotide khi tế bào sửa chữa?",
        options: ["Tia X.", "Tia gamma.", "Tia tử ngoại (UV).", "Tia phóng xạ."],
        correct: 2,
        explanation: "Tia tử ngoại (UV) có thể làm 2 base Thymine kế nhau trên cùng một mạch DNA liên kết hóa trị với nhau (dimer thymine), gây rối loạn tái bản và sửa chữa."
      },

      // Bài 4 - Phần II (Đúng - Sai)
      {
        id: "b4_p2_1", lesson: 4, part: 2, origNum: 1,
        question: "Mỗi nhận định sau là đúng hay sai khi nói về đột biến gene?",
        items: [
          {
            label: "a)",
            text: "Có thể có lợi, có hại hoặc trung tính.",
            answer: true,
            explanation: "Đúng. Xét ở mức độ cơ thể và quần thể, đột biến gene có thể có lợi, có hại hoặc trung tính tùy môi trường."
          },
          {
            label: "b)",
            text: "Làm biến đổi cấu trúc của gene liên quan tới một cặp hoặc một số cặp nucleotide.",
            answer: true,
            explanation: "Đúng. Đây chính là định nghĩa của đột biến gene."
          },
          {
            label: "c)",
            text: "Làm nguyên liệu của quá trình chọn giống và tiến hoá.",
            answer: true,
            explanation: "Đúng. Đột biến gene tạo ra các allele mới, cung cấp nguồn nguyên liệu sơ cấp cho tiến hóa và chọn giống."
          },
          {
            label: "d)",
            text: "Có thể làm cho sinh vật ngày càng đa dạng, phong phú.",
            answer: true,
            explanation: "Đúng. Nhờ tạo ra các biến dị di truyền mới nên đột biến gene góp phần làm tăng đa dạng sinh học."
          }
        ]
      },
      {
        id: "b4_p2_2", lesson: 4, part: 2, origNum: 2,
        question: "Mỗi nhận định sau là đúng hay sai khi nói về đặc điểm của đột biến thay thế một cặp nucleotide?",
        items: [
          {
            label: "a)",
            text: "Là một dạng đột biến điểm.",
            answer: true,
            explanation: "Đúng. Đột biến điểm gồm 3 dạng: mất, thêm và thay thế 1 cặp nucleotide."
          },
          {
            label: "b)",
            text: "Chỉ liên quan tới một bộ ba.",
            answer: true,
            explanation: "Đúng. Thay thế 1 cặp nucleotide chỉ làm thay đổi tối đa 1 bộ ba chứa cặp nucleotide đó."
          },
          {
            label: "c)",
            text: "Làm thay đổi trình tự nucleotide của nhiều bộ ba.",
            answer: false,
            explanation: "Sai. Thay thế 1 cặp nucleotide không gây dịch khung đọc nên không làm thay đổi các bộ ba khác."
          },
          {
            label: "d)",
            text: "Dễ xảy ra hơn so với các dạng đột biến gene khác.",
            answer: true,
            explanation: "Đúng. Đột biến thay thế cặp nucleotide xảy ra phổ biến và dễ phát sinh nhất ngay cả khi không có tác nhân đột biến."
          }
        ]
      },

      // Bài 4 - Phần III (Trả lời ngắn)
      {
        id: "b4_p3_1", lesson: 4, part: 3, origNum: 1,
        question: "Khi nói về đột biến gene thì có bao nhiêu mệnh đề dưới đây đúng?\n(1) Xét ở mức độ phân tử, phần nhiều đột biến điểm thường vô hại (trung tính).\n(2) Đột biến gene làm xuất hiện các allele khác nhau cung cấp nguyên liệu sơ cấp cho tiến hóa.\n(3) Mức độ gây hại của allele đột biến phụ thuộc vào điều kiện môi trường cũng như phụ thuộc vào tổ hợp gene.\n(4) Khi đột biến làm thay thế một cặp nucleotide trong gene luôn làm thay đổi trình tự amino acid trong chuỗi polypeptide.",
        acceptedAnswers: ["3"],
        displayAnswer: "3",
        placeholder: "Nhập số mệnh đề đúng...",
        explanation: "Có 3 mệnh đề đúng là (1), (2), (3). Mệnh đề (4) sai vì do tính thoái hóa của mã di truyền, đột biến thay thế có thể tạo ra codon mới cùng mã hóa cho amino acid cũ (đột biến đồng nghĩa)."
      },
      {
        id: "b4_p3_2", lesson: 4, part: 3, origNum: 2,
        question: "Khi nói về đột biến gene có bao nhiêu mệnh đề dưới đây đúng?\n(1) Đột biến thay thế một cặp nucleotide có thể làm cho gene không được biểu hiện.\n(2) Đột biến làm giảm chiều dài của gene có thể làm tăng số amino acid của chuỗi polypeptide.\n(3) Đột biến thay thế cặp A - T bằng cặp G - C không thể làm cho bộ ba mã hóa amino acid trở thành bộ ba kết thúc.\n(4) Trong quá trình nhân đôi DNA, 1 phân tử 5-BU kết cặp với A của mạch khuôn thì luôn làm phát sinh đột biến gene.",
        acceptedAnswers: ["3"],
        displayAnswer: "3",
        placeholder: "Nhập số mệnh đề đúng...",
        explanation: "Có 3 mệnh đề đúng là (1), (2), (3). Giải thích: (1) Đúng nếu đột biến xảy ra ở vùng điều hòa làm RNA polymerase không bám được; (2) Đúng nếu mất cặp nu làm biến mất bộ ba kết thúc sớm khiến dịch mã kéo dài thêm; (3) Đúng vì 3 bộ ba kết thúc (UAA, UAG, UGA) không thể hình thành từ codon mã hóa aa thông qua việc thay A-T bằng G-C; (4) Sai vì 5-BU phải trải qua 3 lần nhân đôi mới tạo ra gene đột biến (nếu tế bào sửa sai hoặc chưa nhân đôi đủ số lần thì chưa thành đột biến)."
      },

      // ==================== BÀI 5 ====================
      // Phần I
      {
        id: "b5_p1_1", lesson: 5, part: 1, origNum: 1,
        question: "Trong kĩ thuật tạo DNA tái tổ hợp, loại enzyme nào sau đây đã được sử dụng để xử lí thể truyền và gene cần chuyển để tạo cùng một loại “đầu dính”?",
        options: ["Lipase.", "Amilase.", "Catalase.", "Restrictase."],
        correct: 3,
        explanation: "Enzyme cắt giới hạn (Restrictase / Restriction endonuclease) nhận biết trình tự nucleotide đặc hiệu và cắt cả thể truyền lẫn gene cần chuyển để tạo cùng một loại đầu dính bổ sung."
      },
      {
        id: "b5_p1_2", lesson: 5, part: 1, origNum: 2,
        question: "Để nối đoạn DNA của tế bào cho vào DNA plasmid, người ta sử dụng enzyme nào sau đây?",
        options: ["amylase.", "ligase.", "endonuclease.", "polymerase."],
        correct: 1,
        explanation: "Enzyme nối DNA ligase xúc tác tạo liên kết phosphodiester để gắn gene cần chuyển vào thể truyền plasmid tạo thành DNA tái tổ hợp."
      },
      {
        id: "b5_p1_3", lesson: 5, part: 1, origNum: 3,
        question: "Khâu đầu tiên trong qui trình chuyển gene là việc tạo ra",
        options: ["Gene cần chuyển", "Biến dị tổ hợp", "Gene đột biến", "DNA tái tổ hợp"],
        correct: 3,
        explanation: "Quy trình chuyển gene gồm 3 bước chính: (1) Tạo DNA tái tổ hợp; (2) Đưa DNA tái tổ hợp vào tế bào nhận; (3) Phân lập dòng tế bào chứa DNA tái tổ hợp."
      },
      {
        id: "b5_p1_4", lesson: 5, part: 1, origNum: 4,
        question: "Trong kĩ thuật chuyển gen, loại enzyme nào sau đây tham gia vào quá trình tạo DNA tái tổ hợp?",
        options: ["Restrictase.", "Cellulase.", "Nitrogenase.", "Pepsin."],
        correct: 0,
        explanation: "Hai loại enzyme dùng để tạo DNA tái tổ hợp là Restrictase (enzyme cắt) và DNA ligase (enzyme nối)."
      },
      {
        id: "b5_p1_5", lesson: 5, part: 1, origNum: 5,
        question: "Chuột nhắt mang hormone sinh trưởng của chuột cống là thành tựu của",
        options: ["Nhân bản vô tính", "cấy truyền phôi", "Công nghệ gene", "gây đột biến"],
        correct: 2,
        explanation: "Việc chuyển gene mã hóa hormone sinh trưởng từ chuột cống sang chuột nhắt là thành tựu tiêu biểu của công nghệ gene."
      },
      {
        id: "b5_p1_6", lesson: 5, part: 1, origNum: 6,
        question: "Trong công nghệ gen, để đưa gene tổng hợp insulin của người vào vi khuẩn E. coli, người ta đã sử dụng thể truyền là",
        options: ["tế bào thực vật.", "tế bào động vật.", "nấm", "plasmid."],
        correct: 3,
        explanation: "Plasmid là phân tử DNA vòng nhỏ nằm trong tế bào chất của vi khuẩn, được dùng phổ biến nhất làm thể truyền để chuyển gene vào vi khuẩn E. coli."
      },
      {
        id: "b5_p1_7", lesson: 5, part: 1, origNum: 7,
        question: "Giống lúa “gạo vàng” có khả năng tổng hợp β – caroten (tiền chất tạo ra vitamin A) trong hạt được tạo ra nhờ ứng dụng",
        options: [
          "phương pháp cấy truyền phôi",
          "công nghệ gene.",
          "phương pháp lai xa và đa bội hóa.",
          "phương pháp nhân bản vô tính."
        ],
        correct: 1,
        explanation: "Lúa gạo vàng (Golden Rice) được tạo ra bằng cách chuyển gene tổng hợp β-caroten vào cây lúa thông qua công nghệ gene."
      },
      {
        id: "b5_p1_8", lesson: 5, part: 1, origNum: 8,
        question: "Dê sản xuất sữa chứa protein CFTR chữa bệnh u xơ nang tạo ra nhờ ứng dụng",
        options: [
          "phương pháp cấy truyền phôi",
          "công nghệ gene.",
          "phương pháp lai xa và đa bội hóa.",
          "phương pháp nhân bản vô tính."
        ],
        correct: 1,
        explanation: "Chuyển gene tổng hợp protein CFTR của người vào dê để tiết qua sữa là ứng dụng của công nghệ gene."
      },
      {
        id: "b5_p1_9", lesson: 5, part: 1, origNum: 9,
        question: "Trong kĩ thuật chuyển gene vào tế bào vi khuẩn, thể truyền plasmid cần phải mang gene đánh dấu",
        options: [
          "để chuyển DNA tái tổ hợp vào tế bào được dễ dàng.",
          "vì plasmid phải có các gene này để có thể nhận DNA ngoại lai.",
          "để giúp cho enzyme Restrictase cắt đúng vị trí trên plasmid.",
          "để dễ dàng phát hiện ra các tế bào vi khuẩn đã tiếp nhận DNA tái tổ hợp."
        ],
        correct: 3,
        explanation: "Gene đánh dấu (như gene kháng kháng sinh hoặc gene tạo huỳnh quang) giúp nhà khoa học nhận biết và phân lập được dòng tế bào đã nhận DNA tái tổ hợp."
      },
      {
        id: "b5_p1_10", lesson: 5, part: 1, origNum: 10,
        question: "Thể truyền thường được sử dụng trong kỹ thuật cấy gene là",
        options: [
          "động vật nguyên sinh.",
          "vi khuẩn E.Coli.",
          "plasmid hoặc thể thực khuẩn.",
          "nấm đơn bào."
        ],
        correct: 2,
        explanation: "Thể truyền (vector) phổ biến nhất trong công nghệ DNA tái tổ hợp là plasmid vi khuẩn hoặc DNA của virus (thể thực khuẩn)."
      },

      // Bài 5 - Phần II (Đúng - Sai)
      {
        id: "b5_p2_1", lesson: 5, part: 2, origNum: 1,
        question: "Mỗi nhận định sau đúng hay sai khi nói về vector sử dụng trong công nghệ tạo DNA tái tổ hợp?",
        items: [
          {
            label: "(a)",
            text: "Vector có thể là plasmid từ vi khuẩn, DNA từ virus, nhiễm sắc thể từ nấm men.",
            answer: true,
            explanation: "Đúng. Đây là các loại vector chuyển gene phổ biến (plasmid, phage, nhiễm sắc thể nhân tạo nấm men YAC)."
          },
          {
            label: "(b)",
            text: "Nhiễm sắc thể là vector được sử dụng phổ biến.",
            answer: false,
            explanation: "Sai. Plasmid và DNA của virus mới là những vector được sử dụng phổ biến nhất."
          },
          {
            label: "(c)",
            text: "Đoạn DNA làm vector phải có khả năng tái bản.",
            answer: true,
            explanation: "Đúng. Vector bắt buộc phải có trình tự khởi đầu sao chép (ori) để tự nhân đôi độc lập trong tế bào nhận."
          },
          {
            label: "(d)",
            text: "Vector là phân tử DNA hoặc RNA.",
            answer: false,
            explanation: "Sai. Vector chuyển gene trong công nghệ DNA tái tổ hợp là phân tử DNA nhỏ có khả năng tái bản."
          }
        ]
      },
      {
        id: "b5_p2_2", lesson: 5, part: 2, origNum: 2,
        question: "Mỗi nhận định sau đúng hay sai khi nói về công nghệ gene?",
        items: [
          {
            label: "(a)",
            text: "Hiện nay công nghệ gene đang được sử dụng phổ biến là công nghệ DNA tái tổ hợp.",
            answer: true,
            explanation: "Đúng. Công nghệ DNA tái tổ hợp là nền tảng chủ yếu của công nghệ gene hiện đại."
          },
          {
            label: "(b)",
            text: "Trong công nghệ DNA tái tổ hợp, tế bào cho là những tế bào cung cấp các đoạn DNA gene cần chuyển.",
            answer: true,
            explanation: "Đúng. Tế bào cho là nơi tách chiết gene mong muốn để chuyển sang loài khác."
          },
          {
            label: "(c)",
            text: "Enzyme ligase có tác dụng tạo ra cùng “đầu dính” đối với plasmid và gene cần chuyển.",
            answer: false,
            explanation: "Sai. Tạo ra cùng một loại đầu dính là vai trò của enzyme cắt giới hạn Restrictase; còn Ligase là enzyme nối."
          },
          {
            label: "(d)",
            text: "Tế bào nhận trong công nghệ DNA tái tổ hợp thường là vi khuẩn E.coli.",
            answer: true,
            explanation: "Đúng. Vi khuẩn E. coli sinh sản rất nhanh (20 phút/lần) và dễ nuôi cấy nên thường được chọn làm tế bào nhận."
          }
        ]
      },

      // Bài 5 - Phần III (Trả lời ngắn)
      {
        id: "b5_p3_1", lesson: 5, part: 3, origNum: 1,
        question: "Trong kĩ thuật tạo DNA tái tổ hợp, để thao tác trên vật liệu di truyền cần sử dụng các loại enzyme ở trong các công đoạn khác nhau. Trong các loại enzyme sau: DNA polymerase, amilase, restrictase, ligase, RNA polymerase, peptidase, có bao nhiêu loại enzyme được sử dụng trong kĩ thuật tạo DNA tái tổ hợp?",
        acceptedAnswers: ["2"],
        displayAnswer: "2",
        placeholder: "Nhập số lượng enzyme...",
        explanation: "Có 2 loại enzyme được dùng trong kĩ thuật tạo DNA tái tổ hợp là: restrictase (enzyme cắt giới hạn) và ligase (enzyme nối)."
      },
      {
        id: "b5_p3_2", lesson: 5, part: 3, origNum: 2,
        question: "Trong kĩ thuật tạo DNA tái tổ hợp, để thao tác trên vật liệu di truyền cần sử dụng các loại enzyme ở trong các công đoạn khác nhau. Cho các loại enzyme sau:\n1. DNA polymerase\n2. RNA polymerase\n3. Restrictase\n4. Peptidase\nHãy cho biết enzyme số mấy tham gia quá trình tạo DNA tái tổ hợp?",
        acceptedAnswers: ["3"],
        displayAnswer: "3",
        placeholder: "Nhập số thứ tự enzyme...",
        explanation: "Enzyme số 3 (Restrictase - enzyme cắt giới hạn) tham gia cắt thể truyền và gene cần chuyển để tạo DNA tái tổ hợp."
      },

      // ==================== BÀI 7 ====================
      // Phần I
      {
        id: "b7_p1_1", lesson: 7, part: 1, origNum: 1,
        question: "Ở sinh vật nhân thực, nhiễm sắc thể được cấu trúc bởi 2 thành phần chủ yếu là:",
        options: [
          "RNA và protein",
          "DNA và protein",
          "DNA và tRNA",
          "DNA và mRNA"
        ],
        correct: 1,
        explanation: "Nhiễm sắc thể ở sinh vật nhân thực được cấu tạo từ chất nhiễm sắc gồm hai thành phần chủ yếu là DNA và protein (chủ yếu là histone)."
      },
      {
        id: "b7_p1_2", lesson: 7, part: 1, origNum: 2,
        question: "Cấu trúc của một nucleosome gồm",
        options: [
          "một đoạn phân tử DNA quấn 11/4 vòng quanh khối cầu gồm 8 phân tử histone.",
          "phân tử DNA quấn 7/4 vòng quanh khối cầu gồm 8 phân tử histone.",
          "phân tử histone được quấn quanh bởi 1 đoạn DNA dài khoảng 147 nucleotide",
          "một đoạn DNA khoảng 146 cặp nucleotide quấn 7/4 vòng quanh protein 8 histone"
        ],
        correct: 3,
        explanation: "Một nucleosome gồm lõi là khối cầu 8 phân tử protein histone được quấn quanh bởi một đoạn phân tử DNA dài khoảng 146 cặp nucleotide quấn 7/4 vòng (1¾ vòng)."
      },
      {
        id: "b7_p1_3", lesson: 7, part: 1, origNum: 3,
        question: "Giữa hai nucleosome liên tiếp là một đoạn DNA nối và",
        options: [
          "một phân tử protein khác.",
          "một phân tử protein histone.",
          "hai phân tử protein khác.",
          "hai phân tử protein histone."
        ],
        correct: 1,
        explanation: "Nối giữa hai nucleosome liền kề là một đoạn DNA nối gắn với một phân tử protein histone (histone H1)."
      },
      {
        id: "b7_p1_4", lesson: 7, part: 1, origNum: 4,
        question: "Trong cấu trúc siêu hiển vi của nhiễm sắc thể nhân thực, sợi cơ bản có đường kính là",
        options: ["30nm.", "10nm.", "300nm.", "700nm."],
        correct: 1,
        explanation: "Chuỗi nucleosome tạo thành sợi cơ bản có đường kính khoảng 10 nm."
      },
      {
        id: "b7_p1_5", lesson: 7, part: 1, origNum: 5,
        question: "Trong cấu trúc siêu hiển vi của nhiễm sắc thể nhân thực, sợi nhiễm sắc có đường kính là",
        options: ["30nm.", "10nm.", "300nm.", "700nm."],
        correct: 0,
        explanation: "Sợi cơ bản (10 nm) tiếp tục cuộn xoắn tạo thành sợi nhiễm sắc có đường kính khoảng 30 nm."
      },
      {
        id: "b7_p1_6", lesson: 7, part: 1, origNum: 6,
        question: "Sắp xếp nào sau đây đúng với thứ tự tăng dần đường kính của nhiễm sắc thể?",
        options: [
          "Sợi cơ bản → chromatid → sợi nhiễm sắc.",
          "Chromatid → sợi cơ bản → sợi nhiễm sắc.",
          "Sợi cơ bản → sợi nhiễm sắc → chromatid.",
          "Sợi nhiễm sắc → sợi cơ bản → chromatid."
        ],
        correct: 2,
        explanation: "Thứ tự tăng dần đường kính các mức cấu trúc NST là: Sợi cơ bản (10 nm) → Sợi nhiễm sắc (30 nm) → Sợi siêu xoắn (300 nm) → Chromatid (700 nm)."
      },
      {
        id: "b7_p1_7", lesson: 7, part: 1, origNum: 7,
        question: "Đơn vị cấu trúc cơ bản của nhiễm sắc thể ở sinh vật nhân thực là gì?",
        options: ["Gene.", "Nucleotide.", "Nucleosome.", "Sợi cơ bản."],
        correct: 2,
        explanation: "Nucleosome là đơn vị cấu trúc cơ bản của nhiễm sắc thể ở sinh vật nhân thực."
      },
      {
        id: "b7_p1_8", lesson: 7, part: 1, origNum: 8,
        question: "Chromatid có đường kính 700nm được quan sát rõ nhất ở kì nào của quá trình phân bào?",
        options: ["Kì đầu.", "Kì giữa.", "Kì sau.", "Kì cuối."],
        correct: 1,
        explanation: "Ở kì giữa của nguyên phân và giảm phân, nhiễm sắc thể kép co xoắn cực đại nên quan sát rõ hình thái và kích thước nhất."
      },
      {
        id: "b7_p1_9", lesson: 7, part: 1, origNum: 9,
        question: "Trên mỗi nhiễm sắc thể, mỗi gene định vị tại một vị trí xác định gọi là",
        options: ["locus.", "allele.", "tâm động.", "chromatid."],
        correct: 0,
        explanation: "Vị trí xác định của một gene trên nhiễm sắc thể được gọi là locus."
      },
      {
        id: "b7_p1_10", lesson: 7, part: 1, origNum: 10,
        question: "Ở các loài sinh sản vô tính, bộ NST ổn định được duy trì không đổi qua các thế hệ tế bào và thế hệ cơ thể là nhờ vào quá trình",
        options: [
          "thụ tinh.",
          "nguyên phân.",
          "nguyên phân và giảm phân.",
          "nguyên phân, giảm phân và thụ tinh."
        ],
        correct: 1,
        explanation: "Ở sinh vật sinh sản vô tính, bộ NST được duy trì ổn định qua các thế hệ nhờ cơ chế nguyên phân."
      },
      {
        id: "b7_p1_11", lesson: 7, part: 1, origNum: 11,
        question: "Mức độ xoắn nào sau đây của nhiễm sắc thể có đường kính khoảng 30 nm?",
        options: [
          "Sợi cơ bản.",
          "Sợi nhiễm sắc.",
          "Sợi siêu xoắn (vùng xếp cuộn).",
          "Chromatid."
        ],
        correct: 1,
        explanation: "Sợi nhiễm sắc có đường kính khoảng 30 nm (do sợi cơ bản 10 nm cuộn xoắn tạo thành)."
      },
      {
        id: "b7_p1_12", lesson: 7, part: 1, origNum: 12,
        question: "Ở sinh vật nhân thực, vùng trình tự nucleotide đặc biệt giúp nhiễm sắc thể liên kết với thoi phân bào trong quá trình nguyên phân và giảm phân được gọi là gì?",
        options: [
          "Vùng khởi đầu sao chép.",
          "Vùng điều hòa.",
          "Tâm động.",
          "Vùng đầu mút."
        ],
        correct: 2,
        explanation: "Tâm động là vị trí liên kết với sợi tơ của thoi phân bào giúp nhiễm sắc thể di chuyển về các cực tế bào khi phân chia."
      },

      // Bài 7 - Phần II (Đúng - Sai)
      {
        id: "b7_p2_1", lesson: 7, part: 2, origNum: 1,
        question: "Mỗi nhận định sau là đúng hay sai khi nói về nhiễm sắc thể?",
        items: [
          {
            label: "a)",
            text: "Thành phần gồm DNA và rRNA.",
            answer: false,
            explanation: "Sai. Nhiễm sắc thể ở sinh vật nhân thực được cấu tạo từ DNA và protein histone (không phải rRNA)."
          },
          {
            label: "b)",
            text: "Sợi cơ bản có đường kính 10 nm.",
            answer: true,
            explanation: "Đúng. Chuỗi nucleosome tạo nên sợi cơ bản đường kính 10 nm."
          },
          {
            label: "c)",
            text: "Có chức năng lưu giữ, bảo quản và truyền đạt thông tin di truyền.",
            answer: true,
            explanation: "Đúng. Vì NST chứa DNA mang gene nên NST có chức năng lưu giữ, bảo quản và truyền đạt thông tin di truyền."
          },
          {
            label: "d)",
            text: "NST của các loài sinh vật khác nhau không phải chỉ ở số lượng và hình thái mà chủ yếu ở các gene trên đó.",
            answer: true,
            explanation: "Đúng. Tính đặc trưng quan trọng nhất quyết định đặc điểm của mỗi loài là thành phần và trình tự sắp xếp các gene trên NST."
          }
        ]
      },
      {
        id: "b7_p2_2", lesson: 7, part: 2, origNum: 2,
        question: "Khi nói về NST ở sinh vật nhân thực, phát biểu nào đúng, phát biểu nào sai?",
        items: [
          {
            label: "a)",
            text: "Bộ NST của loài đặc trưng về hình dạng, số lượng, kích thước và cấu trúc.",
            answer: true,
            explanation: "Đúng. Mỗi loài sinh vật đều có bộ NST đặc trưng ổn định."
          },
          {
            label: "b)",
            text: "Số lượng NST của các loài không phản ánh mức độ tiến hóa cao hay thấp.",
            answer: true,
            explanation: "Đúng. Ví dụ gà và chó có 2n = 78 nhiều hơn người (2n = 46), nên số lượng NST không phản ánh trình độ tiến hóa."
          },
          {
            label: "c)",
            text: "NST được cấu tạo từ chất nhiễm sắc bao gồm chủ yếu là DNA và protein histone.",
            answer: true,
            explanation: "Đúng. DNA kết hợp với protein histone tạo thành các nucleosome cấu trúc nên NST."
          },
          {
            label: "d)",
            text: "Trong các tế bào NST luôn tồn tại thành từng cặp tương đồng (gọi là bộ NST lưỡng bội 2n).",
            answer: false,
            explanation: "Sai. Trong tế bào giao tử (trứng, tinh trùng) hoặc cơ thể đơn bội, NST chỉ tồn tại thành từng chiếc đơn lẻ (bộ đơn bội n)."
          }
        ]
      },

      // Bài 7 - Phần III (Trả lời ngắn)
      {
        id: "b7_p3_1", lesson: 7, part: 3, origNum: 1,
        question: "Trong cấu trúc siêu hiển vi của NST ở sinh vật nhân thực, mức xoắn 3 (siêu xoắn) có đường kính bao nhiêu nm?",
        acceptedAnswers: ["300", "300 nm", "300nm"],
        displayAnswer: "300 nm",
        placeholder: "Nhập số đo (nm)...",
        explanation: "Mức xoắn 1 (sợi cơ bản): 10 nm → Mức xoắn 2 (sợi nhiễm sắc): 30 nm → Mức xoắn 3 (sợi siêu xoắn / vùng xếp cuộn): 300 nm → Chromatid: 700 nm."
      },
      {
        id: "b7_p3_2", lesson: 7, part: 3, origNum: 2,
        question: "Trong các mức cấu trúc siêu hiển vi của nhiễm sắc thể điển hình ở sinh vật nhân thực, sợi cơ bản có đường kính khoảng bao nhiêu nm?",
        acceptedAnswers: ["10", "10 nm", "10nm"],
        displayAnswer: "10 nm",
        placeholder: "Nhập số đo (nm)...",
        explanation: "Sợi cơ bản (chuỗi nucleosome) có đường kính khoảng 10 nm."
      },
      {
        id: "b7_p3_3", lesson: 7, part: 3, origNum: 3,
        question: "Hình bên mô tả quá trình nhân đôi của cặp NST tương đồng, tâm động là cấu trúc số bao nhiêu?",
        svg: SVG_DIAGRAMS.bai7_p3_q3,
        acceptedAnswers: ["2"],
        displayAnswer: "2",
        placeholder: "Nhập số thứ tự (1 - 5)...",
        explanation: "Trên sơ đồ: (1) là cặp NST đơn tương đồng; (2) là tâm động (eo thắt nơi gắn thoi phân bào); (3) là cặp NST kép tương đồng sau nhân đôi; (4) và (5) là hai chromatid chị em."
      }
    ];
window.SVG_DIAGRAMS = SVG_DIAGRAMS;
window.LESSONS = LESSONS;
window.PARTS = PARTS;
window.QUESTIONS = QUESTIONS;
