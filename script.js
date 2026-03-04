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

    let name_changes = {
        "CAPS": function() {
            name = name.toUpperCase()
        },

        "remove_vowels": function() {
            name = name.replace(/[aeiouAEIOU]/g, "")
        },

        "xxx": function() {
            name = "xxx_" + name + "_xxx"
        },

        "Xxx": function() {
            name = "Xxx" + name + "xxX"
        },

        "RIP_": function() {
            name = "RIP_" + name
        },

        "gibberish": function() {
            name = "afvkljandkvjfakl" + name
        },

        "r34": function() {
            name = name + " r34 xxx nsfw"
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

    all_generated_name.style.display = "block"

    name_generated.textContent = name
}

form.addEventListener("submit", function(event) {
    event.preventDefault()
    generate_name(document.getElementById("username").value)
});