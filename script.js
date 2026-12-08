/* ========================================
   BHI 503 Final Project
   My Visit Preparation Tool
   John Ronnie N. Hernandez
   ======================================== */


/* 1. Get HTML Elements */

let visitStage = document.getElementById("visitStage");
let selectionStatus = document.getElementById("selectionStatus");
let showTips = document.getElementById("showTips");
let result = document.getElementById("result");
let tipsList = document.getElementById("tipsList");

let tip1 = document.getElementById("tip1");
let tip2 = document.getElementById("tip2");
let tip3 = document.getElementById("tip3");
let tip4 = document.getElementById("tip4");


/* 2. Respond to Appointment Stage Selection */

visitStage.addEventListener("change", function() {

    let selectedStage = visitStage.value;

    if (selectedStage === "before") {

        selectionStatus.textContent =
            "You selected: Before the Appointment.";

    } else if (selectedStage === "during") {

        selectionStatus.textContent =
            "You selected: During the Appointment.";

    } else if (selectedStage === "after") {

        selectionStatus.textContent =
            "You selected: After the Appointment.";

    } else {

        selectionStatus.textContent =
            "Please select a stage of your doctor's visit.";

    }

    result.textContent =
        "Click Show Tips to see helpful information.";

    tipsList.hidden = true;

});


/* 3. Display Appointment Tips */

showTips.addEventListener("click", function() {

    let selectedStage = visitStage.value;

    if (selectedStage === "before") {

        result.textContent =
            "Here are some tips to prepare for your appointment:";

        tip1.textContent =
            "Write down your main symptoms and health concerns.";

        tip2.textContent =
            "Prepare a list of your medications and relevant medical information.";

        tip3.textContent =
            "List the questions you would like to ask your healthcare provider.";

        tip4.textContent =
            "Bring relevant medical records or previous test results.";

        tipsList.hidden = false;

    } else if (selectedStage === "during") {

        result.textContent =
            "Here are some tips for communicating during your appointment:";

        tip1.textContent =
            "Start by discussing your most important concern.";

        tip2.textContent =
            "Describe your symptoms and how they affect your daily activities.";

        tip3.textContent =
            "Ask questions when medical information is difficult to understand.";

        tip4.textContent =
            "Confirm that you understand the instructions and next steps.";

        tipsList.hidden = false;

    } else if (selectedStage === "after") {

        result.textContent =
            "Here are some tips to follow after your appointment:";

        tip1.textContent =
            "Review the instructions provided by your healthcare provider.";

        tip2.textContent =
            "Follow the agreed treatment plan and clarify any unclear instructions.";

        tip3.textContent =
            "Keep track of recommended tests and follow-up appointments.";

        tip4.textContent =
            "Contact your healthcare provider if you have additional concerns.";

        tipsList.hidden = false;

    } else {

        result.textContent =
            "Please select an appointment stage first.";

        tipsList.hidden = true;

    }

});


/* 4. Appointment Preparation Checklist */

let checkboxes = document.querySelectorAll(".prep-check");

let checklistProgress =
    document.getElementById("checklistProgress");

let progressText =
    document.getElementById("progressText");


/* Function to Calculate Preparation Progress */

function updateProgress() {

    let completed = 0;

    checkboxes.forEach(function(checkbox) {

        if (checkbox.checked) {

            completed++;

        }

    });

    let total = checkboxes.length;

    let percentage = Math.round((completed / total) * 100);

    checklistProgress.max = total;

    checklistProgress.value = completed;

    progressText.textContent =
        completed + " of " + total +
        " items completed (" + percentage + "%).";

}


/* Update Progress When a Checkbox Changes */

checkboxes.forEach(function(checkbox) {

    checkbox.addEventListener("change", updateProgress);

});


/* 5. Get Patient Questionnaire Elements */

let mainConcern =
    document.getElementById("mainConcern");

let symptomOnset =
    document.getElementById("symptomOnset");

let additionalConcerns =
    document.getElementById("additionalConcerns");

let dailyImpact =
    document.getElementById("dailyImpact");

let visitPriority =
    document.getElementById("visitPriority");

let doctorQuestions =
    document.getElementById("doctorQuestions");

let formMessage =
    document.getElementById("formMessage");

let generateSummary =
    document.getElementById("generateSummary");

let resetForm =
    document.getElementById("resetForm");

let patientSummary =
    document.getElementById("patient-summary");

let printSummary =
    document.getElementById("printSummary");


/* Group Questionnaire Fields */

let questionnaireFields = [

    mainConcern,
    symptomOnset,
    additionalConcerns,
    dailyImpact,
    visitPriority,
    doctorQuestions

];


/* Connect Validation Message to Main Concern */

mainConcern.setAttribute("aria-describedby", "formMessage");


/* 6. Handle Empty Optional Fields */

function getResponse(field) {

    let response = field.value.trim();

    if (response === "") {

        return "Not provided.";

    } else {

        return response;

    }

}


/* 7. Generate Patient Visit Summary */

generateSummary.addEventListener("click", function() {

    /* Validate Required Field */

    if (mainConcern.value.trim() === "") {

        formMessage.textContent =
            "Please enter your main concern before generating a summary.";

        mainConcern.setAttribute("aria-invalid", "true");

        patientSummary.hidden = true;

        mainConcern.focus();

        return;

    }


    /* Clear Validation Message */

    formMessage.textContent = "";

    mainConcern.removeAttribute("aria-invalid");


    /* Display Patient Responses */

    document.getElementById("summaryConcern").textContent =
        getResponse(mainConcern);

    document.getElementById("summaryOnset").textContent =
        getResponse(symptomOnset);

    document.getElementById("summaryAdditional").textContent =
        getResponse(additionalConcerns);

    document.getElementById("summaryImpact").textContent =
        getResponse(dailyImpact);

    document.getElementById("summaryPriority").textContent =
        getResponse(visitPriority);

    document.getElementById("summaryQuestions").textContent =
        getResponse(doctorQuestions);

    document.getElementById("summaryChecklist").textContent =
        progressText.textContent;


    /* Show the Completed Summary */

    patientSummary.hidden = false;


    /* Move Keyboard Focus to the Summary */

    let summaryHeading = patientSummary.querySelector("h2");

    summaryHeading.setAttribute("tabindex", "-1");

    summaryHeading.focus({ preventScroll: true });

    patientSummary.scrollIntoView();

});


/* 8. Prevent an Outdated Summary */

function invalidateSummary() {

    if (!patientSummary.hidden) {

        patientSummary.hidden = true;

        formMessage.textContent =
            "Your responses have changed. Please generate your summary again.";

    }

}


/* Detect Changes to Questionnaire Responses */

questionnaireFields.forEach(function(field) {

    field.addEventListener("input", function() {

        if (mainConcern.value.trim() !== "") {

            mainConcern.removeAttribute("aria-invalid");

            if (patientSummary.hidden) {

                formMessage.textContent = "";

            }

        }

        invalidateSummary();

    });

});


/* Detect Changes to Checklist Responses */

checkboxes.forEach(function(checkbox) {

    checkbox.addEventListener("change", invalidateSummary);

});


/* 9. Reset the Entire Tool */

resetForm.addEventListener("click", function() {

    let confirmed = window.confirm(
        "Are you sure you want to clear all your responses?"
    );

    if (!confirmed) {

        return;

    }


    /* Clear Questionnaire Fields */

    questionnaireFields.forEach(function(field) {

        field.value = "";

    });


    /* Clear Appointment Checklist */

    checkboxes.forEach(function(checkbox) {

        checkbox.checked = false;

    });

    updateProgress();


    /* Reset Appointment Tips */

    visitStage.value = "";

    selectionStatus.textContent =
        "No stage selected yet.";

    result.textContent =
        "Your tips will appear here.";

    tipsList.hidden = true;

    tip1.textContent = "";
    tip2.textContent = "";
    tip3.textContent = "";
    tip4.textContent = "";


    /* Clear Generated Summary */

    let summaryResponses =
        document.querySelectorAll("#summaryContent p");

    summaryResponses.forEach(function(response) {

        response.textContent = "";

    });

    patientSummary.hidden = true;


    /* Clear Validation Message */

    formMessage.textContent = "";

    mainConcern.removeAttribute("aria-invalid");

    mainConcern.focus();

});


/* 10. Print Patient Summary */

printSummary.addEventListener("click", function() {

    if (!patientSummary.hidden) {

        window.print();

    }

});


/* 11. Initialize Checklist Progress */

updateProgress();