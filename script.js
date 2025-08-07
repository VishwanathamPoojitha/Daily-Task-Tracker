document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll("button");

    buttons.forEach(button => {
        button.addEventListener("click", (e) => {
            e.preventDefault();

            const container = button.closest(".container-1") || button.closest(".container-2");
            if (!container) return;

            
            const inputs = container.querySelectorAll("input[type='text']");
            if (inputs.length !== 6) {
                alert("Error: Expected 6 inputs but found " + inputs.length);
                return;
            }

            const completedInputs = Array.from(inputs).slice(0, 3);
            const followupInputs = Array.from(inputs).slice(3, 6);

            const completedValues = completedInputs.map(i => i.value.trim()).filter(v => v);
            const followupValues = followupInputs.map(i => i.value.trim()).filter(v => v);

            
            if (completedValues.length === 0 && followupValues.length === 0) {
                alert("⚠️ Please enter something before submitting.");
                return;
            }

            
            const completedHeading = container.querySelectorAll("h2")[0]?.textContent || "Completed Work";
            const followupHeading = container.querySelectorAll("h2")[1]?.textContent || "Follow-up Content";

           
            const message =
                `${completedHeading}:\n` +
                (completedValues.length ? completedValues.map(v => `- ${v}`).join("\n") : "- (No input)") +
                `\n\n` +
                `${followupHeading}:\n` +
                (followupValues.length ? followupValues.map(v => `- ${v}`).join("\n") : "- (No input)");

            alert(message);

            
            inputs.forEach(input => input.value = "");
        });
    });
});
