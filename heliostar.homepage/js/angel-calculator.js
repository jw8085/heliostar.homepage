// ===================================
// Angel Investor Calculator Functions
// 엔젤투자자 수익 계산 함수
// ===================================

/**
 * 투자 수익 계산 함수
 * @param {number} amount - 투자 금액 (만원 단위)
 */
function calculateReturn(amount) {
    // 금액을 숫자로 변환
    const investAmount = parseFloat(amount);
    
    if (isNaN(investAmount) || investAmount <= 0) {
        alert('올바른 금액을 입력해주세요.');
        return;
    }

    // 상수 정의
    const ROI = 27.5; // 수익률 (배)
    const EXIT_VALUE = 3000; // Exit 금액 (억)
    const ANGEL_SHARE = 0.0917; // 엔젤투자자 지분율 (9.17%)
    
    // 세액공제 계산 (최대 3천만원까지 100%)
    let taxDeduction = 0;
    let taxSaving = 0;
    
    if (investAmount <= 3000) {
        taxDeduction = investAmount; // 전액 공제
    } else {
        taxDeduction = 3000; // 최대 3천만원
    }
    
    // 소득 구간별 세율 적용 (보수적으로 38% 적용)
    // 연봉 3억 기준: 38% 세율
    taxSaving = taxDeduction * 0.38;
    
    // 실투자금 계산
    const realInvest = investAmount - taxSaving;
    
    // 예상 회수액 계산
    const returnAmount = investAmount * ROI;
    
    // 순수익 계산
    const profit = returnAmount - investAmount;
    
    // 실제 수익률 계산 (절세 후)
    const realROI = returnAmount / realInvest;
    const realROIPercent = ((realROI - 1) * 100).toFixed(0);

    // UI 업데이트
    updateCalculatorUI({
        investAmount: investAmount,
        returnAmount: returnAmount,
        profit: profit,
        roi: ROI,
        taxSaving: taxSaving,
        realInvest: realInvest,
        realROI: realROI,
        realROIPercent: realROIPercent
    });
    
    // 버튼 활성화 상태 업데이트
    updateActiveButton(investAmount);
}

/**
 * 계산 결과를 UI에 업데이트
 */
function updateCalculatorUI(data) {
    // 투자금액
    const investAmountEl = document.getElementById('investAmount');
    if (investAmountEl) {
        investAmountEl.textContent = formatCurrency(data.investAmount) + '만원';
    }
    
    // 예상 회수액
    const returnAmountEl = document.getElementById('returnAmount');
    if (returnAmountEl) {
        returnAmountEl.textContent = formatBigCurrency(data.returnAmount) + '억원';
    }
    
    // 순수익
    const profitAmountEl = document.getElementById('profitAmount');
    if (profitAmountEl) {
        profitAmountEl.textContent = formatBigCurrency(data.profit) + '억원';
    }
    
    // 수익률
    const roiPercentEl = document.getElementById('roiPercent');
    if (roiPercentEl) {
        roiPercentEl.textContent = data.roi + '배';
    }
    
    // 절세 혜택
    const taxSavingEl = document.getElementById('taxSaving');
    if (taxSavingEl) {
        taxSavingEl.textContent = formatCurrency(data.taxSaving) + '만원';
    }
    
    // 실투자금
    const realInvestEl = document.getElementById('realInvest');
    if (realInvestEl) {
        realInvestEl.textContent = formatCurrency(data.realInvest) + '만원';
    }
    
    // 실제 수익률
    const realROIEl = document.getElementById('realROI');
    if (realROIEl) {
        realROIEl.textContent = data.realROI.toFixed(1) + '배 (' + data.realROIPercent + '%)';
    }
}

/**
 * 활성화된 버튼 상태 업데이트
 */
function updateActiveButton(amount) {
    const buttons = document.querySelectorAll('.amount-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // 해당 금액의 버튼 활성화
    const targetBtn = Array.from(buttons).find(btn => {
        const btnAmount = parseInt(btn.textContent.replace(/[^0-9]/g, ''));
        return btnAmount === amount;
    });
    
    if (targetBtn) {
        targetBtn.classList.add('active');
    }
}

/**
 * 숫자를 통화 형식으로 변환 (만원 단위)
 */
function formatCurrency(value) {
    return Math.round(value).toLocaleString('ko-KR');
}

/**
 * 숫자를 억원 단위로 변환
 */
function formatBigCurrency(valueInManWon) {
    const valueInEok = valueInManWon / 10000;
    return valueInEok.toFixed(2);
}

/**
 * Chart.js에서 엔젤투자자 바 강조
 */
function emphasizeAngelInvestorBar() {
    const chart = Chart.getChart('exitChart');
    
    if (!chart) return;
    
    // 엔젤투자자 바를 금색으로 변경
    chart.data.datasets[0].backgroundColor[0] = 'rgba(255, 215, 0, 0.8)';
    chart.data.datasets[0].borderColor[0] = 'rgba(218, 165, 32, 1)';
    chart.data.datasets[0].borderWidth = 3;
    
    chart.update();
}

/**
 * 페이지 로드 시 초기 계산 실행
 */
document.addEventListener('DOMContentLoaded', function() {
    // 기본값으로 3천만원 계산
    calculateReturn(3000);
    
    // Chart.js 엔젤투자자 바 강조
    setTimeout(() => {
        emphasizeAngelInvestorBar();
    }, 500);
});

/**
 * 커스텀 입력 필드 이벤트 리스너
 */
const customAmountInput = document.getElementById('customAmount');
if (customAmountInput) {
    customAmountInput.addEventListener('input', function(e) {
        const value = parseFloat(e.target.value);
        if (!isNaN(value) && value > 0) {
            calculateReturn(value);
        }
    });
}
