from fpdf import FPDF
import os
import sys
import glob
import glob
import glob
import glob

def create_pdf_from_files(file_paths, output_pdf):
    pdf = FPDF()
    pdf.set_auto_page_break(auto=True, margin=15)
    pdf.add_page()
    pdf.set_font("Arial", size=12)

    for file_path in file_paths:
        # Add file path as heading
        pdf.set_font("Arial", 'B', 14)
        pdf.cell(200, 10, txt=file_path, ln=True)
        pdf.set_font("Arial", size=10)

        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
                # Split content into lines to handle long lines
                lines = content.split('\n')
                for line in lines:
                    # Handle long lines by splitting them
                    while len(line) > 80:
                        pdf.cell(0, 5, txt=line[:80], ln=True)
                        line = line[80:]
                    if line:
                        pdf.cell(0, 5, txt=line, ln=True)
                pdf.ln(5)  # Add some space after each file
        except Exception as e:
            pdf.cell(0, 5, txt=f"Error reading file: {str(e)}", ln=True)

    pdf.output(output_pdf)

if __name__ == "__main__":
    files = glob.glob('/vercel/sandbox/**/*.{js,ts,tsx,jsx,json,md,mjs}', recursive=True)
    files = sorted(files)
    output_pdf = "/vercel/sandbox/codebase.pdf"
    create_pdf_from_files(files, output_pdf)
    print(f"PDF generated: {output_pdf}")