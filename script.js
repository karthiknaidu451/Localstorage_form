 let username = document.getElementById("username");
        let password = document.getElementById("password");
        let greeting = document.getElementById("greeting");
        let button1 = document.getElementById("button1");
        let button2 = document.getElementById("button2");

        //save data
        button1.addEventListener("click", () => {
            let usernames = username.value.trim();
            let passwords = password.value.trim();

            //for empty filed conditon;

            if (usernames === "" || passwords === "") {
                greeting.textContent = "Hello User Please fill fileds !";
                greeting.style.color = "red";
                return;
            };

            //add to local storage

            localStorage.setItem("usernames", usernames);
            localStorage.setItem("passwords", passwords);

            console.log(localStorage)
            greeting.style.color = "green";
            greeting.textContent = "Data saved to localStorage ";

            // Clear inputs after submit
            username.value = "";
            password.value = "";
        });

        // Clear Data
        button2.addEventListener("click", () => {
            localStorage.clear();
            greeting.style.color = "red";
            greeting.textContent = "Data is Cleared in Local storage ";
        });



