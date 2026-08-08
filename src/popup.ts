import { EvidenceStep } from "./models/evidence";

const captureButton = document.getElementById(
    "captureStep"
) as HTMLButtonElement;

const descriptionInput = document.getElementById(
    "stepDescription"
) as HTMLTextAreaElement;

const statusMessage = document.getElementById(
    "status"
) as HTMLParagraphElement;

const evidenceContainer = document.getElementById(
    "evidenceContainer"
) as HTMLDivElement;

const evidenceSteps: EvidenceStep[] = [];

captureButton.addEventListener("click", async () => {

    const description = descriptionInput.value.trim();

    if (!description) {
        statusMessage.textContent =
            "Please enter a step description.";

        return;
    }

    try {

        statusMessage.textContent =
            "Capturing screenshot...";

        const tabs = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        const tab = tabs[0];

        if (!tab?.windowId) {
            statusMessage.textContent =
                "Could not find active tab.";

            return;
        }

        const screenshot =
            await chrome.tabs.captureVisibleTab(
                tab.windowId,
                {
                    format: "png"
                }
            );

        const step: EvidenceStep = {
            stepNumber: evidenceSteps.length + 1,
            description,
            screenshot
        };

        evidenceSteps.push(step);

        displayStep(step);

        descriptionInput.value = "";

        statusMessage.textContent =
            `Step ${step.stepNumber} captured successfully.`;

    } catch (error) {

        console.error(
            "Screenshot error:",
            error
        );

        statusMessage.textContent =
            `Screenshot failed: ${error}`;
    }
});

function displayStep(step: EvidenceStep): void {

    const stepContainer =
        document.createElement("div");

    stepContainer.innerHTML = `
        <h3>Step ${step.stepNumber}</h3>

        <p>
            ${step.description}
        </p>

        <img
            src="${step.screenshot}"
            alt="Step ${step.stepNumber} screenshot"
            style="max-width: 100%;"
        >

        <hr>
    `;

    evidenceContainer.appendChild(
        stepContainer
    );
}