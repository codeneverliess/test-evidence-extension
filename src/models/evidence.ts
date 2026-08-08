export interface EvidenceStep {
    stepNumber: number;
    description: String;
    screenshot: String;
}

export interface TestRun {
    testCaseName: string;
    startedAt: string;
    steps: EvidenceStep[];
}