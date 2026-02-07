// প্রশ্নের তালিকা
const questions = [
    {
        q: "রাস্তায় হাঁটার সময় সুন্দরী মেয়ে তাকাল। সিজান কী করবে?",
        options: ["স্মাইল দিবে", "নিচে তাকিয়ে দ্রুত হাঁটবে"],
        answer: 1 // 0 হলো প্রথম অপশন, 1 হলো দ্বিতীয় অপশন
    },
    {
        q: "ফেসবুকে 'Angelina Nila' ফ্রেন্ড রিকোয়েস্ট দিয়েছে।",
        options: ["Accept করবে", "Delete/Block করবে"],
        answer: 1
    },
    {
        q: "বাসায় বিয়ের কথা বলছে। সিজানের রিয়েকশন?",
        options: ["আচ্ছা দেখি...", "আমি সন্ন্যাসী হবো!"],
        answer: 1
    },
    {
        q: "বান্ধবী বলল, 'নোটস গুলো দিবি?'",
        options: ["না, আমার পড়া হয়নি", "অবশ্যই! এই নাও"],
        answer: 0
    },
    {
        q: "ভ্যালেন্টাইনস ডে-তে সিজানের প্ল্যান কী?",
        options: ["ঘুম + বিরিয়ানি", " পার্কে ঘোরাঘুরি"],
        answer: 0
    },
    {
        q: "কেউ বলল, 'তোর তো বয়স হচ্ছে, বিয়ে করবি না?'",
        options: ["চুপ থাকবে", "বলবে 'আমার জীবন, আমার রুলস'"],
        answer: 1
    },
    {
        q: "বিয়ে বাড়িতে গিয়ে সিজানের কাজ কী?",
        options: ["খাওয়াদাওয়া করা", "মেয়েদের দিকে তাকানো"],
        answer: 0
    },
    {
        q: "বৃষ্টির দিনে সিজানের মুড কেমন?",
        options: ["খিচুড়ি খাবো", "রোমান্টিক গান শুনব"],
        answer: 0
    },
    {
        q: "বন্ধুরা সব কাপল ছবি দিচ্ছে। সিজান কী করবে?",
        options: ["Sad React দিবে", "নিজের ছবি দিবে 'Single King' লিখে"],
        answer: 1
    },
    {
        q: "শেষ প্রশ্ন: তুমি কি আজীবন 'চির কুমার' থাকতে চাও?",
        options: ["না, প্রেম করব", "হ্যাঁ, সিজান ভাই জিন্দাবাদ!"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;

function showQuestion() {
    // সব প্রশ্ন শেষ হলে রেজাল্ট দেখাবে
    if (currentQuestion >= questions.length) {
        showResult(true);
        return;
    }

    const q = questions[currentQuestion];
    document.getElementById("question").innerText = q.q;
    document.getElementById("btn0").innerText = q.options[0];
    document.getElementById("btn1").innerText = q.options[1];
}

function checkAnswer(selectedOption) {
    const correctOption = questions[currentQuestion].answer;

    if (selectedOption === correctOption) {
        score++;
        document.getElementById("score").innerText = score;
        currentQuestion++;
        showQuestion();
    } else {
        // ভুল উত্তর দিলে গেম ওভার
        showResult(false);
    }
}

function showResult(isWin) {
    document.getElementById("game-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");
    document.getElementById("final-score").innerText = score;

    const title = document.getElementById("result-title");
    const text = document.getElementById("result-text");

    if (isWin) {
        title.innerText = "অভিনন্দন! 🎉";
        text.innerText = "সিজান তুমি লিজেন্ড! সত্যিকারের চির কুমার। কোনো মেয়ে তোমাকে ফাঁদে ফেলতে পারেনি!";
        title.style.color = "#2ed573";
    } else {
        title.innerText = "গেম ওভার! 💔";
        text.innerText = "হায় হায়! সিজান মেয়েদের ফাঁদে পড়ে গেল! চির কুমার সংঘ থেকে বহিষ্কার!";
        title.style.color = "#ff4757";
    }
}

// গেম শুরু
showQuestion();