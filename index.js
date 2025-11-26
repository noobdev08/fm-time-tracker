const boxContainer = document.querySelector(".box-container");
const links = document.querySelectorAll(".links a");

let datas = [];

const previousLabels = {
    'daily': 'Yesterday',
    'weekly': 'Last Week',
    'monthly': 'Last Month'
};

async function getData() {
    try {
        let response = await fetch("data.json");
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        let dataRepo = await response.json();
        datas = dataRepo;

        generateHTML("weekly"); 

    } catch(error) {
        console.error("Error fetching data:", error);
        boxContainer.innerHTML = `<h1 style="color: white;">Error: Could not load data.</h1>`;
    }
}

function generateHTML(timeframe) {
    let totalHTML = "";
    const previousLabel = previousLabels[timeframe];

    datas.forEach((data) => {
        const titleSlug = data.title.toLowerCase().replace(/\s/g, '-'); 
        const currentData = data.timeframes[timeframe].current;
        const previousData = data.timeframes[timeframe].previous;

        totalHTML += `
            <div class="box-card ${titleSlug}"> 
                <div class="box">
                    <div class="box-header">
                        <h2 style="font-size: 1rem">${data.title}</h2>
                        <img src="./images/icon-ellipsis.svg" alt="options">
                    </div>
                    <p class="current-time">${currentData}hrs</p>
                    <p class="previous-time">${previousLabel} - ${previousData}hrs</p>
                </div>
            </div>
        `
    })

    boxContainer.innerHTML = totalHTML;
}

links.forEach(link => {
    const timeframe = link.innerText.toLowerCase();

    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        links.forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');

        generateHTML(timeframe);
    });
});

getData();