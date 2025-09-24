
'use client';

import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from "docx";
import { saveAs } from "file-saver";
import { Student, TCRequest } from "@/lib/placeholder-data";
import { format } from "date-fns";

export const generateTCDocument = (student: Student, tcRequest: TCRequest) => {
    if (!student) {
        console.error("Student data is not available");
        return;
    }

    const doc = new Document({
        sections: [{
            properties: {},
            children: [
                new Paragraph({
                    children: [new TextRun({ text: "(Name of School)", bold: true })],
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({
                    children: [new TextRun({ text: "(Address of School)", size: 20 })],
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({
                    children: [new TextRun({ text: "(Phone Number, Email, Website)", size: 20 })],
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({ text: "", spacing: { after: 300 } }),
                new Paragraph({
                    children: [new TextRun({ text: "TRANSFER CERTIFICATE", bold: true, underline: {} })],
                    heading: HeadingLevel.HEADING_1,
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({ text: "", spacing: { after: 300 } }),
                new Paragraph({
                    children: [new TextRun({ text: `Certificate No: TC/${new Date().getFullYear()}/${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}` })],
                    alignment: AlignmentType.LEFT,
                }),
                new Paragraph({
                    children: [new TextRun({ text: `Date of Issue: ${format(new Date(), "dd, MMMM, yyyy")}` })],
                    alignment: AlignmentType.RIGHT,
                }),
                new Paragraph({ text: "", spacing: { after: 300 } }),
                new Paragraph({
                    children: [
                        new TextRun("This is to certify that Master/Ms. "),
                        new TextRun({ text: `${student.firstName} ${student.lastName}`, bold: true }),
                        new TextRun(", Son/Daughter of "),
                        new TextRun({ text: student.fatherName, bold: true }),
                        new TextRun(" and "),
                        new TextRun({ text: student.motherName, bold: true }),
                        new TextRun(", is a bonafide student of this school."),
                    ],
                    style: "Normal",
                    spacing: { after: 200 }
                }),
                new Paragraph({ text: "The relevant details are as follows:", spacing: { after: 200 } }),
                
                // Using a simple layout instead of a table for easier formatting
                new Paragraph({ children: [new TextRun(`Unique Student ID (UID / Admission No.): ${student.id}`)] }),
                new Paragraph({ children: [new TextRun(`Date of Birth (as per school records): ${format(new Date(student.dateOfBirth), "dd, MMMM, yyyy")}`)] }),
                new Paragraph({ children: [new TextRun("Birth Place: [City, State]")] }),
                new Paragraph({ children: [new TextRun(`Nationality: ${student.nationality}`)] }),
                new Paragraph({ children: [new TextRun("Religion / Caste: [e.g., Hindu / General]")] }),
                new Paragraph({ children: [new TextRun("Date of Admission to this school: [Date, Month, Year]")] }),
                new Paragraph({ children: [new TextRun("Class in which admitted: [e.g., Nursery / Class I]")] }),
                new Paragraph({ children: [new TextRun(`Class last attended: Class ${student.grade}`)] }),
                new Paragraph({ children: [new TextRun(`Academic Year: ${tcRequest.graduationYear - 1}-${tcRequest.graduationYear}`)] }),
                new Paragraph({ children: [new TextRun("School/Board Examination Passed: [e.g., Class X Board Examination (CBSE/ICSE/State Board)]")] }),
                
                new Paragraph({ text: "", spacing: { after: 200 } }),
                new Paragraph({
                    children: [
                        new TextRun("He/She was a student of this school up to "),
                        new TextRun({ text: format(new Date(), "dd MMMM yyyy"), bold: true }),
                        new TextRun(". All dues to the school have been cleared."),
                    ]
                }),
                new Paragraph({
                    children: [
                        new TextRun("His/Her conduct and progress during the period of stay in the school have been "),
                        new TextRun({ text: "Good", bold: true }),
                        new TextRun(".")
                    ]
                }),
                new Paragraph({
                    children: [
                        new TextRun("He/She is leaving the school on account of "),
                        new TextRun({ text: tcRequest.reason, bold: true }),
                        new TextRun(".")
                    ]
                }),
                new Paragraph({ text: "We wish him/her every success in life.", spacing: { after: 400 } }),
                
                new Paragraph({ text: "For (Name of School)", spacing: { before: 800 } }),
                new Paragraph({ text: "", spacing: { after: 1200 } }),
                new Paragraph({ text: "[Signature]" }),
                new Paragraph({ text: "[Name of Principal/Headmaster]", bold: true }),
                new Paragraph({ text: "Principal/Headmaster" }),
                new Paragraph({ text: "Seal of the School" }),
            ],
        }],
    });

    Packer.toBlob(doc).then(blob => {
        saveAs(blob, `TC-${student.firstName}-${student.lastName}.docx`);
    });
};
