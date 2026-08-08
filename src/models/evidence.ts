export interface EvidenceStep {

    stepNumber: number;

    description: string;

    expectedResult: string;

    actualResult: string;

    status: "PASS" | "FAIL" | "BLOCKED";

    screenshot: string;
}


export interface TestRun {

    testCaseName: string;

    startedAt: string;

    steps: EvidenceStep[];
}