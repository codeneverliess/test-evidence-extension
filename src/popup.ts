import {
    EvidenceStep,
    TestRun
} from "./models/evidence";

const newTestRunButton = document.getElementById(
    "newTestRun"
) as HTMLButtonElement;

const captureButton = document.getElementById(
    "captureStep"
) as HTMLButtonElement;

const testCaseInput = document.getElementById(
    "testCaseName"
) as HTMLInputElement;

const descriptionInput = document.getElementById(
    "stepDescription"
) as HTMLTextAreaElement;

const statusMessage = document.getElementById(
    "status"
) as HTMLParagraphElement;

const evidenceContainer = document.getElementById(
    "evidenceContainer"
) as HTMLDivElement;

let testRun: TestRun = {
    testCaseName: "",
    startedAt: new Date().toISOString(),
    steps: []
};

loadTestRun();


captureButton.addEventListener("click", async () => {

    const testCaseName =
        testCaseInput.value.trim();

    const description =
        descriptionInput.value.trim();

    if (!testCaseName) {
        statusMessage.textContent =
            "Please enter a test case name.";

        return;
    }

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

        testRun.testCaseName =
            testCaseName;

        const step: EvidenceStep = {
            stepNumber: testRun.steps.length + 1,
            description,
            screenshot
        };

        testRun.steps.push(step);

        await saveTestRun();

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


async function saveTestRun(): Promise<void> {

    await chrome.storage.local.set({
        testRun
    });

    console.log(
        "Test run saved:",
        testRun
    );
}


async function loadTestRun(): Promise<void> {

    const result =
        await chrome.storage.local.get("testRun");

    if (result.testRun) {

        testRun =
            result.testRun as TestRun;

        testCaseInput.value =
            testRun.testCaseName;

        evidenceContainer.innerHTML = "";

        for (const step of testRun.steps) {
            displayStep(step);
        }

        statusMessage.textContent =
            `${testRun.steps.length} step(s) restored.`;

    } else {

        testRun = {
            testCaseName: "",
            startedAt: new Date().toISOString(),
            steps: []
        };
    }
}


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
        >

        <hr>
    `;

    evidenceContainer.appendChild(
        stepContainer
    );
}

newTestRunButton.addEventListener(
    "click",
    async () => {

        const hasExistingSteps =
            testRun.steps.length > 0;

        if (hasExistingSteps) {

            const confirmed =
                confirm(
                    "Are you sure you want to start a new test run? " +
                    "Current evidence will be deleted."
                );

            if (!confirmed) {
                return;
            }
        }

        testRun = {
            testCaseName: "",
            startedAt: new Date().toISOString(),
            steps: []
        };

        await chrome.storage.local.remove(
            "testRun"
        );

        testCaseInput.value = "";
        descriptionInput.value = "";

        evidenceContainer.innerHTML = "";

        statusMessage.textContent =
            "New test run started.";
    }
);