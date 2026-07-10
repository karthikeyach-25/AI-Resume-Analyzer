from app.services.pdf_extractor import extract_text_from_pdf


text = extract_text_from_pdf(
    "uploads/Nitesh_Lalam_V2.pdf"
)


print("================ RESUME TEXT ================")
print(text)
print("============================================")