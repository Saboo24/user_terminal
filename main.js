document.addEventListener("DOMContentLoaded", function(){

    const form = document.getElementById("terminalForm");

    form.addEventListener("submit", function(e){
        e.preventDefault();

        const fullname = document.getElementById("fullname").value;
        const username = document.getElementById("username").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const ayman = document.getElementById("aymanWords").value;
        const genderInput = document.querySelector('input[name="gender"]:checked');
        const gender = genderInput ? genderInput.value : "Not specified";
        const file = document.getElementById("photo").files[0];
        document.getElementById("formPage").style.display = "none";
        document.getElementById("profilePage").style.display = "block";
        document.getElementById("terminalTitle").innerHTML =
            username + "@elite-system:~$ cat profile.txt";
        document.getElementById("showFullname").textContent = fullname;
        document.getElementById("showUsername").textContent = username;
        document.getElementById("showEmail").textContent = email;
        document.getElementById("showPhone").textContent = phone;
        document.getElementById("showGender").textContent = gender;
        document.getElementById("showAyman").textContent = ayman;
        if(file){
            const reader = new FileReader();
            reader.onload = function(){
                const img = document.getElementById("showPhoto");
                img.src = reader.result;
                img.style.display = "block";
            };
            reader.readAsDataURL(file);
        }

    });

});

function goBack(){
    document.getElementById("profilePage").style.display = "none";
    document.getElementById("formPage").style.display = "block";

    document.getElementById("terminalTitle").innerHTML =
        "root@elite-system:~$";
}
