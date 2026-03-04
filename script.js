let form = document.getElementById("roblox")

let all_generated_name = document.getElementById("generated_name")

let name_generated = document.getElementById("your_name")

function generate_name(name) {
    const inputs = document.getElementById("inputs").childNodes
    
    for (let i = 0; i < inputs.length; i++) {
        let input = inputs[i]
        input = inputs[i]

        if (input.tagName == "INPUT" && input.getAttribute("type") != "submit") {
            input.value = ""
        }
    }

    let paste = {
        "xxx_": "_xxx",
        "Xxx": "xxX",
        "RIP_": "",
        "afvkljandkvjfakl": "",
    }

    let name_changes = {
        "CAPS": function() {
            name = name.toUpperCase()
        },

        "remove_vowels": function() {
            name = name.replace(/[aeiouAEIOU]/g, "")
        }
    }

    let cool_change_i = Math.floor(Math.random() * Object.keys(name_changes).length)
    let cool_change = name_changes[Object.keys(name_changes)[cool_change_i]]
    console.log(cool_change)
    cool_change()

    cool_change_i = Math.floor(Math.random() * Object.keys(name_changes).length)
    cool_change = name_changes[Object.keys(name_changes)[cool_change_i]]
    console.log(cool_change)
    cool_change()

    let cool_things = Object.keys(paste);
    let cool_i = Math.floor(Math.random() * cool_things.length);

    let cool_before = cool_things[cool_i];
    let cool_after = paste[cool_before];


    console.log(cool_before, cool_after)

    let new_cool_name = cool_before + name + cool_after

    all_generated_name.style.display = "block"

    name_generated.textContent = new_cool_name
}

form.addEventListener("submit", function(event) {
    event.preventDefault()
    generate_name(document.getElementById("username").value)
});