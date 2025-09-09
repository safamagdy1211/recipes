let recipesSection = document.querySelector(".recipes")

function getData(url) {
    recipesSection.innerHTML = "";

    let r = new XMLHttpRequest();
    r.open("GET", url, true);
    r.onload = () => {

        if (r.readyState == 4 && r.status == 200) {
            let data = JSON.parse(r.responseText)
            console.log(data)
            let allrecipes = data.recipes;

            allrecipes.map((ele) => {

                recipesSection.innerHTML += `
                <div class="recipe">
                <img src="${ele.image}">
                <h2>${ele.name}</h2>
                <h3>Ingredients:</h3>
                <ul>${ele.ingredients.map(i =>`<li>${i}</li>`).join("")}</ul>
                <h3>Instructions:</h3>
                <ol>${ele.instructions.map(i =>`<li>${i}</li>`).join("")}</ol>
                <h3>Minutes: ${Number(ele.prepTimeMinutes)+Number(ele.cookTimeMinutes)}</h3>
                </div>
                `
            })
        }
    }
    r.send()
}
getData("https://dummyjson.com/recipes");

let tagslink ="https://dummyjson.com/recipes/tags";
let tagsSection = document.querySelector(".tags");

function getTags() {
    let t = new XMLHttpRequest();
    t.open("GET", tagslink, true);

    t.onload = () => {

        if (t.readyState == 4 && t.status == 200) {
            let tags = JSON.parse(t.responseText)
            tags.map(tag => {
                tagsSection.innerHTML += `
                <span class="tag" onclick="getData(\`https://dummyjson.com/recipes/tag/${tag}\`)">${tag}</span>`
            })
        }
    }
    t.send();

}
getTags();

let searchInput = document.querySelector("form input");
searchInput.addEventListener("input", () => {
    let newlink = `https://dummyjson.com/recipes/search?q=${searchInput.value}`
    getData(newlink);
})