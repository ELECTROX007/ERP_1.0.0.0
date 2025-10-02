
'use client';

import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from "docx";
import { saveAs } from "file-saver";
import { SeatingPlan } from "@/ai/flows/generate-seating-plan";

export const generateSeatingPlanDocument = (plan: SeatingPlan, examName: string) => {
    const doc = new Document({
        sections: [{
            children: [
                new Paragraph({
                    children: [new TextRun({ text: "Seating Plan", bold: true, size: 32 })],
                    heading: HeadingLevel.TITLE,
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({
                    children: [new TextRun({ text: examName, bold: true, size: 28 })],
                    heading: HeadingLevel.HEADING_1,
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 400 }
                }),
                ...plan.halls.flatMap(hall => [
                    new Paragraph({
                        children: [new TextRun({ text: hall.hallName, bold: true, size: 24 })],
                        heading: HeadingLevel.HEADING_2,
                        spacing: { before: 400, after: 200 }
                    }),
                    ...hall.seats.map(seat => 
                        new Paragraph({
                            children: [
                                new TextRun({ text: `${seat.seatNumber}: `, bold: true }),
                                new TextRun(seat.studentName),
                            ],
                            style: "Normal",
                            indent: { left: 720 }, // 0.5 inch indent
                            spacing: { after: 100 }
                        })
                    )
                ])
            ],
        }],
    });

    Packer.toBlob(doc).then(blob => {
        saveAs(blob, `Seating_Plan_${examName.replace(/ /g, "_")}.docx`);
    });
};
