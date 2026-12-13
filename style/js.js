

// code for the search function, sourced from https://www.w3schools.com/howto/howto_js_filter_lists.asp 
//  then changed to try highlight the searched for section

function searchFunction() {
  // variables
  input = document.getElementById('myInput');
  filter = input.value.toUpperCase();
  ed_ex = document.getElementById("education-experience");
  ski_pro = document.getElementById("skills-projects");
  hob_con = document.getElementById('hobbies-contact');

  if (filter.includes("EDUCATION") || filter.includes("EXPERIENCE")) {
    ed_ex.style.color = "lightpurple";

  }

  if (filter.includes("SKILLS") || filter.includes("PROJECTS")) {
    ski_pro.style.color = "lightpurple";

  }

  if (filter.includes("HOBBIES") || filter.includes("CONTACT")) {
    hob_con.style.color = "lightpurple";

  }
}

// code for the emaul copying, sourced from https://www.w3schools.com/howto/howto_js_copy_clipboard.asp

function emailCopy() {
  // Get the text field
  var copyText = document.getElementById("myEmail");

  // Select the text field
  copyText.select();
  copyText.setSelectionRange(0, 99999); // For mobile devices

   // Copy the text inside the text field
  navigator.clipboard.writeText(copyText.value);

  // Alert the copied text
  alert("Copied the text: " + copyText.value);
}
