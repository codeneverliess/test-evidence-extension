import {
    Document,
    HeadingLevel,
    ImageRun,
    Packer,
    Paragraph,
    TextRun
} from "docx";

import type {
    TestRun
} from "../models/evidence";


export async function generateWordReport(
    testRun: TestRun
): Promise<Blob> {

    const paragraphs: Paragraph[] = [];

    // --------------------------------------------------
    // Report title
    // --------------------------------------------------

    paragraphs.push(
        new Paragraph({
            text: "TEST EVIDENCE REPORT",
            heading: HeadingLevel.TITLE
        })
    );


    // --------------------------------------------------
    // Test information
    // --------------------------------------------------

    paragraphs.push(
        new Paragraph({
            children: [
                new TextRun({
                    text: "Test Case: ",
                    bold: true
                }),

                new TextRun({
                    text: testRun.testCaseName
                })
            ]
        })
    );


    paragraphs.push(
        new Paragraph({
            children: [
                new TextRun({
                    text: "Execution Date: ",
                    bold: true
                }),

                new TextRun({
                    text: new Date(
                        testRun.startedAt
                    ).toLocaleString()
                })
            ]
        })
    );


    paragraphs.push(
        new Paragraph("")
    );


    // --------------------------------------------------
    // Steps
    // --------------------------------------------------

    for (
        let index = 0;
        index < testRun.steps.length;
        index++
    ) {

        const step =
            testRun.steps[index];


        // Page break before every step except Step 1

        if (index > 0) {

            paragraphs.push(
                new Paragraph({
                    pageBreakBefore: true,
                    text: ""
                })
            );
        }


        // Step heading

        paragraphs.push(
            new Paragraph({
                text: `STEP ${step.stepNumber}`,
                heading: HeadingLevel.HEADING_1
            })
        );


        // Description label

        paragraphs.push(
            new Paragraph({
                children: [
                    new TextRun({
                        text: "Action: ",
                        bold: true
                    }),

                    new TextRun({
                        text: step.description
                    })
                ]
            })
        );

        paragraphs.push(
    new Paragraph({
        children: [
            new TextRun({
                text: "Expected Result: ",
                bold: true
            }),

            new TextRun({
                text: step.expectedResult
            })
        ]
    })
);


paragraphs.push(
    new Paragraph({
        children: [
            new TextRun({
                text: "Actual Result: ",
                bold: true
            }),

            new TextRun({
                text: step.actualResult
            })
        ]
    })
);


paragraphs.push(
    new Paragraph({
        children: [
            new TextRun({
                text: "Status: ",
                bold: true
            }),

            new TextRun({
                text: step.status
            })
        ]
    })
);


        paragraphs.push(
            new Paragraph("")
        );


        // Screenshot label

        paragraphs.push(
            new Paragraph({
                children: [
                    new TextRun({
                        text: "Evidence:",
                        bold: true
                    })
                ]
            })
        );


        // Screenshot

        const imageData =
            dataUrlToUint8Array(
                step.screenshot
            );


        paragraphs.push(
            new Paragraph({
                children: [
                    new ImageRun({
                        data: imageData,

                        transformation: {
                            width: 600,
                            height: 400
                        },

                        type: "png"
                    })
                ]
            })
        );
    }


    // --------------------------------------------------
    // Create document
    // --------------------------------------------------

    const document =
        new Document({
            sections: [
                {
                    children: paragraphs
                }
            ]
        });


    return Packer.toBlob(
        document
    );
}


// --------------------------------------------------
// Convert screenshot Data URL → Uint8Array
// --------------------------------------------------

function dataUrlToUint8Array(
    dataUrl: string
): Uint8Array {

    const commaIndex =
        dataUrl.indexOf(",");


    if (commaIndex === -1) {

        throw new Error(
            "Invalid screenshot data URL"
        );
    }


    const base64 =
        dataUrl.substring(
            commaIndex + 1
        );


    const binaryString =
        atob(base64);


    const bytes =
        new Uint8Array(
            binaryString.length
        );


    for (
        let index = 0;
        index < binaryString.length;
        index++
    ) {

        bytes[index] =
            binaryString.charCodeAt(
                index
            );
    }


    return bytes;
}