


const bmi = document.getElementById('bmi');
const result = document.getElementById('result');
const info = document.getElementById('info');
const age = document.getElementById('age');
const gen= document.getElementById('gen');


function calculateBMI() {

    let weight = document.getElementById('weight').value;
    let height = document.getElementById('height').value;

    if (weight <= 0 || height <= 0) {
        alert("Please enter valid height and weight");
        return;
    }

    let newHeight = height / 100;


    let squaredHeight = newHeight * newHeight;

    let bmiout = weight / squaredHeight;



    let category = "";
    let newinfo = "";



    if (bmiout < 18.5) {
        category = 'Underweight';
        newinfo = "Underweight (<18.5): Build muscle and weight safely by eating frequent, calorie-dense meals and starting a consistent strength-training routine.";
    }

    else if (bmiout < 25) {
        category = 'Normal';
        newinfo = "Healthy Weight (18.5–24.9): Maintain your current baseline by eating balanced whole foods and getting 150 minutes of weekly physical activity."
    }
    else if (bmiout < 30) {
        category = 'Overweight';
        newinfo = "Overweight (25.0–29.9): Reduce health risks by aiming for a modest 5% weight loss through smaller portions and increased daily steps.";
    }
    else {
        category = 'Obese';
        newinfo = "Obese (30.0+): Protect your joints and heart by using low-impact exercises like swimming and consulting a healthcare professional for guidance.";
    }

    spinBMI(bmiout, category , newinfo)



}

function spinBMI(finalBMI, finalResult, finalInfo) {
    let ticks = 0;
    const maxTicks = 16;

    function tick() {

        let randomBMI = (Math.random() * 30 + 15).toFixed(1);

        const categories = [
            "Underweight",
            "Normal",
            "Overweight",
            "Obese"
        ];

        const infolist = [
            "Maintain your current baseline",
            "Reduce health risks by aiming for a modest",
            " Protect your joints and heart by using low-impact exercises",
            "Build muscle and weight safely by eating frequent"

        ];

        let randomResult =
            categories[Math.floor(Math.random() * categories.length)];


        let randomInfo =
            infolist[Math.floor(Math.random() * infolist.length)];


        bmi.textContent = randomBMI;
        result.textContent = randomResult;
        info.textContent = randomInfo;

        ticks++;

        const delay = 40 + ticks * 15;

        if (ticks < maxTicks) {
            setTimeout(tick, delay);
        } else {
            bmi.textContent = finalBMI.toFixed(1);
            result.textContent = finalResult;
            info.textContent = finalInfo;
        }
    }

    tick();
}

function allclear() {
    document.getElementById('height').value = "";
    document.getElementById('weight').value = "";
    document.getElementById('bmi').textContent = "";
    document.getElementById('result').textContent = "";
    document.getElementById('info').textContent = "";
    document.getElementById('age').value = "";
    document.getElementById('gen').value = "";

}


