$("document").ready(function () {
	$("#drop_down_btn").click(function () {
		const classNames = $("#ph_drop_down").attr("class").split(" ");
		if (classNames.includes("h-fit")) {
			$("#ph_drop_down").removeClass("h-fit py-4");
			$("#ph_drop_down").addClass("h-0 overflow-hidden");
		} else if (classNames.includes("h-0")) {
			$("#ph_drop_down").removeClass("h-0 overflow-hidden");
			$("#ph_drop_down").addClass("h-fit py-4");
		}
	});

	let currYear = new Date().getFullYear();
	$("#rights_clhj").text(`\u00A9 ${currYear} Nikunj Jadav. All rights reserved.`)
	
});
