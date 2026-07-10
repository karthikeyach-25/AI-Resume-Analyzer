import fitz


def extract_text(file):

    pdf = fitz.open(
        stream=file,
        filetype="pdf"
    )

    text = ""

    for page in pdf:
        text += page.get_text()

    return text