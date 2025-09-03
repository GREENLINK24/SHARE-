// 사용자의 선택을 기록할 객체
let userSelections = {};

// 질문을 진행하는 함수
function showQuestion() {
    // 첫 번째 질문을 표시
    const questionContainer = document.getElementById('question-container');
    questionContainer.style.display = 'block';
    const recommendedContainer = document.getElementById('recommended-machines');
    recommendedContainer.style.display = 'none';

    // 첫 번째 질문 표시
    document.getElementById('question1').style.display = 'block';
}

// 사용자가 질문에 답을 클릭했을 때 호출되는 함수
function nextQuestion(selection) {
    // 현재 질문을 찾아서 선택된 값을 기록
    const currentQuestion = document.querySelector('.question-container[style*="display: block"]');
    if (!currentQuestion) return;

    const questionType = currentQuestion.getAttribute('data-question');
    userSelections[questionType] = selection;

    // 현재 질문 숨기기
    currentQuestion.style.display = 'none';

    // 다음 질문을 표시
    const nextQuestionIndex = parseInt(currentQuestion.id.replace('question', '')) + 1;
    const nextQuestion = document.getElementById('question' + nextQuestionIndex);

    if (nextQuestion) {
        nextQuestion.style.display = 'block';
    } else {
        // 모든 질문이 끝났으면 추천 결과 표시
        showRecommendations();
    }
}

// 농기계 추천 로직 (알고리즘)
function showRecommendations() {
    const recommendedContainer = document.getElementById('recommended-machines');
    const questionContainer = document.getElementById('question-container');
    const machineList = document.getElementById('machine-list');

    recommendedContainer.style.display = 'block';
    questionContainer.style.display = 'none';
    machineList.innerHTML = ""; // 기존 목록 초기화

    // 매칭알고리즘

    // 1. 농기계 데이터 정의
    // 각 농기계의 특성을 객체 형태로 정의
    const machines = [
        {
            name: "소형 관리기",
            experience: ["beginner"],
            environment: ["small-farm", "greenhouse"],
            region: ["all"],
            cropType: ["vegetable"],
            description: "작은 텃밭이나 하우스에 적합한 다용도 관리기입니다."
        },
        {
            name: "중형 트랙터",
            experience: ["intermediate"],
            environment: ["medium-farm"],
            region: ["gyeonggi", "chungcheong_south", "chungcheong_north", "jeolla_north", "jeolla_south", "gyeongsang_north", "gyeongsang_south", "gangwon"],
            cropType: ["cereal", "vegetable"],
            description: "논밭 작업에 최적화된 표준형 트랙터입니다."
        },
        {
            name: "대형 트랙터",
            experience: ["advanced"],
            environment: ["large-farm"],
            region: ["chungcheong_south", "jeolla_south", "gyeongsang_north", "gangwon"],
            cropType: ["cereal", "fruit"],
            description: "광활한 대규모 농지에 효율적인 작업 속도를 자랑합니다."
        },
        {
            name: "자주식 콤바인",
            experience: ["advanced"],
            environment: ["medium-farm", "large-farm"],
            region: ["jeolla_north", "gyeongsang_north", "gyeongsang_south", "chungcheong_south"],
            cropType: ["cereal"],
            description: "곡물 수확에 특화된 고성능 콤바인으로, 수확량을 극대화합니다."
        },
        {
            name: "스마트 방제기",
            experience: ["beginner", "intermediate", "advanced"],
            environment: ["all"],
            region: ["all"],
            cropType: ["all"],
            description: "정밀한 병해충 관리를 돕는 스마트 방제 시스템입니다."
        },
        {
            name: "드론 방제기",
            experience: ["beginner", "intermediate"],
            environment: ["all"],
            region: ["all"],
            cropType: ["cereal", "fruit"],
            description: "넓은 지역을 빠르고 정확하게 방제하는 농업용 드론입니다."
        }
    ];

    // 2. 점수 계산 함수
    function calculateScore(machine, userSelections) {
        let score = 0;

        // 경력 점수: 경험치가 일치하면 50점
        if (machine.experience.includes(userSelections.experience)) {
            score += 50;
        }

        // 재배 환경 점수: 환경이 일치하면 30점
        if (machine.environment.includes(userSelections.environment) || machine.environment.includes("all")) {
            score += 30;
        }

        // 지역 점수: 지역이 일치하면 20점
        if (machine.region.includes(userSelections.region) || machine.region.includes("all")) {
            score += 20;
        }

        // 작물 유형 점수: 작물 유형이 일치하면 40점
        if (machine.cropType.includes(userSelections.cropType) || machine.cropType.includes("all")) {
            score += 40;
        }

        // 점수 반환
        return score;
    }

    // 3. 각 농기계의 점수 계산 및 배열에 저장
    const scoredMachines = machines.map(machine => {
        return {
            ...machine,
            score: calculateScore(machine, userSelections)
        };
    });

    // 4. 점수가 높은 순서로 정렬
    scoredMachines.sort((a, b) => b.score - a.score);

    // 5. 추천 결과 출력
    const topRecommendations = scoredMachines.slice(0, 3); // 상위 3개만 선택

    if (topRecommendations.length > 0 && topRecommendations[0].score > 0) {
        topRecommendations.forEach(function(machine) {
            const machineItem = document.createElement('li');
            machineItem.innerHTML = `${machine.name} <br> <small>${machine.description}</small> <br> <small style="font-weight: bold; color: #5ECE54;">(매칭 점수: ${machine.score}점)</small>`;
            machineItem.addEventListener('click', function() {
                alert(`선택된 농기계: ${machine.name}`);
            });
            machineList.appendChild(machineItem);
        });
    } else {
        // 매칭되는 결과가 없을 경우
        const noResultItem = document.createElement('li');
        noResultItem.textContent = "죄송합니다. 현재 조건에 맞는 농기계가 없습니다.";
        machineList.appendChild(noResultItem);
    }
}