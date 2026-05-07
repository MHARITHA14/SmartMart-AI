console.log("SmartMart AI Loaded Successfully");

/* =========================
   Product Recommendation Data
========================= */

const productData = {

    milk: [
        {
            name: "🍞 Bread",
            confidence: "80%"
        },
        {
            name: "🧈 Butter",
            confidence: "65%"
        },
        {
            name: "🥚 Eggs",
            confidence: "55%"
        }
    ],

    bread: [
        {
            name: "🧈 Butter",
            confidence: "75%"
        },
        {
            name: "🍓 Jam",
            confidence: "60%"
        },
        {
            name: "🥛 Milk",
            confidence: "50%"
        }
    ],

    butter: [
        {
            name: "🍞 Bread",
            confidence: "70%"
        },
        {
            name: "🥚 Eggs",
            confidence: "50%"
        }
    ],

    eggs: [
        {
            name: "🥛 Milk",
            confidence: "60%"
        },
        {
            name: "🍞 Bread",
            confidence: "45%"
        }
    ],

    coffee: [
        {
            name: "🍬 Sugar",
            confidence: "85%"
        },
        {
            name: "🍪 Biscuits",
            confidence: "70%"
        }
    ],

    chocolate: [
        {
            name: "🍨 Ice Cream",
            confidence: "78%"
        },
        {
            name: "🥛 Milk",
            confidence: "64%"
        }
    ],

    noodles: [
        {
            name: "🥫 Sauce",
            confidence: "82%"
        },
        {
            name: "🥤 Soft Drinks",
            confidence: "67%"
        }
    ],

    chips: [
        {
            name: "🥤 Soft Drinks",
            confidence: "90%"
        },
        {
            name: "🍔 Burger",
            confidence: "72%"
        }
    ]
};

/* =========================
   Product Recommendations
========================= */

const recommendationBox =
document.getElementById("recommendation-result");

function showRecommendations(product){

    recommendationBox.innerHTML = "";

    const items = productData[product];

    items.forEach(item => {

        recommendationBox.innerHTML += `

        <div class="combo-card">

            <h3>${item.name}</h3>

            <p>
                Customers also buy this product with
                <strong>${item.confidence}</strong>
                confidence.
            </p>

        </div>

        `;

    });

}

/* =========================
   Weather-Based AI Analysis
========================= */

function showWeatherData(season){

    const weatherResult =
    document.getElementById("weather-result");

    let content = "";

    if(season === "summer"){

        content = `

        <h2>☀️ Summer Season Analysis</h2>

        <p>
            During summer season, customers highly prefer
            cooling beverages, frozen desserts and refreshing foods.
            SmartMart AI predicts a major increase in seasonal sales.
        </p>

        <div class="season-info">

            <div class="info-card">

                <h3>📅 Season Duration</h3>

                <p>March → June</p>

            </div>

            <div class="info-card">

                <h3>📈 Expected Sales</h3>

                <p>+35% Increase</p>

            </div>

            <div class="info-card">

                <h3>🛒 Recommended Products</h3>

                <ul class="food-list">

                    <li>🥤 Cold Drinks</li>
                    <li>🍨 Ice Cream</li>
                    <li>🍉 Watermelon</li>
                    <li>🧃 Fruit Juices</li>

                </ul>

            </div>

        </div>

        `;
    }

    else if(season === "rainy"){

        content = `

        <h2>🌧 Rainy Season Analysis</h2>

        <p>
            Rainy season increases demand for hot snacks,
            instant foods and protective products.
            AI predicts higher customer purchases during rainfall.
        </p>

        <div class="season-info">

            <div class="info-card">

                <h3>📅 Season Duration</h3>

                <p>July → October</p>

            </div>

            <div class="info-card">

                <h3>📈 Expected Sales</h3>

                <p>+42% Increase</p>

            </div>

            <div class="info-card">

                <h3>🛒 Recommended Products</h3>

                <ul class="food-list">

                    <li>☕ Tea</li>
                    <li>🍜 Instant Noodles</li>
                    <li>🍟 Snacks</li>
                    <li>☂ Umbrellas</li>

                </ul>

            </div>

        </div>

        `;
    }

    else if(season === "winter"){

        content = `

        <h2>❄️ Winter Season Analysis</h2>

        <p>
            Winter season boosts demand for hot beverages,
            bakery foods and comfort meals.
            SmartMart AI predicts increased seasonal customer spending.
        </p>

        <div class="season-info">

            <div class="info-card">

                <h3>📅 Season Duration</h3>

                <p>November → February</p>

            </div>

            <div class="info-card">

                <h3>📈 Expected Sales</h3>

                <p>+28% Increase</p>

            </div>

            <div class="info-card">

                <h3>🛒 Recommended Products</h3>

                <ul class="food-list">

                    <li>☕ Coffee</li>
                    <li>🍞 Bakery Products</li>
                    <li>🍲 Soups</li>
                    <li>🍫 Hot Chocolate</li>

                </ul>

            </div>

        </div>

        `;
    }

    else if(season === "storm"){

        content = `

        <h2>⛈ Storm Alert Analysis</h2>

        <p>
            During storms and emergency situations,
            customers purchase essential survival products
            and packaged food items in large quantities.
        </p>

        <div class="season-info">

            <div class="info-card">

                <h3>📅 Alert Period</h3>

                <p>Emergency / Sudden Demand</p>

            </div>

            <div class="info-card">

                <h3>📈 Expected Sales</h3>

                <p>+50% Increase</p>

            </div>

            <div class="info-card">

                <h3>🛒 Recommended Products</h3>

                <ul class="food-list">

                    <li>🔋 Batteries</li>
                    <li>🥫 Packaged Foods</li>
                    <li>🚰 Water Bottles</li>
                    <li>🕯 Emergency Kits</li>

                </ul>

            </div>

        </div>

        `;
    }

    weatherResult.innerHTML = content;
}

