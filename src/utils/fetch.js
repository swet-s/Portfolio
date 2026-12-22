import axios from "axios";

// Both files are copied into public/ from the CV repo before each build.
const RESUME_JSON_URL = `${process.env.PUBLIC_URL}/resume.json`;
const RESUME_PDF_URL = `${process.env.PUBLIC_URL}/resume.pdf`;

export const fetchJsonData = async () => {
    const response = await axios.get(RESUME_JSON_URL);
    return response.data;
};

export const handlePdf = (shouldDownload, fileName = "resume.pdf") => {
    if (shouldDownload) {
        const link = document.createElement("a");
        link.href = RESUME_PDF_URL;
        link.download = fileName;
        link.click();
    } else {
        window.open(RESUME_PDF_URL, "_blank");
    }
};
