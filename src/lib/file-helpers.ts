
"use client";

import { PortfolioSubmission } from "./placeholder-data";

const fileTypes = ['pdf', 'docx', 'xlsx', 'pptx', 'jpg', 'png'];
const fileNames = {
    pdf: ['Lab_Report_Final.pdf', 'Chemistry_Notes.pdf', 'History_Essay.pdf'],
    docx: ['Project_Proposal.docx', 'Self_Reflection.docx', 'Literature_Review.docx'],
    xlsx: ['Experiment_Data.xlsx', 'Survey_Results.xlsx', 'Budget_Plan.xlsx'],
    pptx: ['Group_Presentation.pptx', 'Science_Fair_Slides.pptx', 'Book_Report.pptx'],
    jpg: ['Microscope_Image.jpg', 'Field_Trip_Photo.jpg', 'Diagram.jpg'],
    png: ['Chart_Analysis.png', 'Logo_Design.png', 'Infographic.png'],
}

// This function simulates a file upload process.
// In a real application, this would involve uploading a file to cloud storage (like Firebase Storage)
// and returning the file's metadata and URL.
export const simulateUpload = (): Promise<PortfolioSubmission> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const randomType = fileTypes[Math.floor(Math.random() * fileTypes.length)];
      const randomNameArray = fileNames[randomType as keyof typeof fileNames];
      const randomName = randomNameArray[Math.floor(Math.random() * randomNameArray.length)];
      
      const newSubmission: PortfolioSubmission = {
        name: randomName,
        url: `https://example.com/download/${randomName}`, // This would be the actual download URL
        fileType: randomType,
        submittedOn: new Date().toISOString(),
      };
      resolve(newSubmission);
    }, 1000); // Simulate a 1-second upload time
  });
};
