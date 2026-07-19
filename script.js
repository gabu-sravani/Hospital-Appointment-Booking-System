function nextStep(){

    document.getElementById("step1")
    .classList.remove("active");

    document.getElementById("step2")
    .classList.add("active");
}

function bookAppointment(){

    let name =
    document.getElementById("name").value;

    let phone =
    document.getElementById("phone").value;

    let doctor =
    document.querySelector(
      'input[name="doctor"]:checked'
    ).value;

    let date =
    document.getElementById("date").value;

    let time =
    document.getElementById("time").value;

    document.getElementById("rname")
    .innerText = name;

    document.getElementById("rphone")
    .innerText = phone;

    document.getElementById("rdoctor")
    .innerText = doctor;

    document.getElementById("rdate")
    .innerText = date;

    document.getElementById("rtime")
    .innerText = time;

    document.getElementById("step2")
    .classList.remove("active");

    document.getElementById("step3")
    .classList.add("active");
}